import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { slPlan } from "./plans/sl.mjs";
import { lrPlan } from "./plans/lr.mjs";
import { ciPlan } from "./plans/ci.mjs";
import { ghPlan } from "./plans/gh.mjs";

const batch = [slPlan, lrPlan, ciPlan, ghPlan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
