import { Router, type Request, type Response } from "express";
import { z } from "zod";
import {
  curatedPlanExists,
  isValidSlug,
  sanitizeSlug,
  saveGeneratedPlanAndReindex,
} from "../lib/plans-store.js";
import { loadSchemaModules } from "../lib/schema-bridge.js";

export const aiRouter = Router();

const MISSING_KEY_MESSAGE =
  "未配置 AI API Key。请点击右上角「设置」，填写 Gemini API Key（或切换至 OpenAI / DeepSeek 兼容模式并配置对应 Key 与 Base URL），也可在服务端环境变量中设置 GEMINI_API_KEY。";

const providerSchema = z.enum(["gemini", "openai"]).optional().default("gemini");

const generatePlanSchema = z.object({
  countryName: z.string().trim().min(1, "请填写目标国家或地区名称"),
  countryIso2: z.string().trim().optional(),
  regionLabel: z.string().trim().optional(),
  daysHint: z.number().int().min(7).max(15).optional().default(15),
  focus: z.string().trim().max(500).optional(),
  provider: providerSchema,
  apiKey: z.string().trim().optional(),
  baseUrl: z.string().trim().optional(),
  model: z.string().trim().optional(),
  serperKey: z.string().trim().optional(),
});

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "model", "system"]),
        content: z.string().min(1),
      })
    )
    .min(1, "messages 不能为空"),
  context: z
    .object({
      countryName: z.string().optional(),
      planTitle: z.string().optional(),
      dayNumber: z.number().int().optional(),
      partySize: z.number().int().min(1).max(4).optional(),
      budgetRmb: z.number().optional(),
      mode: z.enum(["copilot", "bilingual_card"]).optional().default("copilot"),
    })
    .optional(),
  provider: providerSchema,
  apiKey: z.string().trim().optional(),
  baseUrl: z.string().trim().optional(),
  model: z.string().trim().optional(),
});

interface LlmCallOptions {
  provider: "gemini" | "openai";
  apiKey: string;
  baseUrl?: string;
  model?: string;
  systemPrompt: string;
  messages: Array<{ role: "user" | "assistant" | "model"; content: string }>;
  jsonMode?: boolean;
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
}

interface LlmCallResult {
  text: string;
  provider: "gemini" | "openai";
  model: string;
}

function resolveApiKey(provider: "gemini" | "openai", requestKey?: string): string {
  const k = requestKey?.trim();
  if (k) return k;
  if (provider === "gemini") {
    return (process.env.GEMINI_API_KEY || "").trim();
  }
  return (process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || "").trim();
}

function normalizeGeminiEndpoint(baseUrl: string | undefined, model: string, apiKey: string): string {
  const base = (baseUrl || process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com")
    .trim()
    .replace(/\/+$/, "");
  return `${base}/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
}

function normalizeOpenAiEndpoint(baseUrl: string | undefined): string {
  const base = (baseUrl || process.env.OPENAI_BASE_URL || "https://api.openai.com/v1")
    .trim()
    .replace(/\/+$/, "");
  if (base.endsWith("/chat/completions")) {
    return base;
  }
  return `${base}/chat/completions`;
}

async function callLlm(opts: LlmCallOptions): Promise<LlmCallResult> {
  const timeoutMs = opts.timeoutMs ?? 45_000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    if (opts.provider === "gemini") {
      const model = opts.model?.trim() || "gemini-2.5-flash";
      const url = normalizeGeminiEndpoint(opts.baseUrl, model, opts.apiKey);
      const body: Record<string, unknown> = {
        systemInstruction: { parts: [{ text: opts.systemPrompt }] },
        contents: opts.messages.map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }],
        })),
        generationConfig: {
          temperature: opts.temperature ?? (opts.jsonMode ? 0.3 : 0.7),
          ...(opts.maxTokens ? { maxOutputTokens: opts.maxTokens } : {}),
          ...(opts.jsonMode ? { responseMimeType: "application/json" } : {}),
        },
      };

      const resp = await fetch(url, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        throw new Error(`Gemini API 返回错误 (${resp.status}): ${errText.slice(0, 300)}`);
      }

      const data = (await resp.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
          finishReason?: string;
        }>;
      };
      const parts = data.candidates?.[0]?.content?.parts ?? [];
      const text = parts
        .map((p) => p.text ?? "")
        .join("")
        .trim();
      if (!text) {
        throw new Error(
          `Gemini 未返回有效文本（finishReason=${data.candidates?.[0]?.finishReason ?? "unknown"}）`
        );
      }
      return { text, provider: "gemini", model };
    }

    // OpenAI / DeepSeek compatible mode
    const model = opts.model?.trim() || "gpt-4o-mini";
    const url = normalizeOpenAiEndpoint(opts.baseUrl);
    const openAiMessages = [
      { role: "system", content: opts.systemPrompt },
      ...opts.messages.map((m) => ({
        role: m.role === "model" ? "assistant" : m.role,
        content: m.content,
      })),
    ];

    const sendOpenAi = async (includeResponseFormat: boolean) => {
      const body: Record<string, unknown> = {
        model,
        messages: openAiMessages,
        temperature: opts.temperature ?? (opts.jsonMode ? 0.3 : 0.7),
        ...(opts.maxTokens ? { max_tokens: opts.maxTokens } : {}),
        ...(includeResponseFormat ? { response_format: { type: "json_object" } } : {}),
      };
      return fetch(url, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${opts.apiKey}`,
        },
        body: JSON.stringify(body),
      });
    };

    let resp = await sendOpenAi(Boolean(opts.jsonMode));
    if (!resp.ok && opts.jsonMode && resp.status === 400) {
      const firstErr = await resp.text().catch(() => "");
      if (/response_format|json_object/i.test(firstErr)) {
        resp = await sendOpenAi(false);
      } else {
        throw new Error(`OpenAI 兼容 API 返回错误 (${resp.status}): ${firstErr.slice(0, 300)}`);
      }
    }

    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`OpenAI 兼容 API 返回错误 (${resp.status}): ${errText.slice(0, 300)}`);
    }

    const data = (await resp.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = (data.choices?.[0]?.message?.content ?? "").trim();
    if (!text) {
      throw new Error("OpenAI 兼容 API 未返回有效文本内容");
    }
    return { text, provider: "openai", model };
  } finally {
    clearTimeout(timer);
  }
}

