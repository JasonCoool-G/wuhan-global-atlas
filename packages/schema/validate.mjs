/**
 * Zero-dependency strict schema validator for WorldCountry[] and TravelPlan.
 * Exports: validateWorldCountries, validatePlan
 * CLI modes:
 *   node packages/schema/validate.mjs --world-only
 *   node packages/schema/validate.mjs --plan <path>
 *   node packages/schema/validate.mjs --all [--min-plans N]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const CONTINENTS = new Set([
  "Asia",
  "Europe",
  "Africa",
  "North America",
  "South America",
  "Oceania",
  "Antarctica",
]);

export const ARCHETYPES = new Set([
  "风景为主",
  "人文为主",
  "体验为主",
  "风景与人文兼备",
  "人文与体验兼备",
  "风景与体验兼备",
]);

export const VISA_TYPES = new Set([
  "免签",
  "落地签",
  "电子签",
  "贴纸签",
  "国内免签",
]);

export const PLAN_COLLECTIONS = new Set([
  "asia_wuhan",
  "budget_paradise",
  "global_flagship",
]);

export const ROOM_TYPES = new Set([
  "独立双人间",
  "独立单间",
  "精品胶囊",
  "高分青旅床位",
  "特色民宿",
]);

export const MEAL_TYPES = new Set(["breakfast", "lunch", "dinner"]);

export const BLOCK_TYPES = new Set([
  "transit",
  "attraction",
  "meal",
  "checkin",
  "walk",
  "drive",
  "free",
]);

const SCORE_KEYS = [
  "overall",
  "scenery",
  "culture",
  "value",
  "food",
  "transitEase",
];

const SEASON_KEYS = ["spring", "summer", "autumn", "winter"];
const PLATFORM_KEYS = ["trip", "ctrip", "fliggy", "agoda"];
const PARTY_KEYS = ["1", "2", "3", "4"];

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

function isIso2(v) {
  return typeof v === "string" && /^[A-Z]{2}$/.test(v);
}

function checkNonEmptyString(obj, key, loc, errors) {
  if (!isNonEmptyString(obj[key])) {
    errors.push(`${loc}.${key}: must be a non-empty string`);
  }
}

function checkHttpUrl(obj, key, loc, errors) {
  if (!isHttpUrl(obj[key])) {
    errors.push(`${loc}.${key}: must start with http:// or https://`);
  }
}

function checkLatLng(obj, loc, errors) {
  if (!isFiniteNumber(obj.lat) || obj.lat < -90 || obj.lat > 90) {
    errors.push(`${loc}.lat: must be a number in [-90, 90]`);
  }
  if (!isFiniteNumber(obj.lng) || obj.lng < -180 || obj.lng > 180) {
    errors.push(`${loc}.lng: must be a number in [-180, 180]`);
  }
}

function checkScore(score, loc, errors) {
  if (!isPlainObject(score)) {
    errors.push(`${loc}: must be an object`);
    return;
  }
  for (const key of SCORE_KEYS) {
    const val = score[key];
    if (!isFiniteNumber(val) || val < 1 || val > 10) {
      errors.push(`${loc}.${key}: must be a number in [1.0, 10.0]`);
    }
  }
}

function checkPhotoRefs(arr, minCount, loc, errors) {
  if (!Array.isArray(arr)) {
    errors.push(`${loc}: must be an array`);
    return;
  }
  if (arr.length < minCount) {
    errors.push(`${loc}: must contain at least ${minCount} photo(s), got ${arr.length}`);
  }
  arr.forEach((photo, idx) => {
    const pLoc = `${loc}[${idx}]`;
    if (!isPlainObject(photo)) {
      errors.push(`${pLoc}: must be an object`);
      return;
    }
    checkNonEmptyString(photo, "title", pLoc, errors);
    checkNonEmptyString(photo, "searchQuery", pLoc, errors);
    checkHttpUrl(photo, "referenceUrl", pLoc, errors);
    if (photo.imageUrl !== undefined) {
      if (
        typeof photo.imageUrl !== "string" ||
        (!isHttpUrl(photo.imageUrl) && !photo.imageUrl.startsWith("/"))
      ) {
        errors.push(`${pLoc}.imageUrl: if provided, must be an http(s) URL or root-relative path`);
      }
    }
  });
}

/**
 * Validate data/world-countries.json array.
 * @param {unknown} arr
 * @param {{ minCountries?: number }} [options={}]
 * @returns {{ valid: boolean, errors: string[], warnings: string[], stats: object }}
 */
