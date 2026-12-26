/**
 * Build data/plans/index.json from curated data/plans/*.json (and optional data/generated/*.json)
 * and sync planSlugs arrays in data/world-countries.json while preserving all other fields.
 * Zero external dependencies.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const COLLECTION_ORDER = {
  asia_wuhan: 0,
  budget_paradise: 1,
  global_flagship: 2,
};

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function estimateZoneNightPrice(zone) {
  if (!zone || !Array.isArray(zone.hotels) || zone.hotels.length === 0) return 0;
  const budgetHotels = zone.hotels.filter((h) => !h.isOverBudgetFallback && h.minPriceRmb > 0);
  const pool = budgetHotels.length > 0 ? budgetHotels : zone.hotels.filter((h) => h.minPriceRmb > 0);
  if (pool.length === 0) return 0;
  const sorted = pool.map((h) => h.minPriceRmb).sort((a, b) => a - b);
  return sorted[0];
}

function estimateMealPrice(restaurants, ids) {
  if (!Array.isArray(ids) || ids.length === 0) return 0;
  for (const id of ids) {
    const rest = restaurants[id];
    if (!rest) continue;
    const onePlan = rest.orderingPlans?.["1"];
    if (onePlan && typeof onePlan.perPersonRmb === "number" && onePlan.perPersonRmb > 0) {
      return onePlan.perPersonRmb;
    }
    if (typeof rest.avgPriceRmb === "number" && rest.avgPriceRmb > 0) {
      return rest.avgPriceRmb;
    }
  }
  return 0;
}

function estimateTripTotal(plan, daysLimit) {
  const cs = plan.costSummary || {};
  const fixed =
    Number(cs.wuhanRoundTripRmb || 0) +
    Number(cs.visaRmb || 0) +
    Number(cs.simRmb || 0);
  const contingency = Number(cs.contingencyPerDayRmb || 0);
  const stayZones = plan.stayZones || {};
  const restaurants = plan.restaurants || {};
  const days = Array.isArray(plan.days)
    ? [...plan.days].sort((a, b) => (a.dayNumber ?? 0) - (b.dayNumber ?? 0)).slice(0, daysLimit)
    : [];

  let variable = 0;
  for (const day of days) {
    variable += Number(day.dailyBaseTransportRmb || 0);
    variable += Number(day.dailyTicketsRmb || 0);
    variable += contingency;
    variable += estimateZoneNightPrice(stayZones[day.stayZoneId]);
    if (day.meals) {
      variable += estimateMealPrice(restaurants, day.meals.breakfast);
      variable += estimateMealPrice(restaurants, day.meals.lunch);
      variable += estimateMealPrice(restaurants, day.meals.dinner);
    }
  }
  return Math.round(fixed + variable);
}

function loadPlansFromDir(dirPath, source, seenSlugs) {
  if (!fs.existsSync(dirPath)) return [];
  const files = fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith(".json") && f !== "index.json")
    .sort();
  const entries = [];
  for (const file of files) {
    const plan = readJson(path.join(dirPath, file));
    if (!plan || typeof plan.slug !== "string") continue;
    if (seenSlugs.has(plan.slug)) continue;
    seenSlugs.add(plan.slug);
    entries.push({ plan, source });
  }
  return entries;
}

/**
 * Compile plan index and sync world-countries.json planSlugs.
 * @param {{ repoRoot?: string }} [options={}]
 */
