/**
 * Concise, zero-slop spec constructors for asia-south-central TravelPlan generators.
 * Every text field is explicitly authored per destination; helpers only structure objects.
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

export function zone(id, cityZh, cityLocal, areaName, intro, details, hotels) {
  return { id, cityZh, cityLocal, areaName, intro, details, hotels };
}

export function dish(nameZh, localName, portion, priceRmb) {
  return { nameZh, localName, portion, priceRmb };
}

export function restaurant(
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
    dishes: dishes.map((item) =>
      Array.isArray(item)
        ? { nameZh: item[0], localName: item[1], portion: item[2], priceRmb: item[3] }
        : item
    ),
  };
}

export function transitGuide(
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
  tg = undefined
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
  if (tg) out.transitGuide = tg;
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
  hourlyBlocks,
  meals = undefined
) {
  const out = {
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
  if (meals) out.meals = meals;
  return out;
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

export function departureOpt(mode, route, carriers, duration, roundTripRmb, tips) {
  return { mode, route, carriers, duration, roundTripRmb, tips };
}

export function photo(title, searchQuery) {
  return { title, searchQuery };
}

export function mapById(list) {
  const out = {};
  for (const item of list) {
    if (out[item.id]) {
      throw new Error(`Duplicate id "${item.id}"`);
    }
    out[item.id] = item;
  }
  return out;
}
