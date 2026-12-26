import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { aeSpec } from "./plans/ae.mjs";
import { saSpec } from "./plans/sa.mjs";
import { omSpec } from "./plans/om.mjs";
import { qaSpec } from "./plans/qa.mjs";

const batch = [aeSpec, saSpec, omSpec, qaSpec];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> zones:${res.stats.stayZones}, hotels:${res.stats.hotels}, rests:${res.stats.restaurants}, days:${res.stats.days}, blocks:${res.stats.hourlyBlocks}`
  );
}
