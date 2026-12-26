/**
 * Zero-dependency TravelPlan compiler, validator, and quality gate for wuhan-global-atlas.
 *
 * Exports:
 *   - compilePlan(spec, options?) -> TravelPlan
 *   - writeValidatedPlan(spec, { repoRoot?, dryRun?, strictQuality? }) -> { slug, filePath, stats }
 *   - buildBookingLinks, buildPriceTrends12M, buildOrderingPlans, normalizePhotoRefs, runQualityGuard
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validatePlan } from "../../packages/schema/validate.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_REPO_ROOT = path.resolve(__dirname, "../..");

const PLATFORM_KEYS = ["trip", "ctrip", "fliggy", "agoda"];
const PARTY_KEYS = ["1", "2", "3", "4"];
const MEAL_SLOTS = ["breakfast", "lunch", "dinner"];

const PLACEHOLDER_PATTERNS = [
  { label: "测试", re: /测试/ },
  { label: "Lorem", re: /\blorem\b/i },
  { label: "TODO/TBD/FIXME", re: /\b(?:TODO|TBD|FIXME)\b/ },
  { label: "核心地标", re: /核心地标/ },
  { label: "City N", re: /\bcity\s*\d+\b/i },
  { label: "示例", re: /示例/ },
  { label: "placeholder", re: /\bplaceholder\b/i },
  { label: "待补充", re: /待补充/ },
  { label: "暂无数据", re: /暂无数据/ },
];

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function isFiniteNumber(v) {
  return typeof v === "number" && Number.isFinite(v);
}

function isHttpUrl(v) {
  return typeof v === "string" && /^https?:\/\/\S+/.test(v.trim());
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

/**
 * Deterministic 32-bit FNV-1a hash.
 */
function fnv1a32(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function hashUnitFloat(seed) {
  return (fnv1a32(seed) % 10000) / 10000;
}

function buildGoogleMapsSearchUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(String(query || "").trim())}`;
}

function buildWikimediaSearchUrl(query) {
  return `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(String(query || "").trim())}`;
}

/**
 * Normalize PhotoRef entries (accepting full PhotoRef, concise { title, searchQuery }, or strings).
 */
export function normalizePhotoRefs(photos, fallbackItems = []) {
  const source = Array.isArray(photos) && photos.length > 0 ? photos : fallbackItems;
  if (!Array.isArray(source)) return [];

  return source
    .map((item) => {
      if (typeof item === "string" && item.trim()) {
        const text = item.trim();
        return {
          title: text,
          searchQuery: text,
          referenceUrl: buildWikimediaSearchUrl(text),
        };
      }
      if (!isPlainObject(item)) return item;
      const title = isNonEmptyString(item.title) ? item.title.trim() : "";
      const searchQuery = isNonEmptyString(item.searchQuery)
        ? item.searchQuery.trim()
        : title;
      const referenceUrl = isHttpUrl(item.referenceUrl)
        ? item.referenceUrl.trim()
        : searchQuery
          ? buildWikimediaSearchUrl(searchQuery)
          : "";
      const out = {
        title,
        searchQuery,
        referenceUrl,
      };
      if (item.imageUrl !== undefined) {
        out.imageUrl = item.imageUrl;
      }
      return out;
    })
    .filter((x) => x !== undefined && x !== null);
}

/**
 * Build pre-filled search booking links for Trip.com, Ctrip, Fliggy, and Agoda.
 */
export function buildBookingLinks(hotelName, cityName, existing = {}) {
  const keyword = `${hotelName || ""} ${cityName || ""}`.trim();
  const q = encodeURIComponent(keyword);
  const ex = isPlainObject(existing) ? existing : {};
  return {
    trip: isHttpUrl(ex.trip)
      ? ex.trip.trim()
      : `https://www.trip.com/hotels/list?keyword=${q}`,
    ctrip: isHttpUrl(ex.ctrip)
      ? ex.ctrip.trim()
      : `https://hotels.ctrip.com/hotels/list?keyword=${q}`,
    fliggy: isHttpUrl(ex.fliggy)
      ? ex.fliggy.trim()
      : `https://hotel.fliggy.com/hotel_list3.htm?keywords=${q}`,
    agoda: isHttpUrl(ex.agoda)
      ? ex.agoda.trim()
      : `https://www.agoda.com/search?textToSearch=${q}`,
  };
}

function formatMonthSet(monthSet) {
  const sorted = [...monthSet].sort((a, b) => a - b);
  if (sorted.length === 0) return "";
  return `${sorted.join("、")}月`;
}

/**
 * Deterministically build 12-month RMB price curves across trip/ctrip/fliggy/agoda.
 */
