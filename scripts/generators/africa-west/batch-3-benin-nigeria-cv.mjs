import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { tgPlan } from "./plans/tg.mjs";
import { bjPlan } from "./plans/bj.mjs";
import { ngPlan } from "./plans/ng.mjs";
import { cvPlan } from "./plans/cv.mjs";

const batch = [tgPlan, bjPlan, ngPlan, cvPlan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
