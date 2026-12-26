import { useState } from "react";
import { Eye, EyeOff, RotateCcw, Save, X } from "lucide-react";
import type { AiProvider, ApiSettings } from "../types";
import { DEFAULT_SETTINGS, clearSettings, saveSettings } from "../utils/settings";

interface SettingsModalProps {
  settings: ApiSettings;
  onSave: (next: ApiSettings) => void;
  onClose: () => void;
}

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.5-pro"];
const OPENAI_MODELS = ["deepseek-chat", "deepseek-reasoner", "gpt-4o-mini", "gpt-4o"];

export function SettingsModal({
  settings,
  onSave,
  onClose,
}: SettingsModalProps) {
  const [draft, setDraft] = useState<ApiSettings>({ ...settings });
  const [showKey, setShowKey] = useState(false);

  function handleProviderChange(provider: AiProvider) {
    setDraft((prev) => ({
      ...prev,
      provider,
      model:
        provider === "gemini"
          ? GEMINI_MODELS[0]
          : prev.provider === "openai"
            ? prev.model
            : OPENAI_MODELS[0],
      baseUrl:
        provider === "openai" && !prev.baseUrl
          ? "https://api.deepseek.com/v1"
          : provider === "gemini"
            ? ""
            : prev.baseUrl,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned: ApiSettings = {
      provider: draft.provider,
      apiKey: draft.apiKey.trim(),
      baseUrl: draft.baseUrl.trim(),
      model:
        draft.model.trim() ||
        (draft.provider === "gemini" ? "gemini-2.5-flash" : "deepseek-chat"),
      googlePlacesKey: draft.googlePlacesKey.trim(),
      serperKey: draft.serperKey.trim(),
    };
    saveSettings(cleaned);
    onSave(cleaned);
    onClose();
  }

  function handleReset() {
    clearSettings();
    setDraft({ ...DEFAULT_SETTINGS });
    onSave({ ...DEFAULT_SETTINGS });
  }

  const presetModels =
    draft.provider === "gemini" ? GEMINI_MODELS : OPENAI_MODELS;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-label="模型与数据源设置">
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700 }}>AI 与数据源设置</h2>
            <p className="form-hint">
              所有密钥仅保存在本地浏览器 `localStorage`，请求时经本地 `/api/*`
              转发，不上传至任何第三方服务器。
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            onClick={onClose}
            aria-label="关闭设置"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <span className="form-label">AI 模型服务商</span>
            <div className="segmented" style={{ width: "fit-content" }}>
              <button
                type="button"
                className={`seg-btn ${
                  draft.provider === "gemini" ? "active" : ""
                }`}
                onClick={() => handleProviderChange("gemini")}
              >
                Gemini 原生
              </button>
              <button
                type="button"
                className={`seg-btn ${
                  draft.provider === "openai" ? "active" : ""
                }`}
                onClick={() => handleProviderChange("openai")}
              >
                OpenAI / DeepSeek 兼容
              </button>
            </div>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="cfg-apikey">
              {draft.provider === "gemini"
                ? "Gemini API Key"
                : "OpenAI / DeepSeek API Key"}
            </label>
            <div style={{ position: "relative" }}>
              <input
                id="cfg-apikey"
                type={showKey ? "text" : "password"}
                className="form-input"
                style={{ width: "100%", paddingRight: 40 }}
                placeholder={
                  draft.provider === "gemini" ? "AIza..." : "sk-..."
                }
                value={draft.apiKey}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, apiKey: e.target.value }))
                }
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                aria-label={showKey ? "隐藏密钥" : "显示密钥"}
                style={{
                  position: "absolute",
                  right: 8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "transparent",
                  color: "var(--ink-muted)",
                  display: "inline-flex",
                }}
              >
                {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="cfg-baseurl">
              自定义 Base URL（可选，支持国内代理转发）
            </label>
            <input
              id="cfg-baseurl"
              className="form-input"
              placeholder={
                draft.provider === "gemini"
                  ? "留空默认 https://generativelanguage.googleapis.com"
                  : "例如 https://api.deepseek.com/v1"
              }
              value={draft.baseUrl}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, baseUrl: e.target.value }))
              }
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="cfg-model">
              模型名称
            </label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
              {presetModels.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`filter-chip ${draft.model === m ? "active" : ""}`}
                  style={{
                    border: "1px solid var(--border-sand)",
                    fontSize: 11.5,
                  }}
                  onClick={() => setDraft((prev) => ({ ...prev, model: m }))}
                >
                  {m}
                </button>
              ))}
            </div>
            <input
              id="cfg-model"
              className="form-input"
              placeholder="自定义模型名"
              value={draft.model}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, model: e.target.value }))
              }
            />
          </div>

          <div
            style={{
              borderTop: "1px solid var(--border-sand)",
              margin: "16px 0 12px",
              paddingTop: 12,
            }}
          >
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                color: "var(--atlas-teal)",
                marginBottom: 8,
              }}
            >
              可选增强数据源（留空默认使用免费 Wikimedia Commons & 离线评分）
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="cfg-places">
                Google Places API Key（可选）
              </label>
              <input
                id="cfg-places"
                type="password"
                className="form-input"
                placeholder="用于升级实时高清实拍图与真实评分查询"
                value={draft.googlePlacesKey}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    googlePlacesKey: e.target.value,
                  }))
                }
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="cfg-serper">
                SerpApi Key（可选）
              </label>
              <input
                id="cfg-serper"
                type="password"
                className="form-input"
                placeholder="用于 AI 生成新国家行程时的辅助检索"
                value={draft.serperKey}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, serperKey: e.target.value }))
                }
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              marginTop: 16,
            }}
          >
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleReset}
            >
              <RotateCcw size={13} /> 清空本地配置
            </button>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                取消
              </button>
              <button type="submit" className="btn btn-primary">
                <Save size={14} /> 保存设置
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
