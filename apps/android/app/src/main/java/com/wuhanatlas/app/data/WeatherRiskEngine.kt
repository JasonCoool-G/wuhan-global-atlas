package com.wuhanatlas.app.data

import kotlin.math.roundToInt

/**
 * Exact Kotlin port of packages/schema/weather-risk.mjs.
 */
object WeatherRiskEngine {

    private val WMO_LABELS = mapOf(
        0 to "晴朗",
        1 to "大部晴朗",
        2 to "局部多云",
        3 to "阴天",
        45 to "大雾",
        48 to "冻雾",
        51 to "轻毛毛雨",
        53 to "中等毛毛雨",
        55 to "强毛毛雨",
        56 to "轻冻毛毛雨",
        57 to "强冻毛毛雨",
        61 to "小雨",
        63 to "中雨",
        65 to "大雨",
        66 to "轻冻雨",
        67 to "强冻雨",
        71 to "小雪",
        73 to "中雪",
        75 to "大雪",
        77 to "米雪",
        80 to "小阵雨",
        81 to "中阵雨",
        82 to "强阵雨",
        85 to "小阵雪",
        86 to "强阵雪",
        95 to "雷暴",
        96 to "雷暴伴轻冰雹",
        99 to "雷暴伴强冰雹",
    )

    private val RISK_ORDER = mapOf("低" to 0, "中" to 1, "高" to 2)

    private fun maxRisk(a: String, b: String): String {
        return if ((RISK_ORDER[a] ?: 0) >= (RISK_ORDER[b] ?: 0)) a else b
    }

    private fun inferConditionZh(day: DailyWeatherInput): String {
        WMO_LABELS[day.weatherCode]?.let { return it }
        val mm = day.precipMm
        val tMin = day.tempMinC
        return when {
            mm >= 25 -> if (tMin <= 0) "强降雪" else "大雨"
            mm >= 10 -> if (tMin <= 0) "中雪" else "中雨"
            mm >= 1 -> if (tMin <= 0) "小雪" else "小雨"
            day.precipProbPct >= 60 -> "多云有雨风险"
            else -> "多变天气"
        }
    }

