import { useState } from "react";
import { MapPin, Star, Users, Utensils } from "lucide-react";
import type { MealType, PartySize, Restaurant, TravelPlan } from "../types";
import { formatCount, formatRmb, safeExternalUrl } from "../utils/settings";
import { MediaImage } from "./MediaImage";

interface DiningGuideProps {
  plan: TravelPlan;
  selectedDays: number;
  activeDayNumber: number;
  onSelectDay: (dayNumber: number) => void;
  partySize: PartySize;
  onPartySizeChange: (next: PartySize) => void;
  googlePlacesKey?: string;
}

const MEAL_TABS: Array<{ key: MealType; label: string }> = [
  { key: "breakfast", label: "早餐" },
  { key: "lunch", label: "午餐" },
  { key: "dinner", label: "晚餐" },
];

export function DiningGuide({
  plan,
  selectedDays,
  activeDayNumber,
  onSelectDay,
  partySize,
  onPartySizeChange,
  googlePlacesKey,
}: DiningGuideProps) {
  const [meal, setMeal] = useState<MealType>("lunch");
  const days = (plan.days || []).slice(0, selectedDays);
  const currentDay = days.find((d) => d.dayNumber === activeDayNumber) ?? days[0];

  if (!currentDay) {
    return (
      <div className="notice-banner">当前方案暂无每日餐饮推荐数据。</div>
    );
  }

  const restIds = currentDay.meals?.[meal] ?? [];
  const restaurants: Restaurant[] = restIds
    .map((id) => plan.restaurants?.[id])
    .filter((r): r is Restaurant => Boolean(r));

  const sizeKey = String(partySize) as "1" | "2" | "3" | "4";

  return (
    <div>
      {/* Day Selector */}
      <div className="day-strip" role="tablist" aria-label="选择就餐日期">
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

      {/* Meal & Party Switcher */}
      <div className="meal-slot-bar">
        <div className="segmented" role="tablist" aria-label="选择餐段">
          {MEAL_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={meal === t.key}
              className={`seg-btn ${meal === t.key ? "active" : ""}`}
              onClick={() => setMeal(t.key)}
            >
              <Utensils
                size={12}
                style={{ marginRight: 4, verticalAlign: -2 }}
              />
              {t.label}（{currentDay.meals?.[t.key]?.length ?? 0}）
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "var(--ink-secondary)",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Users size={13} />
            点菜人数：
          </span>
          <div className="segmented" role="group" aria-label="点菜人数">
            {([1, 2, 3, 4] as PartySize[]).map((n) => (
              <button
                key={n}
                type="button"
                className={`seg-btn ${partySize === n ? "active" : ""}`}
                onClick={() => onPartySizeChange(n)}
              >
                {n}人
              </button>
            ))}
          </div>
        </div>
      </div>

      {restaurants.length === 0 ? (
        <div className="notice-banner">
          第 {currentDay.dayNumber} 天{meal === "breakfast" ? "早餐" : meal === "lunch" ? "午餐" : "晚餐"}暂未收录餐厅。
        </div>
      ) : (
        <div className="restaurant-grid">
          {restaurants.map((r) => {
            const orderPlan = r.orderingPlans?.[sizeKey];
            const photo = r.photos?.[0];
            return (
              <article className="restaurant-card" key={r.id}>
                <div className="restaurant-top">
                  <div className="restaurant-thumb">
                    <MediaImage
                      query={
                        photo?.searchQuery ||
                        `${r.cityZh} ${r.localName || r.name} food`
                      }
                      type="restaurant"
                      directUrl={photo?.imageUrl}
                      alt={r.name}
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
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <h4
                          style={{
                            fontSize: 17,
                            fontWeight: 700,
                            lineHeight: 1.25,
                          }}
                        >
                          {r.name}
                        </h4>
                        {r.localName ? (
                          <div
                            style={{
                              fontSize: 11.5,
                              color: "var(--ink-subtle)",
                            }}
                          >
                            {r.localName}
                          </div>
                        ) : null}
                      </div>
                      <span
                        className="badge badge-terracotta tabular"
                        style={{ flexShrink: 0 }}
                      >
                        人均 {formatRmb(r.avgPriceRmb)}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 5,
                        marginTop: 6,
                      }}
                    >
                      <span className="badge badge-sand">{r.cuisineType}</span>
                      <span className="badge badge-teal tabular">
                        <Star size={11} fill="currentColor" />
                        {r.googleRating.toFixed(1)}（
                        {formatCount(r.googleReviewCount)}）
                      </span>
                      {(r.reviewSources || []).map((src) => (
                        <span key={src} className="badge badge-ochre">
                          {src}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mandatory intro then details */}
                <div>
                  <p className="editorial-intro" style={{ fontSize: 13 }}>
                    {r.intro}
                  </p>
                  <p className="editorial-details" style={{ fontSize: 12 }}>
                    {r.details}
                  </p>
                </div>

                {r.googleReviewExcerpt ? (
                  <div className="review-excerpt">
                    “{r.googleReviewExcerpt}”
                  </div>
                ) : null}

                {/* 1-4 Person Interactive Ordering Menu */}
                {orderPlan ? (
                  <div className="ordering-box">
                    <div className="ordering-head">
                      <span
                        style={{
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "var(--atlas-teal)",
                        }}
                      >
                        {partySize} 人地道推荐点菜方案
                      </span>
                      <span className="badge badge-sand tabular">
                        {orderPlan.dishes.length} 道菜品
                      </span>
                    </div>

                    <div className="dish-list">
                      {orderPlan.dishes.map((dish, idx) => (
                        <div className="dish-row" key={`${r.id}-dish-${idx}`}>
                          <div style={{ minWidth: 0 }}>
                            <strong style={{ color: "var(--ink)" }}>
                              {dish.nameZh}
                            </strong>{" "}
                            {dish.localName ? (
                              <span
                                style={{
                                  fontSize: 11,
                                  color: "var(--ink-subtle)",
                                }}
                              >
                                {dish.localName}
                              </span>
                            ) : null}
                            <div
                              style={{
                                fontSize: 11,
                                color: "var(--ink-muted)",
                              }}
                            >
                              分量：{dish.portion}
                            </div>
                          </div>
                          <span
                            className="tabular"
                            style={{
                              fontWeight: 600,
                              color: "var(--atlas-teal)",
                              flexShrink: 0,
                            }}
                          >
                            {formatRmb(dish.priceRmb)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="dish-total-bar">
                      <span>
                        合计 <strong>{formatRmb(orderPlan.totalRmb)}</strong> ·{" "}
                        人均{" "}
                        <strong style={{ color: "var(--terracotta-soft)" }}>
                          {formatRmb(orderPlan.perPersonRmb)}
                        </strong>
                      </span>
                    </div>
                    {orderPlan.orderingTip ? (
                      <div
                        style={{
                          marginTop: 6,
                          fontSize: 11.5,
                          color: "var(--ink-muted)",
                        }}
                      >
                        <strong>点单贴士：</strong>
                        {orderPlan.orderingTip}
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a
                    href={safeExternalUrl(r.googleMapsUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <MapPin size={12} />
                    <span>Google Maps 导航与评价</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
