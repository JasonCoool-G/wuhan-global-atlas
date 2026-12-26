import { useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { ScoreBreakdown } from "../types";
import { formatScore } from "../utils/settings";

interface ScoreBarsProps {
  score: ScoreBreakdown;
  allowRadarToggle?: boolean;
  compact?: boolean;
}

const SCORE_FIELDS: Array<{
  key: Exclude<keyof ScoreBreakdown, "overall">;
  label: string;
}> = [
  { key: "scenery", label: "自然风景" },
  { key: "culture", label: "人文底蕴" },
  { key: "value", label: "性价比" },
  { key: "food", label: "当地美食" },
  { key: "transitEase", label: "交通便利" },
];

export function ScoreBars({
  score,
  allowRadarToggle = false,
  compact = false,
}: ScoreBarsProps) {
  const [view, setView] = useState<"bars" | "radar">("bars");

  const radarData = SCORE_FIELDS.map((f) => ({
    subject: f.label,
    value: score[f.key],
    fullMark: 10,
  }));

  return (
    <div>
      {allowRadarToggle ? (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 8,
          }}
        >
          <div className="segmented">
            <button
              type="button"
              className={`seg-btn ${view === "bars" ? "active" : ""}`}
              onClick={() => setView("bars")}
            >
              分项条形
            </button>
            <button
              type="button"
              className={`seg-btn ${view === "radar" ? "active" : ""}`}
              onClick={() => setView("radar")}
            >
              雷达图
            </button>
          </div>
        </div>
      ) : null}

      <div className="score-block">
        <div className="score-overall-col">
          <div className="score-overall-num">{formatScore(score.overall)}</div>
          <div className="score-overall-cap">综合评分 / 10</div>
        </div>

        {view === "bars" ? (
          <div className="score-bars-col">
            {SCORE_FIELDS.map((f) => {
              const val = score[f.key] ?? 0;
              const pct = Math.max(0, Math.min(100, val * 10));
              const cls = val >= 9 ? "high" : val >= 8 ? "mid" : "";
              return (
                <div className="score-bar-row" key={f.key}>
                  <span className="score-bar-label">{f.label}</span>
                  <div className="score-bar-track">
                    <div
                      className={`score-bar-fill ${cls}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="score-bar-val">{formatScore(val)}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ flex: 1, height: compact ? 155 : 185, minWidth: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="68%">
                <PolarGrid stroke="#d8cfc0" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: "#3f4c4c", fontSize: 11 }}
                />
                <PolarRadiusAxis
                  domain={[0, 10]}
                  tick={false}
                  axisLine={false}
                />
                <Tooltip
                  formatter={(value) => [`${Number(value).toFixed(1)} / 10`, "评分"]}
                  contentStyle={{
                    background: "#ffffff",
                    border: "1px solid #d2c6b3",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Radar
                  dataKey="value"
                  stroke="#0F3D3E"
                  strokeWidth={2}
                  fill="#0F3D3E"
                  fillOpacity={0.22}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
