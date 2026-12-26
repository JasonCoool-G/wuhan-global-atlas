import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import type { FeatureCollection, Point, LineString } from "geojson";
import { feature } from "topojson-client";
import countriesTopology from "world-atlas/countries-110m.json";
import type {
  MapBasemapMode,
  PlanIndexEntry,
  WorldCountry,
} from "../types";
import { WUHAN_COORDS, formatRmb, formatScore } from "../utils/settings";

interface WorldMapProps {
  countries: WorldCountry[];
  plansByIso: Record<string, PlanIndexEntry[]>;
  selectedCountryIso: string | null;
  onSelectCountry: (country: WorldCountry) => void;
  loading: boolean;
}

const CARTO_VOYAGER_TILES = [
  "https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
  "https://b.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
  "https://c.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
];

const OSM_TILES = ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"];

const OFFLINE_COUNTRIES_GEOJSON = feature(
  countriesTopology,
  countriesTopology.objects.countries
) as FeatureCollection;

function buildGreatCirclePoints(
  from: [number, number],
  to: [number, number],
  steps = 36
): Array<[number, number]> {
  const [lon1, lat1] = from;
  const [lon2, lat2] = to;
  let deltaLon = lon2 - lon1;
  if (deltaLon > 180) deltaLon -= 360;
  if (deltaLon < -180) deltaLon += 360;
  const dist = Math.hypot(deltaLon, lat2 - lat1);
  if (dist < 1.5) return [from, [lon1 + deltaLon, lat2]];
  const pts: Array<[number, number]> = [];
  const curveBoost = Math.min(14, dist * 0.14);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const lon = lon1 + deltaLon * t;
    let lat = lat1 + (lat2 - lat1) * t + Math.sin(Math.PI * t) * curveBoost;
    lat = Math.max(-80, Math.min(82, lat));
    pts.push([lon, lat]);
  }
  return pts;
}

function buildCountriesPoints(
  countries: WorldCountry[],
  plansByIso: Record<string, PlanIndexEntry[]>
): FeatureCollection<Point> {
  return {
    type: "FeatureCollection",
    features: countries.map((c) => {
      const planCount =
        (plansByIso[c.iso2]?.length ?? 0) || c.planSlugs?.length || 0;
      return {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [c.lng, c.lat],
        },
        properties: {
          iso2: c.iso2,
          nameZh: c.nameZh,
          nameEn: c.nameEn,
          overall: c.score?.overall ?? 7.0,
          hasPlan: planCount > 0 ? 1 : 0,
          planCount,
        },
      };
    }),
  };
}

