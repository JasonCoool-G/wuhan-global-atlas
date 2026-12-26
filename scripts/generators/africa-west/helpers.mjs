/**
 * Concise, zero-slop data-construction helpers for africa-west TravelPlan generators.
 */

export function h(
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
  fallbackNote = null
) {
  const out = {
    id,
    name,
    localName,
    roomType,
    minPriceRmb,
    maxPriceRmb,
    isOverBudgetFallback: Boolean(fallbackNote),
    rating,
    reviewCount,
    lat,
    lng,
    intro,
    details,
  };
  if (fallbackNote) out.fallbackNote = fallbackNote;
  return out;
}

export function r(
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
    dishes: dishes.map(([nameZh, localDishName, portion, priceRmb]) => ({
      nameZh,
      localName: localDishName,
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
  details
) {
  return {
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
}

export function b(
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
  const block = {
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
  if (transitGuide) block.transitGuide = transitGuide;
  return block;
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
    stayZoneId,
    dailyBaseTransportRmb,
    dailyTicketsRmb,
    intro,
    details,
    nightStayIntro,
    hourlyBlocks,
  };
}
