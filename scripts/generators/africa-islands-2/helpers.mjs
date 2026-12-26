/**
 * Shared concise builders for africa-islands-2 TravelPlan specs (MU, SC, RE, KM).
 * All outputs pass through writeValidatedPlan() in scripts/lib/plan-builder.mjs
 * which enforces strict 0-error, 0-warning, and anti-slop quality gates.
 */

export function hotel(
  id,
  name,
  localName,
  roomType,
  minPriceRmb,
  maxPriceRmb,
  rating,
  reviewCount,
  lat,
  lng,
  intro,
  details,
  opts = {}
) {
  const out = {
    id,
    name,
    localName,
    roomType,
    minPriceRmb,
    maxPriceRmb,
    isOverBudgetFallback: Boolean(opts.fallback),
    rating,
    reviewCount,
    intro,
    details,
    lat,
    lng,
  };
  if (opts.fallback && opts.fallbackNote) {
    out.fallbackNote = opts.fallbackNote;
  }
  return out;
}

export function zone(id, cityZh, cityLocal, areaName, intro, details, hotels) {
  return { id, cityZh, cityLocal, areaName, intro, details, hotels };
}

export function dish(nameZh, localName, portion, priceRmb) {
  return { nameZh, localName, portion, priceRmb };
}

export function rest(
  id,
  name,
  localName,
  cityZh,
  mealTypes,
  cuisineType,
  googleRating,
  googleReviewCount,
  lat,
  lng,
  intro,
  details,
  googleReviewExcerpt,
  dishes,
  opts = {}
) {
  const out = {
    id,
    name,
    localName,
    cityZh,
    mealTypes,
    cuisineType,
    intro,
    details,
    googleRating,
    googleReviewCount,
    googleReviewExcerpt,
    lat,
    lng,
    dishes,
  };
  if (opts.reviewSources) out.reviewSources = opts.reviewSources;
  if (opts.avgPriceRmb) out.avgPriceRmb = opts.avgPriceRmb;
  return out;
}

export function tg(
  mode,
  lineName,
  ticketingMethod,
  timetable,
  fareLocal,
  fareRmb,
  boardingSpotFinder,
  intro,
  details,
  referenceUrl
) {
  const out = {
    mode,
    lineName,
    ticketingMethod,
    timetable,
    fareLocal,
    fareRmb,
    boardingSpotFinder,
    intro,
    details,
  };
  if (referenceUrl) out.referenceUrl = referenceUrl;
  return out;
}

export function blk(
  timeRange,
  type,
  title,
  localName,
  lat,
  lng,
  estimatedCostRmb,
  costNote,
  intro,
  details,
  transitGuide
) {
  const out = {
    timeRange,
    type,
    title,
    localName,
    lat,
    lng,
    estimatedCostRmb,
    costNote,
    intro,
    details,
  };
  if (transitGuide) out.transitGuide = transitGuide;
  return out;
}

export function day(
  title,
  cityZh,
  stayZoneId,
  nightStayIntro,
  dailyBaseTransportRmb,
  dailyTicketsRmb,
  intro,
  details,
  hourlyBlocks
) {
  return {
    title,
    cityZh,
    stayZoneId,
    nightStayIntro,
    dailyBaseTransportRmb,
    dailyTicketsRmb,
    intro,
    details,
    hourlyBlocks,
  };
}

export function sim(
  channel,
  provider,
  priceRmb,
  dataPlan,
  validityDays,
  difficulty,
  realNameRequired,
  intro,
  details,
  purchaseLink
) {
  return {
    channel,
    provider,
    priceRmb,
    dataPlan,
    validityDays,
    difficulty,
    realNameRequired,
    intro,
    details,
    purchaseLink,
  };
}

export function opt(mode, route, carriers, duration, roundTripRmb, tips) {
  return { mode, route, carriers, duration, roundTripRmb, tips };
}

export function season(intro, details, tempRangeC, crowdLevel, priceIndex, highlights) {
  return { intro, details, tempRangeC, crowdLevel, priceIndex, highlights };
}

export function indexById(arr) {
  const map = {};
  for (const item of arr) {
    if (map[item.id]) {
      throw new Error(`Duplicate id "${item.id}"`);
    }
    map[item.id] = item;
  }
  return map;
}
