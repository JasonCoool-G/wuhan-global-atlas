/**
 * Compact spec helpers and runner for americas-south-2 generators.
 * Uses ../../lib/plan-builder.mjs writeValidatedPlan (strictQuality: true).
 */
import { writeValidatedPlan } from "../../lib/plan-builder.mjs";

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
    intro,
    details,
    lat,
    lng,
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
    intro,
    details,
    googleRating,
    googleReviewCount,
    googleReviewExcerpt,
    lat,
    lng,
    dishes: dishes.map(([nameZh, dLocal, portion, priceRmb]) => ({
      nameZh,
      localName: dLocal,
      portion,
      priceRmb,
    })),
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
    details: details || intro,
  };
}

export function t(
  timeRange,
  title,
  localName,
  lat,
  lng,
  estimatedCostRmb,
  costNote,
  intro,
  details,
  tg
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
    transitGuide: {
      intro: tg.intro || intro,
      details: tg.details || details,
      mode: tg.mode,
      lineName: tg.lineName,
      ticketingMethod: tg.ticketingMethod,
      timetable: tg.timetable,
      fareLocal: tg.fareLocal,
      fareRmb: tg.fareRmb,
      boardingSpotFinder: tg.boardingSpotFinder,
      ...(tg.referenceUrl ? { referenceUrl: tg.referenceUrl } : {}),
    },
  };
}

export function runPlan(spec) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> zones:${res.stats.stayZones} hotels:${res.stats.hotels} rest:${res.stats.restaurants} days:${res.stats.days} blocks:${res.stats.hourlyBlocks}`
  );
  return res;
}
