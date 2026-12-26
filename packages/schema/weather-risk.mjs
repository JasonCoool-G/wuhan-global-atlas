/**
 * Travel weather risk assessment engine.
 * Zero external dependencies.
 */

const WMO_LABELS = {
  0: "晴朗",
  1: "大部晴朗",
  2: "局部多云",
  3: "阴天",
  45: "大雾",
  48: "冻雾",
  51: "轻毛毛雨",
  53: "中等毛毛雨",
  55: "强毛毛雨",
  56: "轻冻毛毛雨",
  57: "强冻毛毛雨",
  61: "小雨",
  63: "中雨",
  65: "大雨",
  66: "轻冻雨",
  67: "强冻雨",
  71: "小雪",
  73: "中雪",
  75: "大雪",
  77: "米雪",
  80: "小阵雨",
  81: "中阵雨",
  82: "强阵雨",
  85: "小阵雪",
  86: "强阵雪",
  95: "雷暴",
  96: "雷暴伴轻冰雹",
  99: "雷暴伴强冰雹",
};

const RISK_ORDER = { 低: 0, 中: 1, 高: 2 };

function maxRisk(a, b) {
  return RISK_ORDER[a] >= RISK_ORDER[b] ? a : b;
}

function dedupe(items) {
  return [...new Set(items.filter(Boolean))];
}

function inferConditionZh(day) {
  if (typeof day.weatherCode === "number" && WMO_LABELS[day.weatherCode]) {
    return WMO_LABELS[day.weatherCode];
  }
  const mm = Number(day.precipMm ?? 0);
  const tMin = Number(day.tempMinC ?? 15);
  if (mm >= 25) return tMin <= 0 ? "强降雪" : "大雨";
  if (mm >= 10) return tMin <= 0 ? "中雪" : "中雨";
  if (mm >= 1) return tMin <= 0 ? "小雪" : "小雨";
  if (Number(day.precipProbPct ?? 0) >= 60) return "多云有雨风险";
  return "多变天气";
}

/**
 * Assess daily and overall travel weather risks.
 * @param {Array<object>} dailyForecasts
 * @param {{ elevationM?: number, isSelfDrive?: boolean }} [context={}]
 * @returns {{ overallRiskLevel: "低"|"中"|"高", days: Array<object>, generalAdvice: string[] }}
 */
