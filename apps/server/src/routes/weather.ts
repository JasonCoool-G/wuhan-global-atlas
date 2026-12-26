import { Router, type Request, type Response } from "express";
import { loadSchemaModules, type DailyWeatherInput } from "../lib/schema-bridge.js";

export const weatherRouter = Router();

type DataSourceType = "forecast" | "historical_normal" | "fallback_estimate";

interface WeatherResponsePayload {
  lat: number;
  lon: number;
  startDate: string;
  endDate: string;
  daysCount: number;
  elevationM: number;
  isSelfDrive: boolean;
  dataSource: DataSourceType;
  sourceNote: string;
  timezone: string;
  overallRiskLevel: "低" | "中" | "高";
  days: Array<Record<string, unknown>>;
  generalAdvice: string[];
  cached: boolean;
}

interface CacheEntry {
  expiresAt: number;
  payload: Omit<WeatherResponsePayload, "cached">;
}

const CACHE_TTL_MS = 30 * 60 * 1000;
const MAX_CACHE_ENTRIES = 500;
const weatherCache = new Map<string, CacheEntry>();

function formatDateUtc(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function parseDateUtc(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

function addDaysUtc(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function shiftYearsSafeUtc(date: Date, deltaYears: number): Date {
  const y = date.getUTCFullYear() + deltaYears;
  const m = date.getUTCMonth();
  const d = date.getUTCDate();
  if (m === 1 && d === 29) {
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    return new Date(Date.UTC(y, m, leap ? 29 : 28));
  }
  return new Date(Date.UTC(y, m, d));
}

function diffDaysUtc(a: Date, b: Date): number {
  return Math.round((a.getTime() - b.getTime()) / 86_400_000);
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function estimateUvMax(lat: number, monthIndex: number, weatherCode: number): number {
  const absLat = Math.abs(lat);
  const isNorth = lat >= 0;
  // Peak summer around June/July for northern hemisphere, Dec/Jan for southern.
  const seasonPhase = isNorth ? monthIndex - 6 : monthIndex;
  const seasonFactor = 0.65 + 0.35 * Math.cos((seasonPhase / 12) * Math.PI * 2);
  const latBase = Math.max(2.5, 11.5 - absLat * 0.11);
  let cloudFactor = 1.0;
  if (weatherCode >= 95) cloudFactor = 0.45;
  else if (weatherCode >= 61 && weatherCode <= 86) cloudFactor = 0.55;
  else if (weatherCode === 3 || weatherCode === 45 || weatherCode === 48) cloudFactor = 0.6;
  else if (weatherCode === 2) cloudFactor = 0.85;
  return round1(Math.max(1, Math.min(13, latBase * seasonFactor * cloudFactor)));
}

function inferPrecipProbFromMm(precipMm: number, weatherCode: number): number {
  if (weatherCode >= 95) return 85;
  if (precipMm >= 15) return 90;
  if (precipMm >= 5) return 75;
  if (precipMm >= 1) return 55;
  if (precipMm >= 0.2) return 35;
  if (weatherCode === 3) return 20;
  return 10;
}

interface OpenMeteoDailyRaw {
  time?: string[];
  weather_code?: Array<number | null>;
  temperature_2m_max?: Array<number | null>;
  temperature_2m_min?: Array<number | null>;
  precipitation_sum?: Array<number | null>;
  precipitation_probability_max?: Array<number | null>;
  wind_speed_10m_max?: Array<number | null>;
  uv_index_max?: Array<number | null>;
}

interface OpenMeteoResponse {
  timezone?: string;
  daily?: OpenMeteoDailyRaw;
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 6500): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "WuhanGlobalAtlas/1.0" },
    });
    if (!resp.ok) {
      throw new Error(`Open-Meteo HTTP ${resp.status}`);
    }
    return (await resp.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

function normalizeOpenMeteoDaily(
  raw: OpenMeteoDailyRaw | undefined,
  lat: number,
  displayDates?: string[]
): DailyWeatherInput[] {
  const times = raw?.time ?? [];
  const count = displayDates ? displayDates.length : times.length;
  const rows: DailyWeatherInput[] = [];
  for (let i = 0; i < count; i++) {
    const srcDate = times[i] ?? displayDates?.[i] ?? "";
    const outDate = displayDates?.[i] ?? srcDate;
    const parsed = parseDateUtc(outDate) ?? new Date();
    const weatherCode = Number(raw?.weather_code?.[i] ?? 2);
    const precipMm = round1(Number(raw?.precipitation_sum?.[i] ?? 0));
    const probRaw = raw?.precipitation_probability_max?.[i];
    const uvRaw = raw?.uv_index_max?.[i];

    rows.push({
      date: outDate,
      tempMaxC: round1(Number(raw?.temperature_2m_max?.[i] ?? 22)),
      tempMinC: round1(Number(raw?.temperature_2m_min?.[i] ?? 13)),
      precipProbPct:
        typeof probRaw === "number" && Number.isFinite(probRaw)
          ? Math.round(probRaw)
          : inferPrecipProbFromMm(precipMm, weatherCode),
      precipMm,
      windMaxKmh: round1(Number(raw?.wind_speed_10m_max?.[i] ?? 14)),
      uvIndexMax:
        typeof uvRaw === "number" && Number.isFinite(uvRaw)
          ? round1(uvRaw)
          : estimateUvMax(lat, parsed.getUTCMonth(), weatherCode),
      weatherCode: Number.isFinite(weatherCode) ? weatherCode : 2,
    });
  }
  return rows;
}

function buildFallbackEstimate(
  lat: number,
  lon: number,
  startDate: Date,
  daysCount: number,
  elevationM: number
): DailyWeatherInput[] {
  const absLat = Math.abs(lat);
  const isNorth = lat >= 0;
  const elevCoolC = Math.max(0, elevationM / 1000) * 6.0;
  const rows: DailyWeatherInput[] = [];

  for (let i = 0; i < daysCount; i++) {
    const dt = addDaysUtc(startDate, i);
    const month = dt.getUTCMonth(); // 0..11
    const summerCos = Math.cos((((isNorth ? month - 6 : month) / 12) * Math.PI * 2));
    const baseMean = 27 - absLat * 0.42 + summerCos * Math.min(14, absLat * 0.25) - elevCoolC;
    const wave = Math.sin(i * 1.1 + lon * 0.05) * 1.6;
    const diurnal = absLat > 25 ? 8.5 : 6.0;
    const tempMaxC = round1(baseMean + diurnal / 2 + wave);
    const tempMinC = round1(baseMean - diurnal / 2 + wave * 0.7);
    const isRainySlot = (i + Math.round(Math.abs(lon))) % 4 === 2;
    const precipMm = isRainySlot ? round1(absLat < 15 ? 9.5 : 4.2) : 0.4;
    const precipProbPct = isRainySlot ? (absLat < 15 ? 65 : 45) : 18;
    const weatherCode = isRainySlot ? (tempMinC <= 0 ? 71 : 61) : i % 2 === 0 ? 1 : 2;
    const windMaxKmh = round1(14 + (isRainySlot ? 10 : 0) + (absLat > 45 ? 8 : 0));

    rows.push({
      date: formatDateUtc(dt),
      tempMaxC,
      tempMinC,
      precipProbPct,
      precipMm,
      windMaxKmh,
      uvIndexMax: estimateUvMax(lat, month, weatherCode),
      weatherCode,
    });
  }
  return rows;
}

async function fetchForecastRange(
  lat: number,
  lon: number,
  startStr: string,
  endStr: string
): Promise<{ timezone: string; rows: DailyWeatherInput[] }> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${encodeURIComponent(lat)}` +
    `&longitude=${encodeURIComponent(lon)}` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max` +
    `&timezone=auto&start_date=${startStr}&end_date=${endStr}`;
  const data = await fetchJsonWithTimeout<OpenMeteoResponse>(url);
  const rows = normalizeOpenMeteoDaily(data.daily, lat);
  if (rows.length === 0) {
    throw new Error("Empty forecast response");
  }
  return { timezone: data.timezone || "auto", rows };
}

async function fetchHistoricalNormalRange(
  lat: number,
  lon: number,
  startDate: Date,
  daysCount: number
): Promise<{ timezone: string; rows: DailyWeatherInput[]; refYear: number }> {
  const nowUtc = new Date();
  const yesterday = addDaysUtc(
    new Date(Date.UTC(nowUtc.getUTCFullYear(), nowUtc.getUTCMonth(), nowUtc.getUTCDate())),
    -1
  );
  const requestedEnd = addDaysUtc(startDate, daysCount - 1);

  let yearsBack = 1;
  while (shiftYearsSafeUtc(requestedEnd, -yearsBack) > yesterday && yearsBack < 10) {
    yearsBack += 1;
  }

  const histStart = shiftYearsSafeUtc(startDate, -yearsBack);
  const histEnd = addDaysUtc(histStart, daysCount - 1);
  const displayDates: string[] = [];
  for (let i = 0; i < daysCount; i++) {
    displayDates.push(formatDateUtc(addDaysUtc(startDate, i)));
  }

  const url =
    `https://archive-api.open-meteo.com/v1/archive` +
    `?latitude=${encodeURIComponent(lat)}` +
    `&longitude=${encodeURIComponent(lon)}` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max` +
    `&timezone=auto&start_date=${formatDateUtc(histStart)}&end_date=${formatDateUtc(histEnd)}`;
  const data = await fetchJsonWithTimeout<OpenMeteoResponse>(url);
  const rows = normalizeOpenMeteoDaily(data.daily, lat, displayDates);
  if (rows.length === 0) {
    throw new Error("Empty archive response");
  }
  return {
    timezone: data.timezone || "auto",
    rows,
    refYear: histStart.getUTCFullYear(),
  };
}

function getCached(key: string): Omit<WeatherResponsePayload, "cached"> | null {
  const entry = weatherCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    weatherCache.delete(key);
    return null;
  }
  return entry.payload;
}

function setCached(key: string, payload: Omit<WeatherResponsePayload, "cached">): void {
  if (weatherCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = weatherCache.keys().next().value;
    if (firstKey) weatherCache.delete(firstKey);
  }
  weatherCache.set(key, { expiresAt: Date.now() + CACHE_TTL_MS, payload });
}

weatherRouter.get("/", async (req: Request, res: Response) => {
  const lat = Number(req.query.lat);
  const lon = Number(req.query.lon);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
    res.status(400).json({ ok: false, error: "请提供合法的 lat (-90..90) 与 lon (-180..180) 参数" });
    return;
  }

  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const rawStart = typeof req.query.startDate === "string" ? req.query.startDate.trim() : "";
  const startDate = rawStart ? parseDateUtc(rawStart) : addDaysUtc(todayUtc, 7);
  if (!startDate) {
    res.status(400).json({ ok: false, error: "startDate 格式需为 YYYY-MM-DD" });
    return;
  }

  const rawDays = req.query.days !== undefined ? Number(req.query.days) : 7;
  const daysCount = Number.isFinite(rawDays) ? Math.max(1, Math.min(15, Math.floor(rawDays))) : 7;
  const endDate = addDaysUtc(startDate, daysCount - 1);

  const elevationRaw = req.query.elevationM !== undefined ? Number(req.query.elevationM) : 0;
  const elevationM = Number.isFinite(elevationRaw) && elevationRaw >= 0 ? elevationRaw : 0;
  const isSelfDrive = req.query.isSelfDrive === "true" || req.query.isSelfDrive === "1";

  const startStr = formatDateUtc(startDate);
  const endStr = formatDateUtc(endDate);
  const cacheKey = `${lat.toFixed(2)},${lon.toFixed(2)}|${startStr}|${daysCount}|${Math.round(elevationM)}|${isSelfDrive ? 1 : 0}`;

  const hit = getCached(cacheKey);
  if (hit) {
    res.json({ ...hit, cached: true });
    return;
  }

  const { assessWeatherRisks } = await loadSchemaModules();
  const startOffset = diffDaysUtc(startDate, todayUtc);
  const endOffset = diffDaysUtc(endDate, todayUtc);

  let dataSource: DataSourceType = "fallback_estimate";
  let sourceNote = "";
  let timezone = "auto";
  let dailyRows: DailyWeatherInput[] = [];

  try {
    if (startOffset >= -1 && startOffset <= 15) {
      if (endOffset <= 15) {
        const forecast = await fetchForecastRange(lat, lon, startStr, endStr);
        dailyRows = forecast.rows;
        timezone = forecast.timezone;
        dataSource = "forecast";
        sourceNote = "Open-Meteo 实时天气预报（16天预报窗口内）";
      } else {
        const forecastEnd = addDaysUtc(todayUtc, 15);
        const forecastDays = diffDaysUtc(forecastEnd, startDate) + 1;
        const tailStart = addDaysUtc(forecastEnd, 1);
        const tailDays = daysCount - forecastDays;
        const forecast = await fetchForecastRange(lat, lon, startStr, formatDateUtc(forecastEnd));
        timezone = forecast.timezone;
        let tailRows: DailyWeatherInput[] = [];
        let tailLabel = "";
        try {
          const hist = await fetchHistoricalNormalRange(lat, lon, tailStart, tailDays);
          tailRows = hist.rows;
          tailLabel = `${hist.refYear}年同期历史气候`;
        } catch {
          tailRows = buildFallbackEstimate(lat, lon, tailStart, tailDays, elevationM);
          tailLabel = "气候估算值";
        }
        dailyRows = [...forecast.rows, ...tailRows];
        dataSource = "forecast";
        sourceNote = `前 ${forecastDays} 天为 Open-Meteo 实时预报，后 ${tailDays} 天超出16天窗口采用${tailLabel}补齐`;
      }
    } else {
      const hist = await fetchHistoricalNormalRange(lat, lon, startDate, daysCount);
      dailyRows = hist.rows;
      timezone = hist.timezone;
      dataSource = "historical_normal";
      sourceNote = `出发日期超出实时预报窗口，已采用 Open-Meteo ${hist.refYear} 年同日历日期历史气象作为气候常值参考`;
    }
  } catch {
    dailyRows = buildFallbackEstimate(lat, lon, startDate, daysCount, elevationM);
    dataSource = "fallback_estimate";
    sourceNote = "当前无法连接 Open-Meteo，已基于纬度、海拔与季节生成参考天气估算（非实况）";
  }

  const report = assessWeatherRisks(dailyRows, { elevationM, isSelfDrive });
  const payload: Omit<WeatherResponsePayload, "cached"> = {
    lat,
    lon,
    startDate: startStr,
    endDate: endStr,
    daysCount,
    elevationM,
    isSelfDrive,
    dataSource,
    sourceNote,
    timezone,
    overallRiskLevel: report.overallRiskLevel,
    days: report.days as unknown as Array<Record<string, unknown>>,
    generalAdvice: report.generalAdvice,
  };

  setCached(cacheKey, payload);
  res.json({ ...payload, cached: false });
});
