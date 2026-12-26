import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { specNI } from "./specs/ni.mjs";
import { specCR } from "./specs/cr.mjs";
import { specPA } from "./specs/pa.mjs";

const specs = [specNI, specCR, specPA];

for (const spec of specs) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