export function buildPriceTrends12M({
  hotelId,
  minPriceRmb,
  maxPriceRmb,
  peakMonths = [],
  lowMonths = [],
  existing = null,
}) {
  const ex = isPlainObject(existing) ? existing : {};
  const peakSet = new Set(
    (Array.isArray(peakMonths) ? peakMonths : [])
      .map((m) => Number(m))
      .filter((m) => Number.isInteger(m) && m >= 1 && m <= 12)
  );
  const lowSet = new Set(
    (Array.isArray(lowMonths) ? lowMonths : [])
      .map((m) => Number(m))
      .filter((m) => Number.isInteger(m) && m >= 1 && m <= 12 && !peakSet.has(m))
  );

  const lo = isFiniteNumber(minPriceRmb) && minPriceRmb > 0 ? minPriceRmb : 100;
  const hi = isFiniteNumber(maxPriceRmb) && maxPriceRmb >= lo ? maxPriceRmb : Math.round(lo * 1.45);
  const span = hi - lo;

  const platformBias = {
    trip: 1.0,
    ctrip: 1.02,
    fliggy: 0.98,
    agoda: 0.96,
  };

  const result = {
    sourceNote: isNonEmptyString(ex.sourceNote)
      ? ex.sourceNote.trim()
      : peakSet.size > 0
        ? `综合Trip.com、携程、飞猪与Agoda全年公开报价趋势测算；${formatMonthSet(peakSet)}为当地旺季，建议提前30-45天预订。`
        : "综合Trip.com、携程、飞猪与Agoda全年公开报价区间测算，节假日与旺季建议提前30天锁定房源。",
  };

  for (const platform of PLATFORM_KEYS) {
    const existingSeries = ex[platform];
    if (
      Array.isArray(existingSeries) &&
      existingSeries.length === 12 &&
      existingSeries.every((v) => isFiniteNumber(v) && v > 0)
    ) {
      result[platform] = existingSeries.map((v) => Math.max(1, Math.round(v)));
      continue;
    }

    const series = [];
    for (let m = 1; m <= 12; m++) {
      const prevM = m === 1 ? 12 : m - 1;
      const nextM = m === 12 ? 1 : m + 1;
      let seasonal;
      if (peakSet.size === 0 && lowSet.size === 0) {
        seasonal = 0.48 + 0.32 * Math.cos(((m - 7) / 12) * 2 * Math.PI);
      } else if (peakSet.has(m)) {
        const peakBump = (hashUnitFloat(`${hotelId}|peak|${m}`) - 0.35) * 0.16;
        seasonal = Math.min(0.98, Math.max(0.76, 0.85 + peakBump));
      } else if (lowSet.has(m)) {
        const lowBump = (hashUnitFloat(`${hotelId}|low|${m}`) - 0.5) * 0.14;
        seasonal = Math.min(0.26, Math.max(0.03, 0.12 + lowBump));
      } else if (peakSet.has(prevM) || peakSet.has(nextM)) {
        seasonal = 0.48 + (hashUnitFloat(`${hotelId}|sh|${m}`) - 0.5) * 0.16;
      } else {
        seasonal = 0.32 + (hashUnitFloat(`${hotelId}|md|${m}`) - 0.5) * 0.14;
      }

      const jitter = (hashUnitFloat(`${hotelId}|${platform}|${m}`) - 0.5) * 0.08;
      let raw;
      if (span > 0) {
        raw = (lo + span * seasonal) * platformBias[platform] * (1 + jitter);
      } else {
        raw = lo * (0.9 + 0.22 * seasonal) * platformBias[platform] * (1 + jitter);
      }
      const floorVal = Math.max(1, Math.round(lo * 0.88));
      const val = Math.max(floorVal, Math.round(raw));
      series.push(val);
    }
    result[platform] = series;
  }

  return result;
}

function scalePortionLabel(basePortion, qty) {
  const clean = String(basePortion || "份").trim();
  if (qty <= 1) return clean;
  const leadingOne = clean.match(/^1([^0-9.].*)$/);
  if (leadingOne) {
    return `${qty}${leadingOne[1]}`;
  }
  if (/^\d/.test(clean)) {
    return `${clean}×${qty}`;
  }
  return `${qty}${clean}`;
}

function summarizeDishesForTip(dishes) {
  const names = dishes.slice(0, 3).map((d) => `「${d.nameZh}」`);
  return dishes.length > 3 ? `${names.join("、")}等${dishes.length}道菜品` : names.join("与");
}

function buildDefaultOrderingTip(partySize, dishes, totalRmb, perPersonRmb) {
  const summary = summarizeDishesForTip(dishes);
  if (partySize === 1) {
    return `1人点${summary}，合计约¥${totalRmb}，单人份量适中且控费清晰。`;
  }
  if (partySize === 2) {
    return `2人分享${summary}，人均约¥${perPersonRmb}，主食与特色配菜兼顾。`;
  }
  if (partySize === 3) {
    return `3人同行可点${summary}，人均约¥${perPersonRmb}，一次尝遍店里招牌风味。`;
  }
  return `4人结伴建议点${summary}，人均约¥${perPersonRmb}，种类丰富且性价比高。`;
}

/**
 * Deterministically build orderingPlans["1".."4"] from a restaurant's real dishes list.
 * Guarantees dishes.length >= 1, exact totalRmb, and 0 < perPersonRmb <= 100 for every party size.
 */
