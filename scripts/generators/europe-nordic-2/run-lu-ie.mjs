import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { luSpec } from "./specs/lu.mjs";
import { ieSpec } from "./specs/ie.mjs";

for (const spec of [luSpec, ieSpec]) {
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(`[OK] ${res.slug} -> ${res.filePath}`, JSON.stringify(res.stats));
}
