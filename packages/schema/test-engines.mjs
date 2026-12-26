/**
 * Zero-dependency unit tests for schema validator, KML exporter, weather risk engine, and index builder.
 * Run: node packages/schema/test-engines.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validateWorldCountries, validatePlan } from "./validate.mjs";
import { exportPlanToKml } from "./kml-export.mjs";
import { assessWeatherRisks } from "./weather-risk.mjs";
import { buildIndex } from "./build-index.mjs";

function makeIso2(idx) {
  const first = String.fromCharCode(65 + Math.floor(idx / 26));
  const second = String.fromCharCode(65 + (idx % 26));
  return first + second;
}

function makeCountry(iso2) {
  return {
    iso2,
    nameZh: `测试国-${iso2}`,
    nameEn: `Testland ${iso2}`,
    continent: "Asia",
    capitalZh: "首都",
    capitalEn: "Capital",
    lat: 30.59,
    lng: 114.3,
    intro: "精炼总述",
    details: "详细描述，适合深度体验与高性价比旅行。",
    score: {
      overall: 8.5,
      scenery: 8.8,
      culture: 8.2,
      value: 8.6,
      food: 8.4,
      transitEase: 8.0,
    },
    archetype: "风景与人文兼备",
    avgDailyBudgetRmb: 320,
    visaForChinaPassport: { type: "免签", summary: "持普通护照可免签停留30天" },
    wuhanAccess: {
      intro: "武汉直飞便捷抵达",
      details: "天河机场每周多班直飞或经广州中转。",
      flightHours: "约4小时",
      roundTripRmbRange: [1200, 2600],
      transferHubs: ["武汉直飞", "广州白云"],
    },
    seasons: {
      bestSeason: "10-12月",
      spring: { intro: "春季温和", details: "适合城市漫步与赏花" },
      summer: { intro: "夏季多雨", details: "建议带伞并避开正午暴晒" },
      autumn: { intro: "秋高气爽", details: "最佳摄影与徒步窗口" },
      winter: { intro: "冬季舒爽", details: "早晚微凉需加薄外套" },
    },
    simSummary: "机场可买当地卡约40元/7天",
    foreignerRestrictionsSummary: "注意当地交通法规与现金备零",
    planSlugs: [],
    imageQuery: `${iso2} travel landmark`,
    referenceUrl: `https://zh.wikivoyage.org/wiki/${iso2}`,
  };
}

function makePhoto(title = "封面图") {
  return {
    title,
    searchQuery: "Kyoto bamboo grove morning",
    referenceUrl: "https://commons.wikimedia.org/wiki/File:Example.jpg",
  };
}

function makeHotel(id, rating, minPriceRmb, isFallback = false) {
  const prices = [180, 190, 200, 220, 210, 195, 240, 260, 215, 230, 225, 210];
  return {
    id,
    name: `测试酒店 ${id}`,
    localName: `Test Hotel ${id}`,
    roomType: "独立双人间",
    minPriceRmb,
    maxPriceRmb: minPriceRmb + 60,
    isOverBudgetFallback: isFallback,
    ...(isFallback ? { fallbackNote: "旺季核心区平价房源紧张，保留高分备选" } : {}),
    rating,
    reviewCount: 420,
    intro: "地铁口步行3分钟",
    details: "隔音良好、前台可寄存行李并支持英文沟通。",
    lat: 35.01 + rating * 0.001,
    lng: 135.76 + rating * 0.001,
    googleMapsUrl: "https://maps.google.com/?q=35.01,135.76",
    photos: [makePhoto("酒店外景")],
    priceTrends12M: {
      sourceNote: "基于2025-2026历史样本估算",
      trip: prices,
      ctrip: prices.map((v) => v + 5),
      fliggy: prices.map((v) => v - 5),
      agoda: prices.map((v) => v + 2),
    },
    bookingLinks: {
      trip: "https://www.trip.com/",
      ctrip: "https://hotels.ctrip.com/",
      fliggy: "https://www.fliggy.com/",
      agoda: "https://www.agoda.com/",
    },
  };
}

function makeRestaurant(id, mealTypes = ["breakfast", "lunch", "dinner"]) {
  const orderPlan = (party) => ({
    dishes: [{ nameZh: "招牌套餐", localName: "Signature Set", portion: `${party}人份`, priceRmb: 45 * party }],
    totalRmb: 45 * party,
    perPersonRmb: 45,
    orderingTip: "高峰期建议提前半小时到店取号",
  });
  return {
    id,
    name: `测试餐厅 ${id}`,
    localName: `Test Kitchen ${id}`,
    cityZh: "京都",
    mealTypes,
    avgPriceRmb: 45,
    cuisineType: "本地家常菜",
    intro: "当地人排队的平价老店",
    details: "出餐快、味道地道且菜单配图清晰。",
    googleRating: 4.5,
    googleReviewCount: 890,
    googleReviewExcerpt: "汤头浓郁、性价比极高。",
    reviewSources: ["Google Maps", "Tabelog"],
    lat: 35.0,
    lng: 135.77,
    googleMapsUrl: "https://maps.google.com/?q=35.0,135.77",
    photos: [makePhoto("餐厅招牌菜")],
    orderingPlans: {
      "1": orderPlan(1),
      "2": orderPlan(2),
      "3": orderPlan(3),
      "4": orderPlan(4),
    },
  };
}

function makePlan() {
  const stayZones = {};
  for (let z = 1; z <= 3; z++) {
    const id = `zone-${z}`;
    stayZones[id] = {
      id,
      cityZh: `城市${z}`,
      cityLocal: `City ${z}`,
      areaName: `核心区${z}`,
      intro: "交通便利生活设施齐全",
      details: "靠近主要轨道交通站点与夜市。",
      hotels: [
        makeHotel(`h-${z}-1`, 4.8, 360, true),
        makeHotel(`h-${z}-2`, 4.6, 260, false),
        makeHotel(`h-${z}-3`, 4.5, 220, false),
        makeHotel(`h-${z}-4`, 4.3, 180, false),
        makeHotel(`h-${z}-5`, 4.1, 140, false),
      ],
    };
  }

  const restaurants = {};
  const restIds = [];
  for (let r = 1; r <= 25; r++) {
    const id = `rest-${r}`;
    restIds.push(id);
    restaurants[id] = makeRestaurant(id);
  }

  const makeSeason = (label) => ({
    intro: `${label}特色总述`,
    details: `${label}穿衣、景色与活动详细建议`,
    tempRangeC: "12-22°C",
    crowdLevel: "中",
    priceIndex: "1.0x",
    highlights: `${label}限定风光`,
  });

  const days = [];
  for (let d = 1; d <= 15; d++) {
    const zoneId = `zone-${((d - 1) % 3) + 1}`;
    const blocks = [
      {
        timeRange: "08:00-09:00",
        type: "meal",
        title: "早餐 & 咖啡",
        localName: "Morning Cafe",
        intro: "早起能量补给",
        details: "推荐当地招牌套餐与热饮。",
        lat: 35.01,
        lng: 135.75,
        estimatedCostRmb: 35,
        costNote: "丰俭由人",
        googleMapsPlaceUrl: "https://maps.google.com/?q=35.01,135.75",
        googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=35.01,135.75",
        photos: [makePhoto("早餐")],
      },
      {
        timeRange: "09:00-09:35",
        type: "transit",
        title: "乘坐地铁前往核心景区",
        localName: "Subway Ride",
        intro: "快捷准点避开早高峰拥堵",
        details: "刷交通卡进站即可，留意快速/普通列车停靠区别。",
        lat: 35.02,
        lng: 135.76,
        estimatedCostRmb: 12,
        costNote: "单程车票",
        googleMapsPlaceUrl: "https://maps.google.com/?q=35.02,135.76",
        googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=35.02,135.76",
        photos: [makePhoto("车站")],
        transitGuide: {
          intro: "城市轨道直达景区东口",
          details: "发车间隔5-8分钟，换乘通道中文标识清晰。",
          mode: "地铁",
          lineName: "1号线",
          ticketingMethod: "交通卡/手机NFC直接拍卡",
          timetable: "05:30-23:45 每6分钟一班",
          fareLocal: "260 JPY",
          fareRmb: 12,
          boardingSpotFinder: "站台3号门附近有直达电梯",
          referenceUrl: "https://www.google.com/maps",
        },
      },
      {
        timeRange: "09:45-12:00",
        type: "attraction",
        title: `第${d}天核心地标`,
        localName: `Landmark ${d}`,
        intro: "经典地标深度游览",
        details: "上午光线柔和，建议按顺时针路线游览。",
        lat: 35.03,
        lng: 135.77,
        estimatedCostRmb: 40,
        costNote: "成人门票",
        googleMapsPlaceUrl: "https://maps.google.com/?q=35.03,135.77",
        googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=35.03,135.77",
        photos: [makePhoto("核心地标")],
      },
      {
        timeRange: "12:15-13:30",
        type: "meal",
        title: "午餐休息",
        localName: "Lunch Spot",
        intro: "高分平价午间套餐",
        details: "从当日餐厅池任选其一即可。",
        lat: 35.035,
        lng: 135.775,
        estimatedCostRmb: 55,
        costNote: "单人参考",
        googleMapsPlaceUrl: "https://maps.google.com/?q=35.035,135.775",
        googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=35.035,135.775",
        photos: [makePhoto("午餐")],
      },
      {
        timeRange: "14:00-16:30",
        type: "walk",
        title: "老街区漫步",
        localName: "Old Town Walk",
        intro: "感受本地慢生活",
        details: "沿途小店、茶屋与神社错落有致。",
        lat: 35.04,
        lng: 135.78,
        estimatedCostRmb: 0,
        costNote: "免费开放",
        googleMapsPlaceUrl: "https://maps.google.com/?q=35.04,135.78",
        googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=35.04,135.78",
        photos: [makePhoto("老街")],
      },
      {
        timeRange: "17:00-18:00",
        type: "checkin",
        title: "返回片区入住",
        localName: "Hotel Check-in",
        intro: "放行李休整",
        details: "核对入住凭证与退房时间。",
        lat: 35.012,
        lng: 135.762,
        estimatedCostRmb: 0,
        costNote: "已计入住宿预算",
        googleMapsPlaceUrl: "https://maps.google.com/?q=35.012,135.762",
        googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=35.012,135.762",
        photos: [makePhoto("入住")],
      },
      {
        timeRange: "18:30-20:30",
        type: "meal",
        title: "晚餐 & 夜景",
        localName: "Dinner & Night View",
        intro: "以本地特色料理收尾",
        details: "饭后可顺路散步河岸。",
        lat: 35.015,
        lng: 135.765,
        estimatedCostRmb: 70,
        costNote: "含饮品",
        googleMapsPlaceUrl: "https://maps.google.com/?q=35.015,135.765",
        googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=35.015,135.765",
        photos: [makePhoto("晚餐")],
      },
    ];
    days.push({
      dayNumber: d,
      tier: d <= 7 ? "core" : "extension",
      title: `第${d}日主题探索`,
      cityZh: `城市${((d - 1) % 3) + 1}`,
      intro: "动线顺畅不走回头路",
      details: "兼顾经典地标、地道美食与充足休整。",
      stayZoneId: zoneId,
      nightStayIntro: "优先选在地铁沿线方便次日出发",
      meals: {
        breakfast: restIds.slice(0, 5),
        lunch: restIds.slice(5, 10),
        dinner: restIds.slice(10, 15),
      },
      dailyBaseTransportRmb: 35,
      dailyTicketsRmb: 60,
      hourlyBlocks: blocks,
    });
  }

  return {
    slug: "test-kyoto-loop",
    collection: "asia_wuhan",
    countryIso2: "JP",
    countryNameZh: "日本",
    regionLabel: "关西 · 京都/奈良",
    title: "武汉出发关西古都与轻徒步15日",
    segmentLabel: "核心7日 + 延伸8日",
    intro: "串联古都人文、市集美食与近郊自然。",
    details: "节奏松紧适宜，前7天覆盖经典关西三角，后8天延伸宇治、琵琶湖与山间温泉。",
    score: {
      overall: 9.2,
      scenery: 9.0,
      culture: 9.6,
      value: 8.2,
      food: 9.4,
      transitEase: 9.7,
    },
    archetype: "风景与人文兼备",
    isSelfDriveRecommended: true,
    currency: { code: "JPY", symbol: "¥", rmbRate: 0.048 },
    heroPhotos: [makePhoto("封面1"), makePhoto("封面2"), makePhoto("封面3")],
    wuhanDeparture: {
      intro: "武汉天河直飞大阪关西最省时",
      details: "淡季提前30天购票往返常在1800-2800元区间。",
      options: [
        {
          mode: "直飞",
          route: "WUH -> KIX",
          carriers: "东方航空 / 春秋航空",
          duration: "约3小时15分",
          roundTripRmb: 2200,
          tips: "关注行李额差异",
        },
        {
          mode: "中转",
          route: "WUH -> PVG -> KIX",
          carriers: "东方航空 / 吉祥航空",
          duration: "约6-8小时",
          roundTripRmb: 1750,
          tips: "适合旺季错峰省钱",
        },
      ],
    },
    selfDriveGuide: {
      intro: "郊区湖泊与乡村段适合短期租车",
      details: "城区轨道交通发达，建议仅在琵琶湖或奈良南部段取车。",
      hubCity: "京都站/大津",
      recommendedVehicle: "紧凑型混动两厢车",
      dailyRentalRmb: 320,
      estimatedFuelRmb: 280,
      estimatedTollsRmb: 240,
      totalDrivingKm: 420,
      roadConditions: "柏油路面平整，注意右舵靠左行驶",
      altitudeAndSafetyTips: "山区弯道较多且冬季需防结霜",
      wuhanDirectDriveComparison: {
        totalKmFromWuhan: 0,
        highwayRoute: "跨海无法从武汉直接自驾",
        extraDrivingDays: 0,
        estimatedTollsRmb: 0,
        estimatedFuelRmb: 0,
        verdict: "必须飞抵当地后租车（且需关注中国驾照在日使用限制）",
      },
    },
    foreignerRestrictions: {
      intro: "需提前准备电子/贴纸签与合规支付方式",
      details: "部分小店仅收现金，驾驶需持日内瓦公约框架下IDP。",
      visaPolicy: "中国内地普通护照需提前办理日本单次/多次旅游签",
      drivingLicensePolicy: "不承认中国内地驾照及普通翻译件，自驾须有效IDP",
      paymentAndCash: "备少量日元现金与西瓜卡/ICOCA，便利店支持支付宝",
      localAppBarriers: "餐厅预约常用Tabelog/HotPepper，部分需本地手机号",
      permitsAndSafetyTips: ["避开无证黑车", "遵守垃圾分类与安静乘车礼仪"],
    },
    simOptions: [1, 2, 3, 4].map((i) => ({
      channel: i % 2 === 0 ? "eSIM" : "实体卡",
      provider: `Operator-${i}`,
      priceRmb: 40 + i * 10,
      dataPlan: "每日2GB高速不限量",
      validityDays: 10,
      difficulty: i <= 2 ? 1 : 2,
      realNameRequired: false,
      intro: "落地即用无需实名排队",
      details: "支持热点共享，覆盖主流城市与景区。",
      purchaseLink: "https://www.klook.com/",
    })),
    seasons: {
      bestSeason: "3-5月 / 10-11月",
      intro: "春秋气候最佳，夏热冬冷各有风韵",
      spring: makeSeason("春"),
      summer: makeSeason("夏"),
      autumn: makeSeason("秋"),
      winter: makeSeason("冬"),
    },
    stayZones,
    restaurants,
    days,
    costSummary: {
      wuhanRoundTripRmb: 2200,
      visaRmb: 260,
      simRmb: 55,
      contingencyPerDayRmb: 60,
      note: "按单人经济舒适标准测算，不含个人购物。",
    },
  };
}

function assertXmlWellFormed(xml) {
  const withoutDecl = xml.replace(/<\?xml[\s\S]*?\?>/, "");
  const tokenRe = /<(\/?)([A-Za-z_][\w:.-]*)(?:\s[^<>]*?)?(\/?)>/g;
  const stack = [];
  let match;
  while ((match = tokenRe.exec(withoutDecl)) !== null) {
    const [, closing, tagName, selfClosing] = match;
    if (selfClosing === "/") continue;
    if (closing === "/") {
      const top = stack.pop();
      assert.equal(top, tagName, `Mismatched XML closing tag </${tagName}> vs <${top}>`);
    } else {
      stack.push(tagName);
    }
  }
  assert.equal(stack.length, 0, `Unclosed XML tags: ${stack.join(", ")}`);

  // Ensure no bare unescaped '&' outside standard XML entities
  const textWithoutTags = withoutDecl.replace(/<[^>]+>/g, " ");
  const badAmp = textWithoutTags.match(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g);
  assert.equal(badAmp, null, `Found unescaped '&' in XML text: ${badAmp}`);
}

function runTests() {
  console.log("Testing validateWorldCountries...");
  const countries195 = Array.from({ length: 195 }, (_, i) => makeCountry(makeIso2(i)));
  const worldOk = validateWorldCountries(countries195);
  assert.equal(worldOk.valid, true, `Expected valid world data, got errors: ${worldOk.errors.join("; ")}`);
  assert.equal(worldOk.stats.uniqueIso2, 195);

  const worldShort = validateWorldCountries(countries195.slice(0, 194));
  assert.equal(worldShort.valid, false);
  assert.ok(worldShort.errors.some((e) => e.includes("195")));

  const worldDup = [...countries195];
  worldDup[1] = makeCountry(countries195[0].iso2);
  assert.equal(validateWorldCountries(worldDup).valid, false);

  const worldBadFields = [...countries195];
  worldBadFields[0] = {
    ...worldBadFields[0],
    continent: "Atlantis",
    lat: 120,
    score: { ...worldBadFields[0].score, overall: 11 },
    intro: "",
    referenceUrl: "ftp://bad.example.com",
    wuhanAccess: { ...worldBadFields[0].wuhanAccess, roundTripRmbRange: [3000, 1000] },
  };
  const worldBadRes = validateWorldCountries(worldBadFields);
  assert.equal(worldBadRes.valid, false);
  assert.ok(worldBadRes.errors.length >= 6);

  console.log("Testing validatePlan...");
  const basePlan = makePlan();
  const planOk = validatePlan(basePlan, { expectedSlug: basePlan.slug });
  assert.equal(planOk.valid, true, `Expected valid plan, got errors: ${planOk.errors.join("; ")}`);
  assert.equal(planOk.warnings.length, 0);

  // Slug mismatch
  assert.equal(validatePlan(basePlan, { expectedSlug: "other-slug" }).valid, false);

  // Self-drive required when isSelfDriveRecommended=true
  const noSelfDrive = structuredClone(basePlan);
  delete noSelfDrive.selfDriveGuide;
  assert.equal(validatePlan(noSelfDrive).valid, false);

  // Hotels not sorted descending
  const unsortedHotels = structuredClone(basePlan);
  const z1h = unsortedHotels.stayZones["zone-1"].hotels;
  [z1h[1], z1h[2]] = [z1h[2], z1h[1]];
  assert.equal(validatePlan(unsortedHotels).valid, false);

  // >2 fallback hotels per zone
  const tooManyFallbacks = structuredClone(basePlan);
  tooManyFallbacks.stayZones["zone-1"].hotels[1].isOverBudgetFallback = true;
  tooManyFallbacks.stayZones["zone-1"].hotels[2].isOverBudgetFallback = true;
  assert.equal(validatePlan(tooManyFallbacks).valid, false);

  // Non-fallback hotel 310 RMB -> valid with warning; 330 RMB -> fail
  const warnPrice = structuredClone(basePlan);
  warnPrice.stayZones["zone-1"].hotels[1].minPriceRmb = 310;
  warnPrice.stayZones["zone-1"].hotels[1].maxPriceRmb = 350;
  const warnRes = validatePlan(warnPrice);
  assert.equal(warnRes.valid, true);
  assert.ok(warnRes.warnings.some((w) => w.includes("310")));

  const failPrice = structuredClone(basePlan);
  failPrice.stayZones["zone-1"].hotels[1].minPriceRmb = 330;
  failPrice.stayZones["zone-1"].hotels[1].maxPriceRmb = 380;
  assert.equal(validatePlan(failPrice).valid, false);

  // Wrong priceTrends12M length
  const badTrend = structuredClone(basePlan);
  badTrend.stayZones["zone-1"].hotels[0].priceTrends12M.agoda = [100, 100];
  assert.equal(validatePlan(badTrend).valid, false);

  // Restaurant over 100 RMB avg & ordering plan over 100 RMB
  const priceyRest = structuredClone(basePlan);
  priceyRest.restaurants["rest-1"].avgPriceRmb = 120;
  priceyRest.restaurants["rest-1"].orderingPlans["2"].perPersonRmb = 105;
  assert.equal(validatePlan(priceyRest).valid, false);

  // Missing transitGuide on transit block
  const noTransitGuide = structuredClone(basePlan);
  delete noTransitGuide.days[0].hourlyBlocks[1].transitGuide;
  assert.equal(validatePlan(noTransitGuide).valid, false);

  // Wrong day count & wrong tier & duplicate meal ID
  const badDays = structuredClone(basePlan);
  badDays.days = badDays.days.slice(0, 14);
  badDays.days[7].tier = "core";
  badDays.days[0].meals.breakfast = ["rest-1", "rest-1", "rest-2", "rest-3", "rest-4"];
  const badDaysRes = validatePlan(badDays);
  assert.equal(badDaysRes.valid, false);
  assert.ok(badDaysRes.errors.length >= 3);

  console.log("Testing exportPlanToKml...");
  const kmlPlan = structuredClone(basePlan);
  kmlPlan.title = `A & B <Special> "Quote" 'Single'`;
  kmlPlan.days[0].hourlyBlocks[0].title = `咖啡 & 茶 <热饮>`;
  kmlPlan.stayZones["zone-1"].hotels[0].name = `Hotel <VIP> & Spa`;
  kmlPlan.restaurants["rest-1"].name = `Ramen "No.1" & Gyoza`;

  const kml7 = exportPlanToKml(kmlPlan, 7);
  assert.ok(kml7.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(kml7.includes('<kml xmlns="http://www.opengis.net/kml/2.2">'));
  assert.ok(kml7.includes("<Document>"));
  assert.ok(kml7.includes('id="style-attraction"'));
  assert.ok(kml7.includes('id="style-transit"'));
  assert.ok(kml7.includes('id="style-hotel"'));
  assert.ok(kml7.includes('id="style-meal"'));
  assert.ok(kml7.includes("<LineString>"));
  assert.ok(kml7.includes("135.75,35.01,0"));
  assert.equal((kml7.match(/<Folder>/g) || []).length, 7);
  assert.ok(kml7.includes("A &amp; B &lt;Special&gt; &quot;Quote&quot; &apos;Single&apos;"));
  assertXmlWellFormed(kml7);

  const kml15 = exportPlanToKml(kmlPlan, 15);
  assert.equal((kml15.match(/<Folder>/g) || []).length, 15);
  assertXmlWellFormed(kml15);

  console.log("Testing assessWeatherRisks...");
  const calm = assessWeatherRisks([
    {
      date: "2026-04-10",
      tempMaxC: 21,
      tempMinC: 12,
      precipProbPct: 10,
      precipMm: 0,
      windMaxKmh: 14,
      uvIndexMax: 5,
      weatherCode: 0,
    },
  ]);
  assert.equal(calm.overallRiskLevel, "低");
  assert.equal(calm.days[0].conditionZh, "晴朗");

  const multiRisk = assessWeatherRisks(
    [
      {
        date: "2026-07-01",
        tempMaxC: 39.5,
        tempMinC: 27,
        precipProbPct: 20,
        precipMm: 0,
        windMaxKmh: 18,
        uvIndexMax: 11,
        weatherCode: 1,
      },
      {
        date: "2026-07-02",
        tempMaxC: 25,
        tempMinC: 19,
        precipProbPct: 95,
        precipMm: 42,
        windMaxKmh: 38,
        uvIndexMax: 3,
        weatherCode: 65,
      },
      {
        date: "2026-07-03",
        tempMaxC: 5,
        tempMinC: -7,
        precipProbPct: 60,
        precipMm: 8,
        windMaxKmh: 62,
        uvIndexMax: 2,
        weatherCode: 75,
      },
    ],
    { elevationM: 3800, isSelfDrive: true }
  );
  assert.equal(multiRisk.overallRiskLevel, "高");
  assert.equal(multiRisk.days[0].riskLevel, "高");
  assert.ok(multiRisk.days[0].alerts.some((a) => a.includes("高温")));
  assert.equal(multiRisk.days[1].riskLevel, "高");
  assert.ok(multiRisk.days[1].alerts.some((a) => a.includes("强降雨")));
  assert.equal(multiRisk.days[2].riskLevel, "高");
  assert.ok(multiRisk.days[2].alerts.some((a) => a.includes("暗冰")));
  assert.ok(multiRisk.days[2].alerts.some((a) => a.includes("强风")));
  assert.ok(multiRisk.days[2].alerts.some((a) => a.includes("高海拔")));
  assert.ok(multiRisk.days[2].indoorBackupTip.length > 0);
  assert.ok(multiRisk.generalAdvice.length >= 2);

  const moderateOnly = assessWeatherRisks([
    {
      date: "2026-05-01",
      tempMaxC: 22,
      tempMinC: 14,
      precipProbPct: 75,
      precipMm: 12,
      windMaxKmh: 20,
      uvIndexMax: 4,
      weatherCode: 63,
    },
  ]);
  assert.equal(moderateOnly.overallRiskLevel, "中");

  console.log("Testing buildIndex (temp workspace)...");
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "wga-index-test-"));
  try {
    const tmpPlans = path.join(tmpDir, "data", "plans");
    fs.mkdirSync(tmpPlans, { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "data", "world-countries.json"),
      JSON.stringify([makeCountry("JP"), makeCountry("CN")], null, 2)
    );
    fs.writeFileSync(path.join(tmpPlans, `${basePlan.slug}.json`), JSON.stringify(basePlan, null, 2));
    const idxRes = buildIndex({ repoRoot: tmpDir });
    assert.equal(idxRes.totalPlans, 1);
    assert.equal(idxRes.collections.asia_wuhan, 1);
    assert.equal(idxRes.linkedCountries, 1);
    const writtenIdx = JSON.parse(fs.readFileSync(idxRes.indexPath, "utf8"));
    assert.equal(writtenIdx.plans[0].slug, basePlan.slug);
    assert.ok(writtenIdx.plans[0].estimated7DayTotalRmb > 0);
    assert.ok(writtenIdx.plans[0].estimated15DayTotalRmb > writtenIdx.plans[0].estimated7DayTotalRmb);
    const updatedWorld = JSON.parse(
      fs.readFileSync(path.join(tmpDir, "data", "world-countries.json"), "utf8")
    );
    assert.deepEqual(updatedWorld[0].planSlugs, [basePlan.slug]);
    assert.equal(updatedWorld[0].nameZh, "测试国-JP");
    assert.deepEqual(updatedWorld[1].planSlugs, []);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  console.log("All engine tests passed!");
}

runTests();
