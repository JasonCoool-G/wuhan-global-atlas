import type {
  ApiSettings,
  BlockType,
  DayPlan,
  PlanCollection,
  RiskLevel,
} from "../types";

export const SETTINGS_STORAGE_KEY = "wuhan_global_atlas_settings_v1";

export const WUHAN_COORDS: [number, number] = [114.3054, 30.5928];

export const DEFAULT_SETTINGS: ApiSettings = {
  provider: "gemini",
  apiKey: "",
  baseUrl: "",
  model: "gemini-2.5-flash",
  googlePlacesKey: "",
  serperKey: "",
};

export function loadSettings(): ApiSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<ApiSettings>;
    return {
      provider: parsed.provider === "openai" ? "openai" : "gemini",
      apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey : "",
      baseUrl: typeof parsed.baseUrl === "string" ? parsed.baseUrl : "",
      model:
        typeof parsed.model === "string" && parsed.model.trim()
          ? parsed.model.trim()
          : parsed.provider === "openai"
            ? "deepseek-chat"
            : "gemini-2.5-flash",
      googlePlacesKey:
        typeof parsed.googlePlacesKey === "string"
          ? parsed.googlePlacesKey
          : "",
      serperKey: typeof parsed.serperKey === "string" ? parsed.serperKey : "",
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: ApiSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function clearSettings(): void {
  try {
    window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysIso(baseIso: string, offsetDays: number): string {
  const parts = baseIso.split("-").map(Number);
  const dt =
    parts.length === 3 && !parts.some(Number.isNaN)
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date();
  dt.setDate(dt.getDate() + offsetDays);
  return formatIsoDate(dt);
}

export function defaultStartDate(): string {
  return addDaysIso(formatIsoDate(new Date()), 7);
}

export function formatRmb(amount: number): string {
  if (!Number.isFinite(amount)) return "¥0";
  return `¥${Math.round(amount).toLocaleString("zh-CN")}`;
}

export function formatScore(score: number): string {
  if (!Number.isFinite(score)) return "—";
  return score.toFixed(1);
}

export function formatCount(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
  return n.toLocaleString("zh-CN");
}

export function safeExternalUrl(url: string | undefined): string {
  if (!url) return "#";
  try {
    const u = new URL(url);
    if (u.protocol === "http:" || u.protocol === "https:") return u.toString();
    return "#";
  } catch {
    return "#";
  }
}

export function buildDayGoogleMapsRouteUrl(day: DayPlan): string {
  const blocks = (day.hourlyBlocks || []).filter(
    (b) =>
      Number.isFinite(b.lat) &&
      Number.isFinite(b.lng) &&
      !(b.lat === 0 && b.lng === 0)
  );
  if (blocks.length === 0) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      day.cityZh || day.title
    )}`;
  }
  if (blocks.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${blocks[0].lat},${blocks[0].lng}`;
  }
  // Google Maps supports origin, destination, and up to ~9 waypoints nicely
  const origin = `${blocks[0].lat},${blocks[0].lng}`;
  const destination = `${blocks[blocks.length - 1].lat},${blocks[blocks.length - 1].lng}`;
  const middle = blocks.slice(1, -1).slice(0, 8);
  const waypoints = middle.map((b) => `${b.lat},${b.lng}`).join("|");
  const base = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    origin
  )}&destination=${encodeURIComponent(destination)}&travelmode=transit`;
  return waypoints ? `${base}&waypoints=${encodeURIComponent(waypoints)}` : base;
}

export function collectionLabel(c: PlanCollection): string {
  switch (c) {
    case "asia_wuhan":
      return "亚洲与武汉友好";
    case "budget_paradise":
      return "穷游神地";
    case "global_flagship":
      return "全球旗舰";
  }
}

export function blockTypeLabel(t: BlockType): string {
  switch (t) {
    case "transit":
      return "公共交通";
    case "attraction":
      return "核心景点";
    case "meal":
      return "地道餐饮";
    case "checkin":
      return "入住休憩";
    case "walk":
      return "街区漫步";
    case "drive":
      return "自驾路段";
    case "free":
      return "自由探索";
  }
}

export function riskClass(level: RiskLevel): string {
  if (level === "高") return "risk-high";
  if (level === "中") return "risk-med";
  return "risk-low";
}
