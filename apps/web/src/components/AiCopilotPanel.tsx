import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Copy,
  Languages,
  Loader2,
  Send,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { aiChat, aiGeneratePlan } from "../api/client";
import type {
  AiCopilotContext,
  ApiSettings,
  ChatMessage,
  TravelPlan,
} from "../types";

interface AiCopilotPanelProps {
  initialTab: "chat" | "generate";
  context?: AiCopilotContext;
  prefillCountry?: {
    countryName: string;
    countryIso2?: string;
    regionLabel?: string;
  };
  settings: ApiSettings;
  onClose: () => void;
  onOpenSettings: () => void;
  onPlanGenerated: (plan: TravelPlan) => void;
}

export function AiCopilotPanel({
  initialTab,
  context,
  prefillCountry,
  settings,
  onClose,
  onOpenSettings,
  onPlanGenerated,
}: AiCopilotPanelProps) {
  const [tab, setTab] = useState<"chat" | "generate">(initialTab);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: context?.planTitle
        ? `你好！我是你的武汉出发旅行副驾驶，已关联《${context.planTitle}》（当前第 ${
            context.dayNumber ?? 1
          } 天 · ${context.cityZh || context.countryName || ""} · ${
            context.partySize ?? 2
          } 人）。可以随时问我路线微调、避坑细节，或一键生成双语当地沟通卡。`
        : "你好！我是寰宇行迹 AI 副驾驶。你可以直接咨询武汉出发的签证、航班、住宿与预算策略，也可以切换到「新国家行程生成器」创建全新的 7~15 天完整方案。",
    },
  ]);
  const [input, setInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // Generator state
  const [countryName, setCountryName] = useState(
    prefillCountry?.countryName || context?.countryName || ""
  );
  const [countryIso2, setCountryIso2] = useState(
    prefillCountry?.countryIso2 || context?.countryIso2 || ""
  );
  const [regionLabel, setRegionLabel] = useState(
    prefillCountry?.regionLabel || ""
  );
  const [daysHint, setDaysHint] = useState(15);
  const [focus, setFocus] = useState("高性价比、公共交通友好、地道美食");
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [genSuccess, setGenSuccess] = useState<{
    plan: TravelPlan;
    warnings: string[];
  } | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (prefillCountry) {
      setCountryName(prefillCountry.countryName);
      setCountryIso2(prefillCountry.countryIso2 || "");
      setRegionLabel(prefillCountry.regionLabel || "");
    }
  }, [prefillCountry]);

  async function sendChat(promptText: string, mode: "copilot" | "bilingual_card") {
    const trimmed = promptText.trim();
    if (!trimmed || chatLoading) return;
    setChatError(null);
    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    if (mode === "copilot") setInput("");
    setChatLoading(true);
    try {
      const res = await aiChat({
        messages: nextMessages,
        context: { ...context, mode },
        settings,
      });
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.reply,
          isCard: mode === "bilingual_card",
        },
      ]);
    } catch (err) {
      setChatError(
        err instanceof Error
          ? err.message
          : "调用 AI 接口失败，请先在右上角「设置」检查 API Key 与代理地址。"
      );
    } finally {
      setChatLoading(false);
    }
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!countryName.trim() || genLoading) return;
    setGenError(null);
    setGenSuccess(null);
    setGenLoading(true);
    try {
      const res = await aiGeneratePlan({
        request: {
          countryName: countryName.trim(),
          countryIso2: countryIso2.trim().toUpperCase() || undefined,
          regionLabel: regionLabel.trim() || undefined,
          daysHint,
          focus: focus.trim() || undefined,
        },
        settings,
      });
      if (res.plan) {
        setGenSuccess({
          plan: res.plan,
          warnings: res.validation?.warnings ?? [],
        });
        onPlanGenerated(res.plan);
      } else {
        setGenError(res.message || res.error || "生成结果为空");
      }
    } catch (err) {
      setGenError(
        err instanceof Error ? err.message : "生成失败，请检查设置中的 API Key"
      );
    } finally {
      setGenLoading(false);
    }
  }

  function handleCopy(text: string, idx: number) {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx(null), 1600);
    });
  }

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside
        className="copilot-panel"
        role="dialog"
        aria-label="AI 副驾驶与行程生成器"
      >
        <div className="drawer-header" style={{ padding: "14px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Bot size={19} color="var(--atlas-teal)" />
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>
                AI 副驾驶与生成器
              </h3>
              <div style={{ fontSize: 11, color: "var(--ink-subtle)" }}>
                当前引擎：{settings.provider === "gemini" ? "Gemini" : "OpenAI/DeepSeek"} ·{" "}
                {settings.model}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={onOpenSettings}
              title="配置 API Key"
            >
              <Settings size={16} />
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={onClose}
              aria-label="关闭"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="copilot-tabs">
          <button
            type="button"
            className={`studio-tab ${tab === "chat" ? "active" : ""}`}
            style={{ padding: "10px 12px", fontSize: 12.5 }}
            onClick={() => setTab("chat")}
          >
            <Languages size={14} /> 副驾驶与双语卡
          </button>
          <button
            type="button"
            className={`studio-tab ${tab === "generate" ? "active" : ""}`}
            style={{ padding: "10px 12px", fontSize: 12.5 }}
            onClick={() => setTab("generate")}
          >
            <Sparkles size={14} /> 新国家行程生成器
          </button>
        </div>

        {tab === "chat" ? (
          <>
            {!settings.apiKey ? (
              <div
                className="notice-banner warn"
                style={{ margin: "12px 14px 0" }}
              >
                <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  未在浏览器中配置 API Key（如后端已设环境变量可直接使用）。
                  <button
                    type="button"
                    onClick={onOpenSettings}
                    style={{
                      border: "none",
                      background: "none",
                      color: "var(--atlas-teal)",
                      fontWeight: 700,
                      textDecoration: "underline",
                      padding: "0 4px",
                    }}
                  >
                    前往设置填写
                  </button>
                </div>
              </div>
            ) : null}

            <div className="copilot-messages">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`chat-bubble ${
                    m.isCard ? "bilingual-card" : m.role
                  }`}
                >
                  {m.isCard ? (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 8,
                        paddingBottom: 6,
                        borderBottom: "1px dashed var(--border-strong)",
                      }}
                    >
                      <span
                        className="badge badge-teal"
                        style={{ fontSize: 11.5 }}
                      >
                        <Languages size={12} /> 双语当地沟通卡（可直接展示给司机/店员）
                      </span>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ height: 26, fontSize: 11 }}
                        onClick={() => handleCopy(m.content, idx)}
                      >
                        <Copy size={11} />
                        {copiedIdx === idx ? "已复制" : "复制"}
                      </button>
                    </div>
                  ) : null}
                  {m.content}
                </div>
              ))}
              {chatLoading ? (
                <div className="chat-bubble assistant">
                  <span className="loading-bar">
                    <Loader2 size={14} className="spin" />
                    正在思考并组织建议…
                  </span>
                </div>
              ) : null}
              {chatError ? (
                <div className="notice-banner err">
                  <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{chatError}</span>
                </div>
              ) : null}
            </div>

            <div className="copilot-input-area">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={chatLoading}
                  onClick={() =>
                    sendChat(
                      `请为我在${
                        context?.cityZh || context?.countryName || "目的地"
                      }生成一张大字高对比度「双语当地沟通卡」，包含：打车去酒店/车站、餐厅点菜说明不要香菜/不吃辣、询问洗手间和刷卡/现金、紧急求助这4个场景的中文+当地语言+读音提示。`,
                      "bilingual_card"
                    )
                  }
                >
                  <Languages size={13} />
                  生成双语当地沟通卡
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ border: "1px solid var(--border-sand)" }}
                  disabled={chatLoading}
                  onClick={() =>
                    sendChat(
                      `如果今天遇上下雨或体力不足，${
                        context?.cityZh || context?.countryName || "当前目的地"
                      }有什么室内备选方案？`,
                      "copilot"
                    )
                  }
                >
                  雨天室内备选
                </button>
              </div>

              <textarea
                className="copilot-textarea"
                placeholder="输入问题，例如：帮我把第 2 天节奏放慢一些，或者预算压缩到 5000 元…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendChat(input, "copilot");
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-primary"
                disabled={chatLoading || !input.trim()}
                onClick={() => sendChat(input, "copilot")}
              >
                <Send size={14} /> 发送咨询
              </button>
            </div>
          </>
        ) : (
          <div style={{ flex: 1, overflowY: "auto", padding: 18 }}>
            <p
              style={{
                fontSize: 12.5,
                color: "var(--ink-muted)",
                marginBottom: 14,
              }}
            >
              调用 AI 生成符合完整规范的武汉出发 7~15 天 JSON
              行程（含逐小时块、50–300元酒店四平台走势、≤100元餐厅 1–4
              人菜单、电话卡与外国人限制），自动校验并写入本地图谱库。
            </p>

            <form onSubmit={handleGenerate}>
              <div className="form-field">
                <label className="form-label" htmlFor="gen-country">
                  目标国家 / 地区名称 *
                </label>
                <input
                  id="gen-country"
                  className="form-input"
                  placeholder="例如：阿曼、斯洛文尼亚、秘鲁"
                  value={countryName}
                  onChange={(e) => setCountryName(e.target.value)}
                  required
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                }}
              >
                <div className="form-field">
                  <label className="form-label" htmlFor="gen-iso">
                    ISO2 代码（可选）
                  </label>
                  <input
                    id="gen-iso"
                    className="form-input"
                    placeholder="如 OM / SI / PE"
                    maxLength={2}
                    value={countryIso2}
                    onChange={(e) => setCountryIso2(e.target.value.toUpperCase())}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="gen-days">
                    参考天数（生成含扩展 15 天）
                  </label>
                  <select
                    id="gen-days"
                    className="form-select"
                    value={daysHint}
                    onChange={(e) => setDaysHint(Number(e.target.value))}
                  >
                    <option value={7}>7 天核心</option>
                    <option value={10}>10 天经典</option>
                    <option value={12}>12 天深入</option>
                    <option value={15}>15 天全景</option>
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="gen-region">
                  重点区域 / 路线片区（可选）
                </label>
                <input
                  id="gen-region"
                  className="form-input"
                  placeholder="例如：马斯喀特 + 尼兹瓦 + 瓦希巴沙漠"
                  value={regionLabel}
                  onChange={(e) => setRegionLabel(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="gen-focus">
                  行程偏好重点
                </label>
                <input
                  id="gen-focus"
                  className="form-input"
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                />
              </div>

              {genError ? (
                <div
                  className="notice-banner err"
                  style={{ marginBottom: 12 }}
                >
                  <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{genError}</span>
                </div>
              ) : null}

              {genSuccess ? (
                <div
                  className="notice-banner ok"
                  style={{
                    marginBottom: 12,
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <CheckCircle2 size={15} />
                    <strong>已成功生成并入库：{genSuccess.plan.title}</strong>
                  </div>
                  {genSuccess.warnings.length > 0 ? (
                    <div style={{ fontSize: 11.5 }}>
                      提示：{genSuccess.warnings.slice(0, 3).join("；")}
                    </div>
                  ) : null}
                </div>
              ) : null}

              <button
                type="submit"
                className="btn btn-cta"
                style={{ width: "100%" }}
                disabled={genLoading || !countryName.trim()}
              >
                {genLoading ? (
                  <>
                    <Loader2 size={15} className="spin" />
                    <span>正在生成并校验 15 天行程（约 30–90 秒）…</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={15} />
                    <span>立即生成完整深度行程</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </aside>
    </>
  );
}