export function assessWeatherRisks(dailyForecasts, context = {}) {
  const forecasts = Array.isArray(dailyForecasts) ? dailyForecasts : [];
  const elevationM =
    typeof context.elevationM === "number" && Number.isFinite(context.elevationM)
      ? context.elevationM
      : 0;
  const isSelfDrive = Boolean(context.isSelfDrive);

  const generalAdvice = [];
  let overallRiskLevel = "低";

  const days = forecasts.map((day) => {
    const tempMaxC = Number(day.tempMaxC ?? 22);
    const tempMinC = Number(day.tempMinC ?? 12);
    const precipProbPct = Number(day.precipProbPct ?? 0);
    const precipMm = Number(day.precipMm ?? 0);
    const windMaxKmh = Number(day.windMaxKmh ?? 0);
    const uvIndexMax = Number(day.uvIndexMax ?? 0);
    const weatherCode = Number(day.weatherCode ?? -1);

    const conditionZh = inferConditionZh(day);
    const alerts = [];
    const packingAdvice = [];
    let riskLevel = "低";
    const indoorReasons = [];

    const isThunder = weatherCode === 95 || weatherCode === 96 || weatherCode === 99;
    const isFreezingPrecip =
      weatherCode === 56 || weatherCode === 57 || weatherCode === 66 || weatherCode === 67;
    const isSnow =
      weatherCode === 71 ||
      weatherCode === 73 ||
      weatherCode === 75 ||
      weatherCode === 77 ||
      weatherCode === 85 ||
      weatherCode === 86;
    const isHeavySnow = weatherCode === 75 || weatherCode === 86;
    const isFog = weatherCode === 45 || weatherCode === 48;

    // Thunderstorms & hail
    if (isThunder) {
      riskLevel = maxRisk(riskLevel, "高");
      alerts.push(
        weatherCode >= 96
          ? "雷暴伴冰雹预警：严禁登山、涉水与空旷地带停留，注意车辆玻璃防护。"
          : "雷暴天气预警：避开高处、湖岸与露天金属构筑物，及时转入室内。"
      );
      packingAdvice.push("防水冲锋衣", "速干备用袜");
      indoorReasons.push("雷暴");
    }

    // Freezing rain / heavy snow
    if (isFreezingPrecip || isHeavySnow) {
      riskLevel = maxRisk(riskLevel, "高");
      alerts.push(
        isFreezingPrecip
          ? "冻雨/路面结冰高危：步行与行车极易打滑，建议取消非必要外勤。"
          : "强降雪预警：高概率封路或航班延误，务必预留弹性时间。"
      );
      packingAdvice.push("防滑冰爪或抓地防水靴", "加厚羽绒服", "保暖手套");
      indoorReasons.push("雨雪结冰");
    } else if (isSnow) {
      riskLevel = maxRisk(riskLevel, isSelfDrive ? "高" : "中");
      alerts.push("降雪提醒：室外湿滑且能见度降低，注意防寒保暖与鞋履防滑。");
      packingAdvice.push("防水防滑保暖鞋", "抓绒/羽绒中层");
      indoorReasons.push("降雪");
    }

    // Rain & precipitation
    if (precipMm >= 25 || weatherCode === 65 || weatherCode === 82) {
      riskLevel = maxRisk(riskLevel, "高");
      alerts.push(`强降雨预警（预计 ${precipMm}mm，概率 ${precipProbPct}%）：警惕低洼积水、山洪及滑坡风险。`);
      packingAdvice.push("全压胶硬壳雨衣", "防水鞋套", "电子设备防水袋");
      indoorReasons.push("大雨");
    } else if (precipMm >= 10 || precipProbPct >= 70) {
      riskLevel = maxRisk(riskLevel, "中");
      alerts.push(`中到大概率降雨（预计 ${precipMm}mm，概率 ${precipProbPct}%）：露天观景与拍照体验会受影响。`);
      packingAdvice.push("折叠抗风伞", "防水外套");
      indoorReasons.push("降雨");
    } else if (precipProbPct >= 45 || precipMm >= 2) {
      packingAdvice.push("便携折叠雨伞");
    }

    // Heat
    if (tempMaxC >= 38) {
      riskLevel = maxRisk(riskLevel, "高");
      alerts.push(`极端高温预警（最高 ${tempMaxC}°C）：易发中暑，11:00-16:00 务必避开暴晒徒步。`);
      packingAdvice.push("电解质补水粉", "冰凉毛巾/便携风扇", "透气防晒衣", "宽檐遮阳帽");
      indoorReasons.push("高温");
    } else if (tempMaxC >= 34) {
      riskLevel = maxRisk(riskLevel, "中");
      alerts.push(`高温提醒（最高 ${tempMaxC}°C）：午后体感闷热，建议早出发午休避暑。`);
      packingAdvice.push("高倍防晒霜", "便携水壶", "太阳镜");
      indoorReasons.push("酷热");
    }

    // Cold
    if (tempMinC <= -5) {
      riskLevel = maxRisk(riskLevel, "高");
      alerts.push(`严寒预警（最低 ${tempMinC}°C）：注意失温及冻伤，手机等电池耗电会明显加快。`);
      packingAdvice.push("充绒羽绒服", "保暖内衣", "暖宝宝贴", "护耳帽与手套", "保温杯");
      indoorReasons.push("严寒");
    } else if (tempMinC <= 0) {
      riskLevel = maxRisk(riskLevel, "中");
      alerts.push(`冰点低温提醒（最低 ${tempMinC}°C）：清晨与夜间路面可能结霜或暗冰。`);
      packingAdvice.push("保暖外套", "围巾与手套");
    }

    // Wind
    if (windMaxKmh >= 55) {
      riskLevel = maxRisk(riskLevel, "高");
      alerts.push(`强风预警（阵风 ${windMaxKmh}km/h）：轮渡、缆车及高空观景台可能停运，远离广告牌与树木。`);
      packingAdvice.push("防风硬壳外套", "固定带遮阳帽（防吹落）");
      indoorReasons.push("强风");
    } else if (windMaxKmh >= 35) {
      riskLevel = maxRisk(riskLevel, "中");
      alerts.push(`大风提醒（最大 ${windMaxKmh}km/h）：体感温度更低，海边或山脊注意站稳。`);
      packingAdvice.push("防风外套");
    }

    // Fog
    if (isFog) {
      riskLevel = maxRisk(riskLevel, "中");
      alerts.push("大雾低能见度提醒：山顶观景容易白茫茫一片，拍照及跨城交通可能延误。");
      if (isSelfDrive) {
        alerts.push("自驾防雾提示：开启雾灯与双闪，严格控速并保持三倍以上车距。");
      }
    }

    // UV
    if (uvIndexMax >= 11) {
      riskLevel = maxRisk(riskLevel, "中");
      alerts.push(`极强紫外线预警（UV ${uvIndexMax}）：短时间直晒即可能晒伤，请每 2 小时补涂防晒。`);
      packingAdvice.push("SPF50+ PA++++防晒霜", "UV400太阳镜", "防晒面罩");
    } else if (uvIndexMax >= 8) {
      alerts.push(`强紫外线提醒（UV ${uvIndexMax}）：正午户外活动需做好物理防晒。`);
      packingAdvice.push("SPF50+防晒霜", "太阳镜");
    }

    // High altitude context
    if (elevationM >= 3500 && (tempMinC <= 2 || precipMm >= 5 || windMaxKmh >= 35)) {
      riskLevel = maxRisk(riskLevel, precipMm >= 10 || windMaxKmh >= 50 || tempMinC <= -5 ? "高" : "中");
      alerts.push(`高海拔（约${elevationM}m）复合风险：低温叠加风雪/降水极易诱发失温与高反加重。`);
      packingAdvice.push("血氧仪/抗高反物资", "三层穿衣法（速干+保暖+防风）");
    } else if (elevationM >= 2500) {
      packingAdvice.push("高海拔昼夜温差大，随身带薄羽绒/抓绒");
    }

    // Self-drive specific risks
    if (isSelfDrive) {
      if (tempMinC <= 2 && (precipMm > 0 || precipProbPct >= 40 || isSnow)) {
        riskLevel = maxRisk(riskLevel, "高");
        alerts.push("自驾暗冰高危：低温伴随降水，桥梁与背阴弯道极易结冰，请备防滑链或改用公共交通。");
        packingAdvice.push("车载防滑链", "冬季玻璃水与除冰铲");
      } else if (precipMm >= 20) {
        riskLevel = maxRisk(riskLevel, "高");
        alerts.push("自驾涉水/滑坡风险：暴雨易导致山路落石及水膜打滑，避免夜间赶路。");
      } else if (windMaxKmh >= 40) {
        alerts.push("自驾横风提醒：经过跨海大桥、山口及高架时紧握方向盘，降低车速。");
      }
    }

    // Diurnal swing
    if (tempMaxC - tempMinC >= 15) {
      packingAdvice.push("洋葱式叠穿（昼夜温差超过15°C）");
    }

    const indoorBackupTip =
      indoorReasons.length > 0
        ? `当日存在${dedupe(indoorReasons).join("、")}风险，建议将核心户外景点挪至天气窗口期，并切换至当地博物馆、美术馆、室内市集、温泉或大型商场作为备选。`
        : riskLevel === "中"
        ? "建议保持弹性节奏，将户外核心点安排在上午/降水间隙，预留1-2个室内咖啡馆或展馆作替补。"
        : "天气整体适宜按原计划推进户外游览与拍摄，注意常规补水与防晒。";

    overallRiskLevel = maxRisk(overallRiskLevel, riskLevel);

    return {
      ...day,
      riskLevel,
      conditionZh,
      alerts: dedupe(alerts),
      packingAdvice: dedupe(packingAdvice),
      indoorBackupTip,
    };
  });

  if (overallRiskLevel === "高") {
    generalAdvice.push("未来行程存在高风险天气日，请提前开启航司/酒店/景点退改提醒，并为交通接驳预留缓冲时间。");
  } else if (overallRiskLevel === "中") {
    generalAdvice.push("行程中部分日期有降水、大风或温差波动，建议携带防水外层并灵活调换室内外行程顺序。");
  } else {
    generalAdvice.push("预报窗口内天气整体友好，适合按核心动线顺畅游玩。");
  }

  if (elevationM >= 2500) {
    generalAdvice.push(`目的地海拔约 ${elevationM}m，空气稀薄且紫外线更强，初抵48小时内避免剧烈运动并持续补水。`);
  }
  if (isSelfDrive) {
    generalAdvice.push("自驾出发前请复核胎压、雨刮与备用照明，山区与雨雪路段尽量在日落前抵达驻地。");
  }

  return {
    overallRiskLevel,
    days,
    generalAdvice: dedupe(generalAdvice),
  };
}
