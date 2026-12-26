import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { specCU } from "./specs/cu.mjs";
import { specJM } from "./specs/jm.mjs";
import { specDO } from "./specs/do.mjs";

const specs = [specCU, specJM, specDO];

for (const spec of specs) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
