import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { foSpec } from "./specs/fo.mjs";

const res = writeValidatedPlan(foSpec, { strictQuality: true });
console.log(`[OK] ${res.slug} -> ${res.filePath}`, JSON.stringify(res.stats));
