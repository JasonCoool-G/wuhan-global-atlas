import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { planPhPalawan } from "./ph-palawan-coron-elnido.mjs";
import { planPhVisayas } from "./ph-visayas-cebu-bohol-siargao.mjs";
import { planPhLuzonBatanes } from "./ph-luzon-cordillera-batanes.mjs";

const plans = [
  planPhPalawan,
  planPhVisayas,
  planPhLuzonBatanes,
];

for (const spec of plans) {
  const res = writeValidatedPlan(spec);
  console.log(`[OK] ${res.slug} -> ${res.filePath}`, JSON.stringify(res.stats));
}
