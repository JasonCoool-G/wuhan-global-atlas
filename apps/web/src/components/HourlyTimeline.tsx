import {
  AlertTriangle,
  Bus,
  Car,
  CloudRain,
  Compass,
  ExternalLink,
  Footprints,
  Hotel,
  MapPin,
  Navigation,
  Sparkles,
  Sun,
  Ticket,
  Utensils,
} from "lucide-react";
import type {
  AssessedDayWeather,
  BlockType,
  DayPlan,
  TravelPlan,
} from "../types";
import {
  blockTypeLabel,
  buildDayGoogleMapsRouteUrl,
  formatRmb,
  riskClass,
  safeExternalUrl,
} from "../utils/settings";
import { MediaImage } from "./MediaImage";

interface HourlyTimelineProps {
  plan: TravelPlan;
  selectedDays: number;
  activeDayNumber: number;
  onSelectDay: (dayNumber: number) => void;
  weatherByDayIndex: AssessedDayWeather[];
  googlePlacesKey?: string;
}

function blockIcon(type: BlockType) {
  switch (type) {
    case "transit":
      return <Bus size={13} />;
    case "attraction":
      return <Ticket size={13} />;
    case "meal":
      return <Utensils size={13} />;
    case "checkin":
      return <Hotel size={13} />;
    case "walk":
      return <Footprints size={13} />;
    case "drive":
      return <Car size={13} />;
    case "free":
      return <Sparkles size={13} />;
  }
}

function blockBadgeClass(type: BlockType): string {
  switch (type) {
    case "transit":
      return "badge-ochre";
    case "meal":
      return "badge-terracotta";
    case "attraction":
    case "drive":
      return "badge-teal";
    default:
      return "badge-sand";
  }
}

