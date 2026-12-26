// Shared concise constructors for asia-mideast travel plan specs.
// Every single text field, coordinate, hotel, dish, and transit guide is authored per-destination.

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
    rating,
    reviewCount,
    lat,
    lng,
    intro,
    details,
  };
  if (opts.isOverBudgetFallback) {
    out.isOverBudgetFallback = true;
    if (opts.fallbackNote) out.fallbackNote = opts.fallbackNote;
  }
  return out;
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
  dishes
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
    dishes: dishes.map(([nameZh, localNameDish, portion, priceRmb]) => ({
      nameZh,
      localName: localNameDish,
      portion,
      priceRmb,
    })),
  };
}

export function block(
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
    lat,
    lng,
    estimatedCostRmb,
    costNote,
    intro,
    details,
  };
  if (transitGuide) {
    out.transitGuide = transitGuide;
  }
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

export function arrayToMap(items) {
  const map = {};
  for (const item of items) {
    map[item.id] = item;
  }
  return map;
}