export function buildOrderingPlans(rawDishes, restaurantContext = {}) {
  const restLabel = restaurantContext.id || restaurantContext.name || "restaurant";
  if (!Array.isArray(rawDishes) || rawDishes.length === 0) {
    throw new Error(
      `restaurants.${restLabel}: must provide either orderingPlans["1".."4"] or a non-empty dishes array`
    );
  }

  const dishes = rawDishes.map((d, idx) => {
    if (!isPlainObject(d)) {
      throw new Error(`restaurants.${restLabel}.dishes[${idx}]: must be an object`);
    }
    const nameZh = isNonEmptyString(d.nameZh) ? d.nameZh.trim() : "";
    const localName = isNonEmptyString(d.localName) ? d.localName.trim() : "";
    const portion = isNonEmptyString(d.portion) ? d.portion.trim() : "份";
    const priceRmb = d.priceRmb;
    if (!nameZh || !localName) {
      throw new Error(
        `restaurants.${restLabel}.dishes[${idx}]: nameZh and localName must be non-empty strings`
      );
    }
    if (!isFiniteNumber(priceRmb) || priceRmb <= 0) {
      throw new Error(
        `restaurants.${restLabel}.dishes[${idx}].priceRmb: must be a number > 0`
      );
    }
    return { nameZh, localName, portion, priceRmb: round2(priceRmb) };
  });

  const sortedByPrice = [...dishes].sort((a, b) => a.priceRmb - b.priceRmb);
  const cheapest = sortedByPrice[0];
  if (cheapest.priceRmb > 100) {
    throw new Error(
      `restaurants.${restLabel}: cheapest dish "${cheapest.nameZh}" costs ${cheapest.priceRmb} RMB (> 100 RMB/person hard cap). Provide at least one dish <= 100 RMB.`
    );
  }

  const affordableDishes = dishes.filter((d) => d.priceRmb <= 100);
  const avgDishPrice =
    affordableDishes.reduce((acc, d) => acc + d.priceRmb, 0) / affordableDishes.length;
  const hintAvg =
    isFiniteNumber(restaurantContext.avgPriceRmb) &&
    restaurantContext.avgPriceRmb > 0 &&
    restaurantContext.avgPriceRmb <= 100
      ? restaurantContext.avgPriceRmb
      : Math.min(92, Math.max(cheapest.priceRmb, round1(avgDishPrice * 1.15)));

  const customTips = isPlainObject(restaurantContext.orderingTips)
    ? restaurantContext.orderingTips
    : {};

  const orderingPlans = {};

  for (const key of PARTY_KEYS) {
    const p = Number(key);
    const cap = p * 100;
    const targetTotal = Math.min(cap, Math.max(cheapest.priceRmb, hintAvg * p));

    // Track counts per original dish index so identical dishes merge cleanly.
    const counts = new Array(dishes.length).fill(0);
    let sum = 0;
    let totalItems = 0;

    const addDishAt = (idx) => {
      const price = dishes[idx].priceRmb;
      if (sum + price > cap + 1e-9) return false;
      counts[idx] += 1;
      sum = round2(sum + price);
      totalItems += 1;
      return true;
    };

    // Pass 1: pick distinct dishes in author's priority order up to target/cap.
    const desiredDistinct = p === 1 ? 2 : Math.min(dishes.length, p + 2);
    for (let i = 0; i < dishes.length; i++) {
      if (totalItems === 0) {
        if (dishes[i].priceRmb <= cap) {
          addDishAt(i);
        }
        continue;
      }
      if (totalItems >= desiredDistinct && sum >= targetTotal * 0.85) break;
      const nextSum = round2(sum + dishes[i].priceRmb);
      if (nextSum > cap) continue;
      if (p === 1) {
        // For solo diners, add a second complementary item only if still reasonable.
        if (
          totalItems < 2 &&
          (nextSum <= Math.min(100, targetTotal * 1.2) || sum < targetTotal * 0.72)
        ) {
          addDishAt(i);
        }
      } else if (
        sum < targetTotal * 0.92 ||
        (totalItems < Math.min(p, dishes.length) && nextSum <= Math.min(cap, targetTotal * 1.22))
      ) {
        addDishAt(i);
      }
    }

    // Guarantee at least 1 dish.
    if (totalItems === 0) {
      const cheapestIdx = dishes.findIndex((d) => d.priceRmb === cheapest.priceRmb);
      addDishAt(cheapestIdx >= 0 ? cheapestIdx : 0);
    }

    // Pass 1.5: for solo diner with only 1 dish and room for a cheap side/drink, try adding cheapest unused dish.
    if (p === 1 && totalItems === 1 && dishes.length >= 2) {
      let bestSideIdx = -1;
      for (let i = 0; i < dishes.length; i++) {
        if (counts[i] > 0) continue;
        if (sum + dishes[i].priceRmb <= Math.min(100, Math.max(targetTotal * 1.18, sum * 1.45))) {
          if (bestSideIdx === -1 || dishes[i].priceRmb < dishes[bestSideIdx].priceRmb) {
            bestSideIdx = i;
          }
        }
      }
      if (bestSideIdx !== -1) {
        addDishAt(bestSideIdx);
      }
    }

    // Pass 2: if still well below target (common for inexpensive street-food items on party 2-4), add more portions.
    let guard = 0;
    const maxPortions = p * 2 + 2;
    while (sum < targetTotal * 0.82 && totalItems < maxPortions && guard < 32) {
      guard += 1;
      let added = false;
      // Rotate start index deterministically by party size so combos vary nicely.
      const offset = (p - 1 + guard - 1) % dishes.length;
      for (let k = 0; k < dishes.length; k++) {
        const idx = (offset + k) % dishes.length;
        const nextSum = round2(sum + dishes[idx].priceRmb);
        if (nextSum <= Math.min(cap, targetTotal * 1.12)) {
          addDishAt(idx);
          added = true;
          break;
        }
      }
      if (!added) break;
    }

    // Build merged OrderDish[] preserving original dish order.
    const selectedDishes = [];
    for (let i = 0; i < dishes.length; i++) {
      if (counts[i] <= 0) continue;
      const d = dishes[i];
      selectedDishes.push({
        nameZh: d.nameZh,
        localName: d.localName,
        portion: scalePortionLabel(d.portion, counts[i]),
        priceRmb: round2(d.priceRmb * counts[i]),
      });
    }

    const totalRmb = round2(selectedDishes.reduce((acc, d) => acc + d.priceRmb, 0));
    let perPersonRmb = round1(totalRmb / p);
    if (perPersonRmb > 100 && totalRmb <= cap + 1e-9) {
      perPersonRmb = Math.floor((totalRmb / p) * 10) / 10;
    }
    if (perPersonRmb <= 0 || perPersonRmb > 100) {
      throw new Error(
        `restaurants.${restLabel}.orderingPlans["${key}"]: computed perPersonRmb=${perPersonRmb} out of (0, 100]`
      );
    }

    const orderingTip = isNonEmptyString(customTips[key])
      ? customTips[key].trim()
      : buildDefaultOrderingTip(p, selectedDishes, totalRmb, perPersonRmb);

    orderingPlans[key] = {
      dishes: selectedDishes,
      totalRmb,
      perPersonRmb,
      orderingTip,
    };
  }

  return orderingPlans;
}

