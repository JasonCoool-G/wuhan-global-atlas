/**
 * Concise spec-builder helpers exclusively for africa-central-south generators.
 * All returned structures compile cleanly through scripts/lib/plan-builder.mjs.
 */

export function dep(mode, route, carriers, duration, roundTripRmb, tips) {
  return { mode, route, carriers, duration, roundTripRmb, tips };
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

export function season(intro, details, tempRangeC, crowdLevel, priceIndex, highlights) {
  return { intro, details, tempRangeC, crowdLevel, priceIndex, highlights };
}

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
  dishTuples
) {
  return {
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
    dishes: dishTuples.map(([nameZh, localNameD, portion, priceRmb]) => ({
      nameZh,
      localName: localNameD,
      portion,
      priceRmb,
    })),
  };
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
    intro,
    details,
    mode,
    lineName,
    ticketingMethod,
    timetable,
    fareLocal,
    fareRmb,
    boardingSpotFinder,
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
  transitGuide = null
) {
  const out = {
    timeRange,
    type,
    title,
    localName,
    intro,
    details,
    lat,
    lng,
    estimatedCostRmb,
    costNote,
  };
  if (transitGuide) out.transitGuide = transitGuide;
  return out;
}

export function day(
  title,
  cityZh,
  stayZoneId,
  dailyBaseTransportRmb,
  dailyTicketsRmb,
  intro,
  details,
  nightStayIntro,
  hourlyBlocks
) {
  return {
    title,
    cityZh,
    intro,
    details,
    stayZoneId,
    nightStayIntro,
    dailyBaseTransportRmb,
    dailyTicketsRmb,
    hourlyBlocks,
  };
}

export function toMap(list) {
  const map = {};
  for (const item of list) {
    map[item.id] = item;
  }
  return map;
}
