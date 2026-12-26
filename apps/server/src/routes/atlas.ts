import { Router, type Request, type Response } from "express";
import {
  curatedPlanExists,
  getHealthStats,
  isValidSlug,
  loadAllPlanSummaries,
  loadPlanBySlug,
  loadWorldCountries,
  saveGeneratedPlanAndReindex,
} from "../lib/plans-store.js";
import { loadSchemaModules } from "../lib/schema-bridge.js";

export const atlasRouter = Router();

atlasRouter.get("/health", (_req: Request, res: Response) => {
  const stats = getHealthStats();
  res.json({ ok: true, ...stats });
});

atlasRouter.get("/countries", (_req: Request, res: Response) => {
  res.json(loadWorldCountries());
});

atlasRouter.get("/plans", (req: Request, res: Response) => {
  const index = loadAllPlanSummaries();
  const collection = typeof req.query.collection === "string" ? req.query.collection.trim() : "";
  const archetype = typeof req.query.archetype === "string" ? req.query.archetype.trim() : "";
  const countryIso2 =
    typeof req.query.countryIso2 === "string" ? req.query.countryIso2.trim().toUpperCase() : "";
  const selfDriveRaw =
    typeof req.query.selfDrive === "string" ? req.query.selfDrive.trim().toLowerCase() : "";
  const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";

  const filtered = index.plans.filter((plan) => {
    if (collection && plan.collection !== collection) return false;
    if (archetype && plan.archetype !== archetype) return false;
    if (countryIso2 && plan.countryIso2.toUpperCase() !== countryIso2) return false;
    if (selfDriveRaw === "true" || selfDriveRaw === "1") {
      if (!plan.isSelfDriveRecommended) return false;
    } else if (selfDriveRaw === "false" || selfDriveRaw === "0") {
      if (plan.isSelfDriveRecommended) return false;
    }
    if (q) {
      const haystack = [
        plan.slug,
        plan.title,
        plan.countryNameZh,
        plan.countryIso2,
        plan.regionLabel,
        plan.segmentLabel,
        plan.intro,
        plan.archetype,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  res.json({
    generatedAt: index.generatedAt,
    totalPlans: filtered.length,
    totalAllPlans: index.totalPlans,
    collections: index.collections,
    plans: filtered,
  });
});

atlasRouter.get("/plans/:slug", (req: Request, res: Response) => {
  const slug = req.params.slug;
  if (!isValidSlug(slug)) {
    res.status(400).json({ ok: false, error: "无效的行程 slug" });
    return;
  }
  const found = loadPlanBySlug(slug);
  if (!found) {
    res.status(404).json({ ok: false, error: `未找到行程方案：${slug}` });
    return;
  }
  res.json(found.plan);
});

atlasRouter.post("/plans", async (req: Request, res: Response) => {
  try {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      res.status(400).json({ ok: false, errors: ["请求体必须是 TravelPlan JSON 对象"], warnings: [] });
      return;
    }

    const rawSlug = typeof body.slug === "string" ? body.slug.trim() : "";
    if (!isValidSlug(rawSlug)) {
      res.status(400).json({
        ok: false,
        errors: ["slug 不能为空，且仅允许字母、数字、连字符或下划线（不含斜杠与点号）"],
        warnings: [],
      });
      return;
    }

    if (curatedPlanExists(rawSlug)) {
      res.status(409).json({
        ok: false,
        errors: [`slug "${rawSlug}" 已存在于精选方案中，请更换新的 slug`],
        warnings: [],
      });
      return;
    }

    const { validatePlan } = await loadSchemaModules();
    const validation = validatePlan(body, { expectedSlug: rawSlug });
    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        errors: validation.errors,
        warnings: validation.warnings,
        stats: validation.stats,
      });
      return;
    }

    const saved = await saveGeneratedPlanAndReindex(body);
    const warnings = saved.indexWarning
      ? [...validation.warnings, `索引更新提示：${saved.indexWarning}`]
      : validation.warnings;

    res.status(201).json({
      ok: true,
      plan: body,
      warnings,
      stats: validation.stats,
      source: "generated",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "保存方案失败";
    res.status(500).json({ ok: false, error: message });
  }
});
