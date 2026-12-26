import { useMemo, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import type { MediaCategory, TravelPlan } from "../types";
import { safeExternalUrl } from "../utils/settings";
import { MediaImage } from "./MediaImage";

interface MediaGalleryProps {
  plan: TravelPlan;
  googlePlacesKey?: string;
}

interface GalleryItem {
  id: string;
  category: MediaCategory | "hero";
  categoryLabel: string;
  title: string;
  searchQuery: string;
  directUrl?: string;
  referenceUrl: string;
}

const CATEGORY_FILTERS: Array<{ key: "all" | "hero" | MediaCategory; label: string }> = [
  { key: "all", label: "全部" },
  { key: "hero", label: "封面风光" },
  { key: "attraction", label: "景点" },
  { key: "hotel", label: "酒店" },
  { key: "transit", label: "交通" },
  { key: "restaurant", label: "美食" },
];

export function MediaGallery({ plan, googlePlacesKey }: MediaGalleryProps) {
  const [filter, setFilter] = useState<"all" | "hero" | MediaCategory>("all");
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    referenceUrl: string;
  } | null>(null);
  const [loadedUrls, setLoadedUrls] = useState<Record<string, string>>({});

  const items = useMemo<GalleryItem[]>(() => {
    const out: GalleryItem[] = [];
    const seenQueries = new Set<string>();

    const pushItem = (item: GalleryItem) => {
      const k = `${item.category}:${item.searchQuery.toLowerCase()}`;
      if (seenQueries.has(k)) return;
      seenQueries.add(k);
      out.push(item);
    };

    (plan.heroPhotos || []).forEach((p, idx) => {
      pushItem({
        id: `hero-${idx}`,
        category: "hero",
        categoryLabel: "封面风光",
        title: p.title,
        searchQuery: p.searchQuery,
        directUrl: p.imageUrl,
        referenceUrl: p.referenceUrl,
      });
    });

    (plan.days || []).slice(0, 15).forEach((d) => {
      (d.hourlyBlocks || []).forEach((b, bIdx) => {
        const photo = b.photos?.[0];
        if (!photo) return;
        const cat: MediaCategory =
          b.type === "transit"
            ? "transit"
            : b.type === "meal"
              ? "restaurant"
              : b.type === "checkin"
                ? "hotel"
                : "attraction";
        if (out.filter((x) => x.category === cat).length >= 10) return;
        pushItem({
          id: `day-${d.dayNumber}-${bIdx}`,
          category: cat,
          categoryLabel:
            cat === "transit"
              ? "交通"
              : cat === "restaurant"
                ? "美食"
                : cat === "hotel"
                  ? "酒店"
                  : "景点",
          title: `D${d.dayNumber} · ${photo.title || b.title}`,
          searchQuery: photo.searchQuery,
          directUrl: photo.imageUrl,
          referenceUrl: photo.referenceUrl || b.googleMapsPlaceUrl,
        });
      });
    });

    Object.values(plan.stayZones || {}).forEach((z) => {
      (z.hotels || []).slice(0, 2).forEach((h) => {
        const p = h.photos?.[0];
        if (!p) return;
        pushItem({
          id: `hotel-${h.id}`,
          category: "hotel",
          categoryLabel: "酒店",
          title: `${z.cityZh} · ${h.name}`,
          searchQuery: p.searchQuery,
          directUrl: p.imageUrl,
          referenceUrl: p.referenceUrl || h.googleMapsUrl,
        });
      });
    });

    Object.values(plan.restaurants || {})
      .slice(0, 12)
      .forEach((r) => {
        const p = r.photos?.[0];
        if (!p) return;
        pushItem({
          id: `rest-${r.id}`,
          category: "restaurant",
          categoryLabel: "美食",
          title: `${r.cityZh} · ${r.name}`,
          searchQuery: p.searchQuery,
          directUrl: p.imageUrl,
          referenceUrl: p.referenceUrl || r.googleMapsUrl,
        });
      });

    return out;
  }, [plan]);

  const filtered =
    filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          marginBottom: 16,
        }}
      >
        <div className="chip-row">
          {CATEGORY_FILTERS.map((cf) => {
            const count =
              cf.key === "all"
                ? items.length
                : items.filter((i) => i.category === cf.key).length;
            return (
              <button
                key={cf.key}
                type="button"
                className={`filter-chip ${filter === cf.key ? "active" : ""}`}
                style={{
                  border:
                    filter === cf.key
                      ? "1px solid var(--atlas-teal)"
                      : "1px solid var(--border-sand)",
                }}
                onClick={() => setFilter(cf.key)}
              >
                <span>{cf.label}</span>
                <span className="filter-chip-count">{count}</span>
              </button>
            );
          })}
        </div>
        <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>
          图片由 Wikimedia Commons / Google Places 实时检索并本地缓存
        </span>
      </div>

      <div className="gallery-grid">
        {filtered.map((item) => (
          <div className="gallery-card" key={item.id}>
            <div className="gallery-card-img">
              <MediaImage
                query={item.searchQuery}
                type={item.category === "hero" ? "country" : item.category}
                directUrl={item.directUrl}
                alt={item.title}
                googlePlacesKey={googlePlacesKey}
                onImageLoaded={(img) => {
                  const chosen = img.url || img.thumbUrl;
                  if (chosen) {
                    setLoadedUrls((prev) =>
                      prev[item.id] === chosen
                        ? prev
                        : { ...prev, [item.id]: chosen }
                    );
                  }
                }}
                onClick={() => {
                  const u = loadedUrls[item.id] || item.directUrl;
                  if (u) {
                    setLightbox({
                      url: u,
                      title: item.title,
                      referenceUrl: item.referenceUrl,
                    });
                  }
                }}
              />
            </div>
            <div className="gallery-card-meta">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span className="badge badge-sand">{item.categoryLabel}</span>
                <a
                  href={safeExternalUrl(item.referenceUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 3,
                    fontSize: 11,
                  }}
                >
                  参考链接 <ExternalLink size={11} />
                </a>
              </div>
              <div style={{ fontWeight: 600, color: "var(--ink)" }}>
                {item.title}
              </div>
            </div>
          </div>
        ))}
      </div>

      {lightbox ? (
        <div
          className="modal-backdrop"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-label="图片预览"
        >
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.url} alt={lightbox.title} referrerPolicy="no-referrer" />
            <div
              style={{
                padding: "10px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                background: "var(--bg-cream)",
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{lightbox.title}</div>
                <a
                  href={safeExternalUrl(lightbox.referenceUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 12 }}
                >
                  查看原始参考页 <ExternalLink size={11} />
                </a>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setLightbox(null)}
              >
                <X size={14} /> 关闭
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
