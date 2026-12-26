import fs from "node:fs";
import path from "node:path";
import {
  GENERATED_DIR,
  PLANS_DIR,
  PLANS_INDEX_PATH,
  REPO_ROOT,
  WORLD_COUNTRIES_PATH,
} from "./paths.js";
import { loadSchemaModules, type BuildIndexResult } from "./schema-bridge.js";

export type PlanSource = "curated" | "generated";

export interface PlanRecord {
  slug: string;
  collection: string;
  countryIso2: string;
  countryNameZh: string;
  regionLabel: string;
  title: string;
  segmentLabel: string;
  intro: string;
  score: Record<string, number>;
  archetype: string;
  isSelfDriveRecommended: boolean;
  bestSeason: string;
  heroPhoto: Record<string, unknown> | null;
  wuhanRoundTripRmb: number;
  estimated7DayTotalRmb: number;
  estimated15DayTotalRmb: number;
  daysCount: number;
  stayZonesCount: number;
  restaurantsCount: number;
  source: PlanSource;
}

export interface PlanIndexPayload {
  generatedAt: string;
  totalPlans: number;
  collections: Record<string, number>;
  plans: PlanRecord[];
}

const COLLECTION_ORDER: Record<string, number> = {
  asia_wuhan: 0,
  budget_paradise: 1,
  global_flagship: 2,
};

export function isValidSlug(slug: string): boolean {
  if (!slug || typeof slug !== "string") return false;
  if (slug.includes("..") || slug.includes("/") || slug.includes("\\")) return false;
  if (slug === "index") return false;
  return /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,120}$/.test(slug);
}

export function sanitizeSlug(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned.slice(0, 80);
}

function readJsonSafe<T>(filePath: string): T | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function listPlanJsonFiles(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  try {
    return fs
      .readdirSync(dirPath)
      .filter((f) => f.endsWith(".json") && f !== "index.json")
      .sort();
  } catch {
    return [];
  }
}

function estimateZoneNightPrice(zone: Record<string, unknown> | undefined): number {
  const hotels = Array.isArray(zone?.hotels) ? (zone.hotels as Array<Record<string, unknown>>) : [];
  if (hotels.length === 0) return 0;
  const nonFallback = hotels.filter(
    (h) => !h.isOverBudgetFallback && typeof h.minPriceRmb === "number" && h.minPriceRmb > 0
  );
  const pool =
    nonFallback.length > 0
      ? nonFallback
      : hotels.filter((h) => typeof h.minPriceRmb === "number" && h.minPriceRmb > 0);
  if (pool.length === 0) return 0;
  const sorted = pool.map((h) => Number(h.minPriceRmb)).sort((a, b) => a - b);
  return sorted[0];
}

function estimateMealPrice(
  restaurants: Record<string, Record<string, unknown>>,
  ids: unknown
): number {
  if (!Array.isArray(ids)) return 0;
  for (const id of ids) {
    if (typeof id !== "string") continue;
    const rest = restaurants[id];
    if (!rest) continue;
    const orderingPlans = rest.orderingPlans as Record<string, Record<string, unknown>> | undefined;
    const onePlan = orderingPlans?.["1"];
    if (onePlan && typeof onePlan.perPersonRmb === "number" && onePlan.perPersonRmb > 0) {
      return onePlan.perPersonRmb;
    }
    if (typeof rest.avgPriceRmb === "number" && rest.avgPriceRmb > 0) {
      return rest.avgPriceRmb;
    }
  }
  return 0;
}

function estimateTripTotal(plan: Record<string, unknown>, daysLimit: number): number {
  const cs = (plan.costSummary ?? {}) as Record<string, unknown>;
  const fixed =
    Number(cs.wuhanRoundTripRmb ?? 0) +
    Number(cs.visaRmb ?? 0) +
    Number(cs.simRmb ?? 0);
  const contingency = Number(cs.contingencyPerDayRmb ?? 0);
  const stayZones = (plan.stayZones ?? {}) as Record<string, Record<string, unknown>>;
  const restaurants = (plan.restaurants ?? {}) as Record<string, Record<string, unknown>>;
  const days = Array.isArray(plan.days)
    ? [...(plan.days as Array<Record<string, unknown>>)]
        .sort((a, b) => Number(a.dayNumber ?? 0) - Number(b.dayNumber ?? 0))
        .slice(0, daysLimit)
    : [];

  let variable = 0;
  for (const day of days) {
    variable += Number(day.dailyBaseTransportRmb ?? 0);
    variable += Number(day.dailyTicketsRmb ?? 0);
    variable += contingency;
    variable += estimateZoneNightPrice(stayZones[String(day.stayZoneId ?? "")]);
    const meals = day.meals as Record<string, unknown> | undefined;
    if (meals) {
      variable += estimateMealPrice(restaurants, meals.breakfast);
      variable += estimateMealPrice(restaurants, meals.lunch);
      variable += estimateMealPrice(restaurants, meals.dinner);
    }
  }
  return Math.round(fixed + variable);
}