function extractJsonObject(raw: string): unknown {
  let cleaned = raw.trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) {
    cleaned = fenced[1].trim();
  }
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("AI 返回内容无法解析为合法 JSON 对象");
  }
}

async function fetchSerperContext(countryName: string, serperKey: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const resp = await fetch("https://google.serper.dev/search", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": serperKey,
      },
      body: JSON.stringify({
        q: `${countryName} travel transit SIM card visa Chinese passport budget hotels`,
        num: 6,
      }),
    });
    if (!resp.ok) return "";
    const data = (await resp.json()) as {
      organic?: Array<{ title?: string; snippet?: string; link?: string }>;
    };
    const lines = (data.organic ?? [])
      .slice(0, 5)
      .map((item) => `- ${item.title ?? ""}: ${item.snippet ?? ""} (${item.link ?? ""})`);
    return lines.length > 0 ? `\n实时联网检索参考摘要：\n${lines.join("\n")}\n` : "";
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

function normalizeGeneratedPlan(
  raw: Record<string, unknown>,
  fallbackCountryIso2?: string
): Record<string, unknown> {
  const plan: Record<string, unknown> = { ...raw };

  if (typeof plan.countryIso2 === "string") {
    plan.countryIso2 = plan.countryIso2.trim().toUpperCase().slice(0, 2);
  } else if (fallbackCountryIso2 && /^[A-Za-z]{2}$/.test(fallbackCountryIso2)) {
    plan.countryIso2 = fallbackCountryIso2.toUpperCase();
  }

  let slug = typeof plan.slug === "string" ? sanitizeSlug(plan.slug) : "";
  if (!slug || !isValidSlug(slug)) {
    const isoPrefix = typeof plan.countryIso2 === "string" ? plan.countryIso2.toLowerCase() : "trip";
    slug = sanitizeSlug(`${isoPrefix}-ai-${Date.now().toString(36)}`);
  }
  if (curatedPlanExists(slug)) {
    slug = sanitizeSlug(`${slug}-ai-${Date.now().toString(36).slice(-4)}`);
  }
  plan.slug = slug;

  // Sync stayZones keys with zone.id and ensure hotels are sorted descending by rating.
  if (plan.stayZones && typeof plan.stayZones === "object" && !Array.isArray(plan.stayZones)) {
    const zones = plan.stayZones as Record<string, Record<string, unknown>>;
    const fixedZones: Record<string, Record<string, unknown>> = {};
    for (const [key, zone] of Object.entries(zones)) {
      if (!zone || typeof zone !== "object") continue;
      const hotels = Array.isArray(zone.hotels)
        ? [...(zone.hotels as Array<Record<string, unknown>>)].sort(
            (a, b) => Number(b.rating ?? 0) - Number(a.rating ?? 0)
          )
        : [];
      fixedZones[key] = { ...zone, id: key, hotels };
    }
    plan.stayZones = fixedZones;
  }

  // Sync restaurants keys with rest.id.
  if (plan.restaurants && typeof plan.restaurants === "object" && !Array.isArray(plan.restaurants)) {
    const rests = plan.restaurants as Record<string, Record<string, unknown>>;
    const fixedRests: Record<string, Record<string, unknown>> = {};
    for (const [key, rest] of Object.entries(rests)) {
      if (!rest || typeof rest !== "object") continue;
      fixedRests[key] = { ...rest, id: key };
    }
    plan.restaurants = fixedRests;
  }

  return plan;
}

