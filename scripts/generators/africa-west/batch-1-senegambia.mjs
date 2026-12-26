import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { snPlan } from "./plans/sn.mjs";
import { gmPlan } from "./plans/gm.mjs";
import { gwPlan } from "./plans/gw.mjs";
import { gnPlan } from "./plans/gn.mjs";

const batch = [snPlan, gmPlan, gwPlan, gnPlan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
