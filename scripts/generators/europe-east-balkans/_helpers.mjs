import { writeValidatedPlan } from "../../lib/plan-builder.mjs";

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

export const sea = (intro, details, tempRangeC, crowdLevel, priceIndex, highlights) => ({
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
  googleReviewExcerpt,
  lat,
  lng,
  intro,
  details,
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
) => {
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
};

export const blk = (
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
) => {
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
};

export const day = (
  title,
  cityZh,
  stayZoneId,
  dailyBaseTransportRmb,
  dailyTicketsRmb,
  intro,
  details,
  nightStayIntro,
  hourlyBlocks
) => ({
  title,
  cityZh,
  stayZoneId,
  dailyBaseTransportRmb,
  dailyTicketsRmb,
  intro,
  details,
  nightStayIntro,
  hourlyBlocks,
});

export function runBatch(plans) {
  const results = [];
  for (const spec of plans) {
    const res = writeValidatedPlan(spec);
    results.push(res);
    console.log(
      `[OK] ${res.slug} -> zones:${res.stats.stayZones} hotels:${res.stats.hotels} rest:${res.stats.restaurants} days:${res.stats.days} blocks:${res.stats.hourlyBlocks}`
    );
  }
  return results;
}
