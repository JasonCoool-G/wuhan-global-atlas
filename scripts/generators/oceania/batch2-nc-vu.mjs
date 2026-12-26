import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { ncSpec } from "./data-nc.mjs";
import { vuSpec } from "./data-vu.mjs";

const batch = [ncSpec, vuSpec];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones} hotels=${res.stats.hotels} rests=${res.stats.restaurants} days=${res.stats.days} blocks=${res.stats.hourlyBlocks}`
  );
}
