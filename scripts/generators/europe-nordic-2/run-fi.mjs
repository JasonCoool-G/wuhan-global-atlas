import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { fiSpec } from "./specs/fi.mjs";

const res = writeValidatedPlan(fiSpec, { strictQuality: true });
console.log(`[OK] ${res.slug} -> ${res.filePath}`, JSON.stringify(res.stats));
