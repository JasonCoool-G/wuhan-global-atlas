/**
 * Independent Schema, KML & Deep Quality Auditor for Wuhan Global Atlas (183 expansion plans).
 * Author: carbon-auditor (Verifier Only — never modifies data/plans/*, world-countries.json, or scripts/lib/*).
 *
 * Usage:
 *   node scripts/audit/audit-all-plans.mjs
 *   node scripts/audit/audit-all-plans.mjs --slug <slug1,slug2,...>
 *   node scripts/audit/audit-all-plans.mjs --json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validatePlan } from "../../packages/schema/validate.mjs";
import { exportPlanToKml } from "../../packages/schema/kml-export.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");
const PLANS_DIR = path.join(REPO_ROOT, "data", "plans");
const INDEX_PATH = path.join(PLANS_DIR, "index.json");
const WORLD_PATH = path.join(REPO_ROOT, "data", "world-countries.json");
const MANIFEST_PATH = path.join(REPO_ROOT, "scripts", "lib", "target-manifest.json");

// Replacement worker ownership map for the 29 remaining plans
const REPLACEMENT_OWNER_BY_SLUG = new Map([
  // sea-mainland-2 (7)
  ["vn-north-loop-hagiang-sapa", "sea-mainland-2"],
  ["vn-south-central-phuquoc", "sea-mainland-2"],
  ["my-sarawak-borneo-rainforest", "sea-mainland-2"],
  ["my-east-coast-islands-taman-negara", "sea-mainland-2"],
  ["kh-mekong-cardamom-battambang", "sea-mainland-2"],
  ["la-south-pakse-bolaven-si-phan-don", "sea-mainland-2"],
  ["sg-urban-islands-bintan", "sea-mainland-2"],
  // europe-nordic-2 (6)
  ["lu-luxembourg-vianden-mullerthal", "europe-nordic-2"],
  ["ie-dublin-wild-atlantic-ring", "europe-nordic-2"],
  ["dk-copenhagen-aarhus-skagen-bornholm", "europe-nordic-2"],
  ["se-stockholm-gotland-abisko", "europe-nordic-2"],
  ["fi-helsinki-lakeland-lapland", "europe-nordic-2"],
  ["fo-torshavn-vagar-kalsoy-mykines", "europe-nordic-2"],
  // europe-micro-2 (6)
  ["ad-pyrenees-valleys-caldea-trails", "europe-micro-2"],
  ["li-vaduz-malbun-alpine-trail", "europe-micro-2"],
  ["mc-monaco-riviera-villages", "europe-micro-2"],
  ["sm-guaita-titano-romagna-hills", "europe-micro-2"],
  ["va-vatican-museums-pilgrim-rome", "europe-micro-2"],
  ["mt-valletta-mdina-gozo-comino", "europe-micro-2"],
  // americas-south-2 (6)
  ["ar-buenosaires-patagonia-iguazu", "americas-south-2"],
  ["bo-lapaz-uyuni-sucre-titicaca", "americas-south-2"],
  ["br-rio-iguazu-salvador-lencois", "americas-south-2"],
  ["py-asuncion-encarnacion-chaco", "americas-south-2"],
  ["uy-montevideo-colonia-puntadeleste", "americas-south-2"],
  ["aq-antarctic-peninsula-ushuaia", "americas-south-2"],
  // africa-islands-2 (4)
  ["mu-portlouis-lemorne-chamarel-rodrigues", "africa-islands-2"],
  ["sc-mahe-praslin-ladigue", "africa-islands-2"],
  ["re-piton-fournaise-cirques-lagon", "africa-islands-2"],
  ["km-moroni-karthala-moheli", "africa-islands-2"],
]);

const KILLED_ORIGINAL_WORKERS = new Set([
  "sea-mainland",
  "europe-west-north",
  "americas-carib-south",
  "africa-north-east",
]);

function resolveOwner(slug, manifestWorker) {
  if (REPLACEMENT_OWNER_BY_SLUG.has(slug)) {
    return REPLACEMENT_OWNER_BY_SLUG.get(slug);
  }
  if (KILLED_ORIGINAL_WORKERS.has(manifestWorker)) {
    return `coordinator (was ${manifestWorker})`;
  }
  return manifestWorker;
}

// Anti-slop patterns:
// Note: Spanish/Portuguese "todo" ("con todo", "todo incluido") is common legitimate local text;
// we check case-sensitive /\bTODO\b/ as hard defect AND flag case-insensitive /todo\s*:/i, plus all other tokens.
const HARD_SLOP_PATTERNS = [
  { label: "测试", regex: /测试/ },
  { label: "Lorem", regex: /\blorem\b/i },
  { label: "TODO", regex: /\bTODO\b|todo\s*[:：]/ },
  { label: "TBD", regex: /\bTBD\b/i },
  { label: "FIXME", regex: /\bFIXME\b/i },
  { label: "核心地标", regex: /核心地标/ },
  { label: "City 1", regex: /\bCity\s*1\b/i },
  { label: "示例", regex: /示例/ },
  { label: "placeholder", regex: /placeholder/i },
  { label: "待补充", regex: /待补充/ },
  { label: "暂无数据", regex: /暂无数据/ },
  { label: "undefined-literal", regex: /\bundefined\b/ },
  { label: "NaN-literal", regex: /\bNaN\b/ },
  { label: "object-Object", regex: /\[object Object\]/i },
  { label: "example.com", regex: /example\.com/i },
];

// Geographic bounding-box allowances for sprawling/transcontinental/antimeridian/polar nations
// where a valid route's median coordinate naturally sits >25° lat or >35° lng from the nominal country centroid.
const SPECIAL_GEO_BOXES = {
  // Russia: European Russia + Urals/Baikal/Far East (Kaliningrad 20°E to Vladivostok 135°E, 43°N..70°N)
  RU: { latMin: 41, latMax: 72, lngRanges: [[19, 180], [-180, -169]] },
  // Kiribati: Gilbert (172°E), Phoenix (-171°W), Line Islands / Kiritimati (-157°W), -12°S..6°N
  KI: { latMin: -12, latMax: 6, lngRanges: [[169, 180], [-180, -149]] },
  // Fiji: 176°E..-178°W, -22°S..-12°S
  FJ: { latMin: -22, latMax: -12, lngRanges: [[175, 180], [-180, -177]] },
  // Antarctica expedition via Ushuaia (-54.8°S, -68.3°W) + Drake Passage + Antarctic Peninsula (-66°S..-60°S, -68°W..-53°W)
  AQ: { latMin: -78, latMax: -53, lngRanges: [[-75, -50]] },
  // Greenland: high Arctic latitudes (59°N..78°N, -74°W..-18°W) where 1° lng is ~30-50 km
  GL: { latMin: 59, latMax: 79, lngRanges: [[-75, -15]] },
  // Federated States of Micronesia: Yap (138°E) to Kosrae (163°E)
  FM: { latMin: 1, latMax: 11, lngRanges: [[137, 164]] },
  // French Polynesia: Society, Tuamotu, Marquesas (-28°S..-7°S, -155°W..-134°W)
  PF: { latMin: -28, latMax: -7, lngRanges: [[-156, -134]] },
};

function wrapLngDiff(lng1, lng2) {
  return Math.abs((((lng1 - lng2) % 360) + 540) % 360 - 180);
}

function circularMedianLng(lngs, refLng) {
  if (lngs.length === 0) return NaN;
  // Unwrap longitudes relative to refLng so antimeridian-straddling arrays don't average to 0°
  const unwrapped = lngs
    .map((l) => {
      let d = (((l - refLng) % 360) + 540) % 360 - 180;
      return refLng + d;
    })
    .sort((a, b) => a - b);
  const mid = Math.floor(unwrapped.length / 2);
  const rawMed =
    unwrapped.length % 2 === 1
      ? unwrapped[mid]
      : (unwrapped[mid - 1] + unwrapped[mid]) / 2;
  return ((((rawMed + 180) % 360) + 360) % 360) - 180;
}

function median(nums) {
  if (nums.length === 0) return NaN;
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function inSpecialGeoBox(iso2, lat, lng) {
  const box = SPECIAL_GEO_BOXES[iso2];
  if (!box) return false;
  if (lat < box.latMin || lat > box.latMax) return false;
  return box.lngRanges.some(([minL, maxL]) => lng >= minL && lng <= maxL);
}

function scanStrings(node, curPath, callback) {
  if (typeof node === "string") {
    callback(node, curPath);
  } else if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) {
      scanStrings(node[i], `${curPath}[${i}]`, callback);
    }
  } else if (node !== null && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      scanStrings(v, curPath ? `${curPath}.${k}` : k, callback);
    }
  }
}

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function auditSinglePlan(plan, manifestEntry, worldMap) {
  const slug = manifestEntry.slug;
  const defects = [];
  const advisories = [];

  // 1. Manifest metadata alignment
  if (plan.slug !== manifestEntry.slug) {
    defects.push(`slug mismatch: expected "${manifestEntry.slug}", got "${plan.slug}"`);
  }
  if (plan.countryIso2 !== manifestEntry.countryIso2) {
    defects.push(
      `countryIso2 mismatch: expected "${manifestEntry.countryIso2}", got "${plan.countryIso2}"`
    );
  }
  if (plan.countryIso2 === "KP") {
    defects.push(`FORBIDDEN countryIso2 "KP" detected!`);
  }
  if (plan.collection !== manifestEntry.collection) {
    defects.push(
      `collection mismatch: expected "${manifestEntry.collection}", got "${plan.collection}"`
    );
  }
  if (plan.countryNameZh !== manifestEntry.countryNameZh) {
    advisories.push(
      `countryNameZh differs from manifest: manifest="${manifestEntry.countryNameZh}", plan="${plan.countryNameZh}"`
    );
  }

  // 2. Official schema validation (0 errors AND 0 warnings)
  const valRes = validatePlan(plan, { expectedSlug: slug });
  for (const err of valRes.errors) {
    defects.push(`[schema-error] ${err}`);
  }
  for (const warn of valRes.warnings) {
    defects.push(`[schema-warning] ${warn}`);
  }

  // 3. KML export validation (7-day and 15-day)
  for (const daysCount of [7, 15]) {
    try {
      const kml = exportPlanToKml(plan, daysCount);
      if (typeof kml !== "string" || !kml.includes("<kml") || !kml.trim().endsWith("</kml>")) {
        defects.push(`[kml-${daysCount}] invalid KML root wrapper`);
      } else {
        const folderMatches = kml.match(/<Folder>/g) || [];
        if (folderMatches.length !== daysCount) {
          defects.push(
            `[kml-${daysCount}] expected ${daysCount} <Folder> tags, got ${folderMatches.length}`
          );
        }
        const placemarkMatches = kml.match(/<Placemark>/g) || [];
        if (placemarkMatches.length < daysCount * 5) {
          defects.push(
            `[kml-${daysCount}] suspiciously few <Placemark> tags (${placemarkMatches.length})`
          );
        }
      }
    } catch (err) {
      defects.push(`[kml-${daysCount}] threw exception: ${err?.message || String(err)}`);
    }
  }

  // 4. Anti-slop string scan
  scanStrings(plan, "", (str, loc) => {
    for (const pat of HARD_SLOP_PATTERNS) {
      if (pat.regex.test(str)) {
        const snippet = str.length > 80 ? `${str.slice(0, 80)}...` : str;
        defects.push(`[anti-slop:${pat.label}] at ${loc}: "${snippet}"`);
      }
    }
  });

  // 5. Deep structure & depth checks
  // 5a. stayZones (3..8 zones, >=5 hotels/zone, descending rating, <=2 fallbacks/zone)
  const zones = plan.stayZones && typeof plan.stayZones === "object" ? Object.entries(plan.stayZones) : [];
  if (zones.length < 3 || zones.length > 8) {
    defects.push(`[structure] stayZones count ${zones.length} outside 3..8`);
  }
  const allLats = [];
  const allLngs = [];
  const allNamedPoints = [];
  let totalHotels = 0;

  for (const [zKey, zone] of zones) {
    const hotels = Array.isArray(zone?.hotels) ? zone.hotels : [];
    totalHotels += hotels.length;
    if (hotels.length < 5) {
      defects.push(`[structure] stayZones.${zKey} has ${hotels.length} hotels (must be >= 5)`);
    }
    let fallbacks = 0;
    let prevRating = Infinity;
    for (let i = 0; i < hotels.length; i++) {
      const h = hotels[i];
      if (typeof h?.rating === "number") {
        if (h.rating > prevRating + 1e-9) {
          defects.push(`[structure] stayZones.${zKey}.hotels[${i}] not sorted descending by rating`);
        }
        prevRating = h.rating;
      }
      if (h?.isOverBudgetFallback === true) fallbacks++;
      if (typeof h?.lat === "number" && typeof h?.lng === "number") {
        if (Math.abs(h.lat) < 1e-6 && Math.abs(h.lng) < 1e-6) {
          defects.push(`[coords] stayZones.${zKey}.hotels[${i}] is at (0, 0)`);
        }
        allLats.push(h.lat);
        allLngs.push(h.lng);
        allNamedPoints.push({ label: `hotel:${zKey}/${h.id}`, lat: h.lat, lng: h.lng });
      }
    }
    if (fallbacks > 2) {
      defects.push(`[structure] stayZones.${zKey} has ${fallbacks} fallback hotels (max 2)`);
    }
  }

  // 5b. restaurants (>=25 unique, avgPriceRmb <= 100, orderingPlans["1".."4"].perPersonRmb <= 100)
  const restEntries =
    plan.restaurants && typeof plan.restaurants === "object"
      ? Object.entries(plan.restaurants)
      : [];
  if (restEntries.length < 25) {
    defects.push(`[structure] restaurants count ${restEntries.length} < 25`);
  }
  const seenRestNames = new Map();
  for (const [rKey, rest] of restEntries) {
    const normName = `${String(rest?.name || "").trim().toLowerCase()}|${String(
      rest?.cityZh || ""
    ).trim()}`;
    if (seenRestNames.has(normName)) {
      advisories.push(
        `[restaurants] duplicate name+city "${rest?.name}" (${rest?.cityZh}) across IDs "${seenRestNames.get(
          normName
        )}" and "${rKey}"`
      );
    } else {
      seenRestNames.set(normName, rKey);
    }
    if (!(typeof rest?.avgPriceRmb === "number" && rest.avgPriceRmb > 0 && rest.avgPriceRmb <= 100)) {
      defects.push(`[structure] restaurants.${rKey}.avgPriceRmb=${rest?.avgPriceRmb} must be in (0, 100]`);
    }
    for (const pKey of ["1", "2", "3", "4"]) {
      const op = rest?.orderingPlans?.[pKey];
      if (!op || !(typeof op.perPersonRmb === "number" && op.perPersonRmb > 0 && op.perPersonRmb <= 100)) {
        defects.push(
          `[structure] restaurants.${rKey}.orderingPlans["${pKey}"].perPersonRmb=${op?.perPersonRmb} invalid`
        );
      }
    }
    if (typeof rest?.lat === "number" && typeof rest?.lng === "number") {
      if (Math.abs(rest.lat) < 1e-6 && Math.abs(rest.lng) < 1e-6) {
        defects.push(`[coords] restaurants.${rKey} is at (0, 0)`);
      }
      allLats.push(rest.lat);
      allLngs.push(rest.lng);
      allNamedPoints.push({ label: `restaurant:${rKey}`, lat: rest.lat, lng: rest.lng });
    }
  }
  if (seenRestNames.size < 25) {
    defects.push(
      `[structure] unique restaurant (name+city) count is ${seenRestNames.size} (< 25 required)`
    );
  }

  // 5c. simOptions >= 4, wuhanDeparture.options >= 2, selfDriveGuide when isSelfDriveRecommended === true
  if (!Array.isArray(plan.simOptions) || plan.simOptions.length < 4) {
    defects.push(`[structure] simOptions length ${plan.simOptions?.length ?? 0} < 4`);
  }
  if (!Array.isArray(plan.wuhanDeparture?.options) || plan.wuhanDeparture.options.length < 2) {
    defects.push(
      `[structure] wuhanDeparture.options length ${plan.wuhanDeparture?.options?.length ?? 0} < 2`
    );
  }
  if (plan.isSelfDriveRecommended === true && (!plan.selfDriveGuide || typeof plan.selfDriveGuide !== "object")) {
    defects.push(`[structure] selfDriveGuide missing when isSelfDriveRecommended === true`);
  }

  // 5d. 15 days (1..7 core, 8..15 extension), >=7 hourlyBlocks/day, full transitGuide on transit blocks, >=2 distinct (lat,lng)/day
  const days = Array.isArray(plan.days) ? plan.days : [];
  if (days.length !== 15) {
    defects.push(`[structure] days length ${days.length} !== 15`);
  }
  let totalBlocks = 0;
  let totalTransitBlocks = 0;
  const titleDayFreq = new Map();

  for (let i = 0; i < days.length; i++) {
    const day = days[i];
    const dNum = i + 1;
    const expTier = dNum <= 7 ? "core" : "extension";
    if (day?.dayNumber !== dNum || day?.tier !== expTier) {
      defects.push(`[structure] day[${i}] has dayNumber=${day?.dayNumber}, tier=${day?.tier}`);
    }
    const blocks = Array.isArray(day?.hourlyBlocks) ? day.hourlyBlocks : [];
    totalBlocks += blocks.length;
    if (blocks.length < 7) {
      defects.push(`[structure] day ${dNum} has ${blocks.length} hourlyBlocks (< 7)`);
    }

    const distinctCoords = new Set();
    const seenTitlesToday = new Set();
    for (let bIdx = 0; bIdx < blocks.length; bIdx++) {
      const b = blocks[bIdx];
      if (typeof b?.lat === "number" && typeof b?.lng === "number") {
        if (Math.abs(b.lat) < 1e-6 && Math.abs(b.lng) < 1e-6) {
          defects.push(`[coords] day ${dNum} block[${bIdx}] ("${b.title}") is at (0, 0)`);
        }
        distinctCoords.add(`${b.lat.toFixed(4)},${b.lng.toFixed(4)}`);
        allLats.push(b.lat);
        allLngs.push(b.lng);
        allNamedPoints.push({
          kind: "block",
          dayNumber: dNum,
          blockIndex: bIdx,
          blockCount: blocks.length,
          label: `day${dNum}.block[${bIdx}](${b.title})`,
          lat: b.lat,
          lng: b.lng,
        });
      }
      if (b?.type === "transit") {
        totalTransitBlocks++;
        const tg = b.transitGuide;
        if (!tg || typeof tg !== "object") {
          defects.push(`[structure] day ${dNum} transit block[${bIdx}] missing transitGuide`);
        }
      }
      const normTitle = String(b?.title || "").trim();
      if (normTitle && !seenTitlesToday.has(normTitle)) {
        seenTitlesToday.add(normTitle);
        titleDayFreq.set(normTitle, (titleDayFreq.get(normTitle) || 0) + 1);
      }
    }
    if (distinctCoords.size < 2) {
      defects.push(
        `[coords] day ${dNum} has only ${distinctCoords.size} distinct (lat, lng) coordinate(s)`
      );
    }
  }

  for (const [bTitle, count] of titleDayFreq.entries()) {
    if (count > 5) {
      defects.push(`[anti-slop] block title "${bTitle}" repeated across ${count} days (> 5)`);
    }
  }

  // 6. Coordinate sanity vs world-countries.json centroid
  const worldCountry = worldMap.get(plan.countryIso2);
  let coordSummary = null;
  if (!worldCountry) {
    defects.push(`[coords] countryIso2 "${plan.countryIso2}" not found in world-countries.json`);
  } else if (allLats.length > 0) {
    const medLat = median(allLats);
    const medLng = circularMedianLng(allLngs, worldCountry.lng);
    const dLat = Math.abs(medLat - worldCountry.lat);
    const dLng = wrapLngDiff(medLng, worldCountry.lng);
    coordSummary = {
      medLat: Number(medLat.toFixed(4)),
      medLng: Number(medLng.toFixed(4)),
      countryLat: worldCountry.lat,
      countryLng: worldCountry.lng,
      dLat: Number(dLat.toFixed(2)),
      dLng: Number(dLng.toFixed(2)),
    };

    if (dLat > 25 || dLng > 35) {
      if (inSpecialGeoBox(plan.countryIso2, medLat, medLng)) {
        advisories.push(
          `[coords-wide-nation] ${plan.countryIso2} median (${coordSummary.medLat}, ${coordSummary.medLng}) vs centroid (${worldCountry.lat}, ${worldCountry.lng}) [dLat=${coordSummary.dLat}°, dLng=${coordSummary.dLng}°] — verified inside special geographic box`
        );
      } else {
        defects.push(
          `[coords-outlier] ${plan.countryIso2} median (${coordSummary.medLat}, ${coordSummary.medLng}) deviates from country centroid (${worldCountry.lat}, ${worldCountry.lng}) by dLat=${coordSummary.dLat}° (>25°) or dLng=${coordSummary.dLng}° (>35°)`
        );
      }
    }

    // Point-level outlier check (catches single sign-flip / swapped lat-lng points hidden by median)
    let returnVectorPoints = 0;
    for (const pt of allNamedPoints) {
      const pDLat = Math.abs(pt.lat - medLat);
      const pDLng = wrapLngDiff(pt.lng, medLng);
      if (pDLat > 25 || pDLng > 35) {
        if (inSpecialGeoBox(plan.countryIso2, pt.lat, pt.lng)) continue;
        // Allow Day 1 initial departure or Day 15 final international return/hub blocks
        const isEndpointTransit =
          pt.kind === "block" &&
          ((pt.dayNumber === 1 && pt.blockIndex <= 2) ||
            (pt.dayNumber === 15 && pt.blockIndex >= Math.max(3, pt.blockCount - 3)));
        if (isEndpointTransit) {
          returnVectorPoints++;
        } else {
          defects.push(
            `[coords-point-outlier] ${pt.label} at (${pt.lat}, ${pt.lng}) deviates from plan median (${coordSummary.medLat}, ${coordSummary.medLng}) by dLat=${pDLat.toFixed(2)}°, dLng=${pDLng.toFixed(2)}°`
          );
        }
      }
    }
    if (returnVectorPoints > 0) {
      advisories.push(
        `[day15-return-vector] ${returnVectorPoints} Day 1/15 international transit/WUH arrival block(s) use hub/Wuhan coordinates (renders long-haul flight vector in Day 15 KML)`
      );
    }
  }

  const effectiveOwner = resolveOwner(slug, manifestEntry.worker);

  return {
    slug,
    countryIso2: manifestEntry.countryIso2,
    countryNameZh: manifestEntry.countryNameZh,
    manifestWorker: manifestEntry.worker,
    effectiveOwner,
    pass: defects.length === 0,
    defects,
    advisories,
    stats: {
      stayZones: zones.length,
      hotels: totalHotels,
      restaurants: restEntries.length,
      days: days.length,
      hourlyBlocks: totalBlocks,
      transitBlocks: totalTransitBlocks,
    },
    coordSummary,
  };
}

function main() {
  const args = process.argv.slice(2);
  let jsonOut = false;
  let filterSlugs = null;
  let spotCheckPrefixes = null;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--json") {
      jsonOut = true;
    } else if (args[i] === "--slug") {
      filterSlugs = new Set(
        String(args[++i] || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
    } else if (args[i] === "--spot-check") {
      spotCheckPrefixes = String(args[++i] || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  const manifest = readJson(MANIFEST_PATH);
  const worldCountries = readJson(WORLD_PATH);
  const indexData = readJson(INDEX_PATH);

  const worldMap = new Map(worldCountries.map((c) => [c.iso2, c]));
  const curatedSlugs = new Set((indexData.plans || []).map((p) => p.slug));
  const manifestMap = new Map();
  const globalErrors = [];

  if (manifest.length !== 183) {
    globalErrors.push(`Expected 183 entries in target-manifest.json, found ${manifest.length}`);
  }
  for (const entry of manifest) {
    if (entry.countryIso2 === "KP" || entry.slug.startsWith("kp-")) {
      globalErrors.push(`KP found in target-manifest.json: ${entry.slug}`);
    }
    if (manifestMap.has(entry.slug)) {
      globalErrors.push(`Duplicate slug in target-manifest.json: ${entry.slug}`);
    }
    if (curatedSlugs.has(entry.slug)) {
      globalErrors.push(`Manifest slug overlaps with original 45 curated plans: ${entry.slug}`);
    }
    manifestMap.set(entry.slug, entry);
  }

  const diskFiles = fs
    .readdirSync(PLANS_DIR)
    .filter((f) => f.endsWith(".json") && f !== "index.json")
    .sort();
  const diskSlugs = new Set(diskFiles.map((f) => path.basename(f, ".json")));

  const straySlugs = [];
  for (const s of diskSlugs) {
    if (s.startsWith("kp-")) {
      globalErrors.push(`Forbidden KP plan file on disk: ${s}.json`);
    }
    if (!curatedSlugs.has(s) && !manifestMap.has(s)) {
      straySlugs.push(s);
      globalErrors.push(`Unexpected stray plan file on disk (not in 45 curated or 183 manifest): ${s}.json`);
    }
  }

  const presentManifestEntries = [];
  const missingManifestEntries = [];
  for (const entry of manifest) {
    if (diskSlugs.has(entry.slug)) {
      presentManifestEntries.push(entry);
    } else {
      missingManifestEntries.push({
        slug: entry.slug,
        countryIso2: entry.countryIso2,
        manifestWorker: entry.worker,
        effectiveOwner: resolveOwner(entry.slug, entry.worker),
      });
    }
  }

  const entriesToAudit = filterSlugs
    ? presentManifestEntries.filter((e) => filterSlugs.has(e.slug))
    : presentManifestEntries;

  const results = [];
  const totals = {
    auditedPlans: 0,
    passedPlans: 0,
    failedPlans: 0,
    days: 0,
    hourlyBlocks: 0,
    transitBlocks: 0,
    stayZones: 0,
    hotels: 0,
    restaurants: 0,
  };

  for (const entry of entriesToAudit) {
    const filePath = path.join(PLANS_DIR, `${entry.slug}.json`);
    let plan;
    try {
      plan = readJson(filePath);
    } catch (err) {
      results.push({
        slug: entry.slug,
        countryIso2: entry.countryIso2,
        countryNameZh: entry.countryNameZh,
        manifestWorker: entry.worker,
        effectiveOwner: REPLACEMENT_OWNER_BY_SLUG.get(entry.slug) || entry.worker,
        pass: false,
        defects: [`[json-parse] Failed to parse ${entry.slug}.json: ${err?.message || String(err)}`],
        advisories: [],
        stats: { stayZones: 0, hotels: 0, restaurants: 0, days: 0, hourlyBlocks: 0, transitBlocks: 0 },
        coordSummary: null,
      });
      totals.auditedPlans++;
      totals.failedPlans++;
      continue;
    }

    const res = auditSinglePlan(plan, entry, worldMap);
    results.push(res);
    totals.auditedPlans++;
    if (res.pass) totals.passedPlans++;
    else totals.failedPlans++;
    totals.days += res.stats.days;
    totals.hourlyBlocks += res.stats.hourlyBlocks;
    totals.transitBlocks += res.stats.transitBlocks;
    totals.stayZones += res.stats.stayZones;
    totals.hotels += res.stats.hotels;
    totals.restaurants += res.stats.restaurants;
  }

  const missingByOwner = {};
  for (const m of missingManifestEntries) {
    if (!missingByOwner[m.effectiveOwner]) missingByOwner[m.effectiveOwner] = [];
    missingByOwner[m.effectiveOwner].push(m.slug);
  }

  const failedResults = results.filter((r) => !r.pass);
  const advisoryResults = results.filter((r) => r.advisories.length > 0);

  const report = {
    timestamp: new Date().toISOString(),
    inventory: {
      curatedOriginalCount: curatedSlugs.size,
      manifestTargetCount: manifest.length,
      totalDiskPlanFiles: diskFiles.length,
      presentManifestCount: presentManifestEntries.length,
      missingManifestCount: missingManifestEntries.length,
      straySlugs,
      missingByOwner,
    },
    globalErrors,
    totals,
    failedPlans: failedResults,
    advisories: advisoryResults.map((r) => ({
      slug: r.slug,
      effectiveOwner: r.effectiveOwner,
      advisories: r.advisories,
    })),
  };

  if (jsonOut) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log("=== WUHAN GLOBAL ATLAS — CARBON-AUDITOR REPORT ===");
    console.log(
      `Inventory: ${presentManifestEntries.length}/${manifest.length} manifest plans on disk (+ ${curatedSlugs.size} curated = ${diskFiles.length} total files; missing: ${missingManifestEntries.length})`
    );
    if (Object.keys(missingByOwner).length > 0) {
      console.log("Missing by replacement/active worker:");
      for (const [owner, slugs] of Object.entries(missingByOwner)) {
        console.log(`  - ${owner} (${slugs.length}): ${slugs.join(", ")}`);
      }
    }
    if (globalErrors.length > 0) {
      console.log(`\nGLOBAL ERRORS (${globalErrors.length}):`);
      for (const ge of globalErrors) console.log(`  [GLOBAL-ERR] ${ge}`);
    }
    console.log(
      `\nAudited: ${totals.auditedPlans} | PASSED: ${totals.passedPlans} | FAILED: ${totals.failedPlans}`
    );
    console.log(
      `Aggregate Stats (${totals.auditedPlans} plans): ${totals.days} days | ${totals.hourlyBlocks} blocks (${totals.transitBlocks} transit) | ${totals.stayZones} stayZones | ${totals.hotels} hotels | ${totals.restaurants} restaurants`
    );

    if (failedResults.length > 0) {
      console.log(`\nFAILED PLANS (${failedResults.length}):`);
      for (const f of failedResults) {
        console.log(`  [FAIL] ${f.slug} (${f.countryIso2}, owner: @${f.effectiveOwner}):`);
        for (const d of f.defects) {
          console.log(`    - ${d}`);
        }
      }
    } else {
      console.log("\nZERO DEFECTS across all audited plans!");
    }

    if (advisoryResults.length > 0) {
      console.log(`\nADVISORIES (${advisoryResults.length} plan(s)):`);
      for (const a of advisoryResults) {
        for (const note of a.advisories) {
          console.log(`  [NOTE] ${a.slug} (@${a.effectiveOwner}): ${note}`);
        }
      }
    }

    if (spotCheckPrefixes && spotCheckPrefixes.length > 0) {
      console.log(`\n=== CONTENT SPOT-CHECK DIGEST (${spotCheckPrefixes.join(", ")}) ===`);
      for (const pref of spotCheckPrefixes) {
        const matched = presentManifestEntries.filter(
          (e) => e.slug === pref || e.slug.startsWith(pref)
        );
        if (matched.length === 0) {
          console.log(`\n[SPOT-CHECK MISSING] No present plan matching "${pref}"`);
          continue;
        }
        for (const entry of matched) {
          const p = readJson(path.join(PLANS_DIR, `${entry.slug}.json`));
          const z0 = Object.values(p.stayZones)[0];
          const h0 = z0.hotels[0];
          const rList = Object.values(p.restaurants);
          const r0 = rList[0];
          const rMid = rList[Math.floor(rList.length / 2)];
          const d2 = p.days[1];
          const d10 = p.days[9];
          const tb = p.days.flatMap((d) => d.hourlyBlocks).find((b) => b.type === "transit");
          console.log(
            `\n--- ${p.slug} (${p.countryIso2} ${p.countryNameZh} | ${p.collection} | selfDrive=${p.isSelfDriveRecommended} | ${p.currency.code}=${p.currency.rmbRate}) ---`
          );
          console.log(`  Title: ${p.title}`);
          console.log(`  WuhanDep[0]: ${p.wuhanDeparture.options[0].mode} -> ${p.wuhanDeparture.options[0].route} (¥${p.wuhanDeparture.options[0].roundTripRmb})`);
          console.log(`  Visa: ${p.foreignerRestrictions.visaPolicy}`);
          console.log(`  Safety[0]: ${p.foreignerRestrictions.permitsAndSafetyTips[0]}`);
          if (p.isSelfDriveRecommended && p.selfDriveGuide) {
            console.log(
              `  SelfDrive: hub=${p.selfDriveGuide.hubCity}, vehicle=${p.selfDriveGuide.recommendedVehicle}, km=${p.selfDriveGuide.totalDrivingKm}`
            );
          }
          console.log(
            `  SIMs: ${p.simOptions.map((s) => `${s.provider}(¥${s.priceRmb})`).join(" | ")}`
          );
          console.log(
            `  TopHotel (${z0.cityZh}): ${h0.name} [${h0.localName}] ¥${h0.minPriceRmb}-${h0.maxPriceRmb} (${h0.roomType}, ★${h0.rating}, fallback=${h0.isOverBudgetFallback})`
          );
          console.log(
            `  Rest[0] (${r0.cityZh}): ${r0.name} [${r0.localName}] avg=¥${r0.avgPriceRmb} | P1=¥${r0.orderingPlans["1"].perPersonRmb} (${r0.orderingPlans["1"].dishes.map((d) => `${d.nameZh}/${d.localName} ¥${d.priceRmb}`).join("; ")})`
          );
          console.log(
            `  Rest[mid] (${rMid.cityZh}): ${rMid.name} [${rMid.localName}] avg=¥${rMid.avgPriceRmb} | P2=¥${rMid.orderingPlans["2"].perPersonRmb}/pp (${rMid.orderingPlans["2"].dishes.map((d) => d.localName).join(", ")})`
          );
          console.log(
            `  Day2 (${d2.cityZh}): ${d2.title} -> ${d2.hourlyBlocks.slice(0, 4).map((b) => `${b.timeRange} ${b.title}(${b.lat},${b.lng})`).join(" | ")}`
          );
          console.log(
            `  Day10 (${d10.cityZh}): ${d10.title} -> ${d10.hourlyBlocks.slice(0, 4).map((b) => `${b.timeRange} ${b.title}(${b.lat},${b.lng})`).join(" | ")}`
          );
          if (tb) {
            console.log(
              `  SampleTransit: [${tb.transitGuide.mode}] ${tb.transitGuide.lineName} | ${tb.transitGuide.fareLocal} (¥${tb.transitGuide.fareRmb}) | ${tb.transitGuide.ticketingMethod.slice(0, 90)}`
            );
          }
        }
      }
    }
  }

  if (globalErrors.length > 0 || failedResults.length > 0) {
    process.exit(1);
  }
}

main();
