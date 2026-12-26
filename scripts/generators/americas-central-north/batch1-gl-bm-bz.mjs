import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { specGL } from "./specs/gl.mjs";
import { specBM } from "./specs/bm.mjs";
import { specBZ } from "./specs/bz.mjs";

const specs = [specGL, specBM, specBZ];

for (const spec of specs) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
