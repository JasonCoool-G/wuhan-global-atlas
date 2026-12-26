import { useEffect, useMemo, useRef, useState } from "react";
import { Compass, Search, Settings, Sparkles, X } from "lucide-react";
import type {
  Archetype,
  CollectionFilter,
  PlanIndexEntry,
  WorldCountry,
} from "../types";
import { collectionLabel, formatScore } from "../utils/settings";

interface TopHeaderProps {
  countries: WorldCountry[];
  plans: PlanIndexEntry[];
  collectionFilter: CollectionFilter;
  onCollectionChange: (next: CollectionFilter) => void;
  archetypeFilter: Archetype | "all";
  onArchetypeChange: (next: Archetype | "all") => void;
  searchQuery: string;
  onSearchChange: (next: string) => void;
  onSelectCountry: (country: WorldCountry) => void;
  onOpenPlan: (slug: string) => void;
  onOpenSettings: () => void;
  onOpenGenerator: () => void;
  hasApiKey: boolean;
}

const ARCHETYPE_OPTIONS: Array<Archetype | "all"> = [
  "all",
  "风景为主",
  "人文为主",
  "体验为主",
  "风景与人文兼备",
  "人文与体验兼备",
  "风景与体验兼备",
];

export function TopHeader({
  countries,
  plans,
  collectionFilter,
  onCollectionChange,
  archetypeFilter,
  onArchetypeChange,
  searchQuery,
  onSearchChange,
  onSelectCountry,
  onOpenPlan,
  onOpenSettings,
  onOpenGenerator,
  hasApiKey,
}: TopHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const counts = useMemo(() => {
    const planIsoSet = new Set(plans.map((p) => p.countryIso2));
    const asiaWuhanIso = new Set(
      plans.filter((p) => p.collection === "asia_wuhan").map((p) => p.countryIso2)
    );
    const budgetIso = new Set(
      plans
        .filter((p) => p.collection === "budget_paradise")
        .map((p) => p.countryIso2)
    );
    const flagshipIso = new Set(
      plans
        .filter((p) => p.collection === "global_flagship")
        .map((p) => p.countryIso2)
    );
    const selfDriveIso = new Set(
      plans.filter((p) => p.isSelfDriveRecommended).map((p) => p.countryIso2)
    );
    return {
      all: countries.length,
      has_plan: planIsoSet.size,
      asia_wuhan: asiaWuhanIso.size,
      budget_paradise: budgetIso.size,
      global_flagship: flagshipIso.size,
      self_drive: selfDriveIso.size,
    };
  }, [countries, plans]);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { matchedCountries: [], matchedPlans: [] };
    const matchedCountries = countries
      .filter(
        (c) =>
          c.nameZh.toLowerCase().includes(q) ||
          c.nameEn.toLowerCase().includes(q) ||
          c.capitalZh.toLowerCase().includes(q) ||
          c.capitalEn.toLowerCase().includes(q) ||
          c.iso2.toLowerCase() === q
      )
      .slice(0, 6);
    const matchedPlans = plans
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.countryNameZh.toLowerCase().includes(q) ||
          p.regionLabel.toLowerCase().includes(q) ||
          p.segmentLabel.toLowerCase().includes(q)
      )
      .slice(0, 5);
    return { matchedCountries, matchedPlans };
  }, [countries, plans, searchQuery]);

  const chips: Array<{ key: CollectionFilter; label: string; count: number }> = [
    { key: "all", label: "全部 195+ 国", count: counts.all },
    { key: "has_plan", label: "有深度方案", count: counts.has_plan },
    { key: "asia_wuhan", label: "亚洲与武汉友好", count: counts.asia_wuhan },
    { key: "budget_paradise", label: "穷游神地", count: counts.budget_paradise },
    { key: "global_flagship", label: "全球旗舰", count: counts.global_flagship },
    { key: "self_drive", label: "中国自驾", count: counts.self_drive },
  ];

  return (
    <header className="top-header">
      <div className="top-header-bar">
        <div className="brand-group">
          <img
            src="/atlas-mark.svg"
            alt="寰宇行迹"
            className="brand-mark"
            width={34}
            height={34}
          />
          <div className="brand-text">
            <span className="brand-title">寰宇行迹</span>
            <span className="brand-subtitle">武汉出发全球旅行图谱</span>
          </div>
        </div>

        <div className="header-search-wrap" ref={searchWrapRef}>
          <Search
            size={15}
            className="header-search-icon"
            aria-hidden="true"
          />
          <input
            type="search"
            className="header-search-input"
            placeholder="搜索国家 / 英文名 / 首都 / 深度方案…"
            value={searchQuery}
            onFocus={() => setDropdownOpen(true)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setDropdownOpen(true);
            }}
            aria-label="搜索国家或方案"
          />
          {searchQuery ? (
            <button
              type="button"
              className="header-search-clear"
              onClick={() => onSearchChange("")}
              aria-label="清除搜索"
            >
              <X size={14} />
            </button>
          ) : null}

          {dropdownOpen &&
          searchQuery.trim() &&
          (suggestions.matchedCountries.length > 0 ||
            suggestions.matchedPlans.length > 0) ? (
            <div className="search-dropdown">
              {suggestions.matchedPlans.length > 0 ? (
                <>
                  <div className="search-dropdown-group">深度行程方案</div>
                  {suggestions.matchedPlans.map((p) => (
                    <button
                      type="button"
                      key={p.slug}
                      className="search-result-item"
                      onClick={() => {
                        setDropdownOpen(false);
                        onOpenPlan(p.slug);
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div className="search-result-title">{p.title}</div>
                        <div className="search-result-sub">
                          {p.countryNameZh} · {collectionLabel(p.collection)} ·{" "}
                          {p.daysCount}天
                        </div>
                      </div>
                      <span className="badge badge-terracotta tabular">
                        {formatScore(p.score.overall)}
                      </span>
                    </button>
                  ))}
                </>
              ) : null}

              {suggestions.matchedCountries.length > 0 ? (
                <>
                  <div className="search-dropdown-group">国家与地区</div>
                  {suggestions.matchedCountries.map((c) => (
                    <button
                      type="button"
                      key={c.iso2}
                      className="search-result-item"
                      onClick={() => {
                        setDropdownOpen(false);
                        onSelectCountry(c);
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div className="search-result-title">
                          {c.nameZh}{" "}
                          <span
                            style={{
                              fontWeight: 400,
                              color: "var(--ink-subtle)",
                              fontSize: 12,
                            }}
                          >
                            {c.nameEn}
                          </span>
                        </div>
                        <div className="search-result-sub">
                          首都：{c.capitalZh} · {c.archetype} ·{" "}
                          {c.visaForChinaPassport.type}
                        </div>
                      </div>
                      <span className="badge badge-teal tabular">
                        {formatScore(c.score.overall)}
                      </span>
                    </button>
                  ))}
                </>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-cta btn-sm"
            onClick={onOpenGenerator}
          >
            <Sparkles size={14} />
            <span>规划新国家</span>
          </button>
          <button
            type="button"
            className={`btn btn-sm ${hasApiKey ? "btn-primary" : "btn-outline"}`}
            onClick={onOpenSettings}
            title="配置 Gemini / DeepSeek API Key、代理地址与 Google Places Key"
          >
            <Settings size={14} />
            <span>设置</span>
          </button>
        </div>
      </div>

      <div className="filter-ribbon" role="region" aria-label="快速筛选">
        <div className="chip-row">
          {chips.map((chip) => (
            <button
              type="button"
              key={chip.key}
              className={`filter-chip ${
                collectionFilter === chip.key ? "active" : ""
              }`}
              onClick={() => onCollectionChange(chip.key)}
            >
              <span>{chip.label}</span>
              {chip.count > 0 ? (
                <span className="filter-chip-count">{chip.count}</span>
              ) : null}
            </button>
          ))}
        </div>

        <div className="ribbon-divider" />

        <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <Compass size={13} color="var(--ink-muted)" />
          <select
            className="archetype-select"
            value={archetypeFilter}
            onChange={(e) =>
              onArchetypeChange(e.target.value as Archetype | "all")
            }
            aria-label="按旅行风格筛选"
          >
            {ARCHETYPE_OPTIONS.map((a) => (
              <option key={a} value={a}>
                {a === "all" ? "全部风格" : a}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
