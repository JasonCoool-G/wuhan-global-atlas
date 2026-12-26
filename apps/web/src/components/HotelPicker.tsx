import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  ExternalLink,
  MapPin,
  Star,
} from "lucide-react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { HotelOption, TravelPlan } from "../types";
import { formatCount, formatRmb, safeExternalUrl } from "../utils/settings";
import { MediaImage } from "./MediaImage";

interface HotelPickerProps {
  plan: TravelPlan;
  selectedDays: number;
  selectedHotelByNight: Record<number, string>;
  onSelectNightHotel: (nightNumber: number, hotelId: string) => void;
  googlePlacesKey?: string;
}

const MONTHS = [
  "1月",
  "2月",
  "3月",
  "4月",
  "5月",
  "6月",
  "7月",
  "8月",
  "9月",
  "10月",
  "11月",
  "12月",
];

export function HotelPicker({
  plan,
  selectedDays,
  selectedHotelByNight,
  onSelectNightHotel,
  googlePlacesKey,
}: HotelPickerProps) {
  const nights = (plan.days || []).slice(0, Math.max(selectedDays - 1, 1));
  const [activeNight, setActiveNight] = useState<number>(nights[0]?.dayNumber ?? 1);

  useEffect(() => {
    if (!nights.some((n) => n.dayNumber === activeNight) && nights[0]) {
      setActiveNight(nights[0].dayNumber);
    }
  }, [nights, activeNight]);

  const currentDay = nights.find((d) => d.dayNumber === activeNight) ?? nights[0];
  const zone = currentDay ? plan.stayZones?.[currentDay.stayZoneId] : undefined;

  const hotels = useMemo(() => {
    if (!zone?.hotels) return [];
    return [...zone.hotels].sort((a, b) => b.rating - a.rating).slice(0, 8);
  }, [zone]);

  const selectedId = currentDay
    ? selectedHotelByNight[currentDay.dayNumber]
    : undefined;

  const activeHotel: HotelOption | undefined = useMemo(() => {
    if (hotels.length === 0) return undefined;
    if (selectedId) {
      const match = hotels.find((h) => h.id === selectedId);
      if (match) return match;
    }
    return hotels.find((h) => !h.isOverBudgetFallback) ?? hotels[0];
  }, [hotels, selectedId]);

  const chartData = useMemo(() => {
    if (!activeHotel?.priceTrends12M) return [];
    const t = activeHotel.priceTrends12M;
    return MONTHS.map((m, idx) => ({
      month: m,
      Trip: t.trip?.[idx] ?? 0,
      携程: t.ctrip?.[idx] ?? 0,
      飞猪: t.fliggy?.[idx] ?? 0,
      Agoda: t.agoda?.[idx] ?? 0,
    }));
  }, [activeHotel]);

  if (!currentDay || !zone) {
    return (
      <div className="notice-banner">当前方案暂无住宿区域推荐数据。</div>
    );
  }

  return (
    <div>
      {/* Night Selector Strip */}
      <div className="day-strip" role="tablist" aria-label="选择入住夜晚">
        {nights.map((n) => {
          const z = plan.stayZones?.[n.stayZoneId];
          return (
            <button
              key={n.dayNumber}
              type="button"
              role="tab"
              aria-selected={n.dayNumber === currentDay.dayNumber}
              className={`day-pill ${
                n.dayNumber === currentDay.dayNumber ? "active" : ""
              }`}
              onClick={() => setActiveNight(n.dayNumber)}
            >
              <div className="day-pill-top">
                <span>第 {n.dayNumber} 晚</span>
              </div>
              <div className="day-pill-city">{z?.cityZh || n.cityZh}</div>
            </button>
          );
        })}
      </div>

      {/* Stay Zone Header */}
      <div className="day-summary-card">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            alignItems: "center",
            marginBottom: 6,
          }}
        >
          <span className="badge badge-teal">
            第 {currentDay.dayNumber} 晚落脚点：{zone.cityZh} · {zone.areaName}
          </span>
          {zone.cityLocal ? (
            <span className="badge badge-sand">{zone.cityLocal}</span>
          ) : null}
          <span className="badge badge-sand tabular">
            精选 {hotels.length} 家（按评分降序）
          </span>
        </div>
        <p className="editorial-intro">{currentDay.nightStayIntro}</p>
        <p className="editorial-details">
          <strong>片区定位：</strong>
          {zone.intro} {zone.details}
        </p>
      </div>

      <div className="hotel-layout">
        {/* Left: Sorted Hotel List */}
        <div className="hotel-list">
          {hotels.map((hotel) => {
            const isSelected = activeHotel?.id === hotel.id;
            const photo = hotel.photos?.[0];
            return (
              <div
                key={hotel.id}
                role="button"
                tabIndex={0}
                className={`hotel-card ${isSelected ? "selected" : ""}`}
                onClick={() => onSelectNightHotel(currentDay.dayNumber, hotel.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectNightHotel(currentDay.dayNumber, hotel.id);
                  }
                }}
              >
                <div className="hotel-card-grid">
                  <div className="hotel-thumb">
                    <MediaImage
                      query={photo?.searchQuery || `${zone.cityZh} ${hotel.name} hotel`}
                      type="hotel"
                      directUrl={photo?.imageUrl}
                      alt={hotel.name}
                      googlePlacesKey={googlePlacesKey}
                    />
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: 16.5,
                            fontWeight: 700,
                            color: "var(--ink)",
                          }}
                        >
                          {hotel.name}
                        </div>
                        {hotel.localName ? (
                          <div
                            style={{ fontSize: 11.5, color: "var(--ink-subtle)" }}
                          >
                            {hotel.localName}
                          </div>
                        ) : null}
                      </div>

                      <div style={{ textAlign: "right" }}>
                        <div
                          className="tabular"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: 16,
                            fontWeight: 700,
                            color: hotel.isOverBudgetFallback
                              ? "#8f5f14"
                              : "var(--atlas-teal)",
                          }}
                        >
                          {formatRmb(hotel.minPriceRmb)}–
                          {formatRmb(hotel.maxPriceRmb)}
                        </div>
                        <div style={{ fontSize: 10.5, color: "var(--ink-subtle)" }}>
                          每晚参考区间
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 5,
                        margin: "7px 0",
                      }}
                    >
                      <span className="badge badge-sand">{hotel.roomType}</span>
                      <span className="badge badge-teal tabular">
                        <Star size={11} fill="currentColor" />
                        {hotel.rating.toFixed(1)}（{formatCount(hotel.reviewCount)} 条）
                      </span>
                      {hotel.isOverBudgetFallback ? (
                        <span className="badge badge-ochre">
                          <AlertCircle size={11} />
                          轻超预算备选
                        </span>
                      ) : (
                        <span className="badge risk-low">50~300 元优先</span>
                      )}
                      {isSelected ? (
                        <span className="badge badge-terracotta">
                          <Check size={11} />
                          已选入预算
                        </span>
                      ) : null}
                    </div>

                    {hotel.isOverBudgetFallback && hotel.fallbackNote ? (
                      <div
                        style={{
                          fontSize: 11.5,
                          color: "#7c5210",
                          background: "var(--ochre-tint)",
                          padding: "4px 8px",
                          borderRadius: 5,
                          marginBottom: 6,
                        }}
                      >
                        {hotel.fallbackNote}
                      </div>
                    ) : null}

                    {/* Mandatory intro then details */}
                    <p
                      className="editorial-intro"
                      style={{ fontSize: 13 }}
                    >
                      {hotel.intro}
                    </p>
                    <p
                      className="editorial-details"
                      style={{ fontSize: 12 }}
                    >
                      {hotel.details}
                    </p>

                    <div
                      style={{ marginTop: 8, display: "flex", gap: 8 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={safeExternalUrl(hotel.googleMapsUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        <MapPin size={12} />
                        <span>Google Maps 位置</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Recharts 4-line 12-Month Trend & Booking Links */}
        <div className="hotel-chart-panel">
          {activeHotel ? (
            <>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "var(--atlas-teal)",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                四平台全年价格参考走势
              </div>
              <h4 style={{ fontSize: 19, fontWeight: 700 }}>
                {activeHotel.name}
              </h4>
              <div
                className="notice-banner"
                style={{ marginTop: 8, padding: "6px 10px", fontSize: 11.5 }}
              >
                12个月淡旺季历史均价参考走势（非实时抓价）
                {activeHotel.priceTrends12M?.sourceNote
                  ? ` · ${activeHotel.priceTrends12M.sourceNote}`
                  : ""}
              </div>

              <div className="price-chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e6dfd3" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11, fill: "#5e6b6b" }}
                      stroke="#d2c6b3"
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#5e6b6b" }}
                      stroke="#d2c6b3"
                      tickFormatter={(v) => `¥${v}`}
                      width={52}
                    />
                    <Tooltip
                      formatter={(value) => [`¥${value}`, "参考均价"]}
                      contentStyle={{
                        background: "#ffffff",
                        border: "1px solid #d2c6b3",
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line
                      type="monotone"
                      dataKey="Trip"
                      stroke="#0F3D3E"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="携程"
                      stroke="#C85A32"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="飞猪"
                      stroke="#C98A2E"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="Agoda"
                      stroke="#4B6F8F"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div
                style={{
                  marginTop: 14,
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: "var(--ink-secondary)",
                }}
              >
                直达四大预订平台核验实时房价
              </div>
              <div className="booking-links-grid">
                <a
                  href={safeExternalUrl(activeHotel.bookingLinks?.trip)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-btn"
                >
                  <span>
                    <span
                      className="platform-dot"
                      style={{ background: "var(--plt-trip)" }}
                    />
                    去 Trip 查实时价
                  </span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={safeExternalUrl(activeHotel.bookingLinks?.ctrip)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-btn"
                >
                  <span>
                    <span
                      className="platform-dot"
                      style={{ background: "var(--plt-ctrip)" }}
                    />
                    去 携程 查实时价
                  </span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={safeExternalUrl(activeHotel.bookingLinks?.fliggy)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-btn"
                >
                  <span>
                    <span
                      className="platform-dot"
                      style={{ background: "var(--plt-fliggy)" }}
                    />
                    去 飞猪 查实时价
                  </span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={safeExternalUrl(activeHotel.bookingLinks?.agoda)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-btn"
                >
                  <span>
                    <span
                      className="platform-dot"
                      style={{ background: "var(--plt-agoda)" }}
                    />
                    去 Agoda 查实时价
                  </span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </>
          ) : (
            <p style={{ fontSize: 13, color: "var(--ink-muted)" }}>
              请在左侧选择一家酒店以查看四平台 12 个月参考均价走势。
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
