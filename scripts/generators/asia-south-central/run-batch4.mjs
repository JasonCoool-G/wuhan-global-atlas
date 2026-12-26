import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { armeniaPlan } from "./plans/am.mjs";
import { azerbaijanPlan } from "./plans/az.mjs";
import { cyprusPlan } from "./plans/cy.mjs";

const batch = [armeniaPlan, azerbaijanPlan, cyprusPlan];

for (const spec of batch) {
  const res = writeValidatedPlan(spec);
  console.log(
    `[OK] ${res.slug} -> ${res.filePath} | zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