    fun assessWeatherRisks(
        dailyForecasts: List<DailyWeatherInput>,
        context: WeatherRiskContext = WeatherRiskContext(),
        sourceLabel: String = "实时预报",
        fetchedAt: String = "",
    ): WeatherRiskReport {
        val elevationM = context.elevationM
        val isSelfDrive = context.isSelfDrive
        val generalAdvice = mutableListOf<String>()
        var overallRisk = "低"

        val assessedDays = dailyForecasts.map { day ->
            val tempMaxC = day.tempMaxC
            val tempMinC = day.tempMinC
            val precipProbPct = day.precipProbPct
            val precipMm = day.precipMm
            val windMaxKmh = day.windMaxKmh
            val uvIndexMax = day.uvIndexMax
            val code = day.weatherCode

            val conditionZh = inferConditionZh(day)
            val alerts = mutableListOf<String>()
            val packing = mutableListOf<String>()
            val indoorReasons = mutableListOf<String>()
            var risk = "低"

            val isThunder = code == 95 || code == 96 || code == 99
            val isFreezingPrecip = code == 56 || code == 57 || code == 66 || code == 67
            val isSnow = code in setOf(71, 73, 75, 77, 85, 86)
            val isHeavySnow = code == 75 || code == 86
            val isFog = code == 45 || code == 48

            if (isThunder) {
                risk = maxRisk(risk, "高")
                alerts += if (code >= 96) {
                    "雷暴伴冰雹预警：严禁登山、涉水与空旷地带停留，注意车辆玻璃防护。"
                } else {
                    "雷暴天气预警：避开高处、湖岸与露天金属构筑物，及时转入室内。"
                }
                packing += listOf("防水冲锋衣", "速干备用袜")
                indoorReasons += "雷暴"
            }

            if (isFreezingPrecip || isHeavySnow) {
                risk = maxRisk(risk, "高")
                alerts += if (isFreezingPrecip) {
                    "冻雨/路面结冰高危：步行与行车极易打滑，建议取消非必要外勤。"
                } else {
                    "强降雪预警：高概率封路或航班延误，务必预留弹性时间。"
                }
                packing += listOf("防滑冰爪或抓地防水靴", "加厚羽绒服", "保暖手套")
                indoorReasons += "雨雪结冰"
            } else if (isSnow) {
                risk = maxRisk(risk, if (isSelfDrive) "高" else "中")
                alerts += "降雪提醒：室外湿滑且能见度降低，注意防寒保暖与鞋履防滑。"
                packing += listOf("防水防滑保暖鞋", "抓绒/羽绒中层")
                indoorReasons += "降雪"
            }

            if (precipMm >= 25 || code == 65 || code == 82) {
                risk = maxRisk(risk, "高")
                alerts += "强降雨预警（预计 ${precipMm.roundToInt()}mm，概率 ${precipProbPct.roundToInt()}%）：警惕低洼积水、山洪及滑坡风险。"
                packing += listOf("全压胶硬壳雨衣", "防水鞋套", "电子设备防水袋")
                indoorReasons += "大雨"
            } else if (precipMm >= 10 || precipProbPct >= 70) {
                risk = maxRisk(risk, "中")
                alerts += "中到大概率降雨（预计 ${precipMm.roundToInt()}mm，概率 ${precipProbPct.roundToInt()}%）：露天观景与拍照体验会受影响。"
                packing += listOf("折叠抗风伞", "防水外套")
                indoorReasons += "降雨"
            } else if (precipProbPct >= 45 || precipMm >= 2) {
                packing += "便携折叠雨伞"
            }

            if (tempMaxC >= 38) {
                risk = maxRisk(risk, "高")
                alerts += "极端高温预警（最高 ${tempMaxC.roundToInt()}°C）：易发中暑，11:00-16:00 务必避开暴晒徒步。"
                packing += listOf("电解质补水粉", "冰凉毛巾/便携风扇", "透气防晒衣", "宽檐遮阳帽")
                indoorReasons += "高温"
            } else if (tempMaxC >= 34) {
                risk = maxRisk(risk, "中")
                alerts += "高温提醒（最高 ${tempMaxC.roundToInt()}°C）：午后体感闷热，建议早出发午休避暑。"
                packing += listOf("高倍防晒霜", "便携水壶", "太阳镜")
                indoorReasons += "酷热"
            }

            if (tempMinC <= -5) {
                risk = maxRisk(risk, "高")
                alerts += "严寒预警（最低 ${tempMinC.roundToInt()}°C）：注意失温及冻伤，手机等电池耗电会明显加快。"
                packing += listOf("充绒羽绒服", "保暖内衣", "暖宝宝贴", "护耳帽与手套", "保温杯")
                indoorReasons += "严寒"
            } else if (tempMinC <= 0) {
                risk = maxRisk(risk, "中")
                alerts += "冰点低温提醒（最低 ${tempMinC.roundToInt()}°C）：清晨与夜间路面可能结霜或暗冰。"
                packing += listOf("保暖外套", "围巾与手套")
            }

            if (windMaxKmh >= 55) {
                risk = maxRisk(risk, "高")
                alerts += "强风预警（阵风 ${windMaxKmh.roundToInt()}km/h）：轮渡、缆车及高空观景台可能停运，远离广告牌与树木。"
                packing += listOf("防风硬壳外套", "固定带遮阳帽")
                indoorReasons += "强风"
            } else if (windMaxKmh >= 35) {
                risk = maxRisk(risk, "中")
                alerts += "大风提醒（最大 ${windMaxKmh.roundToInt()}km/h）：体感温度更低，海边或山脊注意站稳。"
                packing += "防风外套"
            }

            if (isFog) {
                risk = maxRisk(risk, "中")
                alerts += "大雾低能见度提醒：山顶观景容易白茫茫一片，拍照及跨城交通可能延误。"
                if (isSelfDrive) {
                    alerts += "自驾防雾提示：开启雾灯与双闪，严格控速并保持三倍以上车距。"
                }
            }

            if (uvIndexMax >= 11) {
                risk = maxRisk(risk, "中")
                alerts += "极强紫外线预警（UV ${uvIndexMax.roundToInt()}）：短时间直晒即可能晒伤，请每 2 小时补涂防晒。"
                packing += listOf("SPF50+ PA++++防晒霜", "UV400太阳镜", "防晒面罩")
            } else if (uvIndexMax >= 8) {
                alerts += "强紫外线提醒（UV ${uvIndexMax.roundToInt()}）：正午户外活动需做好物理防晒。"
                packing += listOf("SPF50+防晒霜", "太阳镜")
            }

            if (elevationM >= 3500 && (tempMinC <= 2 || precipMm >= 5 || windMaxKmh >= 35)) {
                val compound = if (precipMm >= 10 || windMaxKmh >= 50 || tempMinC <= -5) "高" else "中"
                risk = maxRisk(risk, compound)
                alerts += "高海拔（约${elevationM.roundToInt()}m）复合风险：低温叠加风雪/降水极易诱发失温与高反加重。"
                packing += listOf("血氧仪/抗高反物资", "三层穿衣法")
            } else if (elevationM >= 2500) {
                packing += "高海拔昼夜温差大，随身带薄羽绒/抓绒"
            }

            if (isSelfDrive) {
                if (tempMinC <= 2 && (precipMm > 0 || precipProbPct >= 40 || isSnow)) {
                    risk = maxRisk(risk, "高")
                    alerts += "自驾暗冰高危：低温伴随降水，桥梁与背阴弯道极易结冰，请备防滑链或改用公共交通。"
                    packing += listOf("车载防滑链", "冬季玻璃水与除冰铲")
                } else if (precipMm >= 20) {
                    risk = maxRisk(risk, "高")
                    alerts += "自驾涉水/滑坡风险：暴雨易导致山路落石及水膜打滑，避免夜间赶路。"
                } else if (windMaxKmh >= 40) {
                    alerts += "自驾横风提醒：经过跨海大桥、山口及高架时紧握方向盘，降低车速。"
                }
            }

            if (tempMaxC - tempMinC >= 15) {
                packing += "洋葱式叠穿（昼夜温差超15°C）"
            }

            val indoorBackupTip = when {
                indoorReasons.isNotEmpty() ->
                    "当日存在${indoorReasons.distinct().joinToString("、")}风险，建议将核心户外景点挪至天气窗口期，并切换至当地博物馆、美术馆、室内市集、温泉或大型商场作为备选。"
                risk == "中" ->
                    "建议保持弹性节奏，将户外核心点安排在上午/降水间隙，预留1-2个室内咖啡馆或展馆作替补。"
                else ->
                    "天气整体适宜按原计划推进户外游览与拍摄，注意常规补水与防晒。"
            }

            overallRisk = maxRisk(overallRisk, risk)

            AssessedDayWeather(
                input = day,
                riskLevel = risk,
                conditionZh = conditionZh,
                alerts = alerts.distinct(),
                packingAdvice = packing.distinct(),
                indoorBackupTip = indoorBackupTip,
            )
        }

        when (overallRisk) {
            "高" -> generalAdvice += "未来行程存在高风险天气日，请提前开启航司/酒店/景点退改提醒，并为交通接驳预留缓冲时间。"
            "中" -> generalAdvice += "行程中部分日期有降水、大风或温差波动，建议携带防水外层并灵活调换室内外行程顺序。"
            else -> generalAdvice += "预报窗口内天气整体友好，适合按核心动线顺畅游玩。"
        }

        if (elevationM >= 2500) {
            generalAdvice += "目的地海拔约 ${elevationM.roundToInt()}m，空气稀薄且紫外线更强，初抵48小时内避免剧烈运动并持续补水。"
        }
        if (isSelfDrive) {
            generalAdvice += "自驾出发前请复核胎压、雨刮与备用照明，山区与雨雪路段尽量在日落前抵达驻地。"
        }

        return WeatherRiskReport(
            overallRiskLevel = overallRisk,
            sourceLabel = sourceLabel,
            fetchedAt = fetchedAt,
            days = assessedDays,
            generalAdvice = generalAdvice.distinct(),
        )
    }
}
