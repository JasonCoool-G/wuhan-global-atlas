import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Router, type Request, type Response } from "express";
import { MEDIA_CACHE_DIR } from "../lib/paths.js";

export const mediaRouter = Router();

export interface MediaImageItem {
  url: string;
  thumbUrl: string;
  title: string;
  attribution: string;
  license: string;
  referenceUrl: string;
}

interface MediaPayload {
  query: string;
  type: string;
  source: "google_places" | "wikimedia" | "wikipedia" | "wikimedia+wikipedia" | "fallback_links";
  images: MediaImageItem[];
  referenceLinks: {
    wikimediaCommonsUrl: string;
    googleImagesUrl: string;
    wikipediaUrl: string;
  };
  cached: boolean;
}

const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const USER_AGENT = "WuhanGlobalAtlas/1.0 (https://github.com/wuhan-global-atlas; travel-guide)";
const ALLOWED_TYPES = new Set(["attraction", "hotel", "restaurant", "transit", "country"]);

function stripHtml(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function buildReferenceLinks(query: string) {
  return {
    wikimediaCommonsUrl: `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(query)}&title=Special:MediaSearch&type=image`,
    googleImagesUrl: `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`,
    wikipediaUrl: `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}`,
  };
}

function cachePathFor(keyInput: string): string {
  const hash = crypto.createHash("sha1").update(keyInput).digest("hex");
  return path.join(MEDIA_CACHE_DIR, `${hash}.json`);
}

function readDiskCache(keyInput: string): Omit<MediaPayload, "cached"> | null {
  try {
    const filePath = cachePathFor(keyInput);
    if (!fs.existsSync(filePath)) return null;
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as {
      savedAt?: number;
      payload?: Omit<MediaPayload, "cached">;
    };
    if (!raw.savedAt || !raw.payload) return null;
    if (Date.now() - raw.savedAt > CACHE_TTL_MS) return null;
    if (!Array.isArray(raw.payload.images) || raw.payload.images.length === 0) return null;
    return raw.payload;
  } catch {
    return null;
  }
}

function writeDiskCache(keyInput: string, payload: Omit<MediaPayload, "cached">): void {
  if (payload.images.length === 0) return;
  try {
    fs.mkdirSync(MEDIA_CACHE_DIR, { recursive: true });
    const filePath = cachePathFor(keyInput);
    fs.writeFileSync(
      filePath,
      JSON.stringify({ savedAt: Date.now(), payload }, null, 2),
      "utf8"
    );
  } catch {
    // Non-fatal cache write failure.
  }
}

async function fetchJsonWithTimeout<T>(
  url: string,
  init: RequestInit = {},
  timeoutMs = 6000
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { ...init, signal: controller.signal });
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    return (await resp.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

interface GooglePlacesSearchResponse {
  places?: Array<{
    displayName?: { text?: string };
    googleMapsUri?: string;
    photos?: Array<{
      name?: string;
      authorAttributions?: Array<{ displayName?: string }>;
    }>;
  }>;
}

async function fetchGooglePlacesImages(
  query: string,
  limit: number,
  apiKey: string
): Promise<MediaImageItem[]> {
  const data = await fetchJsonWithTimeout<GooglePlacesSearchResponse>(
    "https://places.googleapis.com/v1/places:searchText",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "places.displayName,places.googleMapsUri,places.photos",
      },
      body: JSON.stringify({
        textQuery: query,
        maxResultCount: 3,
      }),
    },
    6500
  );

  const items: MediaImageItem[] = [];
  for (const place of data.places ?? []) {
    const placeName = place.displayName?.text || query;
    const mapsUrl =
      place.googleMapsUri ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    for (const photo of place.photos ?? []) {
      if (!photo.name) continue;
      const mediaUrl = `https://places.googleapis.com/v1/${photo.name}/media?maxWidthPx=960&key=${encodeURIComponent(apiKey)}`;
      const attr =
        photo.authorAttributions?.map((a) => a.displayName).filter(Boolean).join(", ") ||
        "Google Maps Contributor";
      items.push({
        url: mediaUrl,
        thumbUrl: mediaUrl,
        title: placeName,
        attribution: attr,
        license: "Google Places Photos",
        referenceUrl: mapsUrl,
      });
      if (items.length >= limit) return items;
    }
  }
  return items;
}