function createBaseStyle(): maplibregl.StyleSpecification {
  return {
    version: 8,
    name: "Editorial Cartography Offline Atlas",
    sources: {
      "offline-land": {
        type: "geojson",
        data: OFFLINE_COUNTRIES_GEOJSON,
      },
      "carto-raster": {
        type: "raster",
        tiles: CARTO_VOYAGER_TILES,
        tileSize: 256,
        attribution: "© CARTO © OpenStreetMap",
      },
      "osm-raster": {
        type: "raster",
        tiles: OSM_TILES,
        tileSize: 256,
        attribution: "© OpenStreetMap contributors",
      },
      "wuhan-hub": {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              geometry: { type: "Point", coordinates: WUHAN_COORDS },
              properties: { label: "武汉 WUH" },
            },
          ],
        },
      },
      "flight-arc": {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] },
      },
      "country-points": {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] },
      },
    },
    layers: [
      {
        id: "bg-ocean",
        type: "background",
        paint: {
          "background-color": "#dce5e3",
        },
      },
      {
        id: "offline-land-fill",
        type: "fill",
        source: "offline-land",
        paint: {
          "fill-color": "#f1ebe0",
          "fill-opacity": 1,
        },
      },
      {
        id: "offline-land-border",
        type: "line",
        source: "offline-land",
        paint: {
          "line-color": "#c9bda9",
          "line-width": 0.9,
          "line-opacity": 0.9,
        },
      },
      {
        id: "carto-layer",
        type: "raster",
        source: "carto-raster",
        layout: { visibility: "none" },
        paint: {
          "raster-opacity": 0.88,
          "raster-saturation": -0.22,
          "raster-contrast": -0.05,
        },
      },
      {
        id: "osm-layer",
        type: "raster",
        source: "osm-raster",
        layout: { visibility: "none" },
        paint: {
          "raster-opacity": 0.82,
          "raster-saturation": -0.35,
          "raster-contrast": -0.06,
        },
      },
      {
        id: "flight-arc-line",
        type: "line",
        source: "flight-arc",
        paint: {
          "line-color": "#c85a32",
          "line-width": 2,
          "line-dasharray": [3, 2.5],
          "line-opacity": 0.78,
        },
      },
      {
        id: "country-plan-halo",
        type: "circle",
        source: "country-points",
        filter: ["==", ["get", "hasPlan"], 1],
        paint: {
          "circle-radius": [
            "interpolate",
            ["linear"],
            ["zoom"],
            1,
            10,
            4,
            15,
            7,
            19,
          ],
          "circle-color": "#c85a32",
          "circle-opacity": 0.16,
          "circle-stroke-width": 1.6,
          "circle-stroke-color": "#c85a32",
          "circle-stroke-opacity": 0.75,
        },
      },
      {
        id: "country-selected-ring",
        type: "circle",
        source: "country-points",
        filter: ["==", ["get", "iso2"], ""],
        paint: {
          "circle-radius": 18,
          "circle-color": "transparent",
          "circle-stroke-width": 2.4,
          "circle-stroke-color": "#0f3d3e",
        },
      },
      {
        id: "country-dots",
        type: "circle",
        source: "country-points",
        paint: {
          "circle-radius": [
            "case",
            ["==", ["get", "hasPlan"], 1],
            ["interpolate", ["linear"], ["zoom"], 1, 6.2, 5, 9.5],
            [
              "interpolate",
              ["linear"],
              ["get", "overall"],
              5,
              3.8,
              8,
              5.0,
              9.5,
              6.5,
            ],
          ],
          "circle-color": [
            "case",
            ["==", ["get", "hasPlan"], 1],
            "#c85a32",
            [">=", ["get", "overall"], 9.0],
            "#c98a2e",
            [">=", ["get", "overall"], 8.0],
            "#0f3d3e",
            "#5c7672",
          ],
          "circle-stroke-width": 1.5,
          "circle-stroke-color": "#faf8f4",
        },
      },
      {
        id: "country-plan-core-dot",
        type: "circle",
        source: "country-points",
        filter: [">", ["get", "planCount"], 0],
        paint: {
          "circle-radius": 2.2,
          "circle-color": "#faf8f4",
          "circle-opacity": 0.92,
        },
      },
      {
        id: "wuhan-ring",
        type: "circle",
        source: "wuhan-hub",
        paint: {
          "circle-radius": 11,
          "circle-color": "#0f3d3e",
          "circle-opacity": 0.16,
          "circle-stroke-width": 1.5,
          "circle-stroke-color": "#0f3d3e",
        },
      },
      {
        id: "wuhan-dot",
        type: "circle",
        source: "wuhan-hub",
        paint: {
          "circle-radius": 5,
          "circle-color": "#0f3d3e",
          "circle-stroke-width": 2,
          "circle-stroke-color": "#faf8f4",
        },
      },
    ],
  };
}

