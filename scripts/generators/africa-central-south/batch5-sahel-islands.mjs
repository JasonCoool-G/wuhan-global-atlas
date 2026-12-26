import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { cfSpec } from "./specs/cf.mjs";
import { tdSpec } from "./specs/td.mjs";
import { gqSpec } from "./specs/gq.mjs";
import { stSpec } from "./specs/st.mjs";

const specs = [cfSpec, tdSpec, gqSpec, stSpec];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
