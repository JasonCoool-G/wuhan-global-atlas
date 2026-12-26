/**
 * Concise object-shaping helpers for sea-id-ph plan specs.
 * All copy, coordinates, hotels, restaurants, dishes, and transit guides are hand-authored per destination.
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
  extra = {}
) {
  return {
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
    ...extra,
  };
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
  extra = {}
) {
  return {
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
    reviewSources: ["Google Maps 真实食客评价", "本地美食口碑榜"],
    dishes,
    ...extra,
  };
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
  details
) {
  return {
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
}

export function tblk(
  timeRange,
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
  return {
    timeRange,
    type: "transit",
    title,
    localName,
    lat,
    lng,
    estimatedCostRmb,
    costNote,
    intro,
    details,
    transitGuide,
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
