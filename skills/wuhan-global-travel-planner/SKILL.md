---
name: wuhan-global-travel-planner
description: Generate, validate, persist, index, and KML-export Wuhan-origin 15-day modular travel plans whenever the user asks for a travel plan, itinerary, or destination guide to any country or region departing from Wuhan, China (WUH / 武汉站 / 汉口站).
---

# Wuhan Global Travel Planner

Use this skill whenever the user asks for a travel plan, itinerary, budget breakdown, or destination guide for **any country or region departing from Wuhan, China**. Every generated plan must conform strictly to `TravelPlan` in `packages/schema/types.ts` and pass `packages/schema/validate.mjs`.

Before drafting JSON, read [`references/schema-cheatsheet.md`](./references/schema-cheatsheet.md) for every field constraint and hard validation limit.

## Workflow

1. **Research & verify real-world logistics** (flights/HSR from Wuhan, visa rules, coordinates, fares, hotel price bands, local restaurants, SIM/eSIM options). Do not fabricate broken URLs — use real Wikivoyage/official/Google Maps/platform search URLs starting with `https://`.
2. **Draft a complete `TravelPlan` JSON** (write to a scratch file such as `/tmp/<slug>.json`) following all rules below.
3. **Dry-run validate**:
   ```bash
   node skills/wuhan-global-travel-planner/scripts/upsert_plan.mjs \
     --input /tmp/<slug>.json \
     --dry-run
   ```
   Fix every reported `ERROR` (and address avoidable `WARN`s such as `<5` hotels/zone, `<25` restaurants, or non-kebab-case slug).
4. **Persist, rebuild index, and optionally export KML / sync Android**:
   ```bash
   # Save to data/generated/<slug>.json (default for user-requested plans)
   node skills/wuhan-global-travel-planner/scripts/upsert_plan.mjs \
     --input /tmp/<slug>.json \
     --kml-days 7 \
     --kml-out /tmp/<slug>-7d.kml

   # Save as curated library plan (data/plans/<slug>.json) and refresh Android offline assets
   node skills/wuhan-global-travel-planner/scripts/upsert_plan.mjs \
     --input /tmp/<slug>.json \
     --curated \
     --kml-days 15 \
     --kml-out /tmp/<slug>-15d.kml \
     --sync-android
   ```
5. **Clean up** temporary scratch files if desired, and summarize the saved plan path, collection, 7-day / 15-day estimated totals, best season, and KML export path for the user.

## Mandatory Planning Rules

### 1. Wuhan as Mandatory Origin
- Every trip starts and ends in **Wuhan, China** (`WUH` Tianhe Airport, `武汉站`, or `汉口站`).
- Populate `wuhanDeparture.options` with **at least 2 options** comparing:
  - Direct flight or direct high-speed rail (when available),
  - Domestic transfer (e.g., PEK/PVG/CAN/SZX/TFU/KMG), and/or
  - International hub transfer (e.g., HKG/SIN/BKK/DXB/DOH/IST).
- For **China domestic or self-drive-recommended destinations** (`isSelfDriveRecommended: true`), `selfDriveGuide` is **mandatory** and must include `wuhanDirectDriveComparison` (dual comparison: **fly/HSR to hub city + rent locally** vs **direct road-trip driving from Wuhan** with highway route, km, extra days, tolls, fuel, and clear verdict).

### 2. Exact 15-Day Modular Structure
- `days` must contain **exact length `15`** (`dayNumber` 1..15):
  - **Days 1–7 (`tier: "core"`)**: self-contained classic 1-week loop returning to or closing cleanly at a major hub.
  - **Days 8–15 (`tier: "extension"`)**: modular add-on extending the trip to 15 days.
- Each day requires **≥ 7 `hourlyBlocks`** covering morning transit/departure, attractions, meals, check-in, walks/drives, and evening wind-down, each with valid `lat`/`lng`, `googleMapsPlaceUrl`, `googleMapsDirUrl`, `estimatedCostRmb`, `costNote`, and `≥ 1` `PhotoRef`.

