import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { indiaPlan } from "./plans/in.mjs";
import { pakistanPlan } from "./plans/pk.mjs";
import { bangladeshPlan } from "./plans/bd.mjs";
import { bhutanPlan } from "./plans/bt.mjs";

const batch = [indiaPlan, pakistanPlan, bangladeshPlan, bhutanPlan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
