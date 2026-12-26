import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import {
  fetchCountries,
  fetchPlanBySlug,
  fetchPlans,
} from "./api/client";
import { AiCopilotPanel } from "./components/AiCopilotPanel";
import { CountryDrawer } from "./components/CountryDrawer";
import { ItineraryStudio } from "./components/ItineraryStudio";
import { SettingsModal } from "./components/SettingsModal";
import { TopHeader } from "./components/TopHeader";
import { WorldMap } from "./components/WorldMap";
import type {
  AiCopilotContext,
  ApiSettings,
  Archetype,
  CollectionFilter,
  PlanIndexEntry,
  TravelPlan,
  WorldCountry,
} from "./types";
import { loadSettings } from "./utils/settings";

export default function App() {
  const [countries, setCountries] = useState<WorldCountry[]>([]);
  const [plans, setPlans] = useState<PlanIndexEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const [collectionFilter, setCollectionFilter] =
    useState<CollectionFilter>("all");
  const [archetypeFilter, setArchetypeFilter] = useState<Archetype | "all">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedCountry, setSelectedCountry] = useState<WorldCountry | null>(
    null
  );
  const [activePlan, setActivePlan] = useState<TravelPlan | null>(null);
  const [planLoading, setPlanLoading] = useState(false);
  const [planError, setPlanError] = useState<string | null>(null);

  const [settings, setSettings] = useState<ApiSettings>(() => loadSettings());
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [copilotState, setCopilotState] = useState<{
    open: boolean;
    initialTab: "chat" | "generate";
    context?: AiCopilotContext;
    prefillCountry?: {
      countryName: string;
      countryIso2?: string;
      regionLabel?: string;
    };
  }>({ open: false, initialTab: "chat" });

  const refreshAtlasData = useCallback(async () => {
    setLoading(true);
    try {
      const [cList, pList] = await Promise.all([
        fetchCountries(),
        fetchPlans(),
      ]);
      setCountries(cList);
      setPlans(pList);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAtlasData();
  }, [refreshAtlasData]);

  const plansByIso = useMemo(() => {
    const map: Record<string, PlanIndexEntry[]> = {};
    for (const p of plans) {
      if (!map[p.countryIso2]) map[p.countryIso2] = [];
      map[p.countryIso2].push(p);
    }
    return map;
  }, [plans]);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return countries.filter((c) => {
      const countryPlans = plansByIso[c.iso2] ?? [];
      if (collectionFilter === "has_plan" && countryPlans.length === 0) {
        return false;
      }
      if (
        collectionFilter === "asia_wuhan" &&
        !countryPlans.some((p) => p.collection === "asia_wuhan")
      ) {
        return false;
      }
      if (
        collectionFilter === "budget_paradise" &&
        !countryPlans.some((p) => p.collection === "budget_paradise")
      ) {
        return false;
      }
      if (
        collectionFilter === "global_flagship" &&
        !countryPlans.some((p) => p.collection === "global_flagship")
      ) {
        return false;
      }
      if (
        collectionFilter === "self_drive" &&
        !countryPlans.some((p) => p.isSelfDriveRecommended)
      ) {
        return false;
      }
      if (archetypeFilter !== "all" && c.archetype !== archetypeFilter) {
        return false;
      }
      if (q) {
        const matchCountry =
          c.nameZh.toLowerCase().includes(q) ||
          c.nameEn.toLowerCase().includes(q) ||
          c.capitalZh.toLowerCase().includes(q) ||
          c.capitalEn.toLowerCase().includes(q) ||
          c.iso2.toLowerCase() === q;
        const matchPlan = countryPlans.some(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.regionLabel.toLowerCase().includes(q) ||
            p.segmentLabel.toLowerCase().includes(q)
        );
        if (!matchCountry && !matchPlan) return false;
      }
      return true;
    });
  }, [countries, plansByIso, collectionFilter, archetypeFilter, searchQuery]);

  async function handleOpenPlan(slug: string) {
    setPlanLoading(true);
    setPlanError(null);
    try {
      const fullPlan = await fetchPlanBySlug(slug);
      setActivePlan(fullPlan);
      setSelectedCountry(null);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    } catch (err) {
      setPlanError(
        err instanceof Error ? err.message : "加载行程详情失败，请稍后重试。"
      );
    } finally {
      setPlanLoading(false);
    }
  }

  function handlePlanGenerated(newPlan: TravelPlan) {
    // Refresh index list in background so map markers & badges update immediately
    fetchPlans().then(setPlans);
    fetchCountries().then(setCountries);
    setActivePlan(newPlan);
    setSelectedCountry(null);
  }

  return (
    <div className={`atlas-app ${activePlan ? "studio-open" : ""}`}>
      {activePlan ? (
        <ItineraryStudio
          plan={activePlan}
          googlePlacesKey={settings.googlePlacesKey || undefined}
          onBack={() => setActivePlan(null)}
          onOpenCopilot={(ctx) =>
            setCopilotState({
              open: true,
              initialTab: "chat",
              context: ctx,
            })
          }
        />
      ) : (
        <>
          <TopHeader
            countries={countries}
            plans={plans}
            collectionFilter={collectionFilter}
            onCollectionChange={setCollectionFilter}
            archetypeFilter={archetypeFilter}
            onArchetypeChange={setArchetypeFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectCountry={(country) => setSelectedCountry(country)}
            onOpenPlan={handleOpenPlan}
            onOpenSettings={() => setSettingsOpen(true)}
            onOpenGenerator={() =>
              setCopilotState({
                open: true,
                initialTab: "generate",
              })
            }
            hasApiKey={Boolean(settings.apiKey)}
          />

          <WorldMap
            countries={filteredCountries}
            plansByIso={plansByIso}
            selectedCountryIso={selectedCountry?.iso2 ?? null}
            onSelectCountry={(country) => setSelectedCountry(country)}
            loading={loading}
          />

          {selectedCountry ? (
            <CountryDrawer
              country={selectedCountry}
              plans={plansByIso[selectedCountry.iso2] ?? []}
              googlePlacesKey={settings.googlePlacesKey || undefined}
              onClose={() => setSelectedCountry(null)}
              onOpenPlan={handleOpenPlan}
              onGenerateForCountry={(country) =>
                setCopilotState({
                  open: true,
                  initialTab: "generate",
                  prefillCountry: {
                    countryName: country.nameZh,
                    countryIso2: country.iso2,
                  },
                })
              }
            />
          ) : null}
        </>
      )}

      {/* Plan loading toast */}
      {planLoading ? (
        <div
          className="modal-backdrop"
          style={{ zIndex: 90, background: "rgba(15,34,34,0.22)" }}
        >
          <div
            className="modal-dialog"
            style={{ width: "auto", padding: "16px 22px" }}
          >
            <span className="loading-bar" style={{ color: "var(--atlas-teal)" }}>
              <Loader2 size={16} className="spin" />
              正在展开深度行程工作室…
            </span>
          </div>
        </div>
      ) : null}

      {/* Plan error toast */}
      {planError ? (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 90,
            maxWidth: 360,
          }}
        >
          <div className="notice-banner err" style={{ boxShadow: "var(--shadow-md)" }}>
            <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ flex: 1 }}>{planError}</div>
            <button
              type="button"
              onClick={() => setPlanError(null)}
              style={{
                border: "none",
                background: "transparent",
                fontWeight: 700,
                color: "inherit",
              }}
            >
              ×
            </button>
          </div>
        </div>
      ) : null}

      {copilotState.open ? (
        <AiCopilotPanel
          initialTab={copilotState.initialTab}
          context={copilotState.context}
          prefillCountry={copilotState.prefillCountry}
          settings={settings}
          onClose={() => setCopilotState((prev) => ({ ...prev, open: false }))}
          onOpenSettings={() => setSettingsOpen(true)}
          onPlanGenerated={handlePlanGenerated}
        />
      ) : null}

      {settingsOpen ? (
        <SettingsModal
          settings={settings}
          onSave={setSettings}
          onClose={() => setSettingsOpen(false)}
        />
      ) : null}
    </div>
  );
}
