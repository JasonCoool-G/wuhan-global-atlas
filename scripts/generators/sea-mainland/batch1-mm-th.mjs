import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { planSpec as mmClassic } from "./plans/mm-classic-bagan-inle-mandalay.mjs";
import { planSpec as mmSouth } from "./plans/mm-south-mon-ngapali.mjs";
import { planSpec as thIsan } from "./plans/th-isan-east-gulf.mjs";

const batch = [mmClassic, mmSouth, thIsan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} (zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rest=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