export function summarizePlan(plan: Record<string, unknown>, source: PlanSource): PlanRecord {
  const heroPhotos = Array.isArray(plan.heroPhotos)
    ? (plan.heroPhotos as Array<Record<string, unknown>>)
    : [];
  const seasons = (plan.seasons ?? {}) as Record<string, unknown>;
  const costSummary = (plan.costSummary ?? {}) as Record<string, unknown>;
  const stayZones = (plan.stayZones ?? {}) as Record<string, unknown>;
  const restaurants = (plan.restaurants ?? {}) as Record<string, unknown>;
  const days = Array.isArray(plan.days) ? plan.days : [];

  return {
    slug: String(plan.slug ?? ""),
    collection: String(plan.collection ?? "global_flagship"),
    countryIso2: String(plan.countryIso2 ?? "").toUpperCase(),
    countryNameZh: String(plan.countryNameZh ?? ""),
    regionLabel: String(plan.regionLabel ?? ""),
    title: String(plan.title ?? ""),
    segmentLabel: String(plan.segmentLabel ?? ""),
    intro: String(plan.intro ?? ""),
    score: (plan.score ?? {}) as Record<string, number>,
    archetype: String(plan.archetype ?? ""),
    isSelfDriveRecommended: Boolean(plan.isSelfDriveRecommended),
    bestSeason: String(seasons.bestSeason ?? ""),
    heroPhoto: heroPhotos.length > 0 ? heroPhotos[0] : null,
    wuhanRoundTripRmb: Number(costSummary.wuhanRoundTripRmb ?? 0),
    estimated7DayTotalRmb: estimateTripTotal(plan, 7),
    estimated15DayTotalRmb: estimateTripTotal(plan, 15),
    daysCount: days.length,
    stayZonesCount: Object.keys(stayZones).length,
    restaurantsCount: Object.keys(restaurants).length,
    source,
  };
}

function sortSummaries(plans: PlanRecord[]): PlanRecord[] {
  return [...plans].sort((a, b) => {
    const cDiff = (COLLECTION_ORDER[a.collection] ?? 99) - (COLLECTION_ORDER[b.collection] ?? 99);
    if (cDiff !== 0) return cDiff;
    const sDiff = Number(b.score?.overall ?? 0) - Number(a.score?.overall ?? 0);
    if (Math.abs(sDiff) > 1e-9) return sDiff;
    return a.slug.localeCompare(b.slug);
  });
}

function countCollections(plans: PlanRecord[]): Record<string, number> {
  const counts: Record<string, number> = {
    asia_wuhan: 0,
    budget_paradise: 0,
    global_flagship: 0,
  };
  for (const plan of plans) {
    counts[plan.collection] = (counts[plan.collection] ?? 0) + 1;
  }
  return counts;
}

export function loadAllPlanSummaries(): PlanIndexPayload {
  const indexData = readJsonSafe<PlanIndexPayload>(PLANS_INDEX_PATH);
  const bySlug = new Map<string, PlanRecord>();
  let generatedAt = new Date().toISOString();

  if (indexData && Array.isArray(indexData.plans)) {
    generatedAt = indexData.generatedAt || generatedAt;
    for (const entry of indexData.plans) {
      if (entry && typeof entry.slug === "string") {
        bySlug.set(entry.slug, entry);
      }
    }
  } else {
    // Fallback: scan curated plans directly when index.json has not been built yet.
    for (const file of listPlanJsonFiles(PLANS_DIR)) {
      const plan = readJsonSafe<Record<string, unknown>>(path.join(PLANS_DIR, file));
      if (plan && typeof plan.slug === "string") {
        bySlug.set(plan.slug, summarizePlan(plan, "curated"));
      }
    }
  }

  // Always include generated plans not yet reflected in index.json.
  for (const file of listPlanJsonFiles(GENERATED_DIR)) {
    const plan = readJsonSafe<Record<string, unknown>>(path.join(GENERATED_DIR, file));
    if (plan && typeof plan.slug === "string" && !bySlug.has(plan.slug)) {
      bySlug.set(plan.slug, summarizePlan(plan, "generated"));
    }
  }

  const plans = sortSummaries(Array.from(bySlug.values()));
  return {
    generatedAt,
    totalPlans: plans.length,
    collections: countCollections(plans),
    plans,
  };
}

