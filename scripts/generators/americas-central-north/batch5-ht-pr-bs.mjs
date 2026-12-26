import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { specHT } from "./specs/ht.mjs";
import { specPR } from "./specs/pr.mjs";
import { specBS } from "./specs/bs.mjs";

const specs = [specHT, specPR, specBS];

for (const spec of specs) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
