import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import ss from "./countries/ss.mjs";
import et from "./countries/et.mjs";
import er from "./countries/er.mjs";
import dj from "./countries/dj.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");

const specs = [ss, et, er, dj];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { repoRoot });
  console.log(
    `[OK] ${res.slug} -> ${path.relative(repoRoot, res.filePath)} ` +
      `(zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