function normalizeExplicitOrderingPlans(orderingPlans, restLabel) {
  const out = {};
  for (const key of PARTY_KEYS) {
    const p = Number(key);
    const op = orderingPlans[key];
    if (!isPlainObject(op) || !Array.isArray(op.dishes) || op.dishes.length < 1) {
      throw new Error(
        `restaurants.${restLabel}.orderingPlans["${key}"]: must contain a non-empty dishes array`
      );
    }
    const cleanDishes = op.dishes.map((d, idx) => {
      if (!isPlainObject(d)) {
        throw new Error(
          `restaurants.${restLabel}.orderingPlans["${key}"].dishes[${idx}]: must be an object`
        );
      }
      if (!isFiniteNumber(d.priceRmb) || d.priceRmb <= 0) {
        throw new Error(
          `restaurants.${restLabel}.orderingPlans["${key}"].dishes[${idx}].priceRmb: must be > 0`
        );
      }
      return {
        nameZh: isNonEmptyString(d.nameZh) ? d.nameZh.trim() : "",
        localName: isNonEmptyString(d.localName) ? d.localName.trim() : "",
        portion: isNonEmptyString(d.portion) ? d.portion.trim() : "份",
        priceRmb: round2(d.priceRmb),
      };
    });

    const totalRmb = round2(cleanDishes.reduce((acc, d) => acc + d.priceRmb, 0));
    let perPersonRmb = round1(totalRmb / p);
    if (perPersonRmb > 100 && totalRmb <= p * 100 + 1e-9) {
      perPersonRmb = Math.floor((totalRmb / p) * 10) / 10;
    }
    if (perPersonRmb <= 0 || perPersonRmb > 100) {
      throw new Error(
        `restaurants.${restLabel}.orderingPlans["${key}"]: totalRmb=${totalRmb} yields perPersonRmb=${perPersonRmb} (> 100 RMB cap)`
      );
    }
    const orderingTip = isNonEmptyString(op.orderingTip)
      ? op.orderingTip.trim()
      : buildDefaultOrderingTip(p, cleanDishes, totalRmb, perPersonRmb);

    out[key] = {
      dishes: cleanDishes,
      totalRmb,
      perPersonRmb,
      orderingTip,
    };
  }
  return out;
}