export function buildIndex(options = {}) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const repoRoot = options.repoRoot ? path.resolve(options.repoRoot) : path.resolve(__dirname, "../..");
  const dataDir = path.join(repoRoot, "data");
  const plansDir = path.join(dataDir, "plans");
  const generatedDir = path.join(dataDir, "generated");
  const worldPath = path.join(dataDir, "world-countries.json");
  const indexPath = path.join(plansDir, "index.json");

  if (!fs.existsSync(plansDir)) {
    throw new Error(`Plans directory does not exist: ${plansDir}`);
  }

  const seenSlugs = new Set();
  const loaded = [
    ...loadPlansFromDir(plansDir, "curated", seenSlugs),
    ...loadPlansFromDir(generatedDir, "generated", seenSlugs),
  ];

  const collections = {
    asia_wuhan: 0,
    budget_paradise: 0,
    global_flagship: 0,
  };

  const summaries = loaded.map(({ plan, source }) => {
    if (Object.prototype.hasOwnProperty.call(collections, plan.collection)) {
      collections[plan.collection] += 1;
    }
    return {
      slug: plan.slug,
      collection: plan.collection,
      countryIso2: String(plan.countryIso2 || "").toUpperCase(),
      countryNameZh: plan.countryNameZh,
      regionLabel: plan.regionLabel,
      title: plan.title,
      segmentLabel: plan.segmentLabel,
      intro: plan.intro,
      score: plan.score,
      archetype: plan.archetype,
      isSelfDriveRecommended: Boolean(plan.isSelfDriveRecommended),
      bestSeason: plan.seasons?.bestSeason || "",
      heroPhoto: Array.isArray(plan.heroPhotos) && plan.heroPhotos.length > 0 ? plan.heroPhotos[0] : null,
      wuhanRoundTripRmb: Number(plan.costSummary?.wuhanRoundTripRmb || 0),
      estimated7DayTotalRmb: estimateTripTotal(plan, 7),
      estimated15DayTotalRmb: estimateTripTotal(plan, 15),
      daysCount: Array.isArray(plan.days) ? plan.days.length : 0,
      stayZonesCount: plan.stayZones ? Object.keys(plan.stayZones).length : 0,
      restaurantsCount: plan.restaurants ? Object.keys(plan.restaurants).length : 0,
      source,
    };
  });

  summaries.sort((a, b) => {
    const cDiff = (COLLECTION_ORDER[a.collection] ?? 99) - (COLLECTION_ORDER[b.collection] ?? 99);
    if (cDiff !== 0) return cDiff;
    const sDiff = (b.score?.overall ?? 0) - (a.score?.overall ?? 0);
    if (Math.abs(sDiff) > 1e-9) return sDiff;
    return a.slug.localeCompare(b.slug);
  });

  const indexPayload = {
    generatedAt: new Date().toISOString(),
    totalPlans: summaries.length,
    collections,
    plans: summaries,
  };

  fs.writeFileSync(indexPath, JSON.stringify(indexPayload, null, 2) + "\n", "utf8");

  let updatedCountries = 0;
  let linkedCountries = 0;
  if (fs.existsSync(worldPath)) {
    const slugsByIso2 = new Map();
    for (const s of summaries) {
      if (!s.countryIso2) continue;
      if (!slugsByIso2.has(s.countryIso2)) {
        slugsByIso2.set(s.countryIso2, []);
      }
      slugsByIso2.get(s.countryIso2).push(s.slug);
    }

    const countries = readJson(worldPath);
    if (Array.isArray(countries)) {
      const updated = countries.map((country) => {
        const iso = String(country.iso2 || "").toUpperCase();
        const nextSlugs = slugsByIso2.get(iso) || [];
        if (nextSlugs.length > 0) linkedCountries += 1;
        const prevSlugs = Array.isArray(country.planSlugs) ? country.planSlugs : [];
        const changed =
          prevSlugs.length !== nextSlugs.length ||
          prevSlugs.some((v, idx) => v !== nextSlugs[idx]);
        if (changed) updatedCountries += 1;
        return {
          ...country,
          planSlugs: nextSlugs,
        };
      });
      fs.writeFileSync(worldPath, JSON.stringify(updated, null, 2) + "\n", "utf8");
    }
  } else {
    console.warn(`Warning: ${worldPath} not found; skipped syncing planSlugs.`);
  }

  return {
    indexPath,
    totalPlans: summaries.length,
    collections,
    linkedCountries,
    updatedCountries,
  };
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const result = buildIndex();
  console.log(
    `Built ${result.indexPath}\n` +
      `  totalPlans: ${result.totalPlans}\n` +
      `  collections: asia_wuhan=${result.collections.asia_wuhan}, budget_paradise=${result.collections.budget_paradise}, global_flagship=${result.collections.global_flagship}\n` +
      `  world-countries linked: ${result.linkedCountries} countries (${result.updatedCountries} updated)`
  );
}
