#!/usr/bin/env node
/**
 * Validate, persist, index, optionally export KML, and optionally sync Android assets
 * for a Wuhan Global Atlas TravelPlan JSON file.
 *
 * Zero external dependencies (Node.js >= 20 ESM).
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_REPO_ROOT = path.resolve(__dirname, "../../..");

const USAGE = `Usage:
  node skills/wuhan-global-travel-planner/scripts/upsert_plan.mjs --input <path> [options]

Options:
  --input <path>        Path to candidate TravelPlan JSON file (required)
  --curated             Save to data/plans/<slug>.json (default: data/generated/<slug>.json)
  --dry-run             Validate only; do not write plan, index, world-countries, KML file, or sync Android
  --kml-days <7..15>    Export KML 2.2 for the first N days (7..15) to --kml-out or stdout
  --kml-out <path>      Output path for KML file (implies --kml-days 7 if --kml-days is omitted)
  --sync-android        Run scripts/sync-android-assets.mjs after saving (copies curated data/plans/*)
  --repo-root <path>    Repository root path (default: auto-resolved ../../../ from script)
  -h, --help            Show this help message and exit
`;

function parseArgs(argv) {
  const opts = {
    input: null,
    curated: false,
    dryRun: false,
    kmlDays: null,
    kmlOut: null,
    syncAndroid: false,
    repoRoot: DEFAULT_REPO_ROOT,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
    } else if (arg === "--curated") {
      opts.curated = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--sync-android") {
      opts.syncAndroid = true;
    } else if (arg === "--input") {
      opts.input = requireValue(argv, ++i, "--input");
    } else if (arg.startsWith("--input=")) {
      opts.input = arg.slice("--input=".length);
    } else if (arg === "--kml-days") {
      opts.kmlDays = requireValue(argv, ++i, "--kml-days");
    } else if (arg.startsWith("--kml-days=")) {
      opts.kmlDays = arg.slice("--kml-days=".length);
    } else if (arg === "--kml-out") {
      opts.kmlOut = requireValue(argv, ++i, "--kml-out");
    } else if (arg.startsWith("--kml-out=")) {
      opts.kmlOut = arg.slice("--kml-out=".length);
    } else if (arg === "--repo-root") {
      opts.repoRoot = requireValue(argv, ++i, "--repo-root");
    } else if (arg.startsWith("--repo-root=")) {
      opts.repoRoot = arg.slice("--repo-root=".length);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return opts;
}

function requireValue(argv, index, flagName) {
  if (index >= argv.length || argv[index] === undefined || argv[index].length === 0) {
    throw new Error(`Missing value for ${flagName}`);
  }
  return argv[index];
}

function parseKmlDays(rawValue, hasKmlOut) {
  if (rawValue === null) {
    return hasKmlOut ? 7 : null;
  }
  if (!/^\d+$/.test(String(rawValue).trim())) {
    throw new Error(`Invalid --kml-days value "${rawValue}": must be an integer in 7..15`);
  }
  const parsed = Number.parseInt(String(rawValue).trim(), 10);
  if (parsed < 7 || parsed > 15) {
    throw new Error(`Invalid --kml-days value ${parsed}: must be between 7 and 15`);
  }
  return parsed;
}

async function importRepoModule(repoRoot, relPath) {
  const primary = path.join(repoRoot, relPath);
  const fallback = path.join(DEFAULT_REPO_ROOT, relPath);
  const target = fs.existsSync(primary) ? primary : fallback;
  if (!fs.existsSync(target)) {
    throw new Error(`Required module not found: ${primary}`);
  }
  return import(pathToFileURL(target).href);
}

function printValidation(label, result, log) {
  const status = result.valid ? "PASS" : "FAIL";
  log(`[${status}] ${label} (${result.errors.length} error(s), ${result.warnings.length} warning(s))`);
  for (const err of result.errors) {
    log(`  ERROR: ${err}`);
  }
  for (const warn of result.warnings) {
    log(`  WARN:  ${warn}`);
  }
  if (result.stats && Object.keys(result.stats).length > 0) {
    const summary = Object.entries(result.stats)
      .map(([k, v]) => `${k}=${v}`)
      .join(", ");
    log(`  Stats: ${summary}`);
  }
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}\n`);
    console.error(USAGE);
    process.exit(1);
  }

  if (opts.help) {
    process.stdout.write(USAGE);
    process.exit(0);
  }

  if (!opts.input) {
    console.error("Error: --input <path> is required.\n");
    console.error(USAGE);
    process.exit(1);
  }

  let kmlDays;
  try {
    kmlDays = parseKmlDays(opts.kmlDays, Boolean(opts.kmlOut));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }

  // Keep stdout pure XML when KML is streamed to stdout.
  const kmlToStdout = kmlDays !== null && !opts.kmlOut;
  const log = kmlToStdout ? (msg) => console.error(msg) : (msg) => console.log(msg);

  const repoRoot = path.resolve(opts.repoRoot);
  const inputPath = path.resolve(opts.input);

  if (!fs.existsSync(inputPath)) {
    console.error(`Error: Input file not found: ${inputPath}`);
    process.exit(1);
  }

  let plan;
  try {
    const raw = fs.readFileSync(inputPath, "utf8");
    plan = JSON.parse(raw);
  } catch (err) {
    console.error(`Error: Failed to read/parse JSON from ${inputPath}: ${err.message}`);
    process.exit(1);
  }

  let validateMod;
  try {
    validateMod = await importRepoModule(repoRoot, "packages/schema/validate.mjs");
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }

  const expectedSlug =
    plan && typeof plan === "object" && typeof plan.slug === "string" && plan.slug.trim().length > 0
      ? plan.slug.trim()
      : undefined;

  const validation = validateMod.validatePlan(plan, { expectedSlug });
  printValidation(inputPath, validation, log);

  if (!validation.valid) {
    console.error("Aborted: plan failed schema validation. No files were written.");
    process.exit(1);
  }

  const slug = plan.slug;
  if (/[\\/.]/.test(slug) || path.basename(slug) !== slug) {
    console.error(`Error: Unsafe slug "${slug}"`);
    process.exit(1);
  }

  const targetDir = opts.curated
    ? path.join(repoRoot, "data", "plans")
    : path.join(repoRoot, "data", "generated");
  const targetPath = path.join(targetDir, `${slug}.json`);
  const curatedShadowPath = path.join(repoRoot, "data", "plans", `${slug}.json`);

  if (!opts.curated && fs.existsSync(curatedShadowPath)) {
    log(
      `  WARN:  Curated plan already exists at ${curatedShadowPath}; ` +
        `build-index prioritizes data/plans/ over data/generated/ for duplicate slugs.`
    );
  }

  let kmlContent = null;
  if (kmlDays !== null) {
    const kmlMod = await importRepoModule(repoRoot, "packages/schema/kml-export.mjs");
    kmlContent = kmlMod.exportPlanToKml(plan, kmlDays);
  }

  if (opts.dryRun) {
    log(`[DRY-RUN] Validation passed for "${slug}". Would write: ${targetPath}`);
    if (kmlDays !== null && opts.kmlOut) {
      log(`[DRY-RUN] KML (${kmlDays} days, ${Buffer.byteLength(kmlContent, "utf8")} bytes) generated in memory; skipped writing ${path.resolve(opts.kmlOut)}`);
    } else if (kmlToStdout) {
      log(`[DRY-RUN] Streaming KML (${kmlDays} days) to stdout; no files written.`);
      await new Promise((resolve, reject) => {
        process.stdout.write(kmlContent, (err) => (err ? reject(err) : resolve()));
      });
    }
    if (opts.syncAndroid) {
      log("[DRY-RUN] Skipped scripts/sync-android-assets.mjs");
    }
    return;
  }

  // Persist validated plan JSON
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(targetPath, JSON.stringify(plan, null, 2) + "\n", "utf8");
  log(`Saved plan -> ${targetPath} (${opts.curated ? "curated" : "generated"})`);

  // Rebuild data/plans/index.json and sync planSlugs in data/world-countries.json
  const buildIndexMod = await importRepoModule(repoRoot, "packages/schema/build-index.mjs");
  const indexResult = buildIndexMod.buildIndex({ repoRoot });
  log(
    `Rebuilt index -> ${indexResult.indexPath}\n` +
      `  totalPlans: ${indexResult.totalPlans} ` +
      `(asia_wuhan=${indexResult.collections.asia_wuhan}, ` +
      `budget_paradise=${indexResult.collections.budget_paradise}, ` +
      `global_flagship=${indexResult.collections.global_flagship})\n` +
      `  world-countries linked: ${indexResult.linkedCountries} (${indexResult.updatedCountries} updated)`
  );

  // Optional Android asset sync
  if (opts.syncAndroid) {
    const syncScript = path.join(repoRoot, "scripts", "sync-android-assets.mjs");
    if (!fs.existsSync(syncScript)) {
      console.error(`Error: Android sync script not found: ${syncScript}`);
      process.exit(1);
    }
    if (!opts.curated) {
      log(
        "  WARN:  scripts/sync-android-assets.mjs copies data/plans/*.json and index.json only " +
          "(not data/generated/*.json). Pass --curated to bundle this plan into Android assets."
      );
    }
    const syncRes = spawnSync(process.execPath, [syncScript], {
      cwd: repoRoot,
      encoding: "utf8",
    });
    if (syncRes.stdout) log(syncRes.stdout.trimEnd());
    if (syncRes.stderr) console.error(syncRes.stderr.trimEnd());
    if (syncRes.status !== 0) {
      console.error(`Error: sync-android-assets.mjs exited with code ${syncRes.status}`);
      process.exit(syncRes.status || 1);
    }
  }

  // Optional KML export
  if (kmlDays !== null) {
    if (opts.kmlOut) {
      const kmlOutPath = path.resolve(opts.kmlOut);
      fs.mkdirSync(path.dirname(kmlOutPath), { recursive: true });
      fs.writeFileSync(kmlOutPath, kmlContent, "utf8");
      log(`Exported KML (${kmlDays} days) -> ${kmlOutPath}`);
    } else {
      await new Promise((resolve, reject) => {
        process.stdout.write(kmlContent, (err) => (err ? reject(err) : resolve()));
      });
    }
  }
}

main().catch((err) => {
  console.error(`Fatal error: ${err?.stack || err?.message || err}`);
  process.exit(1);
});
