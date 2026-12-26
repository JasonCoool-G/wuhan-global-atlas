import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { zwSpec } from "./specs/zw.mjs";
import { zmSpec } from "./specs/zm.mjs";
import { mwSpec } from "./specs/mw.mjs";
import { mzSpec } from "./specs/mz.mjs";

const specs = [zwSpec, zmSpec, mwSpec, mzSpec];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
