import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { cmSpec } from "./specs/cm.mjs";
import { gaSpec } from "./specs/ga.mjs";
import { cgSpec } from "./specs/cg.mjs";
import { cdSpec } from "./specs/cd.mjs";

const specs = [cmSpec, gaSpec, cgSpec, cdSpec];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
