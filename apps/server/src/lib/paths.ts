import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function resolveRepoRoot(): string {
  const envRoot = process.env.ATLAS_REPO_ROOT?.trim();
  if (envRoot) {
    return path.resolve(envRoot);
  }
  const candidates = [
    path.resolve(__dirname, "../../../.."),
    path.resolve(process.cwd(), "../.."),
    process.cwd(),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate, "packages", "schema", "validate.mjs"))) {
      return candidate;
    }
  }
  return path.resolve(__dirname, "../../../..");
}

export const REPO_ROOT = resolveRepoRoot();
export const SCHEMA_DIR = path.join(REPO_ROOT, "packages", "schema");
export const DATA_DIR = path.join(REPO_ROOT, "data");
export const PLANS_DIR = path.join(DATA_DIR, "plans");
export const GENERATED_DIR = path.join(DATA_DIR, "generated");
export const WORLD_COUNTRIES_PATH = path.join(DATA_DIR, "world-countries.json");
export const PLANS_INDEX_PATH = path.join(PLANS_DIR, "index.json");
export const MEDIA_CACHE_DIR = path.join(DATA_DIR, ".media-cache");
export const WEB_DIST_DIR = path.join(REPO_ROOT, "apps", "web", "dist");
export const WEB_INDEX_HTML = path.join(WEB_DIST_DIR, "index.html");
