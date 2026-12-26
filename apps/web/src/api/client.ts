import type {
  AiCopilotContext,
  ApiSettings,
  ChatMessage,
  GeneratePlanRequest,
  GeneratePlanResponse,
  HealthResponse,
  MediaCategory,
  MediaResponse,
  PlanIndexEntry,
  TravelPlan,
  WeatherApiResponse,
  WorldCountry,
} from "../types";

const mediaCache = new Map<string, MediaResponse>();
const mediaInflight = new Map<string, Promise<MediaResponse>>();

async function safeJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const data = (await res.json()) as { error?: string; message?: string };
      if (data?.message) msg = data.message;
      else if (data?.error) msg = data.error;
    } catch {
      // Ignore parse error
    }
    throw new Error(msg);
  }
  return (await res.json()) as T;
}

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch("/api/health");
  return safeJson<HealthResponse>(res);
}

export async function fetchCountries(): Promise<WorldCountry[]> {
  try {
    const res = await fetch("/api/countries");
    if (!res.ok) return [];
    const data = (await res.json()) as unknown;
    return Array.isArray(data) ? (data as WorldCountry[]) : [];
  } catch {
    return [];
  }
}

export async function fetchPlans(filters?: {
  collection?: string;
  archetype?: string;
  selfDrive?: boolean;
  countryIso2?: string;
  q?: string;
}): Promise<PlanIndexEntry[]> {
  try {
    const params = new URLSearchParams();
    if (filters?.collection) params.set("collection", filters.collection);
    if (filters?.archetype) params.set("archetype", filters.archetype);
    if (filters?.selfDrive) params.set("selfDrive", "true");
    if (filters?.countryIso2) params.set("countryIso2", filters.countryIso2);
    if (filters?.q) params.set("q", filters.q);
    const qs = params.toString();
    const res = await fetch(`/api/plans${qs ? `?${qs}` : ""}`);
    if (!res.ok) return [];
    const data = (await res.json()) as unknown;
    if (Array.isArray(data)) return data as PlanIndexEntry[];
    if (
      data &&
      typeof data === "object" &&
      Array.isArray((data as { plans?: unknown }).plans)
    ) {
      return (data as { plans: PlanIndexEntry[] }).plans;
    }
    return [];
  } catch {
    return [];
  }
}

export async function fetchPlanBySlug(slug: string): Promise<TravelPlan> {
  const res = await fetch(`/api/plans/${encodeURIComponent(slug)}`);
  return safeJson<TravelPlan>(res);
}

export async function fetchWeather(params: {
  lat: number;
  lon: number;
  startDate: string;
  days: number;
  elevationM?: number;
  isSelfDrive?: boolean;
}): Promise<WeatherApiResponse> {
  const qs = new URLSearchParams({
    lat: params.lat.toFixed(4),
    lon: params.lon.toFixed(4),
    startDate: params.startDate,
    days: String(Math.min(15, Math.max(1, params.days))),
  });
  if (params.elevationM !== undefined) {
    qs.set("elevationM", String(params.elevationM));
  }
  if (params.isSelfDrive !== undefined) {
    qs.set("isSelfDrive", params.isSelfDrive ? "true" : "false");
  }
  const res = await fetch(`/api/weather?${qs.toString()}`);
  return safeJson<WeatherApiResponse>(res);
}

export async function fetchMedia(
  query: string,
  type: MediaCategory = "attraction",
  limit = 6,
  googlePlacesKey?: string
): Promise<MediaResponse> {
  const q = query.trim();
  if (!q) {
    return { query: "", source: "empty", images: [] };
  }
  const cacheKey = `${type}:${limit}:${q}:${googlePlacesKey ? "gp" : "wk"}`;
  const cached = mediaCache.get(cacheKey);
  if (cached) return cached;

  const existing = mediaInflight.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const qs = new URLSearchParams({
        q,
        type,
        limit: String(limit),
      });
      const headers: Record<string, string> = {};
      if (googlePlacesKey) {
        headers["x-google-places-key"] = googlePlacesKey;
      }
      const res = await fetch(`/api/media?${qs.toString()}`, { headers });
      if (!res.ok) {
        return { query: q, source: "fallback", images: [] };
      }
      const data = (await res.json()) as MediaResponse;
      const normalized: MediaResponse = {
        query: data.query || q,
        source: data.source || "wikimedia",
        images: Array.isArray(data.images) ? data.images : [],
        referenceLinks: data.referenceLinks,
      };
      mediaCache.set(cacheKey, normalized);
      return normalized;
    } catch {
      return { query: q, source: "offline", images: [] };
    } finally {
      mediaInflight.delete(cacheKey);
    }
  })();

  mediaInflight.set(cacheKey, promise);
  return promise;
}

export async function aiChat(params: {
  messages: ChatMessage[];
  context?: AiCopilotContext;
  settings: ApiSettings;
}): Promise<{ reply: string; provider: string; model: string }> {
  const res = await fetch("/api/ai/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: params.messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
      context: params.context,
      provider: params.settings.provider,
      apiKey: params.settings.apiKey || undefined,
      baseUrl: params.settings.baseUrl || undefined,
      model: params.settings.model || undefined,
    }),
  });
  return safeJson<{ reply: string; provider: string; model: string }>(res);
}

export async function aiGeneratePlan(params: {
  request: GeneratePlanRequest;
  settings: ApiSettings;
}): Promise<GeneratePlanResponse> {
  const res = await fetch("/api/ai/generate-plan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...params.request,
      provider: params.settings.provider,
      apiKey: params.settings.apiKey || undefined,
      baseUrl: params.settings.baseUrl || undefined,
      model: params.settings.model || undefined,
      serperKey: params.settings.serperKey || undefined,
    }),
  });
  const data = (await res.json()) as GeneratePlanResponse;
  if (!res.ok) {
    throw new Error(data.message || data.error || `生成失败 (HTTP ${res.status})`);
  }
  return data;
}

export function getKmlExportUrl(slug: string, days: number): string {
  return `/api/export/kml/${encodeURIComponent(slug)}?days=${Math.min(
    15,
    Math.max(1, days)
  )}`;
}