interface WikimediaQueryResponse {
  query?: {
    pages?: Record<
      string,
      {
        title?: string;
        index?: number;
        imageinfo?: Array<{
          url?: string;
          thumburl?: string;
          descriptionurl?: string;
          mime?: string;
          width?: number;
          height?: number;
          extmetadata?: {
            Artist?: { value?: string };
            LicenseShortName?: { value?: string };
            ImageDescription?: { value?: string };
          };
        }>;
      }
    >;
  };
}

async function fetchWikimediaImages(query: string, limit: number): Promise<MediaImageItem[]> {
  const gsrLimit = Math.min(24, Math.max(8, limit * 3));
  const url =
    `https://commons.wikimedia.org/w/api.php` +
    `?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}` +
    `&gsrnamespace=6&gsrlimit=${gsrLimit}` +
    `&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=960&format=json&origin=*`;
  const data = await fetchJsonWithTimeout<WikimediaQueryResponse>(url, {
    headers: { "User-Agent": USER_AGENT },
  });

  const pages = Object.values(data.query?.pages ?? {}).sort(
    (a, b) => (a.index ?? 999) - (b.index ?? 999)
  );
  const items: MediaImageItem[] = [];
  const skipMime = new Set(["image/svg+xml", "application/pdf", "image/tiff", "image/gif"]);
  const skipTitleRe = /\.(svg|pdf|tif|tiff|ogg|webm|djvu)$/i;
  const noisyTitleRe = /\b(logo|icon|coat of arms|seal of|location map|flag of|locator)\b/i;

  for (const page of pages) {
    const rawTitle = page.title || "";
    if (skipTitleRe.test(rawTitle) || noisyTitleRe.test(rawTitle)) continue;
    const info = page.imageinfo?.[0];
    if (!info || !info.url) continue;
    if (info.mime && (skipMime.has(info.mime) || !info.mime.startsWith("image/"))) continue;
    if (typeof info.width === "number" && info.width < 320) continue;
    if (typeof info.height === "number" && info.height < 220) continue;

    const cleanTitle = rawTitle.replace(/^File:/i, "").replace(/\.[a-z0-9]+$/i, "").replace(/_/g, " ").trim();
    const artist = stripHtml(info.extmetadata?.Artist?.value ?? "") || "Wikimedia Commons";
    const license = stripHtml(info.extmetadata?.LicenseShortName?.value ?? "") || "CC / Public Domain";
    items.push({
      url: info.url,
      thumbUrl: info.thumburl || info.url,
      title: cleanTitle || query,
      attribution: artist.slice(0, 80),
      license,
      referenceUrl: info.descriptionurl || buildReferenceLinks(query).wikimediaCommonsUrl,
    });
    if (items.length >= limit) break;
  }
  return items;
}

interface WikipediaSummaryResponse {
  title?: string;
  extract?: string;
  thumbnail?: { source?: string };
  originalimage?: { source?: string };
  content_urls?: { desktop?: { page?: string } };
}

