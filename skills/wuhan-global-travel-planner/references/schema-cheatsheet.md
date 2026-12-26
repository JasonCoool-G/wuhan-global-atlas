# TravelPlan JSON Schema Cheatsheet

Quick reference derived strictly from `packages/schema/types.ts` and `packages/schema/validate.mjs`. Every constraint below is hard-enforced unless explicitly marked *(warn)*.

## Top-Level `TravelPlan` Fields

| Field | Type / Constraint |
| --- | --- |
| `slug` | Non-empty string; no `/`, `\`, or `.`. Must match filename `<slug>.json`. *(warn if not lowercase kebab-case `[a-z0-9-]+`)* |
| `collection` | `"asia_wuhan" \| "budget_paradise" \| "global_flagship"` |
| `countryIso2` | 2 uppercase ASCII letters (`^[A-Z]{2}$`, e.g. `"JP"`, `"GB"`, `"CN"`) |
| `countryNameZh`, `regionLabel`, `title`, `segmentLabel`, `intro`, `details` | All non-empty strings |
| `score` | `{ overall, scenery, culture, value, food, transitEase }` — each number in `[1.0, 10.0]` |
| `archetype` | `"风景为主" \| "人文为主" \| "体验为主" \| "风景与人文兼备" \| "人文与体验兼备" \| "风景与体验兼备"` |
| `isSelfDriveRecommended` | `boolean` (if `true`, `selfDriveGuide` is **required**) |
| `currency` | `{ code: string, symbol: string, rmbRate: number (>0) }` |
| `heroPhotos` | `PhotoRef[]` — **≥ 3 items** |
| `wuhanDeparture` | `{ intro, details, options: WuhanDepartureOption[] (≥ 2) }` |
| `selfDriveGuide` | Required when `isSelfDriveRecommended === true`; validated if present |
| `foreignerRestrictions` | Required object (see below) |
| `simOptions` | `SimOption[]` — **≥ 4 items** |
| `seasons` | `{ bestSeason, intro, spring, summer, autumn, winter }` |
| `stayZones` | `Record<string, StayZone>` — **3 to 8 zones** |
| `restaurants` | `Record<string, Restaurant>` — **≥ 15 entries** *(warn if < 25)* |
| `days` | `DayPlan[]` — **EXACTLY 15 items** |
| `costSummary` | `{ wuhanRoundTripRmb, visaRmb, simRmb, contingencyPerDayRmb, note }` |

## Shared Sub-Objects

### `PhotoRef`
```json
{
  "title": "清水寺全景",
  "searchQuery": "Kiyomizu-dera Kyoto autumn",
  "referenceUrl": "https://zh.wikivoyage.org/wiki/Kyoto",
  "imageUrl": "https://..."
}
```
- `title`, `searchQuery`: non-empty strings.
- `referenceUrl`: must start with `http://` or `https://`.
- `imageUrl`: optional; if present, must be `http(s)://...` or start with `/`.

### `wuhanDeparture`
- `intro`, `details`: non-empty strings.
- `options` (**≥ 2 items**): `{ mode, route, carriers, duration, roundTripRmb (>= 0), tips }`.
  Cover direct flight / high-speed rail (WUH / 武汉站 / 汉口站) plus domestic or international transfer alternatives.

### `selfDriveGuide` (required if `isSelfDriveRecommended: true`)
- Non-empty strings: `intro`, `details`, `hubCity`, `recommendedVehicle`, `roadConditions`, `altitudeAndSafetyTips`.
- Numbers `>= 0`: `dailyRentalRmb`, `estimatedFuelRmb`, `estimatedTollsRmb`, `totalDrivingKm`.
- `wuhanDirectDriveComparison`:
  - Non-empty strings: `highwayRoute`, `verdict`.
  - Numbers `>= 0`: `totalKmFromWuhan`, `extraDrivingDays`, `estimatedTollsRmb`, `estimatedFuelRmb`.

### `foreignerRestrictions`
- Non-empty strings: `intro`, `details`, `visaPolicy`, `drivingLicensePolicy`, `paymentAndCash`, `localAppBarriers`.
- `permitsAndSafetyTips`: `string[]` — **≥ 1** non-empty string.

### `simOptions` (**≥ 4 items**)
Each item:
- Non-empty strings: `channel`, `provider`, `dataPlan`, `intro`, `details`.
- `priceRmb`: number `>= 0`.
- `validityDays`: number `> 0`.
- `difficulty`: **integer `1..5`** (1 = easiest, 5 = hardest).
- `realNameRequired`: `boolean`.
- `purchaseLink`: `http(s)://...`.

### `seasons`
- `bestSeason`, `intro`: non-empty strings.
- `spring`, `summer`, `autumn`, `winter` — each requires non-empty strings:
  `intro`, `details`, `tempRangeC`, `crowdLevel`, `priceIndex`, `highlights`.

## `stayZones` (**3..8 zones**)