export function loadWorldCountries(): Array<Record<string, unknown>> {
  const raw = readJsonSafe<unknown>(WORLD_COUNTRIES_PATH);
  if (!Array.isArray(raw)) {
    return [];
  }

  // Collect dynamically discovered plan slugs from data/generated/*.json
  // (and data/plans/*.json if index.json is absent).
  const extraSlugsByIso2 = new Map<string, string[]>();
  const registerDir = (dirPath: string) => {
    for (const file of listPlanJsonFiles(dirPath)) {
      const plan = readJsonSafe<Record<string, unknown>>(path.join(dirPath, file));
      if (!plan || typeof plan.slug !== "string") continue;
      const iso = String(plan.countryIso2 ?? "").toUpperCase();
      if (!iso) continue;
      const list = extraSlugsByIso2.get(iso) ?? [];
      if (!list.includes(plan.slug)) {
        list.push(plan.slug);
      }
      extraSlugsByIso2.set(iso, list);
    }
  };

  if (!fs.existsSync(PLANS_INDEX_PATH)) {
    registerDir(PLANS_DIR);
  }
  registerDir(GENERATED_DIR);

  return raw.map((item) => {
    const country = item as Record<string, unknown>;
    const iso = String(country.iso2 ?? "").toUpperCase();
    const existing = Array.isArray(country.planSlugs)
      ? (country.planSlugs as string[]).filter((s) => typeof s === "string")
      : [];
    const extras = extraSlugsByIso2.get(iso) ?? [];
    if (extras.length === 0) {
      return country;
    }
    const merged = Array.from(new Set([...existing, ...extras]));
    return { ...country, planSlugs: merged };
  });
}

export function loadPlanBySlug(
  slug: string
): { plan: Record<string, unknown>; source: PlanSource } | null {
  if (!isValidSlug(slug)) return null;
  const curatedPath = path.join(PLANS_DIR, `${slug}.json`);
  const curated = readJsonSafe<Record<string, unknown>>(curatedPath);
  if (curated) {
    return { plan: curated, source: "curated" };
  }
  const generatedPath = path.join(GENERATED_DIR, `${slug}.json`);
  const generated = readJsonSafe<Record<string, unknown>>(generatedPath);
  if (generated) {
    return { plan: generated, source: "generated" };
  }
  return null;
}

export function curatedPlanExists(slug: string): boolean {
  if (!isValidSlug(slug)) return false;
  return fs.existsSync(path.join(PLANS_DIR, `${slug}.json`));
}

export async function saveGeneratedPlanAndReindex(
  plan: Record<string, unknown>
): Promise<{ filePath: string; indexResult: BuildIndexResult | null; indexWarning?: string }> {
  const slug = String(plan.slug ?? "");
  if (!isValidSlug(slug)) {
    throw new Error(`Invalid plan slug: "${slug}"`);
  }
  fs.mkdirSync(GENERATED_DIR, { recursive: true });
  const filePath = path.join(GENERATED_DIR, `${slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(plan, null, 2) + "\n", "utf8");

  try {
    fs.mkdirSync(PLANS_DIR, { recursive: true });
    const { buildIndex } = await loadSchemaModules();
    const indexResult = buildIndex({ repoRoot: REPO_ROOT });
    return { filePath, indexResult };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { filePath, indexResult: null, indexWarning: message };
  }
}

export function getHealthStats(): {
  countriesCount: number;
  curatedPlansCount: number;
  generatedPlansCount: number;
} {
  const countries = readJsonSafe<unknown>(WORLD_COUNTRIES_PATH);
  const countriesCount = Array.isArray(countries) ? countries.length : 0;
  const curatedPlansCount = listPlanJsonFiles(PLANS_DIR).length;
  const generatedPlansCount = listPlanJsonFiles(GENERATED_DIR).length;
  return {
    countriesCount,
    curatedPlansCount,
    generatedPlansCount,
  };
}
