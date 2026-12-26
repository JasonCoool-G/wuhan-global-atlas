import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { deSpec } from "./specs/de.mjs";
import { atSpec } from "./specs/at.mjs";
import { nlSpec } from "./specs/nl.mjs";
import { beSpec } from "./specs/be.mjs";

const specs = [deSpec, atSpec, nlSpec, beSpec];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
