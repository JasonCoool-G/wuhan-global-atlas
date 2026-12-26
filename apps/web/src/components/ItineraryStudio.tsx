import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Bot,
  Calendar,
  Car,
  ChevronDown,
  ChevronUp,
  CloudRain,
  Download,
  Image as ImageIcon,
  Layers,
  Navigation,
  ShieldCheck,
  Users,
  Utensils,
} from "lucide-react";
import { fetchWeather, getKmlExportUrl } from "../api/client";
import type {
  PartySize,
  TravelPlan,
  WeatherApiResponse,
} from "../types";
import { calculatePlanCost } from "../utils/cost";
import {
  buildDayGoogleMapsRouteUrl,
  collectionLabel,
  defaultStartDate,
  formatRmb,
  riskClass,
  safeExternalUrl,
} from "../utils/settings";
import { DiningGuide } from "./DiningGuide";
import { HotelPicker } from "./HotelPicker";
import { HourlyTimeline } from "./HourlyTimeline";
import { MediaGallery } from "./MediaGallery";
import { MediaImage } from "./MediaImage";
import { PracticalGuideTab } from "./PracticalGuideTab";
import { ScoreBars } from "./ScoreBars";

interface ItineraryStudioProps {
  plan: TravelPlan;
  googlePlacesKey?: string;
  onBack: () => void;
  onOpenCopilot: (ctx: {
    countryName: string;
    countryIso2: string;
    planTitle: string;
    dayNumber: number;
    cityZh: string;
    partySize: PartySize;
    budgetRmb: number;
  }) => void;
}

type StudioTab = "timeline" | "hotels" | "dining" | "guide" | "media";

