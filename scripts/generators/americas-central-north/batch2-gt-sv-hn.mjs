import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { specGT } from "./specs/gt.mjs";
import { specSV } from "./specs/sv.mjs";
import { specHN } from "./specs/hn.mjs";

const specs = [specGT, specSV, specHN];

for (const spec of specs) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
