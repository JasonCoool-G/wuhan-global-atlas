import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { writeValidatedPlan } from "../../lib/plan-builder.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ALL_KEYS = ["ad", "li", "mc", "sm", "va", "mt"];

const requested = process.argv.slice(2).map((s) => s.toLowerCase());
const keys = requested.length > 0 ? requested : ALL_KEYS;

for (const key of keys) {
  const specPath = path.join(__dirname, "specs", `${key}.mjs`);
  const mod = await import(pathToFileURL(specPath).href);
  const spec = mod[`${key}Spec`] || mod.default;
  if (!spec) {
    throw new Error(`No spec export found in ${specPath}`);
  }
  const res = writeValidatedPlan(spec, { strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
