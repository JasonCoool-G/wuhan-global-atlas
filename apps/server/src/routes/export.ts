import { Router, type Request, type Response } from "express";
import { isValidSlug, loadPlanBySlug } from "../lib/plans-store.js";
import { loadSchemaModules } from "../lib/schema-bridge.js";

export const exportRouter = Router();

exportRouter.get("/kml/:slug", async (req: Request, res: Response) => {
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

  const rawDays = req.query.days !== undefined ? Number(req.query.days) : 7;
  const totalDays = Array.isArray(found.plan.days) ? found.plan.days.length : 15;
  const days = Number.isFinite(rawDays)
    ? Math.max(1, Math.min(Math.max(1, Math.min(15, totalDays)), Math.floor(rawDays)))
    : Math.min(7, totalDays || 7);

  try {
    const { exportPlanToKml } = await loadSchemaModules();
    const kml = exportPlanToKml(found.plan, days);
    const filename = `${slug}-${days}d.kml`;
    res.setHeader("Content-Type", "application/vnd.google-earth.kml+xml; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(kml);
  } catch (err) {
    const message = err instanceof Error ? err.message : "KML 导出失败";
    res.status(500).json({ ok: false, error: message });
  }
});
