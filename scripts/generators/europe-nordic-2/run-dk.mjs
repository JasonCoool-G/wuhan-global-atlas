import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import { dkSpec } from "./specs/dk.mjs";

const res = writeValidatedPlan(dkSpec, { strictQuality: true });
console.log(`[OK] ${res.slug} -> ${res.filePath}`, JSON.stringify(res.stats));
