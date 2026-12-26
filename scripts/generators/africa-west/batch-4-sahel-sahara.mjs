import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { mrPlan } from "./plans/mr.mjs";
import { nePlan } from "./plans/ne.mjs";
import { bfPlan } from "./plans/bf.mjs";
import { mlPlan } from "./plans/ml.mjs";

const batch = [mrPlan, nePlan, bfPlan, mlPlan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
