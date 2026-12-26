import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { bhSpec } from "./plans/bh.mjs";
import { kwSpec } from "./plans/kw.mjs";
import { joSpec } from "./plans/jo.mjs";

const batch = [bhSpec, kwSpec, joSpec];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> zones:${res.stats.stayZones}, hotels:${res.stats.hotels}, rests:${res.stats.restaurants}, days:${res.stats.days}, blocks:${res.stats.hourlyBlocks}`
  );
}
