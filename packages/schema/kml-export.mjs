/**
 * KML 2.2 exporter for Google My Maps / Google Earth import.
 * Zero external dependencies.
 */

export function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isValidCoord(lat, lng) {
  return (
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

function styleIdForBlockType(type) {
  switch (type) {
    case "transit":
      return "style-transit";
    case "checkin":
      return "style-hotel";
    case "meal":
      return "style-meal";
    default:
      return "style-attraction";
  }
}

function blockTypeLabel(type) {
  const map = {
    transit: "交通",
    attraction: "景点",
    meal: "餐饮",
    checkin: "入住",
    walk: "漫步",
    drive: "自驾",
    free: "自由活动",
  };
  return map[type] || "行程";
}

function formatPlacemark({ name, description, styleId, lat, lng }) {
  return [
    "      <Placemark>",
    `        <name>${escapeXml(name)}</name>`,
    `        <description>${escapeXml(description)}</description>`,
    `        <styleUrl>#${styleId}</styleUrl>`,
    "        <Point>",
    `          <coordinates>${lng},${lat},0</coordinates>`,
    "        </Point>",
    "      </Placemark>",
  ].join("\n");
}

function buildStyles() {
  return [
    '    <Style id="style-attraction">',
    "      <IconStyle>",
    "        <color>ff4285f4</color>",
    "        <scale>1.1</scale>",
    "        <Icon><href>https://maps.google.com/mapfiles/kml/paddle/blu-circle.png</href></Icon>",
    "      </IconStyle>",
    "    </Style>",
    '    <Style id="style-transit">',
    "      <IconStyle>",
    "        <color>ff0098ff</color>",
    "        <scale>1.0</scale>",
    "        <Icon><href>https://maps.google.com/mapfiles/kml/paddle/orange-circle.png</href></Icon>",
    "      </IconStyle>",
    "    </Style>",
    '    <Style id="style-hotel">',
    "      <IconStyle>",
    "        <color>ff7b43b8</color>",
    "        <scale>1.1</scale>",
    "        <Icon><href>https://maps.google.com/mapfiles/kml/paddle/purple-stars.png</href></Icon>",
    "      </IconStyle>",
    "    </Style>",
    '    <Style id="style-meal">',
    "      <IconStyle>",
    "        <color>ff2e9b3a</color>",
    "        <scale>1.0</scale>",
    "        <Icon><href>https://maps.google.com/mapfiles/kml/paddle/grn-circle.png</href></Icon>",
    "      </IconStyle>",
    "    </Style>",
    '    <Style id="style-route">',
    "      <LineStyle>",
    "        <color>ccff6d2e</color>",
    "        <width>3.5</width>",
    "      </LineStyle>",
    "    </Style>",
  ].join("\n");
}

/**
 * Export a TravelPlan (first `daysCount` days, default 7) to a valid KML 2.2 XML string.
 * @param {object} plan
 * @param {number} [daysCount=7]
 * @returns {string}
 */
export function exportPlanToKml(plan, daysCount = 7) {
  if (!plan || typeof plan !== "object") {
    throw new Error("exportPlanToKml requires a TravelPlan object");
  }
  const allDays = Array.isArray(plan.days)
    ? [...plan.days].sort((a, b) => (a.dayNumber ?? 0) - (b.dayNumber ?? 0))
    : [];
  const requested = Number.isFinite(Number(daysCount)) ? Math.floor(Number(daysCount)) : 7;
  const clampedCount = Math.max(1, Math.min(allDays.length || 1, requested));
  const selectedDays = allDays.slice(0, clampedCount);

  const stayZones = plan.stayZones && typeof plan.stayZones === "object" ? plan.stayZones : {};
  const restaurants =
    plan.restaurants && typeof plan.restaurants === "object" ? plan.restaurants : {};

  const docName = `${plan.title || plan.slug || "Travel Plan"} (${selectedDays.length}日行程)`;
  const docDesc = [
    plan.regionLabel ? `区域：${plan.regionLabel}` : "",
    plan.segmentLabel ? `线路：${plan.segmentLabel}` : "",
    plan.intro || "",
    "由武汉全球旅行图鉴导出，可直接导入 Google My Maps / Google Earth。",
  ]
    .filter(Boolean)
    .join("\n");

  const folderXml = selectedDays.map((day) => {
    const folderItems = [];
    const routeCoords = [];

    const blocks = Array.isArray(day.hourlyBlocks) ? day.hourlyBlocks : [];
    for (const block of blocks) {
      if (!isValidCoord(block.lat, block.lng)) continue;
      routeCoords.push(`${block.lng},${block.lat},0`);

      const descParts = [
        `[${blockTypeLabel(block.type)}] ${block.timeRange || ""}`.trim(),
        block.localName ? `当地名：${block.localName}` : "",
        block.intro || "",
        block.details || "",
        typeof block.estimatedCostRmb === "number"
          ? `预计费用：¥${block.estimatedCostRmb} ${block.costNote || ""}`.trim()
          : "",
      ];
      if (block.type === "transit" && block.transitGuide) {
        const tg = block.transitGuide;
        descParts.push(
          `交通指引：${tg.mode || ""} ${tg.lineName || ""} | 票价：${tg.fareLocal || ""} (约¥${tg.fareRmb ?? 0}) | 时刻：${tg.timetable || ""}`.trim()
        );
      }
      if (block.googleMapsPlaceUrl) {
        descParts.push(`地图：${block.googleMapsPlaceUrl}`);
      }

      folderItems.push(
        formatPlacemark({
          name: `${block.timeRange ? `${block.timeRange} ` : ""}${block.title || "未命名点位"}`,
          description: descParts.filter(Boolean).join("\n"),
          styleId: styleIdForBlockType(block.type),
          lat: block.lat,
          lng: block.lng,
        })
      );
    }

    if (routeCoords.length >= 2) {
      folderItems.push(
        [
          "      <Placemark>",
          `        <name>${escapeXml(`Day ${day.dayNumber} 动线轨迹`)}</name>`,
          `        <description>${escapeXml(`${day.cityZh || ""} 第${day.dayNumber}日行程连线`)}</description>`,
          "        <styleUrl>#style-route</styleUrl>",
          "        <LineString>",
          "          <tessellate>1</tessellate>",
          `          <coordinates>${routeCoords.join(" ")}</coordinates>`,
          "        </LineString>",
          "      </Placemark>",
        ].join("\n")
      );
    }

    const zone = stayZones[day.stayZoneId];
    if (zone && Array.isArray(zone.hotels)) {
      const topHotels = [...zone.hotels]
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        .slice(0, 3);
      for (const hotel of topHotels) {
        if (!isValidCoord(hotel.lat, hotel.lng)) continue;
        const priceLabel = `¥${hotel.minPriceRmb ?? "?"}-${hotel.maxPriceRmb ?? "?"}/晚`;
        const desc = [
          `[推荐住宿 · ${zone.areaName || zone.cityZh || ""}]`,
          hotel.localName ? `当地名：${hotel.localName}` : "",
          `房型：${hotel.roomType || ""} | 评分：${hotel.rating ?? "-"} (${hotel.reviewCount ?? 0}评) | 参考价：${priceLabel}`,
          hotel.isOverBudgetFallback && hotel.fallbackNote
            ? `超预算备注：${hotel.fallbackNote}`
            : "",
          hotel.intro || "",
          hotel.googleMapsUrl ? `地图：${hotel.googleMapsUrl}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        folderItems.push(
          formatPlacemark({
            name: `住宿推荐：${hotel.name || "推荐酒店"}`,
            description: desc,
            styleId: "style-hotel",
            lat: hotel.lat,
            lng: hotel.lng,
          })
        );
      }
    }

    if (day.meals && typeof day.meals === "object") {
      const mealLabels = { breakfast: "早餐", lunch: "午餐", dinner: "晚餐" };
      const seenRest = new Map();
      for (const slot of ["breakfast", "lunch", "dinner"]) {
        const ids = Array.isArray(day.meals[slot]) ? day.meals[slot] : [];
        for (const id of ids) {
          if (!seenRest.has(id)) {
            seenRest.set(id, [mealLabels[slot]]);
          } else {
            seenRest.get(id).push(mealLabels[slot]);
          }
        }
      }
      for (const [restId, slots] of seenRest.entries()) {
        const rest = restaurants[restId];
        if (!rest || !isValidCoord(rest.lat, rest.lng)) continue;
        const desc = [
          `[美食推荐 · ${slots.join("/")}] ${rest.cuisineType || ""}`,
          rest.localName ? `当地名：${rest.localName}` : "",
          `人均：¥${rest.avgPriceRmb ?? "?"} | Google评分：${rest.googleRating ?? "-"} (${rest.googleReviewCount ?? 0}评)`,
          rest.intro || "",
          rest.googleReviewExcerpt ? `精选评价：${rest.googleReviewExcerpt}` : "",
          rest.googleMapsUrl ? `地图：${rest.googleMapsUrl}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        folderItems.push(
          formatPlacemark({
            name: `餐饮(${slots.join("/")})：${rest.name || restId}`,
            description: desc,
            styleId: "style-meal",
            lat: rest.lat,
            lng: rest.lng,
          })
        );
      }
    }

    return [
      "    <Folder>",
      `      <name>${escapeXml(`Day ${day.dayNumber} · ${day.title || day.cityZh || ""}`)}</name>`,
      `      <description>${escapeXml(`${day.cityZh ? `${day.cityZh} | ` : ""}${day.intro || ""}`)}</description>`,
      folderItems.join("\n"),
      "    </Folder>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<kml xmlns="http://www.opengis.net/kml/2.2">',
    "  <Document>",
    `    <name>${escapeXml(docName)}</name>`,
    `    <description>${escapeXml(docDesc)}</description>`,
    buildStyles(),
    folderXml.join("\n"),
    "  </Document>",
    "</kml>",
    "",
  ].join("\n");
}