export function WorldMap({
  countries,
  plansByIso,
  selectedCountryIso,
  onSelectCountry,
  loading,
}: WorldMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const mapReadyRef = useRef(false);

  const [basemapMode, setBasemapMode] = useState<MapBasemapMode>("auto");
  const [activeLayer, setActiveLayer] = useState<"carto" | "osm" | "offline">(
    "offline"
  );
  const [basemapNote, setBasemapNote] = useState("离线矢量制图底图就绪");
  const [hoverInfo, setHoverInfo] = useState<{
    country: WorldCountry;
    x: number;
    y: number;
  } | null>(null);

  const countryByIso = useMemo(() => {
    const map = new Map<string, WorldCountry>();
    for (const c of countries) map.set(c.iso2, c);
    return map;
  }, [countries]);

  const countryByIsoRef = useRef(countryByIso);
  countryByIsoRef.current = countryByIso;
  const onSelectRef = useRef(onSelectCountry);
  onSelectRef.current = onSelectCountry;

  const pointsGeoJson = useMemo(
    () => buildCountriesPoints(countries, plansByIso),
    [countries, plansByIso]
  );

  const pointsGeoJsonRef = useRef(pointsGeoJson);
  pointsGeoJsonRef.current = pointsGeoJson;
  const selectedCountryIsoRef = useRef(selectedCountryIso);
  selectedCountryIsoRef.current = selectedCountryIso;

  // Initialize MapLibre once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: createBaseStyle(),
      center: [65, 24],
      zoom: 1.9,
      minZoom: 1.1,
      maxZoom: 10,
      attributionControl: { compact: true },
    });

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "bottom-right"
    );

    map.on("load", () => {
      mapReadyRef.current = true;
      const src = map.getSource("country-points") as
        | maplibregl.GeoJSONSource
        | undefined;
      if (src) src.setData(pointsGeoJsonRef.current);
      if (selectedCountryIsoRef.current && map.getLayer("country-selected-ring")) {
        map.setFilter("country-selected-ring", [
          "==",
          ["get", "iso2"],
          selectedCountryIsoRef.current,
        ]);
      }
    });

    map.on("mouseenter", "country-dots", () => {
      map.getCanvas().style.cursor = "pointer";
    });

    map.on("mousemove", "country-dots", (e) => {
      const feat = e.features?.[0];
      const iso2 = feat?.properties?.iso2 as string | undefined;
      if (!iso2) return;
      const c = countryByIsoRef.current.get(iso2);
      if (!c) return;
      setHoverInfo({
        country: c,
        x: e.point.x,
        y: e.point.y,
      });

      const arcSrc = map.getSource("flight-arc") as
        | maplibregl.GeoJSONSource
        | undefined;
      if (arcSrc && c.iso2 !== "CN") {
        const line: FeatureCollection<LineString> = {
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              geometry: {
                type: "LineString",
                coordinates: buildGreatCirclePoints(WUHAN_COORDS, [c.lng, c.lat]),
              },
              properties: {},
            },
          ],
        };
        arcSrc.setData(line);
      }
    });

    map.on("mouseleave", "country-dots", () => {
      map.getCanvas().style.cursor = "";
      setHoverInfo(null);
      const arcSrc = map.getSource("flight-arc") as
        | maplibregl.GeoJSONSource
        | undefined;
      if (arcSrc) {
        arcSrc.setData({ type: "FeatureCollection", features: [] });
      }
    });

    map.on("click", "country-dots", (e) => {
      const feat = e.features?.[0];
      const iso2 = feat?.properties?.iso2 as string | undefined;
      if (!iso2) return;
      const c = countryByIsoRef.current.get(iso2);
      if (c) onSelectRef.current(c);
    });

    // Also allow clicking on the plan halo ring around a dot
    map.on("click", "country-plan-halo", (e) => {
      const feat = e.features?.[0];
      const iso2 = feat?.properties?.iso2 as string | undefined;
      if (!iso2) return;
      const c = countryByIsoRef.current.get(iso2);
      if (c) onSelectRef.current(c);
    });

    mapRef.current = map;

    return () => {
      mapReadyRef.current = false;
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Push updated country markers whenever filters or data change
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReadyRef.current) return;
    const src = map.getSource("country-points") as
      | maplibregl.GeoJSONSource
      | undefined;
    if (src) src.setData(pointsGeoJson);
  }, [pointsGeoJson]);

  // Highlight selected country and gently pan if requested
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReadyRef.current) return;
    if (map.getLayer("country-selected-ring")) {
      map.setFilter("country-selected-ring", [
        "==",
        ["get", "iso2"],
        selectedCountryIso || "",
      ]);
    }
    if (selectedCountryIso) {
      const c = countryByIso.get(selectedCountryIso);
      if (c) {
        map.easeTo({
          center: [c.lng, c.lat],
          duration: 500,
          zoom: Math.max(map.getZoom(), 2.8),
        });
      }
    }
  }, [selectedCountryIso, countryByIso]);

  // Manage basemap mode with silent probe & automatic CARTO -> OSM -> Offline fallback
  useEffect(() => {
    let cancelled = false;

    function applyLayer(layer: "carto" | "osm" | "offline", note: string) {
      if (cancelled) return;
      setActiveLayer(layer);
      setBasemapNote(note);
    }

    function probeImage(url: string, timeoutMs = 2800): Promise<boolean> {
      return new Promise((resolve) => {
        const img = new Image();
        const timer = window.setTimeout(() => {
          img.src = "";
          resolve(false);
        }, timeoutMs);
        img.onload = () => {
          window.clearTimeout(timer);
          resolve(true);
        };
        img.onerror = () => {
          window.clearTimeout(timer);
          resolve(false);
        };
        img.referrerPolicy = "no-referrer";
        img.src = url;
      });
    }

    if (basemapMode === "offline") {
      applyLayer("offline", "纯离线矢量制图（零外网依赖）");
      return;
    }

    if (basemapMode === "carto") {
      applyLayer("carto", "CARTO Voyager 瓦片底图");
      return;
    }

    if (basemapMode === "osm") {
      applyLayer("osm", "OpenStreetMap 瓦片底图");
      return;
    }

    // auto mode: keep offline rendered immediately, probe CARTO -> OSM
    applyLayer("offline", "检测瓦片连通性中（离线矢量已就绪）…");
    (async () => {
      const cartoOk = await probeImage(
        "https://a.basemaps.cartocdn.com/rastertiles/voyager/2/2/1.png"
      );
      if (cartoOk) {
        applyLayer("carto", "自动底图：CARTO Voyager");
        return;
      }
      const osmOk = await probeImage(
        "https://tile.openstreetmap.org/2/2/1.png"
      );
      if (osmOk) {
        applyLayer("osm", "自动回退：OpenStreetMap");
        return;
      }
      applyLayer("offline", "已自动切换离线矢量制图（外网瓦片不可达）");
    })();

    return () => {
      cancelled = true;
    };
  }, [basemapMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const syncVisibility = () => {
      if (!map.getLayer("carto-layer") || !map.getLayer("osm-layer")) return;
      map.setLayoutProperty(
        "carto-layer",
        "visibility",
        activeLayer === "carto" ? "visible" : "none"
      );
      map.setLayoutProperty(
        "osm-layer",
        "visibility",
        activeLayer === "osm" ? "visible" : "none"
      );
    };
    if (map.isStyleLoaded()) syncVisibility();
    else map.once("styledata", syncVisibility);
  }, [activeLayer]);

  const tooltipStyle = useMemo(() => {
    if (!hoverInfo) return undefined;
    const maxW = window.innerWidth;
    const maxH = window.innerHeight;
    const left =
      hoverInfo.x + 290 > maxW ? hoverInfo.x - 282 : hoverInfo.x + 16;
    const top =
      hoverInfo.y + 220 > maxH ? Math.max(120, hoverInfo.y - 190) : hoverInfo.y + 14;
    return { left: Math.max(12, left), top: Math.max(115, top) };
  }, [hoverInfo]);

  const hoverPlans = hoverInfo
    ? plansByIso[hoverInfo.country.iso2] ?? []
    : [];

  return (
    <div className="world-map-container">
      <div
        ref={containerRef}
        className="world-map-canvas"
        aria-label="全球互动旅行地图"
      />

      {!loading && countries.length === 0 ? (
        <div className="map-empty-banner">
          <h3 style={{ fontSize: 18, marginBottom: 6 }}>
            正在等待全球国家数据接入
          </h3>
          <p style={{ fontSize: 13, color: "var(--ink-muted)" }}>
            离线世界陆地矢量底图已渲染。待后端 `/api/countries`
            返回全球国家数据后，195+ 坐标标记将自动呈现。
          </p>
        </div>
      ) : null}

      {hoverInfo && tooltipStyle ? (
        <div className="map-hover-card" style={tooltipStyle}>
          <div className="map-hover-head">
            <div>
              <div className="map-hover-name">{hoverInfo.country.nameZh}</div>
              <div className="map-hover-en">
                {hoverInfo.country.nameEn} · 首都 {hoverInfo.country.capitalZh}
              </div>
            </div>
            <div className="map-hover-score">
              {formatScore(hoverInfo.country.score.overall)}
              <span> /10</span>
            </div>
          </div>

          <div className="map-hover-meta">
            <span className="badge badge-teal">
              {hoverInfo.country.archetype}
            </span>
            <span className="badge badge-sand">
              {hoverInfo.country.visaForChinaPassport.type}
            </span>
          </div>

          <div className="map-hover-flight">
            武汉出发：{hoverInfo.country.wuhanAccess.flightHours} · 往返{" "}
            {formatRmb(hoverInfo.country.wuhanAccess.roundTripRmbRange[0])}–
            {formatRmb(hoverInfo.country.wuhanAccess.roundTripRmbRange[1])}
          </div>

          <p className="map-hover-intro">{hoverInfo.country.intro}</p>

          {hoverPlans.length > 0 ? (
            <div className="map-hover-plans">
              已收录 {hoverPlans.length} 套 7–15 天深度行程 · 点击查看
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="map-bottom-left">
        <div className="basemap-switcher" role="group" aria-label="底图切换">
          {(
            [
              ["auto", "自动"],
              ["carto", "CARTO"],
              ["osm", "OSM"],
              ["offline", "离线制图"],
            ] as Array<[MapBasemapMode, string]>
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              className={`basemap-btn ${basemapMode === mode ? "active" : ""}`}
              onClick={() => setBasemapMode(mode)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="map-legend">
          <span className="legend-item">
            <span className="legend-dot ring" />
            <span>有深度方案</span>
          </span>
          <span className="legend-item">
            <span
              className="legend-dot"
              style={{ background: "var(--ochre)" }}
            />
            <span>9.0+ 分</span>
          </span>
          <span className="legend-item">
            <span
              className="legend-dot"
              style={{ background: "var(--atlas-teal)" }}
            />
            <span>8.0–8.9 分</span>
          </span>
          <span className="legend-item">
            <span
              className="legend-dot"
              style={{ background: "var(--sage)" }}
            />
            <span>其余国家</span>
          </span>
          <span className="legend-item">
            <span
              className="legend-dot"
              style={{
                background: "var(--atlas-teal)",
                borderColor: "#c98a2e",
              }}
            />
            <span>母港：武汉</span>
          </span>
        </div>

        <div className="map-status-note">{basemapNote}</div>
      </div>
    </div>
  );
}
