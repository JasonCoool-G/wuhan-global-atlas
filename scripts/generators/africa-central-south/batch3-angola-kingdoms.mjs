import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { aoSpec } from "./specs/ao.mjs";
import { lsSpec } from "./specs/ls.mjs";
import { szSpec } from "./specs/sz.mjs";

const specs = [aoSpec, lsSpec, szSpec];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
