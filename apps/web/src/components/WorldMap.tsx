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

const OSM_TILES = ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"];

function splitAntimeridianRing(ring: number[][]): number[][][] {
  if (ring.length < 4) return [ring];
  let crosses = false;
  for (let i = 1; i < ring.length; i++) {
    if (Math.abs(ring[i][0] - ring[i - 1][0]) > 180) {
      crosses = true;
      break;
    }
  }
  if (!crosses) return [ring];

  const unwrapped: number[][] = [ring[0]];
  for (let i = 1; i < ring.length; i++) {
    let lon = ring[i][0];
    const prevLon = unwrapped[i - 1][0];
    while (lon - prevLon > 180) lon -= 360;
    while (lon - prevLon < -180) lon += 360;
    unwrapped.push([lon, ring[i][1]]);
  }

  // Full-globe polar rings (e.g. Antarctica) close along the Web Mercator pole edge
  if (Math.abs(unwrapped[unwrapped.length - 1][0] - unwrapped[0][0]) > 180) {
    const fixed: number[][] = [];
    for (let i = 0; i < ring.length; i++) {
      if (i > 0 && Math.abs(ring[i][0] - ring[i - 1][0]) > 180) {
        const prev = ring[i - 1];
        const curr = ring[i];
        const edge = prev[0] >= 0 ? 180 : -180;
        const opp = -edge;
        const dir = prev[0] >= 0 ? -1 : 1;
        const poleLat = prev[1] < 0 ? -85.0511 : 85.0511;
        fixed.push(
          [edge, prev[1]],
          [edge, poleLat],
          [edge + dir * 90, poleLat],
          [0, poleLat],
          [opp - dir * 90, poleLat],
          [opp, poleLat],
          [opp, curr[1]]
        );
      }
      fixed.push(ring[i]);
    }
    return [fixed];
  }

  const east: number[][] = [];
  const west: number[][] = [];
  const addPoint = (arr: number[][], pt: number[]) => {
    const prev = arr[arr.length - 1];
    if (!prev || prev[0] !== pt[0] || prev[1] !== pt[1]) arr.push(pt);
  };

  for (let i = 0; i < unwrapped.length; i++) {
    const curr = unwrapped[i];
    if (i > 0) {
      const prev = unwrapped[i - 1];
      const crossesPos =
        (prev[0] <= 180 && curr[0] > 180) || (prev[0] > 180 && curr[0] <= 180);
      const crossesNeg =
        (prev[0] >= -180 && curr[0] < -180) ||
        (prev[0] < -180 && curr[0] >= -180);
      if (crossesPos || crossesNeg) {
        const boundary = crossesPos ? 180 : -180;
        const t = (boundary - prev[0]) / (curr[0] - prev[0]);
        const lat = prev[1] + t * (curr[1] - prev[1]);
        addPoint(east, [180, lat]);
        addPoint(west, [-180, lat]);
      }
    }
    if (curr[0] > 180) {
      addPoint(west, [curr[0] - 360, curr[1]]);
    } else if (curr[0] < -180) {
      addPoint(east, [curr[0] + 360, curr[1]]);
    } else if (curr[0] === 180 || curr[0] === -180) {
      addPoint(east, [180, curr[1]]);
      addPoint(west, [-180, curr[1]]);
    } else if (curr[0] >= 0) {
      addPoint(east, curr);
    } else {
      addPoint(west, curr);
    }
  }

  const out: number[][][] = [];
  for (const r of [east, west]) {
    if (r.length >= 3) {
      if (r[0][0] !== r[r.length - 1][0] || r[0][1] !== r[r.length - 1][1]) {
        r.push([r[0][0], r[0][1]]);
      }
      if (r.length >= 4) out.push(r);
    }
  }
  return out;
}

function normalizeAntimeridianGeoJson(fc: FeatureCollection): FeatureCollection {
  return {
    ...fc,
    features: fc.features.map((f) => {
      if (f.geometry.type === "Polygon") {
        const parts = splitAntimeridianRing(f.geometry.coordinates[0]);
        if (parts.length === 1) {
          return {
            ...f,
            geometry: {
              type: "Polygon",
              coordinates: [parts[0], ...f.geometry.coordinates.slice(1)],
            },
          };
        }
        return {
          ...f,
          geometry: {
            type: "MultiPolygon",
            coordinates: parts.map((r) => [r]),
          },
        };
      }
      if (f.geometry.type === "MultiPolygon") {
        const out: number[][][][] = [];
        for (const poly of f.geometry.coordinates) {
          const parts = splitAntimeridianRing(poly[0]);
          if (parts.length === 1) out.push([parts[0], ...poly.slice(1)]);
          else for (const p of parts) out.push([p]);
        }
        return {
          ...f,
          geometry: { type: "MultiPolygon", coordinates: out },
        };
      }
      return f;
    }),
  };
}

const OFFLINE_COUNTRIES_GEOJSON = normalizeAntimeridianGeoJson(
  feature(
    countriesTopology,
    countriesTopology.objects.countries
  ) as FeatureCollection
);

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
            "interpolate",
            ["linear"],
            ["zoom"],
            1,
            [
              "case",
              ["==", ["get", "hasPlan"], 1],
              6.2,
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
            5,
            [
              "case",
              ["==", ["get", "hasPlan"], 1],
              9.5,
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
  const [activeLayer, setActiveLayer] = useState<"osm" | "offline">("offline");
  const [basemapNote, setBasemapNote] = useState(
    "自动模式：Editorial 离线矢量制图（无水印、免外网依赖）"
  );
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

  // Manage basemap mode: auto defaults to the crisp offline Editorial Cartography vector map
  useEffect(() => {
    if (basemapMode === "osm") {
      setActiveLayer("osm");
      setBasemapNote("OpenStreetMap 瓦片底图");
      return;
    }

    if (basemapMode === "offline") {
      setActiveLayer("offline");
      setBasemapNote("纯离线矢量制图（零外网依赖）");
      return;
    }

    setActiveLayer("offline");
    setBasemapNote("自动模式：Editorial 离线矢量制图（无水印、免外网依赖）");
  }, [basemapMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const syncVisibility = () => {
      if (!map.getLayer("osm-layer")) return;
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
              ["auto", "自动(制图)"],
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