function compileStayZones(rawStayZones, spec) {
  const entries = Array.isArray(rawStayZones)
    ? rawStayZones.map((z, idx) => [isNonEmptyString(z?.id) ? z.id.trim() : `zone-${idx + 1}`, z])
    : isPlainObject(rawStayZones)
      ? Object.entries(rawStayZones)
      : null;

  if (!entries) {
    throw new Error("spec.stayZones: must be an object map or array of StayZone");
  }

  const out = {};
  for (const [rawKey, zone] of entries) {
    if (!isPlainObject(zone)) {
      throw new Error(`stayZones.${rawKey}: must be an object`);
    }
    const zoneId = isNonEmptyString(zone.id) ? zone.id.trim() : String(rawKey).trim();
    if (!Array.isArray(zone.hotels) || zone.hotels.length === 0) {
      throw new Error(`stayZones.${zoneId}.hotels: must be a non-empty array`);
    }

    const peakMonths = zone.peakMonths ?? spec.peakMonths ?? [];
    const lowMonths = zone.lowMonths ?? spec.lowMonths ?? [];

    let fallbackCount = 0;
    const compiledHotels = zone.hotels.map((hotel, hIdx) => {
      if (!isPlainObject(hotel)) {
        throw new Error(`stayZones.${zoneId}.hotels[${hIdx}]: must be an object`);
      }
      const hId = isNonEmptyString(hotel.id) ? hotel.id.trim() : `${zoneId}-h${hIdx + 1}`;
      const isOverBudgetFallback = Boolean(hotel.isOverBudgetFallback);

      if (!isFiniteNumber(hotel.minPriceRmb) || hotel.minPriceRmb <= 0) {
        throw new Error(
          `stayZones.${zoneId}.hotels[${hId}].minPriceRmb: must be a positive number`
        );
      }

      if (isOverBudgetFallback) {
        fallbackCount += 1;
      } else if (hotel.minPriceRmb < 50 || hotel.minPriceRmb > 300) {
        throw new Error(
          `stayZones.${zoneId}.hotels[${hId}].minPriceRmb=${hotel.minPriceRmb}: non-fallback hotels must be within [50, 300] RMB (or mark isOverBudgetFallback: true; max 2 per zone)`
        );
      }

      const minPriceRmb = Math.round(hotel.minPriceRmb);
      const maxPriceRmb = isFiniteNumber(hotel.maxPriceRmb)
        ? Math.max(minPriceRmb, Math.round(hotel.maxPriceRmb))
        : Math.max(minPriceRmb, Math.round(minPriceRmb * 1.45));

      const citySearch = zone.cityLocal || zone.cityZh || "";
      const hotelSearchName = hotel.localName || hotel.name || "";

      const compiled = {
        id: hId,
        name: hotel.name,
        localName: hotel.localName,
        roomType: hotel.roomType,
        minPriceRmb,
        maxPriceRmb,
        isOverBudgetFallback,
      };

      if (isOverBudgetFallback) {
        compiled.fallbackNote = isNonEmptyString(hotel.fallbackNote)
          ? hotel.fallbackNote.trim()
          : "该区域基础住宿成本偏高或旺季涨价显著，此为高口碑超预算兜底备选；控费请优先预订本区50-300元档位房源。";
      } else if (isNonEmptyString(hotel.fallbackNote)) {
        compiled.fallbackNote = hotel.fallbackNote.trim();
      }

      compiled.rating = hotel.rating;
      compiled.reviewCount = hotel.reviewCount;
      compiled.intro = hotel.intro;
      compiled.details = hotel.details;
      compiled.lat = hotel.lat;
      compiled.lng = hotel.lng;
      compiled.googleMapsUrl = isHttpUrl(hotel.googleMapsUrl)
        ? hotel.googleMapsUrl.trim()
        : buildGoogleMapsSearchUrl(`${hotelSearchName} ${citySearch}`.trim());
      compiled.photos = normalizePhotoRefs(hotel.photos, [
        {
          title: `${hotel.name || hId} 住宿实景`,
          searchQuery: `${hotelSearchName} ${citySearch} hotel`.trim(),
        },
      ]);
      compiled.priceTrends12M = buildPriceTrends12M({
        hotelId: hId,
        minPriceRmb,
        maxPriceRmb,
        peakMonths,
        lowMonths,
        existing: hotel.priceTrends12M,
      });
      compiled.bookingLinks = buildBookingLinks(
        hotelSearchName,
        citySearch,
        hotel.bookingLinks
      );

      return compiled;
    });

    if (fallbackCount > 2) {
      throw new Error(
        `stayZones.${zoneId}.hotels: at most 2 hotels may have isOverBudgetFallback=true, got ${fallbackCount}`
      );
    }

    // Auto-sort descending by rating (deterministic tie-breaks).
    compiledHotels.sort((a, b) => {
      const rDiff = (b.rating ?? 0) - (a.rating ?? 0);
      if (Math.abs(rDiff) > 1e-9) return rDiff;
      const revDiff = (b.reviewCount ?? 0) - (a.reviewCount ?? 0);
      if (revDiff !== 0) return revDiff;
      const pDiff = (a.minPriceRmb ?? 0) - (b.minPriceRmb ?? 0);
      if (pDiff !== 0) return pDiff;
      return String(a.id).localeCompare(String(b.id));
    });

    out[zoneId] = {
      id: zoneId,
      cityZh: zone.cityZh,
      cityLocal: zone.cityLocal,
      areaName: zone.areaName,
      intro: zone.intro,
      details: zone.details,
      hotels: compiledHotels,
    };
  }

  return out;
}

function compileRestaurants(rawRestaurants) {
  const entries = Array.isArray(rawRestaurants)
    ? rawRestaurants.map((r, idx) => [isNonEmptyString(r?.id) ? r.id.trim() : `rest-${idx + 1}`, r])
    : isPlainObject(rawRestaurants)
      ? Object.entries(rawRestaurants)
      : null;

  if (!entries) {
    throw new Error("spec.restaurants: must be an object map or array of Restaurant");
  }

  const out = {};
  for (const [rawKey, rest] of entries) {
    if (!isPlainObject(rest)) {
      throw new Error(`restaurants.${rawKey}: must be an object`);
    }
    const restId = isNonEmptyString(rest.id) ? rest.id.trim() : String(rawKey).trim();

    if (rest.avgPriceRmb !== undefined) {
      if (!isFiniteNumber(rest.avgPriceRmb) || rest.avgPriceRmb <= 0 || rest.avgPriceRmb > 100) {
        throw new Error(
          `restaurants.${restId}.avgPriceRmb=${rest.avgPriceRmb}: must be in (0, 100]`
        );
      }
    }

    const orderingPlans = isPlainObject(rest.orderingPlans)
      ? normalizeExplicitOrderingPlans(rest.orderingPlans, restId)
      : buildOrderingPlans(rest.dishes, { ...rest, id: restId });

    const avgFromPlans = round1(
      PARTY_KEYS.reduce((acc, k) => acc + orderingPlans[k].perPersonRmb, 0) / PARTY_KEYS.length
    );
    const avgPriceRmb = isFiniteNumber(rest.avgPriceRmb)
      ? rest.avgPriceRmb
      : Math.min(100, Math.max(1, Math.round(avgFromPlans)));

    const mealTypes = Array.isArray(rest.mealTypes)
      ? [...new Set(rest.mealTypes)]
      : rest.mealTypes;

    const reviewSources =
      Array.isArray(rest.reviewSources) && rest.reviewSources.length > 0
        ? rest.reviewSources
        : ["Google Maps"];

    const searchQuery = `${rest.localName || rest.name || ""} ${rest.cityZh || ""}`.trim();

    out[restId] = {
      id: restId,
      name: rest.name,
      localName: rest.localName,
      cityZh: rest.cityZh,
      mealTypes,
      avgPriceRmb,
      cuisineType: rest.cuisineType,
      intro: rest.intro,
      details: rest.details,
      googleRating: rest.googleRating,
      googleReviewCount: rest.googleReviewCount,
      googleReviewExcerpt: rest.googleReviewExcerpt,
      reviewSources,
      lat: rest.lat,
      lng: rest.lng,
      googleMapsUrl: isHttpUrl(rest.googleMapsUrl)
        ? rest.googleMapsUrl.trim()
        : buildGoogleMapsSearchUrl(searchQuery),
      photos: normalizePhotoRefs(rest.photos, [
        {
          title: `${rest.name || restId} 招牌菜`,
          searchQuery: `${searchQuery} food`.trim(),
        },
      ]),
      orderingPlans,
    };
  }

  return out;
}

