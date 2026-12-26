import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import rw from "./countries/rw.mjs";
import bi from "./countries/bi.mjs";
import mg from "./countries/mg.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");

const specs = [rw, bi, mg];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { repoRoot });
  console.log(
    `[OK] ${res.slug} -> ${path.relative(repoRoot, res.filePath)} ` +
      `(zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
