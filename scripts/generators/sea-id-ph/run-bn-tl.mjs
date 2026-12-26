import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { planBnBrunei } from "./bn-bandar-ulu-temburong.mjs";
import { planTlTimorLeste } from "./tl-dili-atauro-jaco.mjs";

const plans = [
  planBnBrunei,
  planTlTimorLeste,
];

for (const spec of plans) {
  const res = writeValidatedPlan(spec);
  console.log(`[OK] ${res.slug} -> ${res.filePath}`, JSON.stringify(res.stats));
}
