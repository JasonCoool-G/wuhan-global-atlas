import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { ilSpec } from "./plans/il.mjs";
import { psSpec } from "./plans/ps.mjs";
import { lbSpec } from "./plans/lb.mjs";
import { sySpec } from "./plans/sy.mjs";

const batch = [ilSpec, psSpec, lbSpec, sySpec];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> zones:${res.stats.stayZones}, hotels:${res.stats.hotels}, rests:${res.stats.restaurants}, days:${res.stats.days}, blocks:${res.stats.hourlyBlocks}`
  );
}
