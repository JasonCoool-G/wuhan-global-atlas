import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { planIdJavaGrandRail } from "./id-java-grand-rail.mjs";
import { planIdEasternIslands } from "./id-eastern-islands-komodo-rajaampat.mjs";
import { planIdWildThreeIslands } from "./id-northern-sumatra-sulawesi-kalimantan.mjs";

const plans = [
  planIdJavaGrandRail,
  planIdEasternIslands,
  planIdWildThreeIslands,
];

for (const spec of plans) {
  const res = writeValidatedPlan(spec);
  console.log(`[OK] ${res.slug} -> ${res.filePath}`, JSON.stringify(res.stats));
}
