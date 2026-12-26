import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validatePlan } from "../../../packages/schema/validate.mjs";
import { exportPlanToKml } from "../../../packages/schema/kml-export.mjs";
import { runQualityGuard } from "../../lib/plan-builder.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");

const manifest = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "scripts/lib/target-manifest.json"), "utf8")
);
const world = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "data/world-countries.json"), "utf8")
);
const worldByIso = Object.fromEntries(world.map((c) => [c.iso2, c]));
const manifestBySlug = Object.fromEntries(manifest.map((m) => [m.slug, m]));

const slugs = [
  "vn-north-loop-hagiang-sapa",
  "vn-south-central-phuquoc",
  "my-sarawak-borneo-rainforest",
  "my-east-coast-islands-taman-negara",
  "kh-mekong-cardamom-battambang",
  "la-south-pakse-bolaven-si-phan-don",
  "sg-urban-islands-bintan",
];

let failed = false;
for (const slug of slugs) {
  const plan = JSON.parse(
    fs.readFileSync(path.join(repoRoot, `data/plans/${slug}.json`), "utf8")
  );
  const m = manifestBySlug[slug];
  const w = worldByIso[plan.countryIso2];
  const val = validatePlan(plan, { expectedSlug: slug });
  const q = runQualityGuard(plan);
  const kml7 = exportPlanToKml(plan, 7);
  const kml15 = exportPlanToKml(plan, 15);
  const kmlOk = kml7.includes("<kml") && kml15.includes("<kml");
  const manifestMatch =
    plan.slug === m.slug &&
    plan.countryIso2 === m.countryIso2 &&
    plan.collection === m.collection &&
    plan.regionLabel === m.regionLabel;

  const lats = plan.days.flatMap((d) => d.hourlyBlocks.map((b) => b.lat)).sort((a, b) => a - b);
  const lngs = plan.days.flatMap((d) => d.hourlyBlocks.map((b) => b.lng)).sort((a, b) => a - b);
  const medLat = lats[Math.floor(lats.length / 2)];
  const medLng = lngs[Math.floor(lngs.length / 2)];
  const dLat = Math.abs(medLat - w.lat).toFixed(2);
  const dLng = Math.abs(medLng - w.lng).toFixed(2);
  const transitCount = plan.days.reduce(
    (a, d) => a + d.hourlyBlocks.filter((b) => b.type === "transit").length,
    0
  );

  console.log(
    `[AUDIT] ${slug}: valid=${val.valid} err=${val.errors.length} warn=${val.warnings.length} qual=${q.length} ` +
      `kml=${kmlOk} manifest=${manifestMatch} zones=${val.stats.stayZones} hotels=${val.stats.hotels} ` +
      `rests=${val.stats.restaurants} blocks=${val.stats.hourlyBlocks} transits=${transitCount} ` +
      `med=(${medLat.toFixed(2)},${medLng.toFixed(2)}) delta=(${dLat},${dLng})`
  );
  if (!val.valid || val.errors.length || val.warnings.length || q.length || !kmlOk || !manifestMatch) {
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
