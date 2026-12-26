import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { zaSpec } from "./specs/za.mjs";
import { naSpec } from "./specs/na.mjs";
import { bwSpec } from "./specs/bw.mjs";

const specs = [zaSpec, naSpec, bwSpec];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
