/**
 * Concise data-shaping helpers for europe-micro-2 TravelPlan generators
 * (AD, LI, MC, SM, VA, MT).
 * Every string, coordinate, hotel, dish, and transitGuide comes verbatim
 * from each country's hand-authored spec.
 */

export const opt = (mode, route, carriers, duration, roundTripRmb, tips) => ({
  mode,
  route,
  carriers,
  duration,
  roundTripRmb,
  tips,
});

export const sim = (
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
) => ({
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
});

export const season = (
  intro,
  details,
  tempRangeC,
  crowdLevel,
  priceIndex,
  highlights
) => ({
  intro,
  details,
  tempRangeC,
  crowdLevel,
  priceIndex,
  highlights,
});

export const h = (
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
) => ({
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
});

export const zone = (id, cityZh, cityLocal, areaName, intro, details, hotels) => ({
  id,
  cityZh,
  cityLocal,
  areaName,
  intro,
  details,
  hotels,
});

export const r = (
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
) => ({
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
  dishes: dishes.map(([nameZh, dLocal, portion, priceRmb]) => ({
    nameZh,
    localName: dLocal,
    portion,
    priceRmb,
  })),
});

export const tg = (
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
) => ({
  mode,
  lineName,
  ticketingMethod,
  timetable,
  fareLocal,
  fareRmb,
  boardingSpotFinder,
  intro,
  details,
  ...(referenceUrl ? { referenceUrl } : {}),
});

export const b = (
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
) => ({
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
  ...(transitGuide ? { transitGuide } : {}),
});

export const day = (
  title,
  cityZh,
  stayZoneId,
  nightStayIntro,
  dailyBaseTransportRmb,
  dailyTicketsRmb,
  intro,
  details,
  hourlyBlocks
) => ({
  title,
  cityZh,
  stayZoneId,
  nightStayIntro,
  dailyBaseTransportRmb,
  dailyTicketsRmb,
  intro,
  details,
  hourlyBlocks,
});

export const toMap = (items) =>
  Object.fromEntries(items.map((item) => [item.id, item]));