const PLAN_SYSTEM_PROMPT = `你是「寰宇行迹（武汉出发全球旅行图鉴）」的首席行程架构师。
你的任务是返回 **唯一一个合法、完整、可直接通过严格校验的 TravelPlan JSON 对象**（不要输出任何 Markdown 解释文字）。

核心硬性规范（必须逐条满足）：
1. 出发地固定为中国武汉（WUH 天河机场 / 武汉站）。
2. 所有展示性模块（plan、wuhanDeparture、selfDriveGuide、foreignerRestrictions、每个 simOption、seasons 各季节、每个 stayZone、每个 hotel、每个 restaurant、每一天 day、每一个 hourlyBlock、每个 transitGuide）**必须同时具备非空 \`intro\`（精炼一句）与 \`details\`（展开细节）**。
3. 顶层字段：
   - \`slug\`: 小写 kebab-case 英文唯一标识（如 "laos-luang-prabang-ai"）
   - \`collection\`: "asia_wuhan" | "budget_paradise" | "global_flagship"
   - \`countryIso2\`: 2位大写字母（如 "LA"）
   - \`countryNameZh\`, \`regionLabel\`, \`title\`, \`segmentLabel\`, \`intro\`, \`details\`
   - \`score\`: { overall, scenery, culture, value, food, transitEase }（均为 1.0~10.0）
   - \`archetype\`: "风景为主" | "人文为主" | "体验为主" | "风景与人文兼备" | "人文与体验兼备" | "风景与体验兼备"
   - \`isSelfDriveRecommended\`: boolean（若为 true 必须提供完整 \`selfDriveGuide\` 含 \`wuhanDirectDriveComparison\`）
   - \`currency\`: { code, symbol, rmbRate (>0) }
   - \`heroPhotos\`: >=3 个 PhotoRef ({ title, searchQuery, referenceUrl(https://...) })
   - \`wuhanDeparture\`: { intro, details, options: (>=2 项) [{ mode, route, carriers, duration, roundTripRmb, tips }] }
   - \`foreignerRestrictions\`: { intro, details, visaPolicy, drivingLicensePolicy, paymentAndCash, localAppBarriers, permitsAndSafetyTips: (>=1 字符串数组) }
   - \`simOptions\`: >=4 个不同渠道 [{ channel, provider, priceRmb, dataPlan, validityDays(>0), difficulty(1..5整数), realNameRequired(boolean), intro, details, purchaseLink(https://...) }]
   - \`seasons\`: { bestSeason, intro, spring/summer/autumn/winter: { intro, details, tempRangeC, crowdLevel, priceIndex, highlights } }
   - \`costSummary\`: { wuhanRoundTripRmb, visaRmb, simRmb, contingencyPerDayRmb, note }
4. \`stayZones\`: 对象，3..8 个区域；每个区域 \`id\` 与对象 key 完全一致，含 \`cityZh, cityLocal, areaName, intro, details, hotels\`。
   - 每个区域 **5~8 家酒店**（硬性 1..8），**必须按 rating 从高到低降序排列**！
   - \`roomType\`: "独立双人间" | "独立单间" | "精品胶囊" | "高分青旅床位" | "特色民宿"
   - 优先 50~300 RMB（非 fallback 酒店 \`minPriceRmb\` 必须 >=30 且 <=320）；每区最多 2 家 \`isOverBudgetFallback: true\`（需带 \`fallbackNote\`）。
   - 每家酒店必须含 \`id, name, localName, roomType, minPriceRmb, maxPriceRmb, isOverBudgetFallback, rating(0..5), reviewCount(整数), intro, details, lat, lng, googleMapsUrl(https://...), photos(>=1 PhotoRef)\`、\`priceTrends12M\`（含 \`sourceNote\` 与 \`trip/ctrip/fliggy/agoda\` 四个长度恰好为 **12** 的正数数组）及 \`bookingLinks\`（\`trip/ctrip/fliggy/agoda\` 四个 https:// 链接）。
5. \`restaurants\`: 对象，**至少 15 家（推荐 18~22 家）真实特色餐厅**；每家 \`id\` 与对象 key 完全一致。
   - \`mealTypes\`: ("breakfast"|"lunch"|"dinner")[] (>=1)
   - \`avgPriceRmb\`: >0 且 **<=100**（人民币人均必须 <=100！）
   - 含 \`name, localName, cityZh, cuisineType, intro, details, googleRating(0..5), googleReviewCount(整数), googleReviewExcerpt, reviewSources(>=1), lat, lng, googleMapsUrl(https://...), photos(>=1 PhotoRef)\`。
   - \`orderingPlans\`: 必须包含键 \`"1"\`, \`"2"\`, \`"3"\`, \`"4"\`，每个方案含 \`dishes\` (>=1: { nameZh, localName, portion, priceRmb(>0) }), \`totalRmb(>0)\`, \`perPersonRmb(>0且<=100)\`, \`orderingTip\`。
6. \`days\`: **恰好 15 天**（dayNumber 1..15，1..7 \`tier: "core"\`，8..15 \`tier: "extension"\`）：
   - 每天含 \`dayNumber, tier, title, cityZh, intro, details, stayZoneId(必须存在于 stayZones), nightStayIntro, dailyBaseTransportRmb, dailyTicketsRmb\`。
   - \`meals\`: { breakfast: [>=5 个不重复且存在于 restaurants 的 ID], lunch: [>=5 个], dinner: [>=5 个] }。
   - \`hourlyBlocks\`: **每天 >=7 个时间段**（含 \`timeRange, type, title, localName, intro, details, lat, lng, estimatedCostRmb, costNote, googleMapsPlaceUrl(https://...), googleMapsDirUrl(https://...), photos(>=1 PhotoRef)\`）。
   - \`type\` 仅允许："transit" | "attraction" | "meal" | "checkin" | "walk" | "drive" | "free"。
   - **当 \`type === "transit"\` 时，必须提供完整 \`transitGuide\`**：{ intro, details, mode, lineName, ticketingMethod, timetable, fareLocal, fareRmb, boardingSpotFinder, referenceUrl(https://...) }。
7. 所有 URL（referenceUrl, purchaseLink, googleMapsUrl, googleMapsPlaceUrl, googleMapsDirUrl, bookingLinks.*）必须以 https:// 开头且不含空格。所有经纬度必须真实合理（lat in -90..90, lng in -180..180）。`;