### 3. Mandatory `intro` + `details` Everywhere
- Every `TravelPlan` overview, `wuhanDeparture`, `selfDriveGuide` (when present), `foreignerRestrictions`, `simOptions[]`, `seasons` (`spring`/`summer`/`autumn`/`winter`), `stayZones` entry, `hotels[]` entry, `restaurants` entry, `days[]` entry, `hourlyBlocks[]` entry, and `transitGuide` **must** carry both a crisp non-empty `intro` (one-line scannable hook) and a rich non-empty `details` (concrete actionable guidance, local context, pitfalls).
- Write in natural, vivid Simplified Chinese, preserving original local names in `localName` / `cityLocal`.

### 4. Hotels (`stayZones`: 3–8 zones)
- Target **5–8 hotels per zone** (validator hard range is 1–8; warns below 5).
- **Sort `hotels` descending by `rating`** (0–5.0 scale) inside every zone.
- Budget target: **`50–300 RMB/night`** (`minPriceRmb` hard bounds when `isOverBudgetFallback: false` are `30..320` RMB; warns outside `50..300`).
- In ultra-high-cost towns/resorts (e.g., Switzerland, Iceland, peak Kyoto, national-park lodges), at most **2 hotels per zone** may set `isOverBudgetFallback: true` with an explicit `fallbackNote` explaining why and noting cheaper alternatives.
- Provide `priceTrends12M` with `sourceNote` and **exactly 12 positive monthly RMB numbers** (Jan–Dec) for all 4 platforms: `trip`, `ctrip` (携程), `fliggy` (飞猪), and `agoda`.
- Provide pre-filled `http(s)` search/booking URLs for all 4 platforms in `bookingLinks`.

### 5. Restaurants (`restaurants`: ≥ 15 total; target ≥ 25)
- Every day's `meals.breakfast`, `meals.lunch`, and `meals.dinner` must each list **≥ 5 unique restaurant IDs** that exist in `plan.restaurants`.
- Hard cap: **`avgPriceRmb` ≤ 100 RMB/person** and every `orderingPlans["1".."4"].perPersonRmb` ≤ 100 RMB/person.
- Include authentic `googleRating`, `googleReviewCount`, `googleReviewExcerpt`, `reviewSources` (≥ 1 source such as `"Google Maps"` / `"Tabelog"` / `"大众点评"` / `"Tripadvisor"`), coordinates, `googleMapsUrl`, and `≥ 1` photo ref.
- Provide tailored `orderingPlans` for party sizes **`"1"`, `"2"`, `"3"`, `"4"`**, each listing dishes (`nameZh`, `localName`, `portion`, `priceRmb`), `totalRmb`, `perPersonRmb`, and a practical `orderingTip`.

### 6. Transit, SIM/eSIM, and Foreigner Restrictions
- Every `hourlyBlocks` item with `type: "transit"` **must** include `transitGuide` with: `intro`, `details`, `mode`, `lineName`, `ticketingMethod`, `timetable`, `fareLocal`, `fareRmb`, `boardingSpotFinder` (exact exit/platform/bay instructions), and `referenceUrl`.
- `simOptions`: **≥ 4 channels** (e.g., domestic carrier roaming, eSIM app, Taobao/Alipay pre-order, airport physical SIM, convenience-store SIM), each with `difficulty` integer `1..5`, `realNameRequired`, `priceRmb`, `dataPlan`, `validityDays`, `intro`, `details`, and `purchaseLink`.
- `foreignerRestrictions`: cover `visaPolicy`, `drivingLicensePolicy`, `paymentAndCash`, `localAppBarriers`, and `permitsAndSafetyTips` (≥ 1 actionable item).

## `upsert_plan.mjs` CLI Reference

Script path: `skills/wuhan-global-travel-planner/scripts/upsert_plan.mjs`

| Flag | Description |
| --- | --- |
| `--input <path>` | Required path to candidate `TravelPlan` JSON |
| `--curated` | Write to `data/plans/<slug>.json` instead of default `data/generated/<slug>.json` |
| `--dry-run` | Validate only; write no files and skip index/Android sync |
| `--kml-days <7..15>` | Export KML 2.2 for Days 1..N (to `--kml-out` or stdout; logs move to stderr when streaming KML to stdout) |
| `--kml-out <path>` | Destination file for exported KML (defaults `--kml-days` to `7` if omitted) |
| `--sync-android` | Run `scripts/sync-android-assets.mjs` after saving (note: syncs curated `data/plans/*.json` only, not `data/generated/*.json`) |
| `--repo-root <path>` | Override repository root (defaults to `../../../` relative to the script) |
| `-h`, `--help` | Print CLI usage |
