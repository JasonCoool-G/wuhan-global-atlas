import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import so from "./countries/so.mjs";
import ke from "./countries/ke.mjs";
import tz from "./countries/tz.mjs";
import ug from "./countries/ug.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");

const specs = [so, ke, tz, ug];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { repoRoot });
  console.log(
    `[OK] ${res.slug} -> ${path.relative(repoRoot, res.filePath)} ` +
      `(zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
