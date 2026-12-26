import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { maldivesPlan } from "./plans/mv.mjs";
import { mongoliaPlan } from "./plans/mn.mjs";
import { kyrgyzstanPlan } from "./plans/kg.mjs";

const batch = [maldivesPlan, mongoliaPlan, kyrgyzstanPlan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