export function ItineraryStudio({
  plan,
  googlePlacesKey,
  onBack,
  onOpenCopilot,
}: ItineraryStudioProps) {
  const maxDays = Math.min(15, Math.max(7, plan.days?.length || 15));
  const [selectedDays, setSelectedDays] = useState<number>(Math.min(7, maxDays));
  const [partySize, setPartySize] = useState<PartySize>(2);
  const [startDate, setStartDate] = useState<string>(defaultStartDate);
  const [activeTab, setActiveTab] = useState<StudioTab>("timeline");
  const [activeDayNumber, setActiveDayNumber] = useState<number>(1);
  const [ledgerExpanded, setLedgerExpanded] = useState<boolean>(false);
  const [useSelfDrive, setUseSelfDrive] = useState<boolean>(
    Boolean(plan.isSelfDriveRecommended && plan.selfDriveGuide)
  );
  const [selectedHotelByNight, setSelectedHotelByNight] = useState<
    Record<number, string>
  >({});
  const [weather, setWeather] = useState<WeatherApiResponse | null>(null);

  useEffect(() => {
    setSelectedDays(Math.min(7, Math.max(1, plan.days?.length || 7)));
    setActiveDayNumber(1);
    setSelectedHotelByNight({});
    setUseSelfDrive(Boolean(plan.isSelfDriveRecommended && plan.selfDriveGuide));
    setActiveTab("timeline");
  }, [plan.slug, plan.isSelfDriveRecommended, plan.selfDriveGuide, plan.days?.length]);

  useEffect(() => {
    if (activeDayNumber > selectedDays) {
      setActiveDayNumber(selectedDays);
    }
  }, [selectedDays, activeDayNumber]);

  const anchorCoords = useMemo(() => {
    const firstBlock = plan.days?.[0]?.hourlyBlocks?.[0];
    if (
      firstBlock &&
      Number.isFinite(firstBlock.lat) &&
      Number.isFinite(firstBlock.lng) &&
      !(firstBlock.lat === 0 && firstBlock.lng === 0)
    ) {
      return { lat: firstBlock.lat, lng: firstBlock.lng };
    }
    const firstZoneHotel = Object.values(plan.stayZones || {})[0]?.hotels?.[0];
    if (firstZoneHotel) {
      return { lat: firstZoneHotel.lat, lng: firstZoneHotel.lng };
    }
    return { lat: 30.5928, lng: 114.3054 };
  }, [plan]);

  useEffect(() => {
    let cancelled = false;
    fetchWeather({
      lat: anchorCoords.lat,
      lon: anchorCoords.lng,
      startDate,
      days: selectedDays,
      isSelfDrive: useSelfDrive,
    })
      .then((res) => {
        if (!cancelled) setWeather(res);
      })
      .catch(() => {
        if (!cancelled) setWeather(null);
      });
    return () => {
      cancelled = true;
    };
  }, [anchorCoords.lat, anchorCoords.lng, startDate, selectedDays, useSelfDrive]);

  const cost = useMemo(
    () =>
      calculatePlanCost(
        plan,
        selectedDays,
        partySize,
        selectedHotelByNight,
        useSelfDrive
      ),
    [plan, selectedDays, partySize, selectedHotelByNight, useSelfDrive]
  );

  const currentDay =
    plan.days?.find((d) => d.dayNumber === activeDayNumber) ?? plan.days?.[0];

  const todayRouteUrl = currentDay
    ? buildDayGoogleMapsRouteUrl(currentDay)
    : "#";

  const heroTiles = (plan.heroPhotos || []).slice(0, 3);

  return (
    <div className="studio-root">
      {/* Sticky Studio Topbar */}
      <div className="studio-topbar">
        <div className="studio-topbar-left">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onBack}
          >
            <ArrowLeft size={14} />
            <span>返回全球地图</span>
          </button>
          <span className="studio-topbar-title">
            {plan.countryNameZh} · {plan.title}
          </span>
        </div>

        <div className="control-actions">
          <a
            href={getKmlExportUrl(plan.slug, selectedDays)}
            className="btn btn-outline btn-sm"
            download={`${plan.slug}-${selectedDays}d.kml`}
          >
            <Download size={13} />
            <span>导出 KML</span>
          </a>
          <button
            type="button"
            className="btn btn-cta btn-sm"
            onClick={() =>
              onOpenCopilot({
                countryName: plan.countryNameZh,
                countryIso2: plan.countryIso2,
                planTitle: plan.title,
                dayNumber: currentDay?.dayNumber ?? 1,
                cityZh: currentDay?.cityZh ?? plan.regionLabel,
                partySize,
                budgetRmb: cost.totalPerPersonRmb,
              })
            }
          >
            <Bot size={14} />
            <span>AI 副驾驶</span>
          </button>
        </div>
      </div>

      <div className="studio-container">
        {/* Hero Editorial Banner */}
        <section className="studio-hero">
          <div className="studio-hero-content">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              <span className="badge badge-teal">
                {collectionLabel(plan.collection)}
              </span>
              <span className="badge badge-sand">{plan.regionLabel}</span>
              <span className="badge badge-sand">{plan.archetype}</span>
              <span className="badge badge-ochre">
                最佳：{plan.seasons.bestSeason}
              </span>
              {plan.isSelfDriveRecommended ? (
                <span className="badge badge-terracotta">
                  <Car size={11} /> 推荐自驾
                </span>
              ) : null}
            </div>

            <h1 className="studio-hero-title">{plan.title}</h1>
            <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
              {plan.segmentLabel} · 货币：{plan.currency.code}（1{" "}
              {plan.currency.code} ≈ ¥{plan.currency.rmbRate.toFixed(3)}）
            </div>

            {/* Mandatory intro first, then details */}
            <div>
              <p className="editorial-intro">{plan.intro}</p>
              <p className="editorial-details">{plan.details}</p>
            </div>

            <div
              style={{
                borderTop: "1px solid var(--border-sand)",
                paddingTop: 12,
                marginTop: 4,
              }}
            >
              <ScoreBars score={plan.score} allowRadarToggle compact />
            </div>
          </div>

          <div className="studio-hero-collage">
            {[0, 1, 2].map((i) => {
              const p = heroTiles[i];
              return (
                <div className="hero-collage-tile" key={i}>
                  <MediaImage
                    query={
                      p?.searchQuery ||
                      `${plan.countryNameZh} ${plan.regionLabel} landscape`
                    }
                    type="country"
                    directUrl={p?.imageUrl}
                    alt={p?.title || plan.title}
                    caption={p?.title}
                    googlePlacesKey={googlePlacesKey}
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Control Bar */}
        <section className="studio-controls" aria-label="行程动态控制台">
          <div className="control-group">
            <span className="control-label">
              行程天数（动态重算路线与总预算）
            </span>
            <div className="days-slider-wrap">
              <input
                type="range"
                min={7}
                max={maxDays}
                step={1}
                value={selectedDays}
                onChange={(e) => setSelectedDays(Number(e.target.value))}
                className="days-slider"
                aria-label="选择行程天数"
              />
              <span className="days-value-pill">
                {selectedDays} 天{" "}
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 11.5,
                    fontWeight: 500,
                    color: "var(--ink-muted)",
                  }}
                >
                  {selectedDays === 7 ? "核心闭环" : "核心+扩展"}
                </span>
              </span>
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">
              <Users size={12} /> 出行人数
            </span>
            <div className="segmented">
              {([1, 2, 3, 4] as PartySize[]).map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`seg-btn ${partySize === n ? "active" : ""}`}
                  onClick={() => setPartySize(n)}
                >
                  {n}人
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">
              <Calendar size={12} /> 出发日期（实时天气联动）
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="date"
                className="date-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              {weather ? (
                <span className={`badge ${riskClass(weather.overallRiskLevel)}`}>
                  <CloudRain size={11} />
                  {weather.overallRiskLevel}风险
                </span>
              ) : null}
            </div>
          </div>

          {plan.selfDriveGuide ? (
            <div className="control-group">
              <span className="control-label">
                <Car size={12} /> 出行方式估算
              </span>
              <div className="segmented">
                <button
                  type="button"
                  className={`seg-btn ${useSelfDrive ? "active" : ""}`}
                  onClick={() => setUseSelfDrive(true)}
                >
                  自驾租车
                </button>
                <button
                  type="button"
                  className={`seg-btn ${!useSelfDrive ? "active" : ""}`}
                  onClick={() => setUseSelfDrive(false)}
                >
                  公共交通
                </button>
              </div>
            </div>
          ) : null}

          <div className="control-actions">
            <a
              href={getKmlExportUrl(plan.slug, selectedDays)}
              className="btn btn-outline btn-sm"
              download={`${plan.slug}-${selectedDays}d.kml`}
            >
              <Download size={13} />
              <span>导出 Google Earth KML</span>
            </a>
            <a
              href={safeExternalUrl(todayRouteUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <Navigation size={13} />
              <span>今日 Google Maps 导航路线</span>
            </a>
          </div>
        </section>

        {/* Live Itemized Cost Breakdown Strip */}
        <section className="cost-strip" aria-label="实时预估花销明细">
          <div className="cost-strip-main">
            <div className="cost-headline-group">
              <div>
                <div className="cost-total-label">
                  {selectedDays} 天 {cost.nights} 晚 · 人均预估总花销（武汉出发）
                </div>
                <div className="cost-total-num">
                  {formatRmb(cost.totalPerPersonRmb)}
                </div>
              </div>
              <div>
                <div className="cost-total-label">
                  {partySize} 人同行总计估算
                </div>
                <div className="cost-group-num">
                  {formatRmb(cost.totalGroupRmb)}
                </div>
              </div>
            </div>

            <div className="cost-mini-pills">
              <span className="cost-mini-item">
                往返 {formatRmb(cost.wuhanRoundTripPerPerson)}
              </span>
              <span className="cost-mini-item">
                住宿 {formatRmb(cost.accommodationPerPerson)}
              </span>
              <span className="cost-mini-item">
                餐饮 {formatRmb(cost.mealsPerPerson)}
              </span>
              <span className="cost-mini-item">
                {cost.useSelfDrive ? "自驾" : "交通"}{" "}
                {formatRmb(cost.selfDrivePerPerson + cost.transitPerPerson)}
              </span>
              <button
                type="button"
                className="btn btn-sm"
                style={{
                  background: "rgba(255,255,255,0.16)",
                  color: "#faf8f4",
                }}
                onClick={() => setLedgerExpanded((v) => !v)}
              >
                {ledgerExpanded ? "收起明细" : "展开账单"}
                {ledgerExpanded ? (
                  <ChevronUp size={13} />
                ) : (
                  <ChevronDown size={13} />
                )}
              </button>
            </div>
          </div>

          {ledgerExpanded ? (
            <div className="cost-ledger">
              <div className="cost-ledger-row">
                <span>武汉往返大交通</span>
                <strong>{formatRmb(cost.wuhanRoundTripPerPerson)} / 人</strong>
              </div>
              <div className="cost-ledger-row">
                <span>签证与材料预估</span>
                <strong>{formatRmb(cost.visaPerPerson)} / 人</strong>
              </div>
              <div className="cost-ledger-row">
                <span>当地电话卡 / eSIM</span>
                <strong>{formatRmb(cost.simPerPerson)} / 人</strong>
              </div>
              <div className="cost-ledger-row">
                <span>住宿（{cost.accommodationFormulaNote}）</span>
                <strong>{formatRmb(cost.accommodationPerPerson)} / 人</strong>
              </div>
              <div className="cost-ledger-row">
                <span>早中晚餐（按 {partySize} 人点菜均值）</span>
                <strong>{formatRmb(cost.mealsPerPerson)} / 人</strong>
              </div>
              <div className="cost-ledger-row">
                <span>{cost.useSelfDrive ? "当地零星接驳" : "每日基础公共交通"}</span>
                <strong>{formatRmb(cost.transitPerPerson)} / 人</strong>
              </div>
              {cost.useSelfDrive ? (
                <div className="cost-ledger-row">
                  <span>
                    自驾租车+油费+过路费（总 {formatRmb(cost.selfDriveTotal)}）
                  </span>
                  <strong>{formatRmb(cost.selfDrivePerPerson)} / 人</strong>
                </div>
              ) : null}
              <div className="cost-ledger-row">
                <span>核心景点门票</span>
                <strong>{formatRmb(cost.ticketsPerPerson)} / 人</strong>
              </div>
              <div className="cost-ledger-row">
                <span>应急备用金（{selectedDays} 天）</span>
                <strong>{formatRmb(cost.contingencyPerPerson)} / 人</strong>
              </div>
              {plan.costSummary.note ? (
                <div className="cost-ledger-note">
                  备注：{plan.costSummary.note}（切换下方「每晚酒店」中选中的房型会实时重算住宿均摊）
                </div>
              ) : null}
            </div>
          ) : null}
        </section>

        {/* Underlined Editorial Section Tabs */}
        <nav className="studio-tabs" role="tablist" aria-label="行程详情模块">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "timeline"}
            className={`studio-tab ${activeTab === "timeline" ? "active" : ""}`}
            onClick={() => setActiveTab("timeline")}
          >
            <Layers size={15} />
            逐小时行程
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "hotels"}
            className={`studio-tab ${activeTab === "hotels" ? "active" : ""}`}
            onClick={() => setActiveTab("hotels")}
          >
            <Navigation size={15} />
            每晚酒店与四平台比价
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "dining"}
            className={`studio-tab ${activeTab === "dining" ? "active" : ""}`}
            onClick={() => setActiveTab("dining")}
          >
            <Utensils size={15} />
            每日美食与点菜
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "guide"}
            className={`studio-tab ${activeTab === "guide" ? "active" : ""}`}
            onClick={() => setActiveTab("guide")}
          >
            <ShieldCheck size={15} />
            交通 / 自驾 / 电话卡 / 外国人须知
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "media"}
            className={`studio-tab ${activeTab === "media" ? "active" : ""}`}
            onClick={() => setActiveTab("media")}
          >
            <ImageIcon size={15} />
            图片与参考链接
          </button>
        </nav>

        {/* Active Tab Panel */}
        <div className="studio-tab-panel">
          {activeTab === "timeline" ? (
            <HourlyTimeline
              plan={plan}
              selectedDays={selectedDays}
              activeDayNumber={activeDayNumber}
              onSelectDay={setActiveDayNumber}
              weatherByDayIndex={weather?.days ?? []}
              googlePlacesKey={googlePlacesKey}
            />
          ) : null}

          {activeTab === "hotels" ? (
            <HotelPicker
              plan={plan}
              selectedDays={selectedDays}
              selectedHotelByNight={selectedHotelByNight}
              onSelectNightHotel={(night, hotelId) =>
                setSelectedHotelByNight((prev) => ({
                  ...prev,
                  [night]: hotelId,
                }))
              }
              googlePlacesKey={googlePlacesKey}
            />
          ) : null}

          {activeTab === "dining" ? (
            <DiningGuide
              plan={plan}
              selectedDays={selectedDays}
              activeDayNumber={activeDayNumber}
              onSelectDay={setActiveDayNumber}
              partySize={partySize}
              onPartySizeChange={setPartySize}
              googlePlacesKey={googlePlacesKey}
            />
          ) : null}

          {activeTab === "guide" ? <PracticalGuideTab plan={plan} /> : null}

          {activeTab === "media" ? (
            <MediaGallery plan={plan} googlePlacesKey={googlePlacesKey} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
