import { useEffect, useRef, useState } from "react";
import { Compass } from "lucide-react";
import { fetchMedia } from "../api/client";
import type { MediaCategory, MediaImage } from "../types";

interface MediaImageProps {
  query: string;
  type?: MediaCategory;
  directUrl?: string;
  alt: string;
  caption?: string;
  googlePlacesKey?: string;
  className?: string;
  onImageLoaded?: (img: MediaImage) => void;
  onClick?: () => void;
}

export function MediaImage({
  query,
  type = "attraction",
  directUrl,
  alt,
  caption,
  googlePlacesKey,
  className = "",
  onImageLoaded,
  onClick,
}: MediaImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [src, setSrc] = useState<string | undefined>(directUrl);
  const [attribution, setAttribution] = useState<string | undefined>(undefined);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(directUrl);
    setFailed(false);
  }, [directUrl, query]);

  useEffect(() => {
    if (inView) return;
    const node = containerRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "160px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [inView]);

  useEffect(() => {
    if (!inView || (directUrl && !failed) || !query.trim()) return;
    let cancelled = false;
    fetchMedia(query, type, 3, googlePlacesKey).then((res) => {
      if (cancelled) return;
      const first = res.images[0];
      if (first?.thumbUrl || first?.url) {
        setSrc(first.thumbUrl || first.url);
        setAttribution(first.attribution);
        setFailed(false);
        onImageLoaded?.(first);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [inView, directUrl, failed, query, type, googlePlacesKey, onImageLoaded]);

  return (
    <div
      ref={containerRef}
      className={`media-frame ${className}`}
      onClick={onClick}
      title={attribution ? `${alt} · ${attribution}` : alt}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => {
            setFailed(true);
            setSrc(undefined);
          }}
        />
      ) : (
        <div className="media-placeholder">
          <Compass size={18} strokeWidth={1.6} />
          <span>{alt.slice(0, 18)}</span>
        </div>
      )}
      {caption ? <div className="media-caption-tag">{caption}</div> : null}
    </div>
  );
}
