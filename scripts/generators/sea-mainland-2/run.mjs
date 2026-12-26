import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { writeValidatedPlan } from "../../lib/plan-builder.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");

const ALL_SLUGS = [
  "vn-north-loop-hagiang-sapa",
  "vn-south-central-phuquoc",
  "my-sarawak-borneo-rainforest",
  "my-east-coast-islands-taman-negara",
  "kh-mekong-cardamom-battambang",
  "la-south-pakse-bolaven-si-phan-don",
  "sg-urban-islands-bintan",
];

const targetSlugs = process.argv.slice(2).length > 0 ? process.argv.slice(2) : ALL_SLUGS;

for (const slug of targetSlugs) {
  const modPath = path.join(__dirname, `${slug}.mjs`);
  const mod = await import(pathToFileURL(modPath).href);
  const res = writeValidatedPlan(mod.planSpec, { repoRoot, strictQuality: true });
  console.log(
    `[OK] ${res.slug} -> ${path.relative(repoRoot, res.filePath)} | ` +
      `zones=${res.stats.stayZones}, hotels=${res.stats.hotels}, rests=${res.stats.restaurants}, ` +
      `days=${res.stats.days}, blocks=${res.stats.hourlyBlocks}`
  );
}