export function validateWorldCountries(arr, options = {}) {
  const minCountries = options.minCountries ?? 195;
  const errors = [];
  const warnings = [];

  if (!Array.isArray(arr)) {
    return {
      valid: false,
      errors: ["world-countries: root must be a JSON array"],
      warnings,
      stats: { count: 0, uniqueIso2: 0 },
    };
  }

  const seenIso2 = new Set();
  const continentCounts = {};

  arr.forEach((country, idx) => {
    const loc = `countries[${idx}]`;
    if (!isPlainObject(country)) {
      errors.push(`${loc}: must be an object`);
      return;
    }

    const iso = country.iso2;
    const label = isIso2(iso) ? `${loc}(${iso})` : loc;

    if (!isIso2(iso)) {
      errors.push(`${label}.iso2: must be a 2-letter uppercase ISO2 code`);
    } else if (seenIso2.has(iso)) {
      errors.push(`${label}.iso2: duplicate ISO2 code "${iso}"`);
    } else {
      seenIso2.add(iso);
    }

    for (const key of [
      "nameZh",
      "nameEn",
      "capitalZh",
      "capitalEn",
      "intro",
      "details",
      "simSummary",
      "foreignerRestrictionsSummary",
      "imageQuery",
    ]) {
      checkNonEmptyString(country, key, label, errors);
    }

    if (!CONTINENTS.has(country.continent)) {
      errors.push(`${label}.continent: invalid value "${country.continent}"`);
    } else {
      continentCounts[country.continent] = (continentCounts[country.continent] || 0) + 1;
    }

    checkLatLng(country, label, errors);
    checkScore(country.score, `${label}.score`, errors);

    if (!ARCHETYPES.has(country.archetype)) {
      errors.push(`${label}.archetype: invalid value "${country.archetype}"`);
    }

    if (!isFiniteNumber(country.avgDailyBudgetRmb) || country.avgDailyBudgetRmb <= 0) {
      errors.push(`${label}.avgDailyBudgetRmb: must be a number > 0`);
    }

    if (!isPlainObject(country.visaForChinaPassport)) {
      errors.push(`${label}.visaForChinaPassport: must be an object`);
    } else {
      if (!VISA_TYPES.has(country.visaForChinaPassport.type)) {
        errors.push(
          `${label}.visaForChinaPassport.type: invalid value "${country.visaForChinaPassport.type}"`
        );
      }
      checkNonEmptyString(
        country.visaForChinaPassport,
        "summary",
        `${label}.visaForChinaPassport`,
        errors
      );
    }

    if (!isPlainObject(country.wuhanAccess)) {
      errors.push(`${label}.wuhanAccess: must be an object`);
    } else {
      const wa = country.wuhanAccess;
      checkNonEmptyString(wa, "intro", `${label}.wuhanAccess`, errors);
      checkNonEmptyString(wa, "details", `${label}.wuhanAccess`, errors);
      checkNonEmptyString(wa, "flightHours", `${label}.wuhanAccess`, errors);
      if (
        !Array.isArray(wa.roundTripRmbRange) ||
        wa.roundTripRmbRange.length !== 2 ||
        !isFiniteNumber(wa.roundTripRmbRange[0]) ||
        !isFiniteNumber(wa.roundTripRmbRange[1]) ||
        wa.roundTripRmbRange[0] < 0 ||
        wa.roundTripRmbRange[1] < wa.roundTripRmbRange[0]
      ) {
        errors.push(
          `${label}.wuhanAccess.roundTripRmbRange: must be [min, max] with 0 <= min <= max`
        );
      }
      if (!Array.isArray(wa.transferHubs)) {
        errors.push(`${label}.wuhanAccess.transferHubs: must be an array of strings`);
      } else {
        if (wa.transferHubs.length === 0) {
          warnings.push(`${label}.wuhanAccess.transferHubs: array is empty`);
        }
        wa.transferHubs.forEach((hub, hIdx) => {
          if (!isNonEmptyString(hub)) {
            errors.push(`${label}.wuhanAccess.transferHubs[${hIdx}]: must be a non-empty string`);
          }
        });
      }
    }

    if (!isPlainObject(country.seasons)) {
      errors.push(`${label}.seasons: must be an object`);
    } else {
      checkNonEmptyString(country.seasons, "bestSeason", `${label}.seasons`, errors);
      for (const sKey of SEASON_KEYS) {
        const sObj = country.seasons[sKey];
        const sLoc = `${label}.seasons.${sKey}`;
        if (!isPlainObject(sObj)) {
          errors.push(`${sLoc}: must be an object`);
        } else {
          checkNonEmptyString(sObj, "intro", sLoc, errors);
          checkNonEmptyString(sObj, "details", sLoc, errors);
        }
      }
    }

    if (!Array.isArray(country.planSlugs)) {
      errors.push(`${label}.planSlugs: must be an array of strings`);
    } else {
      country.planSlugs.forEach((slug, sIdx) => {
        if (!isNonEmptyString(slug)) {
          errors.push(`${label}.planSlugs[${sIdx}]: must be a non-empty string`);
        }
      });
    }

    checkHttpUrl(country, "referenceUrl", label, errors);
  });

  if (seenIso2.size < minCountries) {
    errors.push(
      `world-countries: expected at least ${minCountries} unique iso2 entries, got ${seenIso2.size}`
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    stats: {
      count: arr.length,
      uniqueIso2: seenIso2.size,
      ...continentCounts,
    },
  };
}

/**
 * Validate a single TravelPlan object.
 * @param {unknown} plan
 * @param {{ expectedSlug?: string }} [options={}]
 * @returns {{ valid: boolean, errors: string[], warnings: string[], stats: object }}
 */
export function validatePlan(plan, options = {}) {
  const errors = [];
  const warnings = [];

  if (!isPlainObject(plan)) {
    return {
      valid: false,
      errors: ["plan: root must be a JSON object"],
      warnings,
      stats: {},
    };
  }

  const loc = isNonEmptyString(plan.slug) ? `plan(${plan.slug})` : "plan";

  checkNonEmptyString(plan, "slug", loc, errors);
  if (isNonEmptyString(plan.slug)) {
    if (/[\\/.]/.test(plan.slug)) {
      errors.push(`${loc}.slug: must not contain slashes or dots`);
    } else if (!/^[a-z0-9-]+$/.test(plan.slug)) {
      warnings.push(`${loc}.slug: recommended format is lowercase kebab-case ([a-z0-9-]+)`);
    }
    if (options.expectedSlug && plan.slug !== options.expectedSlug) {
      errors.push(
        `${loc}.slug: "${plan.slug}" does not match filename slug "${options.expectedSlug}"`
      );
    }
  }

  if (!PLAN_COLLECTIONS.has(plan.collection)) {
    errors.push(`${loc}.collection: invalid value "${plan.collection}"`);
  }

  if (!isIso2(plan.countryIso2)) {
    errors.push(`${loc}.countryIso2: must be a 2-letter uppercase ISO2 code`);
  }

  for (const key of [
    "countryNameZh",
    "regionLabel",
    "title",
    "segmentLabel",
    "intro",
    "details",
  ]) {
    checkNonEmptyString(plan, key, loc, errors);
  }

  checkScore(plan.score, `${loc}.score`, errors);

  if (!ARCHETYPES.has(plan.archetype)) {
    errors.push(`${loc}.archetype: invalid value "${plan.archetype}"`);
  }

  if (typeof plan.isSelfDriveRecommended !== "boolean") {
    errors.push(`${loc}.isSelfDriveRecommended: must be a boolean`);
  }

  if (!isPlainObject(plan.currency)) {
    errors.push(`${loc}.currency: must be an object`);
  } else {
    checkNonEmptyString(plan.currency, "code", `${loc}.currency`, errors);
    checkNonEmptyString(plan.currency, "symbol", `${loc}.currency`, errors);
    if (!isFiniteNumber(plan.currency.rmbRate) || plan.currency.rmbRate <= 0) {
      errors.push(`${loc}.currency.rmbRate: must be a number > 0`);
    }
  }

  checkPhotoRefs(plan.heroPhotos, 3, `${loc}.heroPhotos`, errors);

  // wuhanDeparture
  if (!isPlainObject(plan.wuhanDeparture)) {
    errors.push(`${loc}.wuhanDeparture: must be an object`);
  } else {
    const wd = plan.wuhanDeparture;
    checkNonEmptyString(wd, "intro", `${loc}.wuhanDeparture`, errors);
    checkNonEmptyString(wd, "details", `${loc}.wuhanDeparture`, errors);
    if (!Array.isArray(wd.options) || wd.options.length < 2) {
      errors.push(`${loc}.wuhanDeparture.options: must be an array with at least 2 items`);
    } else {
      wd.options.forEach((opt, idx) => {
        const oLoc = `${loc}.wuhanDeparture.options[${idx}]`;
        if (!isPlainObject(opt)) {
          errors.push(`${oLoc}: must be an object`);
          return;
        }
        for (const k of ["mode", "route", "carriers", "duration", "tips"]) {
          checkNonEmptyString(opt, k, oLoc, errors);
        }
        if (!isFiniteNumber(opt.roundTripRmb) || opt.roundTripRmb < 0) {
          errors.push(`${oLoc}.roundTripRmb: must be a number >= 0`);
        }
      });
    }
  }

  // selfDriveGuide
  if (plan.isSelfDriveRecommended === true && !isPlainObject(plan.selfDriveGuide)) {
    errors.push(`${loc}.selfDriveGuide: required when isSelfDriveRecommended is true`);
  }
  if (isPlainObject(plan.selfDriveGuide)) {
    const sd = plan.selfDriveGuide;
    const sdLoc = `${loc}.selfDriveGuide`;
    for (const k of [
      "intro",
      "details",
      "hubCity",
      "recommendedVehicle",
      "roadConditions",
      "altitudeAndSafetyTips",
    ]) {
      checkNonEmptyString(sd, k, sdLoc, errors);
    }
    for (const k of [
      "dailyRentalRmb",
      "estimatedFuelRmb",
      "estimatedTollsRmb",
      "totalDrivingKm",
    ]) {
      if (!isFiniteNumber(sd[k]) || sd[k] < 0) {
        errors.push(`${sdLoc}.${k}: must be a number >= 0`);
      }
    }
    if (!isPlainObject(sd.wuhanDirectDriveComparison)) {
      errors.push(`${sdLoc}.wuhanDirectDriveComparison: must be an object`);
    } else {
      const cmp = sd.wuhanDirectDriveComparison;
      const cmpLoc = `${sdLoc}.wuhanDirectDriveComparison`;
      for (const k of ["highwayRoute", "verdict"]) {
        checkNonEmptyString(cmp, k, cmpLoc, errors);
      }
      for (const k of [
        "totalKmFromWuhan",
        "extraDrivingDays",
        "estimatedTollsRmb",
        "estimatedFuelRmb",
      ]) {
        if (!isFiniteNumber(cmp[k]) || cmp[k] < 0) {
          errors.push(`${cmpLoc}.${k}: must be a number >= 0`);
        }
      }
    }
  }

  // foreignerRestrictions
  if (!isPlainObject(plan.foreignerRestrictions)) {
    errors.push(`${loc}.foreignerRestrictions: must be an object`);
  } else {
    const fr = plan.foreignerRestrictions;
    const frLoc = `${loc}.foreignerRestrictions`;
    for (const k of [
      "intro",
      "details",
      "visaPolicy",
      "drivingLicensePolicy",
      "paymentAndCash",
      "localAppBarriers",
    ]) {
      checkNonEmptyString(fr, k, frLoc, errors);
    }
    if (!Array.isArray(fr.permitsAndSafetyTips) || fr.permitsAndSafetyTips.length < 1) {
      errors.push(`${frLoc}.permitsAndSafetyTips: must be an array with at least 1 item`);
    } else {
      fr.permitsAndSafetyTips.forEach((tip, idx) => {
        if (!isNonEmptyString(tip)) {
          errors.push(`${frLoc}.permitsAndSafetyTips[${idx}]: must be a non-empty string`);
        }
      });
    }
  }

  // simOptions
  if (!Array.isArray(plan.simOptions) || plan.simOptions.length < 4) {
    errors.push(`${loc}.simOptions: must be an array with at least 4 items`);
  } else {
    plan.simOptions.forEach((sim, idx) => {
      const sLoc = `${loc}.simOptions[${idx}]`;
      if (!isPlainObject(sim)) {
        errors.push(`${sLoc}: must be an object`);
        return;
      }
      for (const k of ["channel", "provider", "dataPlan", "intro", "details"]) {
        checkNonEmptyString(sim, k, sLoc, errors);
      }
      if (!isFiniteNumber(sim.priceRmb) || sim.priceRmb < 0) {
        errors.push(`${sLoc}.priceRmb: must be a number >= 0`);
      }
      if (!isFiniteNumber(sim.validityDays) || sim.validityDays <= 0) {
        errors.push(`${sLoc}.validityDays: must be a number > 0`);
      }
      if (!Number.isInteger(sim.difficulty) || sim.difficulty < 1 || sim.difficulty > 5) {
        errors.push(`${sLoc}.difficulty: must be an integer 1..5`);
      }
      if (typeof sim.realNameRequired !== "boolean") {
        errors.push(`${sLoc}.realNameRequired: must be a boolean`);
      }
      checkHttpUrl(sim, "purchaseLink", sLoc, errors);
    });
  }

  // seasons
  if (!isPlainObject(plan.seasons)) {
    errors.push(`${loc}.seasons: must be an object`);
  } else {
    checkNonEmptyString(plan.seasons, "bestSeason", `${loc}.seasons`, errors);
    checkNonEmptyString(plan.seasons, "intro", `${loc}.seasons`, errors);
    for (const sKey of SEASON_KEYS) {
      const sObj = plan.seasons[sKey];
      const sLoc = `${loc}.seasons.${sKey}`;
      if (!isPlainObject(sObj)) {
        errors.push(`${sLoc}: must be an object`);
      } else {
        for (const k of [
          "intro",
          "details",
          "tempRangeC",
          "crowdLevel",
          "priceIndex",
          "highlights",
        ]) {
          checkNonEmptyString(sObj, k, sLoc, errors);
        }
      }
    }
  }

  // stayZones
  const stayZoneIds = new Set();
  let totalHotels = 0;
  if (!isPlainObject(plan.stayZones)) {
    errors.push(`${loc}.stayZones: must be an object`);
  } else {
    const zoneEntries = Object.entries(plan.stayZones);
    if (zoneEntries.length < 3 || zoneEntries.length > 8) {
      errors.push(`${loc}.stayZones: must have 3..8 zones, got ${zoneEntries.length}`);
    }
    for (const [zoneKey, zone] of zoneEntries) {
      stayZoneIds.add(zoneKey);
      const zLoc = `${loc}.stayZones.${zoneKey}`;
      if (!isPlainObject(zone)) {
        errors.push(`${zLoc}: must be an object`);
        continue;
      }
      checkNonEmptyString(zone, "id", zLoc, errors);
      if (isNonEmptyString(zone.id) && zone.id !== zoneKey) {
        errors.push(`${zLoc}.id: "${zone.id}" must match stayZones key "${zoneKey}"`);
      }
      for (const k of ["cityZh", "cityLocal", "areaName", "intro", "details"]) {
        checkNonEmptyString(zone, k, zLoc, errors);
      }
      if (!Array.isArray(zone.hotels) || zone.hotels.length < 1 || zone.hotels.length > 8) {
        errors.push(`${zLoc}.hotels: must be an array with 1..8 hotels`);
      } else {
        if (zone.hotels.length < 5) {
          warnings.push(`${zLoc}.hotels: has ${zone.hotels.length} hotel(s); 5..8 recommended`);
        }
        let fallbackCount = 0;
        let prevRating = Infinity;
        const hotelIds = new Set();
        zone.hotels.forEach((hotel, hIdx) => {
          totalHotels += 1;
          const hLoc = `${zLoc}.hotels[${hIdx}]`;
          if (!isPlainObject(hotel)) {
            errors.push(`${hLoc}: must be an object`);
            return;
          }
          for (const k of ["id", "name", "localName", "intro", "details"]) {
            checkNonEmptyString(hotel, k, hLoc, errors);
          }
          if (isNonEmptyString(hotel.id)) {
            if (hotelIds.has(hotel.id)) {
              errors.push(`${hLoc}.id: duplicate hotel id "${hotel.id}" in zone "${zoneKey}"`);
            }
            hotelIds.add(hotel.id);
          }
          if (!ROOM_TYPES.has(hotel.roomType)) {
            errors.push(`${hLoc}.roomType: invalid value "${hotel.roomType}"`);
          }
          if (!isFiniteNumber(hotel.minPriceRmb) || hotel.minPriceRmb <= 0) {
            errors.push(`${hLoc}.minPriceRmb: must be a number > 0`);
          }
          if (
            !isFiniteNumber(hotel.maxPriceRmb) ||
            hotel.maxPriceRmb < (isFiniteNumber(hotel.minPriceRmb) ? hotel.minPriceRmb : 0)
          ) {
            errors.push(`${hLoc}.maxPriceRmb: must be a number >= minPriceRmb`);
          }
          if (typeof hotel.isOverBudgetFallback !== "boolean") {
            errors.push(`${hLoc}.isOverBudgetFallback: must be a boolean`);
          } else if (hotel.isOverBudgetFallback) {
            fallbackCount += 1;
            if (!isNonEmptyString(hotel.fallbackNote)) {
              warnings.push(`${hLoc}.fallbackNote: recommended when isOverBudgetFallback is true`);
            }
          } else if (isFiniteNumber(hotel.minPriceRmb)) {
            if (hotel.minPriceRmb < 30) {
              errors.push(`${hLoc}.minPriceRmb: non-fallback hotel must be >= 30 RMB, got ${hotel.minPriceRmb}`);
            } else if (hotel.minPriceRmb > 320) {
              errors.push(`${hLoc}.minPriceRmb: non-fallback hotel must be <= 320 RMB, got ${hotel.minPriceRmb}`);
            } else if (hotel.minPriceRmb > 300) {
              warnings.push(`${hLoc}.minPriceRmb: ${hotel.minPriceRmb} RMB exceeds target 300 RMB (allowed <=320)`);
            } else if (hotel.minPriceRmb < 50) {
              warnings.push(`${hLoc}.minPriceRmb: ${hotel.minPriceRmb} RMB is below target 50 RMB (allowed >=30)`);
            }
          }

          if (!isFiniteNumber(hotel.rating) || hotel.rating < 0 || hotel.rating > 5) {
            errors.push(`${hLoc}.rating: must be a number in [0, 5.0]`);
          } else {
            if (hotel.rating > prevRating + 1e-9) {
              errors.push(
                `${hLoc}.rating: hotels in "${zoneKey}" must be sorted descending by rating (${hotel.rating} > ${prevRating})`
              );
            }
            prevRating = hotel.rating;
          }

          if (!Number.isInteger(hotel.reviewCount) || hotel.reviewCount < 0) {
            errors.push(`${hLoc}.reviewCount: must be a non-negative integer`);
          }

          checkLatLng(hotel, hLoc, errors);
          checkHttpUrl(hotel, "googleMapsUrl", hLoc, errors);
          checkPhotoRefs(hotel.photos, 1, `${hLoc}.photos`, errors);

          if (!isPlainObject(hotel.priceTrends12M)) {
            errors.push(`${hLoc}.priceTrends12M: must be an object`);
          } else {
            const pt = hotel.priceTrends12M;
            const ptLoc = `${hLoc}.priceTrends12M`;
            checkNonEmptyString(pt, "sourceNote", ptLoc, errors);
            for (const pKey of PLATFORM_KEYS) {
              const series = pt[pKey];
              if (!Array.isArray(series) || series.length !== 12) {
                errors.push(`${ptLoc}.${pKey}: must be an array of exactly 12 numbers`);
              } else {
                series.forEach((val, mIdx) => {
                  if (!isFiniteNumber(val) || val <= 0) {
                    errors.push(`${ptLoc}.${pKey}[${mIdx}]: must be a number > 0`);
                  }
                });
              }
            }
          }

          if (!isPlainObject(hotel.bookingLinks)) {
            errors.push(`${hLoc}.bookingLinks: must be an object`);
          } else {
            for (const pKey of PLATFORM_KEYS) {
              checkHttpUrl(hotel.bookingLinks, pKey, `${hLoc}.bookingLinks`, errors);
            }
          }
        });

        if (fallbackCount > 2) {
          errors.push(
            `${zLoc}.hotels: at most 2 hotels may have isOverBudgetFallback=true, got ${fallbackCount}`
          );
        }
      }
    }
  }

  // restaurants
  const restaurantIds = new Set();
  if (!isPlainObject(plan.restaurants)) {
    errors.push(`${loc}.restaurants: must be an object`);
  } else {
    const restEntries = Object.entries(plan.restaurants);
    if (restEntries.length < 15) {
      errors.push(`${loc}.restaurants: must have at least 15 restaurants, got ${restEntries.length}`);
    } else if (restEntries.length < 25) {
      warnings.push(
        `${loc}.restaurants: has ${restEntries.length} restaurants; >=25 recommended`
      );
    }
    for (const [restKey, rest] of restEntries) {
      restaurantIds.add(restKey);
      const rLoc = `${loc}.restaurants.${restKey}`;
      if (!isPlainObject(rest)) {
        errors.push(`${rLoc}: must be an object`);
        continue;
      }
      checkNonEmptyString(rest, "id", rLoc, errors);
      if (isNonEmptyString(rest.id) && rest.id !== restKey) {
        errors.push(`${rLoc}.id: "${rest.id}" must match restaurants key "${restKey}"`);
      }
      for (const k of [
        "name",
        "localName",
        "cityZh",
        "cuisineType",
        "intro",
        "details",
        "googleReviewExcerpt",
      ]) {
        checkNonEmptyString(rest, k, rLoc, errors);
      }
      if (!Array.isArray(rest.mealTypes) || rest.mealTypes.length < 1) {
        errors.push(`${rLoc}.mealTypes: must be an array with at least 1 item`);
      } else {
        const seenMeals = new Set();
        rest.mealTypes.forEach((mt, mIdx) => {
          if (!MEAL_TYPES.has(mt)) {
            errors.push(`${rLoc}.mealTypes[${mIdx}]: invalid value "${mt}"`);
          } else if (seenMeals.has(mt)) {
            warnings.push(`${rLoc}.mealTypes[${mIdx}]: duplicate value "${mt}"`);
          }
          seenMeals.add(mt);
        });
      }
      if (!isFiniteNumber(rest.avgPriceRmb) || rest.avgPriceRmb <= 0 || rest.avgPriceRmb > 100) {
        errors.push(`${rLoc}.avgPriceRmb: must be a number in (0, 100]`);
      }
      if (!isFiniteNumber(rest.googleRating) || rest.googleRating < 0 || rest.googleRating > 5) {
        errors.push(`${rLoc}.googleRating: must be a number in [0, 5.0]`);
      }
      if (!Number.isInteger(rest.googleReviewCount) || rest.googleReviewCount < 0) {
        errors.push(`${rLoc}.googleReviewCount: must be a non-negative integer`);
      }
      if (!Array.isArray(rest.reviewSources) || rest.reviewSources.length < 1) {
        errors.push(`${rLoc}.reviewSources: must be an array with at least 1 item`);
      } else {
        rest.reviewSources.forEach((src, sIdx) => {
          if (!isNonEmptyString(src)) {
            errors.push(`${rLoc}.reviewSources[${sIdx}]: must be a non-empty string`);
          }
        });
      }
      checkLatLng(rest, rLoc, errors);
      checkHttpUrl(rest, "googleMapsUrl", rLoc, errors);
      checkPhotoRefs(rest.photos, 1, `${rLoc}.photos`, errors);

      if (!isPlainObject(rest.orderingPlans)) {
        errors.push(`${rLoc}.orderingPlans: must be an object with keys "1","2","3","4"`);
      } else {
        for (const pKey of PARTY_KEYS) {
          const op = rest.orderingPlans[pKey];
          const opLoc = `${rLoc}.orderingPlans["${pKey}"]`;
          if (!isPlainObject(op)) {
            errors.push(`${opLoc}: must be an object`);
            continue;
          }
          if (!Array.isArray(op.dishes) || op.dishes.length < 1) {
            errors.push(`${opLoc}.dishes: must be an array with at least 1 dish`);
          } else {
            op.dishes.forEach((dish, dIdx) => {
              const dLoc = `${opLoc}.dishes[${dIdx}]`;
              if (!isPlainObject(dish)) {
                errors.push(`${dLoc}: must be an object`);
                return;
              }
              checkNonEmptyString(dish, "nameZh", dLoc, errors);
              checkNonEmptyString(dish, "localName", dLoc, errors);
              checkNonEmptyString(dish, "portion", dLoc, errors);
              if (!isFiniteNumber(dish.priceRmb) || dish.priceRmb <= 0) {
                errors.push(`${dLoc}.priceRmb: must be a number > 0`);
              }
            });
          }
          if (!isFiniteNumber(op.totalRmb) || op.totalRmb <= 0) {
            errors.push(`${opLoc}.totalRmb: must be a number > 0`);
          }
          if (!isFiniteNumber(op.perPersonRmb) || op.perPersonRmb <= 0 || op.perPersonRmb > 100) {
            errors.push(`${opLoc}.perPersonRmb: must be a number in (0, 100]`);
          }
          checkNonEmptyString(op, "orderingTip", opLoc, errors);
        }
      }
    }
  }

  // days
  let totalBlocks = 0;
  if (!Array.isArray(plan.days)) {
    errors.push(`${loc}.days: must be an array`);
  } else {
    if (plan.days.length !== 15) {
      errors.push(`${loc}.days: must contain exactly 15 DayPlan items, got ${plan.days.length}`);
    }
    plan.days.forEach((day, idx) => {
      const expectedNum = idx + 1;
      const dLoc = `${loc}.days[${idx}]`;
      if (!isPlainObject(day)) {
        errors.push(`${dLoc}: must be an object`);
        return;
      }
      if (day.dayNumber !== expectedNum) {
        errors.push(`${dLoc}.dayNumber: expected ${expectedNum}, got ${day.dayNumber}`);
      }
      const expectedTier = expectedNum <= 7 ? "core" : "extension";
      if (day.tier !== expectedTier) {
        errors.push(`${dLoc}.tier: day ${expectedNum} must have tier "${expectedTier}", got "${day.tier}"`);
      }
      for (const k of ["title", "cityZh", "intro", "details", "stayZoneId", "nightStayIntro"]) {
        checkNonEmptyString(day, k, dLoc, errors);
      }
      if (isNonEmptyString(day.stayZoneId) && !stayZoneIds.has(day.stayZoneId)) {
        errors.push(`${dLoc}.stayZoneId: "${day.stayZoneId}" does not exist in stayZones`);
      }
      if (!isPlainObject(day.meals)) {
        errors.push(`${dLoc}.meals: must be an object`);
      } else {
        for (const slot of ["breakfast", "lunch", "dinner"]) {
          const list = day.meals[slot];
          const mLoc = `${dLoc}.meals.${slot}`;
          if (!Array.isArray(list) || list.length < 5) {
            errors.push(`${mLoc}: must be an array of at least 5 restaurant IDs`);
          } else {
            const unique = new Set();
            list.forEach((id, rIdx) => {
              if (!isNonEmptyString(id)) {
                errors.push(`${mLoc}[${rIdx}]: must be a non-empty string`);
              } else {
                if (unique.has(id)) {
                  errors.push(`${mLoc}[${rIdx}]: duplicate restaurant ID "${id}"`);
                }
                unique.add(id);
                if (!restaurantIds.has(id)) {
                  errors.push(`${mLoc}[${rIdx}]: restaurant ID "${id}" not found in restaurants`);
                }
              }
            });
          }
        }
      }
      if (!isFiniteNumber(day.dailyBaseTransportRmb) || day.dailyBaseTransportRmb < 0) {
        errors.push(`${dLoc}.dailyBaseTransportRmb: must be a number >= 0`);
      }
      if (!isFiniteNumber(day.dailyTicketsRmb) || day.dailyTicketsRmb < 0) {
        errors.push(`${dLoc}.dailyTicketsRmb: must be a number >= 0`);
      }
      if (!Array.isArray(day.hourlyBlocks) || day.hourlyBlocks.length < 7) {
        errors.push(`${dLoc}.hourlyBlocks: must be an array with at least 7 items`);
      } else {
        day.hourlyBlocks.forEach((block, bIdx) => {
          totalBlocks += 1;
          const bLoc = `${dLoc}.hourlyBlocks[${bIdx}]`;
          if (!isPlainObject(block)) {
            errors.push(`${bLoc}: must be an object`);
            return;
          }
          for (const k of ["timeRange", "title", "localName", "intro", "details", "costNote"]) {
            checkNonEmptyString(block, k, bLoc, errors);
          }
          if (!BLOCK_TYPES.has(block.type)) {
            errors.push(`${bLoc}.type: invalid value "${block.type}"`);
          }
          checkLatLng(block, bLoc, errors);
          if (!isFiniteNumber(block.estimatedCostRmb) || block.estimatedCostRmb < 0) {
            errors.push(`${bLoc}.estimatedCostRmb: must be a number >= 0`);
          }
          checkHttpUrl(block, "googleMapsPlaceUrl", bLoc, errors);
          checkHttpUrl(block, "googleMapsDirUrl", bLoc, errors);
          checkPhotoRefs(block.photos, 1, `${bLoc}.photos`, errors);

          if (block.type === "transit") {
            if (!isPlainObject(block.transitGuide)) {
              errors.push(`${bLoc}.transitGuide: required when block type is "transit"`);
            } else {
              const tg = block.transitGuide;
              const tgLoc = `${bLoc}.transitGuide`;
              for (const k of [
                "intro",
                "details",
                "mode",
                "lineName",
                "ticketingMethod",
                "timetable",
                "fareLocal",
                "boardingSpotFinder",
              ]) {
                checkNonEmptyString(tg, k, tgLoc, errors);
              }
              if (!isFiniteNumber(tg.fareRmb) || tg.fareRmb < 0) {
                errors.push(`${tgLoc}.fareRmb: must be a number >= 0`);
              }
              checkHttpUrl(tg, "referenceUrl", tgLoc, errors);
            }
          }
        });
      }
    });
  }

  // costSummary
  if (!isPlainObject(plan.costSummary)) {
    errors.push(`${loc}.costSummary: must be an object`);
  } else {
    const cs = plan.costSummary;
    const csLoc = `${loc}.costSummary`;
    for (const k of [
      "wuhanRoundTripRmb",
      "visaRmb",
      "simRmb",
      "contingencyPerDayRmb",
    ]) {
      if (!isFiniteNumber(cs[k]) || cs[k] < 0) {
        errors.push(`${csLoc}.${k}: must be a number >= 0`);
      }
    }
    checkNonEmptyString(cs, "note", csLoc, errors);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    stats: {
      stayZones: stayZoneIds.size,
      hotels: totalHotels,
      restaurants: restaurantIds.size,
      days: Array.isArray(plan.days) ? plan.days.length : 0,
      hourlyBlocks: totalBlocks,
    },
  };
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function printResult(label, result) {
  const status = result.valid ? "PASS" : "FAIL";
  console.log(`[${status}] ${label} (${result.errors.length} error(s), ${result.warnings.length} warning(s))`);
  for (const err of result.errors.slice(0, 40)) {
    console.log(`  ERROR: ${err}`);
  }
  if (result.errors.length > 40) {
    console.log(`  ... and ${result.errors.length - 40} more error(s)`);
  }
  for (const warn of result.warnings.slice(0, 20)) {
    console.log(`  WARN:  ${warn}`);
  }
  if (result.warnings.length > 20) {
    console.log(`  ... and ${result.warnings.length - 20} more warning(s)`);
  }
}

function runCli(argv) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const repoRoot = path.resolve(__dirname, "../..");
  const worldPath = path.join(repoRoot, "data", "world-countries.json");
  const plansDir = path.join(repoRoot, "data", "plans");

  const args = argv.slice(2);
  let mode = null;
  let planPath = null;
  let minPlans = 45;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--world-only") {
      mode = "world-only";
    } else if (a === "--all") {
      mode = "all";
    } else if (a === "--plan") {
      mode = "plan";
      planPath = args[++i];
    } else if (a.startsWith("--plan=")) {
      mode = "plan";
      planPath = a.slice("--plan=".length);
    } else if (a === "--min-plans") {
      minPlans = Number(args[++i]);
    } else if (a.startsWith("--min-plans=")) {
      minPlans = Number(a.slice("--min-plans=".length));
    } else {
      console.error(`Unknown argument: ${a}`);
      process.exit(1);
    }
  }

  if (!mode) {
    console.error(
      "Usage:\n" +
        "  node packages/schema/validate.mjs --world-only\n" +
        "  node packages/schema/validate.mjs --plan <path>\n" +
        "  node packages/schema/validate.mjs --all [--min-plans N]"
    );
    process.exit(1);
  }

  let hasFailure = false;

  if (mode === "world-only" || mode === "all") {
    if (!fs.existsSync(worldPath)) {
      console.error(`[FAIL] Missing ${worldPath}`);
      hasFailure = true;
    } else {
      const worldData = readJson(worldPath);
      const res = validateWorldCountries(worldData);
      printResult(`world-countries.json (${res.stats.uniqueIso2} unique iso2)`, res);
      if (!res.valid) hasFailure = true;
    }
  }

  if (mode === "plan") {
    if (!planPath) {
      console.error("Missing path for --plan");
      process.exit(1);
    }
    const resolved = path.resolve(planPath);
    if (!fs.existsSync(resolved)) {
      console.error(`[FAIL] Missing plan file: ${resolved}`);
      process.exit(1);
    }
    const expectedSlug = path.basename(resolved, ".json");
    const plan = readJson(resolved);
    const res = validatePlan(plan, { expectedSlug });
    printResult(path.relative(repoRoot, resolved) || resolved, res);
    if (!res.valid) hasFailure = true;
  }

  if (mode === "all") {
    if (!fs.existsSync(plansDir)) {
      console.error(`[FAIL] Missing plans directory: ${plansDir}`);
      hasFailure = true;
    } else {
      const files = fs
        .readdirSync(plansDir)
        .filter((f) => f.endsWith(".json") && f !== "index.json")
        .sort();
      if (!Number.isFinite(minPlans) || minPlans < 0) {
        console.error(`Invalid --min-plans value: ${minPlans}`);
        process.exit(1);
      }
      if (files.length < minPlans) {
        console.error(`[FAIL] Expected at least ${minPlans} plans in ${plansDir}, found ${files.length}`);
        hasFailure = true;
      }
      const seenSlugs = new Set();
      let passed = 0;
      for (const file of files) {
        const fullPath = path.join(plansDir, file);
        const expectedSlug = path.basename(file, ".json");
        const plan = readJson(fullPath);
        const res = validatePlan(plan, { expectedSlug });
        if (seenSlugs.has(plan?.slug)) {
          res.valid = false;
          res.errors.push(`Duplicate slug across plans: "${plan.slug}"`);
        } else if (plan?.slug) {
          seenSlugs.add(plan.slug);
        }
        printResult(`data/plans/${file}`, res);
        if (res.valid) passed += 1;
        else hasFailure = true;
      }
      console.log(`Summary: ${passed}/${files.length} plan file(s) valid (min required: ${minPlans}).`);
    }
  }

  process.exit(hasFailure ? 1 : 0);
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  runCli(process.argv);
}