async function fetchWikipediaSummaryImages(query: string): Promise<MediaImageItem[]> {
  const candidates: Array<{ lang: "en" | "zh"; title: string }> = [];
  const trimmed = query.trim();
  const hasCjk = /[\u4e00-\u9fff]/.test(trimmed);
  if (hasCjk) {
    candidates.push({ lang: "zh", title: trimmed.split(/\s+/)[0] || trimmed });
  }
  candidates.push({ lang: "en", title: trimmed });
  const firstTwoWords = trimmed.split(/\s+/).slice(0, 2).join(" ");
  if (firstTwoWords && firstTwoWords !== trimmed) {
    candidates.push({ lang: "en", title: firstTwoWords });
  }

  const results: MediaImageItem[] = [];
  const seenUrls = new Set<string>();

  for (const cand of candidates) {
    try {
      const slug = encodeURIComponent(cand.title.replace(/\s+/g, "_"));
      const url = `https://${cand.lang}.wikipedia.org/api/rest_v1/page/summary/${slug}`;
      const data = await fetchJsonWithTimeout<WikipediaSummaryResponse>(
        url,
        { headers: { "User-Agent": USER_AGENT } },
        4500
      );
      const fullUrl = data.originalimage?.source || data.thumbnail?.source;
      const thumbUrl = data.thumbnail?.source || fullUrl;
      if (!fullUrl || seenUrls.has(fullUrl) || /\.svg(\?|$)/i.test(fullUrl)) continue;
      seenUrls.add(fullUrl);
      results.push({
        url: fullUrl,
        thumbUrl: thumbUrl || fullUrl,
        title: data.title || cand.title,
        attribution: cand.lang === "zh" ? "维基百科词条图" : "Wikipedia Summary Image",
        license: "CC BY-SA / Public Domain",
        referenceUrl:
          data.content_urls?.desktop?.page ||
          `https://${cand.lang}.wikipedia.org/wiki/${slug}`,
      });
    } catch {
      // Ignore individual summary misses.
    }
  }
  return results;
}

mediaRouter.get("/", async (req: Request, res: Response) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  if (!q) {
    res.status(400).json({ ok: false, error: "缺少搜索关键词 q" });
    return;
  }
  const rawType = typeof req.query.type === "string" ? req.query.type.trim().toLowerCase() : "attraction";
  const type = ALLOWED_TYPES.has(rawType) ? rawType : "attraction";
  const rawLimit = req.query.limit !== undefined ? Number(req.query.limit) : 6;
  const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(12, Math.floor(rawLimit))) : 6;
  const googlePlacesKey =
    (req.header("x-google-places-key") || "").trim() ||
    (typeof req.query.googlePlacesKey === "string" ? req.query.googlePlacesKey.trim() : "");

  const referenceLinks = buildReferenceLinks(q);

  if (googlePlacesKey) {
    try {
      const gImages = await fetchGooglePlacesImages(q, limit, googlePlacesKey);
      if (gImages.length > 0) {
        const payload: MediaPayload = {
          query: q,
          type,
          source: "google_places",
          images: gImages,
          referenceLinks,
          cached: false,
        };
        res.json(payload);
        return;
      }
    } catch {
      // Fall through cleanly to zero-key Wikimedia/Wikipedia pipeline.
    }
  }

  const cacheKey = `free|${type}|${limit}|${q.toLowerCase()}`;
  const cached = readDiskCache(cacheKey);
  if (cached) {
    res.json({ ...cached, cached: true });
    return;
  }

  let wikimediaImages: MediaImageItem[] = [];
  let wikiImages: MediaImageItem[] = [];

  try {
    wikimediaImages = await fetchWikimediaImages(q, limit);
  } catch {
    wikimediaImages = [];
  }

  if (wikimediaImages.length < limit) {
    try {
      wikiImages = await fetchWikipediaSummaryImages(q);
    } catch {
      wikiImages = [];
    }
  }

  const merged: MediaImageItem[] = [];
  const seen = new Set<string>();
  for (const item of [...wikimediaImages, ...wikiImages]) {
    if (seen.has(item.thumbUrl) || seen.has(item.url)) continue;
    seen.add(item.thumbUrl);
    seen.add(item.url);
    merged.push(item);
    if (merged.length >= limit) break;
  }

  let source: MediaPayload["source"] = "fallback_links";
  if (wikimediaImages.length > 0 && wikiImages.length > 0) source = "wikimedia+wikipedia";
  else if (wikimediaImages.length > 0) source = "wikimedia";
  else if (wikiImages.length > 0) source = "wikipedia";

  const payload: Omit<MediaPayload, "cached"> = {
    query: q,
    type,
    source,
    images: merged,
    referenceLinks,
  };

  if (merged.length > 0) {
    writeDiskCache(cacheKey, payload);
  }

  res.json({ ...payload, cached: false });
});
