/**
 * Sync compiled world-countries.json, plan index, and all curated plan JSONs
 * into the Android app offline assets directory.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const dataDir = path.join(repoRoot, "data");
const plansSrcDir = path.join(dataDir, "plans");
const worldSrcPath = path.join(dataDir, "world-countries.json");
const indexSrcPath = path.join(plansSrcDir, "index.json");

const androidAssetsDataDir = path.join(
  repoRoot,
  "apps",
  "android",
  "app",
  "src",
  "main",
  "assets",
  "data"
);
const androidAssetsPlansDir = path.join(androidAssetsDataDir, "plans");

function copyWithSize(src, dst) {
  fs.copyFileSync(src, dst);
  return fs.statSync(dst).size;
}

function main() {
  if (!fs.existsSync(worldSrcPath)) {
    throw new Error(`Missing source file: ${worldSrcPath}`);
  }
  if (!fs.existsSync(plansSrcDir)) {
    throw new Error(`Missing source directory: ${plansSrcDir}`);
  }

  fs.mkdirSync(androidAssetsPlansDir, { recursive: true });

  // Clean stale *.json plan files (keeping index.json to be overwritten)
  let removedStale = 0;
  for (const entry of fs.readdirSync(androidAssetsPlansDir)) {
    if (entry.endsWith(".json")) {
      fs.unlinkSync(path.join(androidAssetsPlansDir, entry));
      removedStale += 1;
    }
  }

  let totalBytes = 0;
  totalBytes += copyWithSize(worldSrcPath, path.join(androidAssetsDataDir, "world-countries.json"));

  let hasIndex = false;
  if (fs.existsSync(indexSrcPath)) {
    totalBytes += copyWithSize(indexSrcPath, path.join(androidAssetsPlansDir, "index.json"));
    hasIndex = true;
  } else {
    console.warn(`Warning: ${indexSrcPath} not found. Run npm run build-index first.`);
  }

  const planFiles = fs
    .readdirSync(plansSrcDir)
    .filter((f) => f.endsWith(".json") && f !== "index.json")
    .sort();

  for (const file of planFiles) {
    totalBytes += copyWithSize(
      path.join(plansSrcDir, file),
      path.join(androidAssetsPlansDir, file)
    );
  }

  const kb = (totalBytes / 1024).toFixed(1);
  console.log(
    `Synced Android assets -> ${androidAssetsDataDir}\n` +
      `  world-countries.json: copied\n` +
      `  plans/index.json: ${hasIndex ? "copied" : "skipped (missing)"}\n` +
      `  plans/*.json: ${planFiles.length} copied (${removedStale} stale removed)\n` +
      `  total size: ${kb} KB`
  );
}

main();
