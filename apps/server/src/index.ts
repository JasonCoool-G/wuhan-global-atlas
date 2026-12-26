import fs from "node:fs";
import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import { REPO_ROOT, WEB_DIST_DIR, WEB_INDEX_HTML } from "./lib/paths.js";
import { atlasRouter } from "./routes/atlas.js";
import { weatherRouter } from "./routes/weather.js";
import { mediaRouter } from "./routes/media.js";
import { placesRouter } from "./routes/places.js";
import { aiRouter } from "./routes/ai.js";
import { exportRouter } from "./routes/export.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "8mb" }));

// Mount API routes
app.use("/api", atlasRouter);
app.use("/api/weather", weatherRouter);
app.use("/api/media", mediaRouter);
app.use("/api/places", placesRouter);
app.use("/api/ai", aiRouter);
app.use("/api/export", exportRouter);

// JSON 404 for unknown API endpoints
app.use("/api/*", (_req: Request, res: Response) => {
  res.status(404).json({ ok: false, error: "API 接口不存在" });
});

// Serve built web frontend if present
if (fs.existsSync(WEB_INDEX_HTML)) {
  app.use(express.static(WEB_DIST_DIR));
  app.get("*", (_req: Request, res: Response) => {
    res.sendFile(WEB_INDEX_HTML);
  });
}

// Global error handler
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const statusErr = err as { status?: number; type?: string; message?: string };
  if (statusErr?.type === "entity.parse.failed" || statusErr?.status === 400) {
    res.status(400).json({ ok: false, error: "请求体 JSON 格式错误" });
    return;
  }
  const message = err instanceof Error ? err.message : "服务器内部错误";
  console.error("[server error]", message);
  res.status(statusErr?.status && statusErr.status >= 400 ? statusErr.status : 500).json({
    ok: false,
    error: message,
  });
});

const port = Number(process.env.PORT) || 3456;
const host = process.env.HOST || "0.0.0.0";

app.listen(port, host, () => {
  console.log(
    `Wuhan Global Atlas API listening on http://${host === "0.0.0.0" ? "localhost" : host}:${port} (repoRoot=${REPO_ROOT})`
  );
  if (fs.existsSync(WEB_INDEX_HTML)) {
    console.log(`Serving static frontend from ${WEB_DIST_DIR}`);
  }
});
