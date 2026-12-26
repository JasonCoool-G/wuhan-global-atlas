import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeValidatedPlan } from "../../lib/plan-builder.mjs";
import tn from "./countries/tn.mjs";
import dz from "./countries/dz.mjs";
import ly from "./countries/ly.mjs";
import sd from "./countries/sd.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");

const specs = [tn, dz, ly, sd];

for (const spec of specs) {
  const res = writeValidatedPlan(spec, { repoRoot });
  console.log(
    `[OK] ${res.slug} -> ${path.relative(repoRoot, res.filePath)} ` +
      `(zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks})`
  );
}
