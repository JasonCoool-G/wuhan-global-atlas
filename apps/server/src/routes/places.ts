import { Router, type Request, type Response } from "express";

export const placesRouter = Router();

interface GooglePlaceResult {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  editorialSummary?: { text?: string };
  priceLevel?: string;
  websiteUri?: string;
  googleMapsUri?: string;
  reviews?: Array<{
    rating?: number;
    text?: { text?: string };
    authorAttribution?: { displayName?: string };
    relativePublishTimeDescription?: string;
  }>;
  photos?: Array<{
    name?: string;
    authorAttributions?: Array<{ displayName?: string }>;
  }>;
}

placesRouter.get("/lookup", async (req: Request, res: Response) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const latRaw = req.query.lat !== undefined ? Number(req.query.lat) : NaN;
  const lngRaw = req.query.lng !== undefined ? Number(req.query.lng) : NaN;
  const hasCoords =
    Number.isFinite(latRaw) &&
    latRaw >= -90 &&
    latRaw <= 90 &&
    Number.isFinite(lngRaw) &&
    lngRaw >= -180 &&
    lngRaw <= 180;

  if (!q && !hasCoords) {
    res.status(400).json({ ok: false, error: "请提供查询关键词 q 或合法经纬度 lat/lng" });
    return;
  }

  const mapsQuery = q || `${latRaw},${lngRaw}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
  const googlePlacesKey =
    (req.header("x-google-places-key") || "").trim() ||
    (typeof req.query.googlePlacesKey === "string" ? req.query.googlePlacesKey.trim() : "");

  if (!googlePlacesKey) {
    res.json({
      mode: "reference",
      message: "未配置 Google Places API Key，显示离线调研数据与直达搜索链接",
      googleMapsUrl,
    });
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const body: Record<string, unknown> = {
      textQuery: mapsQuery,
      maxResultCount: 1,
      languageCode: "zh-CN",
    };
    if (hasCoords) {
      body.locationBias = {
        circle: {
          center: { latitude: latRaw, longitude: lngRaw },
          radius: 5000,
        },
      };
    }

    const resp = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": googlePlacesKey,
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.editorialSummary,places.priceLevel,places.websiteUri,places.googleMapsUri,places.reviews,places.photos",
      },
      body: JSON.stringify(body),
    });

    if (!resp.ok) {
      const detail = await resp.text().catch(() => "");
      res.json({
        mode: "reference",
        message: "Google Places 实时查询未成功，已回退为直达搜索链接",
        warning: `HTTP ${resp.status}${detail ? `: ${detail.slice(0, 160)}` : ""}`,
        googleMapsUrl,
      });
      return;
    }

    const data = (await resp.json()) as { places?: GooglePlaceResult[] };
    const place = data.places?.[0];
    if (!place) {
      res.json({
        mode: "reference",
        message: "Google Places 未匹配到精确地点，已提供搜索链接",
        googleMapsUrl,
      });
      return;
    }

    const reviews = (place.reviews ?? []).slice(0, 3).map((r) => ({
      rating: r.rating ?? null,
      text: r.text?.text ?? "",
      author: r.authorAttribution?.displayName ?? "匿名评价",
      relativeTime: r.relativePublishTimeDescription ?? "",
    }));

    const photos = (place.photos ?? [])
      .filter((p) => Boolean(p.name))
      .slice(0, 5)
      .map((p) => ({
        url: `https://places.googleapis.com/v1/${p.name}/media?maxWidthPx=960&key=${encodeURIComponent(googlePlacesKey)}`,
        attribution: p.authorAttributions?.[0]?.displayName ?? "Google Maps Contributor",
      }));

    res.json({
      mode: "live",
      googleMapsUrl: place.googleMapsUri || googleMapsUrl,
      place: {
        id: place.id ?? null,
        name: place.displayName?.text ?? mapsQuery,
        address: place.formattedAddress ?? "",
        rating: place.rating ?? null,
        reviewCount: place.userRatingCount ?? 0,
        excerpt: place.editorialSummary?.text ?? reviews[0]?.text ?? "",
        priceLevel: place.priceLevel ?? null,
        websiteUri: place.websiteUri ?? null,
        googleMapsUrl: place.googleMapsUri || googleMapsUrl,
        reviews,
        photos,
      },
    });
  } catch (err) {
    res.json({
      mode: "reference",
      message: "连接 Google Places API 超时或受限，已回退为离线数据与搜索链接",
      warning: err instanceof Error ? err.message : String(err),
      googleMapsUrl,
    });
  } finally {
    clearTimeout(timer);
  }
});