export function HourlyTimeline({
  plan,
  selectedDays,
  activeDayNumber,
  onSelectDay,
  weatherByDayIndex,
  googlePlacesKey,
}: HourlyTimelineProps) {
  const days = (plan.days || []).slice(0, selectedDays);
  const currentDay: DayPlan | undefined =
    days.find((d) => d.dayNumber === activeDayNumber) ?? days[0];

  if (!currentDay) {
    return (
      <div className="notice-banner">当前方案暂无逐小时行程数据。</div>
    );
  }

  const dayWeather = weatherByDayIndex[currentDay.dayNumber - 1];
  const dayRouteUrl = buildDayGoogleMapsRouteUrl(currentDay);

  return (
    <div>
      {/* Day Selector Strip */}
      <div className="day-strip" role="tablist" aria-label="选择天数">
        {days.map((d) => (
          <button
            key={d.dayNumber}
            type="button"
            role="tab"
            aria-selected={d.dayNumber === currentDay.dayNumber}
            className={`day-pill ${
              d.dayNumber === currentDay.dayNumber ? "active" : ""
            }`}
            onClick={() => onSelectDay(d.dayNumber)}
          >
            <div className="day-pill-top">
              <span>D{d.dayNumber}</span>
              <span
                className={`day-pill-tier ${d.tier === "core" ? "core" : ""}`}
              >
                {d.tier === "core" ? "核心" : "扩展"}
              </span>
            </div>
            <div className="day-pill-city">{d.cityZh}</div>
          </button>
        ))}
      </div>

      {/* Day Summary Card */}
      <div className="day-summary-card">
        <div className="day-summary-head">
          <div style={{ minWidth: 0, flex: 1 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 8,
                marginBottom: 5,
              }}
            >
              <span className="badge badge-teal tabular">
                第 {currentDay.dayNumber} 天 · {currentDay.cityZh}
              </span>
              <span
                className={`badge ${
                  currentDay.tier === "core" ? "badge-terracotta" : "badge-sand"
                }`}
              >
                {currentDay.tier === "core"
                  ? "7 天核心闭环"
                  : "8–15 天扩展深度"}
              </span>
              <span className="badge badge-sand tabular">
                基础交通 {formatRmb(currentDay.dailyBaseTransportRmb)} · 门票{" "}
                {formatRmb(currentDay.dailyTicketsRmb)}
              </span>
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 700 }}>
              {currentDay.title}
            </h3>
          </div>
          <a
            href={safeExternalUrl(dayRouteUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <Navigation size={13} />
            <span>今日 Google Maps 导航路线</span>
          </a>
        </div>

        {/* Mandatory intro then details */}
        <p className="editorial-intro">{currentDay.intro}</p>
        <p className="editorial-details">{currentDay.details}</p>

        {/* Per-day Weather Risk Alert Banner */}
        {dayWeather ? (
          <div className={`day-weather-banner ${riskClass(dayWeather.riskLevel)}`}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 10,
                fontWeight: 700,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                {dayWeather.precipProbPct >= 50 ? (
                  <CloudRain size={14} />
                ) : (
                  <Sun size={14} />
                )}
                {dayWeather.date} · {dayWeather.conditionZh}
              </span>
              <span className="tabular">
                {Math.round(dayWeather.tempMinC)}°–
                {Math.round(dayWeather.tempMaxC)}°C
              </span>
              <span className="tabular">
                降水 {dayWeather.precipProbPct}% · 风速{" "}
                {Math.round(dayWeather.windMaxKmh)}km/h
              </span>
              <span>风险等级：{dayWeather.riskLevel}</span>
            </div>
            {dayWeather.alerts.length > 0 ? (
              <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                <AlertTriangle size={13} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{dayWeather.alerts.join("；")}</span>
              </div>
            ) : null}
            {dayWeather.indoorBackupTip ? (
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                <strong>备选建议：</strong>
                {dayWeather.indoorBackupTip}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Vertical Hourly Timeline */}
      <div className="timeline-list">
        {(currentDay.hourlyBlocks || []).map((block, idx) => {
          const primaryPhoto = block.photos?.[0];
          const prevBlock = idx > 0 ? currentDay.hourlyBlocks[idx - 1] : null;
          const dirUrl =
            block.googleMapsDirUrl ||
            (prevBlock
              ? `https://www.google.com/maps/dir/?api=1&origin=${prevBlock.lat},${prevBlock.lng}&destination=${block.lat},${block.lng}`
              : block.googleMapsPlaceUrl);

          return (
            <article className="timeline-item" key={`${currentDay.dayNumber}-${idx}`}>
              <span className={`timeline-node ${block.type}`} aria-hidden="true" />

              <div className="timeline-head">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: 7,
                    }}
                  >
                    <span className="timeline-time">{block.timeRange}</span>
                    <span className={`badge ${blockBadgeClass(block.type)}`}>
                      {blockIcon(block.type)}
                      {blockTypeLabel(block.type)}
                    </span>
                  </div>
                  <h4 className="timeline-title">{block.title}</h4>
                  {block.localName ? (
                    <div className="timeline-local">{block.localName}</div>
                  ) : null}
                </div>

                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div
                    className="tabular"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 16,
                      color: "var(--atlas-teal)",
                    }}
                  >
                    {block.estimatedCostRmb > 0
                      ? formatRmb(block.estimatedCostRmb)
                      : "免费"}
                  </div>
                  {block.costNote ? (
                    <div style={{ fontSize: 11, color: "var(--ink-subtle)" }}>
                      {block.costNote}
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="timeline-body-grid">
                <div style={{ minWidth: 0 }}>
                  {/* Mandatory intro then details */}
                  <p className="editorial-intro" style={{ fontSize: 13.5 }}>
                    {block.intro}
                  </p>
                  <p className="editorial-details">{block.details}</p>
                </div>

                <div className="timeline-thumb">
                  <MediaImage
                    query={
                      primaryPhoto?.searchQuery ||
                      `${currentDay.cityZh} ${block.localName || block.title}`
                    }
                    type={
                      block.type === "meal"
                        ? "restaurant"
                        : block.type === "transit"
                          ? "transit"
                          : block.type === "checkin"
                            ? "hotel"
                            : "attraction"
                    }
                    directUrl={primaryPhoto?.imageUrl}
                    alt={primaryPhoto?.title || block.title}
                    googlePlacesKey={googlePlacesKey}
                  />
                </div>
              </div>

              {/* Structured Public Transit Card */}
              {block.transitGuide ? (
                <div className="transit-guide-card">
                  <div className="transit-guide-title">
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <Bus size={15} color="#9a6312" />
                      公共交通精细攻略：{block.transitGuide.mode} ·{" "}
                      {block.transitGuide.lineName}
                    </span>
                    <span className="badge badge-ochre tabular">
                      {block.transitGuide.fareLocal}（约{" "}
                      {formatRmb(block.transitGuide.fareRmb)}）
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: "var(--ink)",
                    }}
                  >
                    {block.transitGuide.intro}
                  </p>
                  <p
                    style={{
                      fontSize: 12,
                      color: "var(--ink-secondary)",
                      marginTop: 4,
                    }}
                  >
                    {block.transitGuide.details}
                  </p>

                  <div className="transit-kv-grid">
                    <div className="transit-kv">
                      <strong>购票方式</strong>
                      <span>{block.transitGuide.ticketingMethod}</span>
                    </div>
                    <div className="transit-kv">
                      <strong>发车时刻表</strong>
                      <span className="tabular">
                        {block.transitGuide.timetable}
                      </span>
                    </div>
                    <div className="transit-kv">
                      <strong>怎么找到对应上车乘车点</strong>
                      <span>{block.transitGuide.boardingSpotFinder}</span>
                    </div>
                    <div className="transit-kv">
                      <strong>参考网址</strong>
                      <a
                        href={safeExternalUrl(block.transitGuide.referenceUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: 12,
                        }}
                      >
                        <Compass size={12} />
                        官方时刻表 / 交通页
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="timeline-footer">
                <div className="link-row">
                  <a
                    href={safeExternalUrl(block.googleMapsPlaceUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <MapPin size={13} />
                    <span>Google Maps 地标</span>
                  </a>
                  <a
                    href={safeExternalUrl(dirUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                    style={{ border: "1px solid var(--border-sand)" }}
                  >
                    <Navigation size={13} />
                    <span>从上一站导航</span>
                  </a>
                </div>
                <span
                  className="tabular"
                  style={{ fontSize: 11, color: "var(--ink-subtle)" }}
                >
                  {block.lat.toFixed(4)}, {block.lng.toFixed(4)}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