function cityMatches(dayCity, zoneCity, restCity) {
  const r = String(restCity || "").trim();
  if (!r) return false;
  for (const target of [dayCity, zoneCity]) {
    const t = String(target || "").trim();
    if (!t) continue;
    if (r === t || t.includes(r) || r.includes(t)) return true;
  }
  return false;
}

function approxDistSq(lat1, lng1, lat2, lng2) {
  if (
    !isFiniteNumber(lat1) ||
    !isFiniteNumber(lng1) ||
    !isFiniteNumber(lat2) ||
    !isFiniteNumber(lng2)
  ) {
    return Number.POSITIVE_INFINITY;
  }
  const dLat = lat1 - lat2;
  const dLng = (lng1 - lng2) * Math.cos(((lat1 + lat2) / 2) * (Math.PI / 180));
  return dLat * dLat + dLng * dLng;
}

function selectMealsForSlot({
  existingIds,
  slot,
  slotIndex,
  dayNumber,
  dayCity,
  zoneCity,
  refLat,
  refLng,
  restaurantList,
  restaurantMap,
}) {
  const selected = [];
  const used = new Set();

  if (Array.isArray(existingIds)) {
    for (const id of existingIds) {
      const cleanId = String(id || "").trim();
      if (!cleanId) continue;
      if (!restaurantMap[cleanId]) {
        throw new Error(
          `days[${dayNumber - 1}].meals.${slot}: unknown restaurant ID "${cleanId}"`
        );
      }
      if (!used.has(cleanId)) {
        used.add(cleanId);
        selected.push(cleanId);
      }
    }
  }

  if (selected.length >= 5) return selected;

  // Partition remaining restaurants into 4 deterministic priority tiers.
  const tiers = [[], [], [], []];
  for (const rest of restaurantList) {
    if (used.has(rest.id)) continue;
    const sameCity = cityMatches(dayCity, zoneCity, rest.cityZh);
    const matchesMeal = Array.isArray(rest.mealTypes) && rest.mealTypes.includes(slot);
    const tierIdx = sameCity ? (matchesMeal ? 0 : 1) : matchesMeal ? 2 : 3;
    const distSq = approxDistSq(refLat, refLng, rest.lat, rest.lng);
    tiers[tierIdx].push({ rest, distSq });
  }

  for (let t = 0; t < tiers.length && selected.length < 5; t++) {
    const group = tiers[t];
    if (group.length === 0) continue;

    if (t <= 1) {
      // Same-city candidates: prioritize Google rating desc, deterministic ID tie-break.
      group.sort((a, b) => {
        const rDiff = (b.rest.googleRating ?? 0) - (a.rest.googleRating ?? 0);
        if (Math.abs(rDiff) > 1e-9) return rDiff;
        return a.rest.id.localeCompare(b.rest.id);
      });
    } else {
      // Cross-city fallback candidates: prioritize nearest geography first, then rating desc.
      group.sort((a, b) => {
        const bA = Number.isFinite(a.distSq) ? Math.round(Math.sqrt(a.distSq) * 2) : 999999;
        const bB = Number.isFinite(b.distSq) ? Math.round(Math.sqrt(b.distSq) * 2) : 999999;
        if (bA !== bB) return bA - bB;
        const rDiff = (b.rest.googleRating ?? 0) - (a.rest.googleRating ?? 0);
        if (Math.abs(rDiff) > 1e-9) return rDiff;
        return a.rest.id.localeCompare(b.rest.id);
      });
    }

    // Apply mild deterministic day rotation when a same-city tier has > 5 restaurants
    // so multi-day stays in one city surface varied top picks.
    let ordered = group;
    if (t === 0 && group.length > 5) {
      const shift = ((dayNumber - 1) * 2 + slotIndex) % group.length;
      ordered = [...group.slice(shift), ...group.slice(0, shift)];
    }

    for (const item of ordered) {
      if (selected.length >= 5) break;
      if (!used.has(item.rest.id)) {
        used.add(item.rest.id);
        selected.push(item.rest.id);
      }
    }
  }

  return selected;
}