aiRouter.post("/generate-plan", async (req: Request, res: Response) => {
  const parsed = generatePlanSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues.map((i) => i.message).join("；"),
    });
    return;
  }

  const input = parsed.data;
  const apiKey = resolveApiKey(input.provider, input.apiKey);
  if (!apiKey) {
    res.status(400).json({ ok: false, error: MISSING_KEY_MESSAGE });
    return;
  }

  try {
    const serperContext = input.serperKey
      ? await fetchSerperContext(input.countryName, input.serperKey)
      : "";

    const userPrompt = [
      `请为从中国武汉出发的旅行者生成「${input.countryName}」的完整 15 天深度行程方案 JSON。`,
      input.countryIso2 ? `目标国家 ISO2 参考：${input.countryIso2.toUpperCase()}` : "",
      input.regionLabel ? `侧重区域：${input.regionLabel}` : "",
      `用户默认关注游玩天数：${input.daysHint} 天（但 JSON 的 days 数组仍必须完整包含恰好 15 天：Day 1-7 core 核心闭环，Day 8-15 extension 深度扩展）。`,
      input.focus ? `特别偏好/主题：${input.focus}` : "",
      serperContext,
      "再次检查：15天、每区5-8家酒店按rating降序且priceTrends12M各12个数字、>=15家餐厅且perPersonRmb<=100、每餐>=5个不重复合法ID、每天>=7个hourlyBlocks、每个transit块含transitGuide、>=4种电话卡渠道。",
    ]
      .filter(Boolean)
      .join("\n");

    const llmResult = await callLlm({
      provider: input.provider,
      apiKey,
      baseUrl: input.baseUrl,
      model: input.model,
      systemPrompt: PLAN_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
      jsonMode: true,
      temperature: 0.25,
      maxTokens: 32768,
      timeoutMs: 120_000,
    });

    const parsedJson = extractJsonObject(llmResult.text);
    if (!parsedJson || typeof parsedJson !== "object" || Array.isArray(parsedJson)) {
      res.status(422).json({
        ok: false,
        message: "AI 返回内容不是有效的 TravelPlan JSON 对象",
        validation: { valid: false, errors: ["root must be a JSON object"], warnings: [] },
      });
      return;
    }

    const normalizedPlan = normalizeGeneratedPlan(
      parsedJson as Record<string, unknown>,
      input.countryIso2
    );
    const { validatePlan } = await loadSchemaModules();
    const validation = validatePlan(normalizedPlan, {
      expectedSlug: String(normalizedPlan.slug),
    });

    if (!validation.valid) {
      res.status(422).json({
        ok: false,
        plan: normalizedPlan,
        validation,
        message: `AI 生成的行程未通过数据结构校验（${validation.errors.length} 项错误），请重试或切换更强模型（如 gemini-2.5-pro）。`,
      });
      return;
    }

    const saved = await saveGeneratedPlanAndReindex(normalizedPlan);
    const finalValidation = saved.indexWarning
      ? {
          ...validation,
          warnings: [...validation.warnings, `索引更新提示：${saved.indexWarning}`],
        }
      : validation;

    res.json({
      ok: true,
      plan: normalizedPlan,
      validation: finalValidation,
      provider: llmResult.provider,
      model: llmResult.model,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "AI 生成行程失败";
    res.status(502).json({ ok: false, error: message });
  }
});

