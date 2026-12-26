import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { irSpec } from "./plans/ir.mjs";
import { iqSpec } from "./plans/iq.mjs";
import { yeSpec } from "./plans/ye.mjs";

const batch = [irSpec, iqSpec, yeSpec];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> zones:${res.stats.stayZones}, hotels:${res.stats.hotels}, rests:${res.stats.restaurants}, days:${res.stats.days}, blocks:${res.stats.hourlyBlocks}`
  );
}