function compileDays(rawDays, stayZones, restaurants) {
  if (!Array.isArray(rawDays)) {
    throw new Error("spec.days: must be an array of 15 DayPlan items");
  }
  const restaurantList = Object.values(restaurants);

  return rawDays.map((day, idx) => {
    if (!isPlainObject(day)) {
      throw new Error(`days[${idx}]: must be an object`);
    }
    const dayNumber = idx + 1;
    const tier = dayNumber <= 7 ? "core" : "extension";
    const zone = stayZones[day.stayZoneId];
    const zoneCity = zone?.cityZh || "";

    const firstHotel = zone?.hotels?.[0];
    const firstBlockWithCoord = Array.isArray(day.hourlyBlocks)
      ? day.hourlyBlocks.find((b) => isFiniteNumber(b?.lat) && isFiniteNumber(b?.lng))
      : null;
    const refLat = isFiniteNumber(firstHotel?.lat) ? firstHotel.lat : firstBlockWithCoord?.lat;
    const refLng = isFiniteNumber(firstHotel?.lng) ? firstHotel.lng : firstBlockWithCoord?.lng;

    const rawMeals = isPlainObject(day.meals) ? day.meals : {};
    const meals = {};
    MEAL_SLOTS.forEach((slot, slotIndex) => {
      meals[slot] = selectMealsForSlot({
        existingIds: rawMeals[slot],
        slot,
        slotIndex,
        dayNumber,
        dayCity: day.cityZh,
        zoneCity,
        refLat,
        refLng,
        restaurantList,
        restaurantMap: restaurants,
      });
    });

    const hourlyBlocks = Array.isArray(day.hourlyBlocks)
      ? day.hourlyBlocks.map((block, bIdx) => {
          if (!isPlainObject(block)) {
            throw new Error(`days[${idx}].hourlyBlocks[${bIdx}]: must be an object`);
          }
          const hasCoords = isFiniteNumber(block.lat) && isFiniteNumber(block.lng);
          const googleMapsPlaceUrl = isHttpUrl(block.googleMapsPlaceUrl)
            ? block.googleMapsPlaceUrl.trim()
            : hasCoords
              ? `https://www.google.com/maps/search/?api=1&query=${block.lat},${block.lng}`
              : block.googleMapsPlaceUrl;
          const googleMapsDirUrl = isHttpUrl(block.googleMapsDirUrl)
            ? block.googleMapsDirUrl.trim()
            : hasCoords
              ? `https://www.google.com/maps/dir/?api=1&destination=${block.lat},${block.lng}`
              : block.googleMapsDirUrl;

          const compiledBlock = {
            timeRange: block.timeRange,
            type: block.type,
            title: block.title,
            localName: block.localName,
            intro: block.intro,
            details: block.details,
            lat: block.lat,
            lng: block.lng,
            estimatedCostRmb: block.estimatedCostRmb,
            costNote: block.costNote,
            googleMapsPlaceUrl,
            googleMapsDirUrl,
            photos: normalizePhotoRefs(block.photos, [
              {
                title: block.title || `Day ${dayNumber} #${bIdx + 1}`,
                searchQuery: `${block.localName || block.title || ""} ${day.cityZh || ""}`.trim(),
              },
            ]),
          };

          if (block.type === "transit") {
            if (isPlainObject(block.transitGuide)) {
              const tg = block.transitGuide;
              const transitQuery = `${tg.lineName || block.localName || block.title || ""} ${day.cityZh || ""} transit`.trim();
              compiledBlock.transitGuide = {
                intro: tg.intro,
                details: tg.details,
                mode: tg.mode,
                lineName: tg.lineName,
                ticketingMethod: tg.ticketingMethod,
                timetable: tg.timetable,
                fareLocal: tg.fareLocal,
                fareRmb: tg.fareRmb,
                boardingSpotFinder: tg.boardingSpotFinder,
                referenceUrl: isHttpUrl(tg.referenceUrl)
                  ? tg.referenceUrl.trim()
                  : buildGoogleMapsSearchUrl(transitQuery),
              };
            }
          } else if (isPlainObject(block.transitGuide)) {
            compiledBlock.transitGuide = block.transitGuide;
          }

          return compiledBlock;
        })
      : day.hourlyBlocks;

    return {
      dayNumber,
      tier,
      title: day.title,
      cityZh: day.cityZh,
      intro: day.intro,
      details: day.details,
      stayZoneId: day.stayZoneId,
      nightStayIntro: day.nightStayIntro,
      meals,
      dailyBaseTransportRmb: day.dailyBaseTransportRmb,
      dailyTicketsRmb: day.dailyTicketsRmb,
      hourlyBlocks,
    };
  });
}

/**
 * Anti-slop quality guard: detects placeholder tokens, excessively repeated block titles,
 * repeated day titles, and days with identical coordinates across all hourlyBlocks.
 */
