import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  ChevronRight,
  CloudRain,
  ExternalLink,
  Plane,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Sun,
  Umbrella,
  Wind,
  X,
} from "lucide-react";
import { fetchMedia, fetchWeather } from "../api/client";
import type {
  MediaImage as MediaImageType,
  PlanIndexEntry,
  WeatherApiResponse,
  WorldCountry,
} from "../types";
import {
  collectionLabel,
  defaultStartDate,
  formatRmb,
  formatScore,
  riskClass,
  safeExternalUrl,
} from "../utils/settings";
import { ScoreBars } from "./ScoreBars";

interface CountryDrawerProps {
  country: WorldCountry;
  plans: PlanIndexEntry[];
  googlePlacesKey?: string;
  onClose: () => void;
  onOpenPlan: (slug: string) => void;
  onGenerateForCountry: (country: WorldCountry) => void;
}

const SEASON_KEYS: Array<{
  key: "spring" | "summer" | "autumn" | "winter";
  label: string;
}> = [
  { key: "spring", label: "春季" },
  { key: "summer", label: "夏季" },
  { key: "autumn", label: "秋季" },
  { key: "winter", label: "冬季" },
];

export function CountryDrawer({
  country,
  plans,
  googlePlacesKey,
  onClose,
  onOpenPlan,
  onGenerateForCountry,
}: CountryDrawerProps) {
  const [startDate, setStartDate] = useState(defaultStartDate);
  const [weather, setWeather] = useState<WeatherApiResponse | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [photos, setPhotos] = useState<MediaImageType[]>([]);

  useEffect(() => {
    let cancelled = false;
    setPhotos([]);
    fetchMedia(country.imageQuery || `${country.nameEn} landmark`, "country", 3, googlePlacesKey)
      .then((res) => {
        if (!cancelled) setPhotos(res.images.slice(0, 3));
      });
    return () => {
      cancelled = true;
    };
  }, [country.iso2, country.imageQuery, country.nameEn, googlePlacesKey]);

  useEffect(() => {
    let cancelled = false;
    setWeatherLoading(true);
    setWeatherError(null);
    fetchWeather({
      lat: country.lat,
      lon: country.lng,
      startDate,
      days: 7,
    })
      .then((data) => {
        if (!cancelled) setWeather(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setWeather(null);
          setWeatherError(
            err instanceof Error ? err.message : "天气数据暂时不可用"
          );
        }
      })
      .finally(() => {
        if (!cancelled) setWeatherLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [country.lat, country.lng, startDate]);

  const dataSourceLabel =
    weather?.dataSource === "forecast"
      ? "实时未来预报"
      : weather?.dataSource === "historical_normal"
        ? "去年同期气候参考"
        : "离线气候估算";

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside
        className="country-drawer"
        role="dialog"
        aria-label={`${country.nameZh}旅行档案`}
      >
        <div className="drawer-header">
          <div style={{ minWidth: 0 }}>
            <span className="drawer-iso">
              {country.iso2} · {country.continent}
            </span>
            <h2 className="drawer-title">
              {country.nameZh}{" "}
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--ink-subtle)",
                }}
              >
                {country.nameEn}
              </span>
            </h2>
            <div className="drawer-subtitle">
              首都：{country.capitalZh}（{country.capitalEn}） · 日均参考预算{" "}
              <strong className="tabular">
                {formatRmb(country.avgDailyBudgetRmb)}
              </strong>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            onClick={onClose}
            aria-label="关闭国家面板"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {/* Quick badges */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            <span className="badge badge-teal">{country.archetype}</span>
            <span className="badge badge-ochre">
              中国护照：{country.visaForChinaPassport.type}
            </span>
            <span className="badge badge-sand">
              最佳季节：{country.seasons.bestSeason}
            </span>
          </div>

          {/* Live fetched photo strip */}
          {photos.length > 0 ? (
            <div className="photo-strip">
              {photos.map((img, idx) => (
                <div className="photo-strip-item" key={`${img.url}-${idx}`}>
                  <div className="media-frame" title={img.attribution || img.title}>
                    <img
                      src={img.thumbUrl || img.url}
                      alt={img.title || country.nameZh}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {/* Mandatory intro first, then details */}
          <section className="drawer-section">
            <div className="section-label">
              <span className="section-label-left">目的地总览</span>
            </div>
            <p className="editorial-intro">{country.intro}</p>
            <p className="editorial-details">{country.details}</p>
            <p
              style={{
                marginTop: 8,
                fontSize: 12,
                color: "var(--ink-secondary)",
                background: "var(--bg-sand)",
                padding: "7px 10px",
                borderRadius: 6,
              }}
            >
              <strong>签证简析：</strong>
              {country.visaForChinaPassport.summary}
            </p>
          </section>

          {/* Deep Plans List or AI Generator CTA */}
          <section className="drawer-section">
            <div className="section-label">
              <span className="section-label-left">
                深度 7–15 天行程方案（{plans.length} 套）
              </span>
            </div>

            {plans.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {plans.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    className="plan-card"
                    onClick={() => onOpenPlan(p.slug)}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                        <span className="badge badge-teal">
                          {collectionLabel(p.collection)}
                        </span>
                        {p.isSelfDriveRecommended ? (
                          <span className="badge badge-ochre">推荐自驾</span>
                        ) : null}
                        {p.source === "generated" ? (
                          <span className="badge badge-terracotta">AI 生成</span>
                        ) : null}
                      </div>
                      <span
                        className="tabular"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          color: "var(--terracotta-soft)",
                          fontSize: 15,
                        }}
                      >
                        {formatScore(p.score.overall)}
                      </span>
                    </div>
                    <div className="plan-card-title">{p.title}</div>
                    <p
                      style={{
                        fontSize: 12.5,
                        color: "var(--ink-muted)",
                        lineHeight: 1.5,
                      }}
                    >
                      {p.intro}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: 11.5,
                        color: "var(--ink-secondary)",
                        marginTop: 2,
                      }}
                    >
                      <span className="tabular">
                        7天约 {formatRmb(p.estimated7DayTotalRmb)} · 15天约{" "}
                        {formatRmb(p.estimated15DayTotalRmb)}
                      </span>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 2,
                          color: "var(--atlas-teal)",
                          fontWeight: 700,
                        }}
                      >
                        进入工作室 <ChevronRight size={14} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="empty-plan-cta">
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      color: "var(--terracotta-soft)",
                      marginBottom: 4,
                    }}
                  >
                    该国暂未收录预制深度方案
                  </div>
                  <p style={{ fontSize: 12.5, color: "var(--ink-secondary)" }}>
                    可使用内置 AI 行程生成器，按武汉出发、15天模块化闭环、
                    50–300 元住宿与 ≤100 元地道餐饮标准实时生成完整方案。
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-cta btn-sm"
                  onClick={() => onGenerateForCountry(country)}
                >
                  <Sparkles size={14} />
                  <span>用 Gemini 生成 7~15 天完整行程</span>
                </button>
              </div>
            )}
          </section>

          {/* 10-point score */}
          <section className="drawer-section">
            <div className="section-label">
              <span className="section-label-left">10 分制综合评估</span>
            </div>
            <ScoreBars score={country.score} allowRadarToggle compact />
          </section>

          {/* Live Weather & Risk Assessment */}
          <section className="drawer-section">
            <div className="section-label">
              <span className="section-label-left">
                <CloudRain size={14} />
                出发天气与风险预警
              </span>
              {weather ? (
                <span className={`badge ${riskClass(weather.overallRiskLevel)}`}>
                  整体风险：{weather.overallRiskLevel}
                </span>
              ) : null}
            </div>

            <div className="weather-controls">
              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "var(--ink-secondary)",
                }}
              >
                <Calendar size={13} />
                <span>出发日期</span>
                <input
                  type="date"
                  className="date-input"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </label>
              {weather ? (
                <span className="badge badge-sand">{dataSourceLabel}</span>
              ) : null}
            </div>

            {weatherLoading ? (
              <p style={{ fontSize: 12.5, color: "var(--ink-muted)" }}>
                正在查询未来 7 天天气与出行风险…
              </p>
            ) : weatherError ? (
              <div className="notice-banner warn">
                <AlertTriangle size={14} />
                <span>{weatherError}</span>
              </div>
            ) : weather ? (
              <>
                <div className="weather-grid">
                  {weather.days.map((d) => (
                    <div className="weather-day-card" key={d.date}>
                      <div className="weather-day-date">
                        <span>{d.date.slice(5)}</span>
                        <span
                          className={`badge ${riskClass(d.riskLevel)}`}
                          style={{ padding: "0 5px", fontSize: 10 }}
                        >
                          {d.riskLevel}
                        </span>
                      </div>
                      <div className="weather-day-cond">
                        {d.precipProbPct >= 50 ? (
                          <Umbrella
                            size={12}
                            style={{ marginRight: 3, verticalAlign: -1 }}
                          />
                        ) : (
                          <Sun
                            size={12}
                            style={{ marginRight: 3, verticalAlign: -1 }}
                          />
                        )}
                        {d.conditionZh}
                      </div>
                      <div className="weather-day-temp">
                        {Math.round(d.tempMinC)}° / {Math.round(d.tempMaxC)}°C
                      </div>
                      <div className="weather-day-meta">
                        降水 {d.precipProbPct}% · 风{" "}
                        <Wind
                          size={10}
                          style={{ marginRight: 1, verticalAlign: -1 }}
                        />
                        {Math.round(d.windMaxKmh)}km/h
                      </div>
                    </div>
                  ))}
                </div>

                <div className="weather-advice-box">
                  {weather.generalAdvice.length > 0 ? (
                    <div className="weather-advice-row">
                      <AlertTriangle
                        size={14}
                        style={{ flexShrink: 0, marginTop: 2 }}
                      />
                      <div>
                        <strong>应对措施：</strong>
                        {weather.generalAdvice.join("；")}
                      </div>
                    </div>
                  ) : null}
                  {weather.days.some((d) => d.packingAdvice.length > 0) ? (
                    <div className="weather-advice-row">
                      <div>
                        <strong>打包清单：</strong>
                        {Array.from(
                          new Set(weather.days.flatMap((d) => d.packingAdvice))
                        )
                          .slice(0, 6)
                          .join("、")}
                      </div>
                    </div>
                  ) : null}
                  {weather.days.find((d) => d.indoorBackupTip) ? (
                    <div className="weather-advice-row">
                      <div>
                        <strong>室内备选提示：</strong>
                        {
                          weather.days.find((d) => d.riskLevel !== "低")
                            ?.indoorBackupTip ||
                          weather.days[0]?.indoorBackupTip
                        }
                      </div>
                    </div>
                  ) : null}
                </div>
              </>
            ) : null}
          </section>

          {/* Wuhan Access */}
          <section className="drawer-section">
            <div className="section-label">
              <span className="section-label-left">
                <Plane size={14} />
                武汉出发抵达方案
              </span>
              <span className="badge badge-sand tabular">
                {country.wuhanAccess.flightHours}
              </span>
            </div>
            <p className="editorial-intro">{country.wuhanAccess.intro}</p>
            <p className="editorial-details">{country.wuhanAccess.details}</p>
            <div
              style={{
                marginTop: 10,
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                alignItems: "center",
              }}
            >
              <span className="badge badge-teal tabular">
                往返参考：{formatRmb(country.wuhanAccess.roundTripRmbRange[0])}–
                {formatRmb(country.wuhanAccess.roundTripRmbRange[1])}
              </span>
              {country.wuhanAccess.transferHubs.map((hub) => (
                <span key={hub} className="badge badge-sand">
                  {hub}
                </span>
              ))}
            </div>
          </section>

          {/* SIM & Foreigner Restrictions */}
          <section className="drawer-section">
            <div className="section-label">
              <span className="section-label-left">
                <Smartphone size={14} />
                电话卡与外国人出行限制
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--atlas-teal)",
                    marginBottom: 3,
                  }}
                >
                  SIM / eSIM 摘要
                </div>
                <p className="editorial-details" style={{ marginTop: 0 }}>
                  {country.simSummary}
                </p>
              </div>
              <div
                style={{
                  borderTop: "1px dashed var(--border-sand)",
                  paddingTop: 9,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--terracotta-soft)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    marginBottom: 3,
                  }}
                >
                  <ShieldAlert size={13} />
                  外国人关键限制
                </div>
                <p className="editorial-details" style={{ marginTop: 0 }}>
                  {country.foreignerRestrictionsSummary}
                </p>
              </div>
            </div>
          </section>

          {/* 4-season matrix */}
          <section className="drawer-section">
            <div className="section-label">
              <span className="section-label-left">四季体验矩阵</span>
              <span className="badge badge-ochre">
                推荐：{country.seasons.bestSeason}
              </span>
            </div>
            <div className="season-grid">
              {SEASON_KEYS.map(({ key, label }) => {
                const s = country.seasons[key];
                const isBest =
                  country.seasons.bestSeason.includes(label[0]) ||
                  (key === "spring" &&
                    /3|4|5/.test(country.seasons.bestSeason)) ||
                  (key === "autumn" &&
                    /9|10|11/.test(country.seasons.bestSeason));
                return (
                  <div
                    className={`season-card ${isBest ? "best" : ""}`}
                    key={key}
                  >
                    <div className="season-card-head">
                      <span>{label}</span>
                      {isBest ? (
                        <span
                          className="badge badge-ochre"
                          style={{ fontSize: 10, padding: "0 5px" }}
                        >
                          佳季
                        </span>
                      ) : null}
                    </div>
                    <p
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "var(--ink)",
                        lineHeight: 1.45,
                      }}
                    >
                      {s.intro}
                    </p>
                    <p
                      style={{
                        fontSize: 11.5,
                        color: "var(--ink-muted)",
                        marginTop: 4,
                        lineHeight: 1.5,
                      }}
                    >
                      {s.details}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <a
            href={safeExternalUrl(country.referenceUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
            style={{ alignSelf: "flex-start" }}
          >
            <ExternalLink size={13} />
            <span>查看目的地参考指南</span>
          </a>
        </div>
      </aside>
    </>
  );
}
