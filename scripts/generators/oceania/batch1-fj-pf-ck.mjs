import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { fjSpec } from "./data-fj.mjs";
import { pfSpec } from "./data-pf.mjs";
import { ckSpec } from "./data-ck.mjs";

const batch = [fjSpec, pfSpec, ckSpec];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones} hotels=${res.stats.hotels} rests=${res.stats.restaurants} days=${res.stats.days} blocks=${res.stats.hourlyBlocks}`
  );
}
