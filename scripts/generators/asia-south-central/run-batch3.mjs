import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { tajikistanPlan } from "./plans/tj.mjs";
import { turkmenistanPlan } from "./plans/tm.mjs";
import { afghanistanPlan } from "./plans/af.mjs";

const batch = [tajikistanPlan, turkmenistanPlan, afghanistanPlan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