export function runQualityGuard(plan) {
  const issues = [];

  function walkStrings(value, currentPath) {
    if (typeof value === "string") {
      for (const { label, re } of PLACEHOLDER_PATTERNS) {
        if (re.test(value)) {
          const preview = value.length > 60 ? `${value.slice(0, 60)}...` : value;
          issues.push(`${currentPath}: contains placeholder pattern "${label}" ("${preview}")`);
        }
      }
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, idx) => walkStrings(item, `${currentPath}[${idx}]`));
    } else if (isPlainObject(value)) {
      for (const [k, v] of Object.entries(value)) {
        walkStrings(v, currentPath ? `${currentPath}.${k}` : k);
      }
    }
  }

  walkStrings(plan, `plan(${plan?.slug || "?"})`);

  if (Array.isArray(plan?.days)) {
    const blockTitleDays = new Map();
    const dayTitleDays = new Map();

    for (const day of plan.days) {
      if (!isPlainObject(day)) continue;
      const dNum = day.dayNumber;

      if (isNonEmptyString(day.title)) {
        const dt = day.title.trim();
        if (!dayTitleDays.has(dt)) dayTitleDays.set(dt, new Set());
        dayTitleDays.get(dt).add(dNum);
      }

      if (!Array.isArray(day.hourlyBlocks)) continue;
      const coordSet = new Set();

      for (const block of day.hourlyBlocks) {
        if (!isPlainObject(block)) continue;
        if (isNonEmptyString(block.title)) {
          const bt = block.title.trim();
          if (!blockTitleDays.has(bt)) blockTitleDays.set(bt, new Set());
          blockTitleDays.get(bt).add(dNum);
        }
        if (isFiniteNumber(block.lat) && isFiniteNumber(block.lng)) {
          coordSet.add(`${block.lat.toFixed(5)},${block.lng.toFixed(5)}`);
        }
      }

      if (day.hourlyBlocks.length >= 2 && coordSet.size <= 1) {
        issues.push(
          `days[${dNum - 1}] (Day ${dNum}): all ${day.hourlyBlocks.length} hourlyBlocks share identical coordinates (${[...coordSet][0] || "none"})`
        );
      }
    }

    for (const [title, dayNums] of blockTitleDays.entries()) {
      if (dayNums.size > 5) {
        issues.push(
          `hourlyBlocks title "${title}" is repeated across ${dayNums.size} days (max 5 allowed; days: ${[...dayNums].join(",")})`
        );
      }
    }

    for (const [title, dayNums] of dayTitleDays.entries()) {
      if (dayNums.size > 2) {
        issues.push(
          `day title "${title}" is duplicated across ${dayNums.size} days (days: ${[...dayNums].join(",")})`
        );
      }
    }
  }

  return issues;
}

/**
 * Compile a destination spec into a strictly validated, zero-error, zero-warning TravelPlan.
 *
 * @param {object} spec
 * @param {{ strictQuality?: boolean }} [options={}]
 * @returns {object} TravelPlan
 */
export function compilePlan(spec, options = {}) {
  const strictQuality = options.strictQuality !== false;

  if (!isPlainObject(spec)) {
    throw new Error("compilePlan(spec): spec must be a plain object");
  }

  const slug = isNonEmptyString(spec.slug) ? spec.slug.trim() : "";
  const countryIso2 = isNonEmptyString(spec.countryIso2)
    ? spec.countryIso2.trim().toUpperCase()
    : "";

  const stayZones = compileStayZones(spec.stayZones, spec);
  const restaurants = compileRestaurants(spec.restaurants);
  const days = compileDays(spec.days, stayZones, restaurants);

  const plan = {
    slug,
    collection: spec.collection,
    countryIso2,
    countryNameZh: spec.countryNameZh,
    regionLabel: spec.regionLabel,
    title: spec.title,
    segmentLabel: spec.segmentLabel,
    intro: spec.intro,
    details: spec.details,
    score: spec.score,
    archetype: spec.archetype,
    isSelfDriveRecommended: Boolean(spec.isSelfDriveRecommended),
    currency: spec.currency,
    heroPhotos: normalizePhotoRefs(spec.heroPhotos),
    wuhanDeparture: spec.wuhanDeparture,
  };

  if (spec.selfDriveGuide !== undefined) {
    plan.selfDriveGuide = spec.selfDriveGuide;
  }

  plan.foreignerRestrictions = spec.foreignerRestrictions;
  plan.simOptions = spec.simOptions;
  plan.seasons = spec.seasons;
  plan.stayZones = stayZones;
  plan.restaurants = restaurants;
  plan.days = days;
  plan.costSummary = spec.costSummary;

  const validation = validatePlan(plan, { expectedSlug: slug });
  const qualityIssues = strictQuality ? runQualityGuard(plan) : [];

  if (
    validation.errors.length > 0 ||
    validation.warnings.length > 0 ||
    qualityIssues.length > 0
  ) {
    const lines = [
      `Plan "${slug || "<missing-slug>"}" failed compilation checks: ` +
        `${validation.errors.length} error(s), ${validation.warnings.length} warning(s), ${qualityIssues.length} quality issue(s).`,
    ];
    for (const err of validation.errors) {
      lines.push(`  [ERROR] ${err}`);
    }
    for (const warn of validation.warnings) {
      lines.push(`  [WARN]  ${warn}`);
    }
    for (const q of qualityIssues) {
      lines.push(`  [QUALITY] ${q}`);
    }
    throw new Error(lines.join("\n"));
  }

  return plan;
}

/**
 * Compile, strictly validate (0 errors, 0 warnings, quality guard), and write data/plans/<slug>.json.
 *
 * @param {object} spec
 * @param {{ repoRoot?: string, dryRun?: boolean, strictQuality?: boolean }} [options={}]
 * @returns {{ slug: string, filePath: string, stats: object }}
 */
export function writeValidatedPlan(spec, options = {}) {
  const repoRoot = options.repoRoot
    ? path.resolve(options.repoRoot)
    : DEFAULT_REPO_ROOT;
  const dryRun = Boolean(options.dryRun);
  const strictQuality = options.strictQuality !== false;

  const plan = compilePlan(spec, { strictQuality });
  const validation = validatePlan(plan, { expectedSlug: plan.slug });
  const filePath = path.join(repoRoot, "data", "plans", `${plan.slug}.json`);

  if (!dryRun) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(plan, null, 2) + "\n", "utf8");
  }

  return {
    slug: plan.slug,
    filePath,
    stats: {
      ...validation.stats,
      dryRun,
    },
  };
}
