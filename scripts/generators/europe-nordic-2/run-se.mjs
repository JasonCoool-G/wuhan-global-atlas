import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { seSpec } from "./specs/se.mjs";

const res = writeValidatedPlan(seSpec, { strictQuality: true });
console.log(`[OK] ${res.slug} -> ${res.filePath}`, JSON.stringify(res.stats));