Key in `stayZones` **must equal** `zone.id`.
- Zone non-empty strings: `id`, `cityZh`, `cityLocal`, `areaName`, `intro`, `details`.
- `hotels`: **1..8 items** *(warn if < 5; target 5..8)*.
  - Unique `hotel.id` within each zone.
  - **MUST be sorted descending by `rating`** (`hotels[i].rating <= hotels[i-1].rating`).
  - `name`, `localName`, `intro`, `details`: non-empty strings.
  - `roomType`: `"独立双人间" | "独立单间" | "精品胶囊" | "高分青旅床位" | "特色民宿"`.
  - `minPriceRmb > 0`, `maxPriceRmb >= minPriceRmb`.
  - `isOverBudgetFallback`: `boolean`.
    - **At most 2 hotels per zone** may have `isOverBudgetFallback: true` *(warn if `fallbackNote` omitted)*.
    - If `isOverBudgetFallback: false`: **hard fail** if `minPriceRmb < 30` or `minPriceRmb > 320` *(warn if `< 50` or `> 300`; target `50..300`)*.
  - `rating`: number in `[0, 5.0]`. `reviewCount`: integer `>= 0`.
  - `lat` in `[-90, 90]`, `lng` in `[-180, 180]`.
  - `googleMapsUrl`: `http(s)://...`. `photos`: **≥ 1** `PhotoRef`.
  - `priceTrends12M`:
    - `sourceNote`: non-empty string.
    - `trip`, `ctrip`, `fliggy`, `agoda`: **exactly 12 numbers each**, all `> 0` (Jan–Dec RMB/night).
  - `bookingLinks`: `{ trip, ctrip, fliggy, agoda }` — each `http(s)://...` (pre-filled hotel/city search URLs).

## `restaurants` (**≥ 15 entries; recommend ≥ 25**)

Key in `restaurants` **must equal** `rest.id`.
- Non-empty strings: `id`, `name`, `localName`, `cityZh`, `cuisineType`, `intro`, `details`, `googleReviewExcerpt`.
- `mealTypes`: array (**≥ 1**) of `"breakfast" | "lunch" | "dinner"` *(warn on duplicates)*.
- `avgPriceRmb`: number in `(0, 100]` (**hard max 100 RMB/pp**).
- `googleRating`: number in `[0, 5.0]`. `googleReviewCount`: integer `>= 0`.
- `reviewSources`: array (**≥ 1**) of non-empty strings (e.g. `["Google Maps", "Tabelog"]`).
- `lat` in `[-90, 90]`, `lng` in `[-180, 180]`. `googleMapsUrl`: `http(s)://...`. `photos`: **≥ 1** `PhotoRef`.
- `orderingPlans`: object with **all 4 keys** `"1"`, `"2"`, `"3"`, `"4"`. Each `OrderPlan`:
  - `dishes`: array (**≥ 1**) of `{ nameZh, localName, portion, priceRmb (> 0) }`.
  - `totalRmb`: number `> 0`.
  - `perPersonRmb`: number in `(0, 100]` (**hard max 100 RMB/pp**).
  - `orderingTip`: non-empty string.

## `days` (**EXACTLY 15 items**)

- `dayNumber`: must equal array index + 1 (`1..15`).
- `tier`: days `1..7` MUST be `"core"`; days `8..15` MUST be `"extension"`.
- Non-empty strings: `title`, `cityZh`, `intro`, `details`, `stayZoneId`, `nightStayIntro`.
- `stayZoneId`: must exist as a key in `plan.stayZones`.
- `meals`: `{ breakfast, lunch, dinner }` — each array of **≥ 5 unique IDs** existing in `plan.restaurants`.
- `dailyBaseTransportRmb`, `dailyTicketsRmb`: numbers `>= 0`.
- `hourlyBlocks`: array (**≥ 7 items**). Each block:
  - Non-empty strings: `timeRange`, `title`, `localName`, `intro`, `details`, `costNote`.
  - `type`: `"transit" | "attraction" | "meal" | "checkin" | "walk" | "drive" | "free"`.
  - `lat` in `[-90, 90]`, `lng` in `[-180, 180]`.
  - `estimatedCostRmb`: number `>= 0`.
  - `googleMapsPlaceUrl`, `googleMapsDirUrl`: `http(s)://...`.
  - `photos`: **≥ 1** `PhotoRef`.
  - `transitGuide` (**REQUIRED when `type === "transit"`**):
    - Non-empty strings: `intro`, `details`, `mode`, `lineName`, `ticketingMethod`, `timetable`, `fareLocal`, `boardingSpotFinder`.
    - `fareRmb`: number `>= 0`.
    - `referenceUrl`: `http(s)://...`.

## `costSummary`

- Numbers `>= 0`: `wuhanRoundTripRmb`, `visaRmb`, `simRmb`, `contingencyPerDayRmb`.
- `note`: non-empty string.

## Index & KML Behavior Notes

- **`build-index.mjs` total estimate formula** (computed automatically for 7-day & 15-day totals):
  `wuhanRoundTripRmb + visaRmb + simRmb + Σ(dailyBaseTransportRmb + dailyTicketsRmb + contingencyPerDayRmb + lowestNonFallbackZoneMinPrice + firstMealPerPerson[breakfast,lunch,dinner])`.
- **Slug precedence**: `build-index.mjs` loads `data/plans/*.json` (`source: "curated"`) before `data/generated/*.json` (`source: "generated"`). Duplicate slugs in `data/generated/` are skipped.
- **`kml-export.mjs`**: Generates KML 2.2 with one `Folder` per day (`1..daysCount`), block placemarks, daily route `LineString`, top 3 highest-rated hotels per day's `stayZoneId`, and deduplicated meal restaurants.
- **`sync-android-assets.mjs`**: Copies `data/world-countries.json`, `data/plans/index.json`, and `data/plans/*.json` (NOT `data/generated/*.json`) into `apps/android/app/src/main/assets/data/`.