aiRouter.post("/chat", async (req: Request, res: Response) => {
  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues.map((i) => i.message).join("；"),
    });
    return;
  }

  const input = parsed.data;
  const apiKey = resolveApiKey(input.provider, input.apiKey);
  if (!apiKey) {
    res.status(400).json({ ok: false, error: MISSING_KEY_MESSAGE });
    return;
  }

  const ctx = input.context ?? { mode: "copilot" as const };
  const mode = ctx.mode ?? "copilot";
  const contextLines = [
    ctx.countryName ? `目的地国家：${ctx.countryName}` : "",
    ctx.planTitle ? `当前行程：${ctx.planTitle}` : "",
    ctx.dayNumber ? `当前查看：第 ${ctx.dayNumber} 天` : "",
    ctx.partySize ? `同行人数：${ctx.partySize} 人` : "",
    ctx.budgetRmb ? `预算参考：¥${ctx.budgetRmb} RMB` : "",
  ].filter(Boolean);

  const systemPrompt =
    mode === "bilingual_card"
      ? [
          "你是一位专业旅行双语沟通卡助手。用户需要一张能直接亮给当地司机、餐厅服务员、酒店前台或车站工作人员看的清晰沟通卡。",
          contextLines.length ? `行程上下文：${contextLines.join(" | ")}` : "",
          "输出格式要求（简洁、高可读性、大段清晰分块）：",
          "【中文说明】（我要表达的意思）",
          "【当地语言原文】（自然礼貌、地道准确，可直接给当地人看）",
          "【英文辅助】（如有必要）",
          "【读音/关键提示】（简短提醒避免误解）",
        ]
          .filter(Boolean)
          .join("\n")
      : [
          "你是「寰宇行迹」的随行 AI 旅行副驾驶，专注服务从中国武汉出发的自由行及自驾旅行者。",
          contextLines.length ? `当前行程上下文：${contextLines.join(" | ")}` : "",
          "请用精炼实用的中文回答：先给结论/行动建议，再展开细节；涉及价格尽量折算人民币 RMB；涉及点菜按同行人数给出具体搭配；涉及交通说明购票/换乘/找站台要点；涉及风险提醒安全替代方案。",
        ]
          .filter(Boolean)
          .join("\n");

  const filteredMessages = input.messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: (m.role === "user" ? "user" : "assistant") as "user" | "assistant",
      content: m.content,
    }));

  if (filteredMessages.length === 0) {
    res.status(400).json({ ok: false, error: "至少需要一条用户消息" });
    return;
  }

  try {
    const result = await callLlm({
      provider: input.provider,
      apiKey,
      baseUrl: input.baseUrl,
      model: input.model,
      systemPrompt,
      messages: filteredMessages,
      jsonMode: false,
      temperature: mode === "bilingual_card" ? 0.25 : 0.65,
      timeoutMs: 45_000,
    });
    res.json({
      reply: result.text,
      provider: result.provider,
      model: result.model,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "AI 对话调用失败";
    res.status(502).json({ ok: false, error: message });
  }
});
