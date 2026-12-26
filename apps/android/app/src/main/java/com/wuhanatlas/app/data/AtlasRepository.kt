package com.wuhanatlas.app.data

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import java.io.File
import java.util.Locale

/**
 * Offline-first repository reading bundled assets/data/ JSON files and merging
 * Gemini-generated plans persisted under filesDir/generated_plans/.
 */
class AtlasRepository(private val context: Context) {

    val json = Json {
        ignoreUnknownKeys = true
        coerceInputValues = true
        isLenient = true
        prettyPrint = true
        encodeDefaults = true
    }

    private val generatedDir: File
        get() = File(context.filesDir, "generated_plans").apply { mkdirs() }

    private val planCache = mutableMapOf<String, TravelPlan>()
    private var isUsingSampleFallback = false

    fun usingFallbackData(): Boolean = isUsingSampleFallback

    suspend fun loadCountries(): List<WorldCountry> = withContext(Dispatchers.IO) {
        val loaded = runCatching {
            context.assets.open("data/world-countries.json").bufferedReader().use { it.readText() }
        }.mapCatching { raw ->
            json.decodeFromString<List<WorldCountry>>(raw)
        }.getOrNull()

        val base = if (!loaded.isNullOrEmpty()) {
            isUsingSampleFallback = false
            loaded
        } else {
            isUsingSampleFallback = true
            SampleFallbackData.countries
        }

        // Merge plan slugs from generated plans into matching countries
        val generatedEntries = loadGeneratedIndexEntries()
        if (generatedEntries.isEmpty()) return@withContext base

        val genByIso = generatedEntries.groupBy { it.countryIso2.uppercase(Locale.ROOT) }
        val genByName = generatedEntries.groupBy { it.countryNameZh }

        base.map { country ->
            val extraSlugs = (
                genByIso[country.iso2.uppercase(Locale.ROOT)].orEmpty() +
                    genByName[country.nameZh].orEmpty()
                ).map { it.slug }
            if (extraSlugs.isEmpty()) country
            else country.copy(planSlugs = (country.planSlugs + extraSlugs).distinct())
        }
    }

    suspend fun loadPlanIndex(): List<PlanIndexEntry> = withContext(Dispatchers.IO) {
        val bundled = runCatching {
            context.assets.open("data/plans/index.json").bufferedReader().use { it.readText() }
        }.mapCatching { raw ->
            json.decodeFromString<PlanIndexFile>(raw).plans
        }.getOrNull()

        val curated = if (!bundled.isNullOrEmpty()) {
            bundled
        } else {
            // Try scanning assets/data/plans/*.json directly if index.json wasn't generated
            val assetPlans = runCatching {
                context.assets.list("data/plans")
                    ?.filter { it.endsWith(".json") && it != "index.json" }
                    ?.mapNotNull { fileName ->
                        runCatching {
                            val raw = context.assets.open("data/plans/$fileName").bufferedReader().use { it.readText() }
                            val plan = json.decodeFromString<TravelPlan>(raw)
                            planToIndexEntry(plan, source = "curated")
                        }.getOrNull()
                    }.orEmpty()
            }.getOrDefault(emptyList())

            if (assetPlans.isNotEmpty()) assetPlans
            else SampleFallbackData.plans.map { planToIndexEntry(it, source = "curated") }
        }

        val generated = loadGeneratedIndexEntries()
        (generated + curated).distinctBy { it.slug }
    }

    suspend fun loadGeneratedIndexEntries(): List<PlanIndexEntry> = withContext(Dispatchers.IO) {
        generatedDir.listFiles { f -> f.isFile && f.extension == "json" }
            ?.sortedByDescending { it.lastModified() }
            ?.mapNotNull { file ->
                runCatching {
                    val plan = json.decodeFromString<TravelPlan>(file.readText())
                    planToIndexEntry(plan, source = "generated")
                }.getOrNull()
            }.orEmpty()
    }

    suspend fun loadPlan(slug: String): TravelPlan? = withContext(Dispatchers.IO) {
        planCache[slug]?.let { return@withContext it }

        // 1. Check user-generated plans first
        val genFile = File(generatedDir, "$slug.json")
        if (genFile.exists()) {
            runCatching { json.decodeFromString<TravelPlan>(genFile.readText()) }
                .getOrNull()?.let {
                    planCache[slug] = it
                    return@withContext it
                }
        }

        // 2. Check bundled offline assets
        runCatching {
            context.assets.open("data/plans/$slug.json").bufferedReader().use { it.readText() }
        }.mapCatching { raw ->
            json.decodeFromString<TravelPlan>(raw)
        }.getOrNull()?.let {
            planCache[slug] = it
            return@withContext it
        }

        // 3. Fallback preview plans
        SampleFallbackData.plans.firstOrNull { it.slug == slug }?.also {
            planCache[slug] = it
        }
    }

    suspend fun saveGeneratedPlan(plan: TravelPlan): TravelPlan = withContext(Dispatchers.IO) {
        val safeSlug = sanitizeSlug(plan.slug.ifBlank { "gen-${System.currentTimeMillis()}" })
        val normalized = normalizePlan(plan.copy(slug = safeSlug))
        val target = File(generatedDir, "$safeSlug.json")
        target.writeText(json.encodeToString(normalized))
        planCache[safeSlug] = normalized
        normalized
    }

    suspend fun deleteGeneratedPlan(slug: String): Boolean = withContext(Dispatchers.IO) {
        val target = File(generatedDir, "$slug.json")
        planCache.remove(slug)
        if (target.exists()) target.delete() else false
    }

    fun sanitizeSlug(raw: String): String {
        val cleaned = raw.lowercase(Locale.ROOT)
            .replace(Regex("[^a-z0-9\\-_]"), "-")
            .replace(Regex("-+"), "-")
            .trim('-')
        return cleaned.ifEmpty { "ai-plan-${System.currentTimeMillis()}" }
    }

    private fun normalizePlan(plan: TravelPlan): TravelPlan {
        val fixedDays = plan.days
            .sortedBy { it.dayNumber }
            .mapIndexed { idx, day ->
                val num = if (day.dayNumber > 0) day.dayNumber else idx + 1
                day.copy(
                    dayNumber = num,
                    tier = if (num <= 7) "core" else "extension",
                )
            }
        return plan.copy(days = fixedDays)
    }

    fun planToIndexEntry(plan: TravelPlan, source: String): PlanIndexEntry {
        val b7 = BudgetCalculator.compute(plan, 7, 1)
        val b15 = BudgetCalculator.compute(plan, plan.days.size.coerceAtMost(15).coerceAtLeast(7), 1)
        val hero = plan.heroPhotos.firstOrNull() ?: PhotoRef(
            title = plan.title,
            searchQuery = "${plan.countryNameZh} ${plan.regionLabel} landmark",
            referenceUrl = "",
        )
        return PlanIndexEntry(
            slug = plan.slug,
            collection = plan.collection,
            countryIso2 = plan.countryIso2,
            countryNameZh = plan.countryNameZh,
            regionLabel = plan.regionLabel,
            title = plan.title,
            segmentLabel = plan.segmentLabel,
            intro = plan.intro,
            score = plan.score,
            archetype = plan.archetype,
            isSelfDriveRecommended = plan.isSelfDriveRecommended,
            bestSeason = plan.seasons.bestSeason,
            heroPhoto = hero,
            wuhanRoundTripRmb = plan.costSummary.wuhanRoundTripRmb,
            estimated7DayTotalRmb = b7.perPersonTotal,
            estimated15DayTotalRmb = b15.perPersonTotal,
            daysCount = plan.days.size,
            stayZonesCount = plan.stayZones.size,
            restaurantsCount = plan.restaurants.size,
            source = source,
        )
    }
}

/**
 * Minimal offline sample dataset displayed ONLY if assets/data/ JSONs have not been synced yet.
 */
object SampleFallbackData {
    val countries: List<WorldCountry> = listOf(
        WorldCountry(
            iso2 = "CN",
            nameZh = "中国",
            nameEn = "China",
            continent = "Asia",
            capitalZh = "北京",
            capitalEn = "Beijing",
            lat = 30.5928,
            lng = 114.3055,
            intro = "以武汉为原点辐射全国山河，高铁直达与异地租车自驾皆极度便利。",
            details = "当前为内置预览样本，运行 `npm run sync-android` 同步 195+ 国完整离线数据与 45 套深度方案后将自动替换。",
            score = ScoreBreakdown(9.5, 9.8, 9.6, 9.4, 9.8, 9.6),
            archetype = "风景与人文兼备",
            avgDailyBudgetRmb = 350.0,
            visaForChinaPassport = VisaInfo("国内免签", "持身份证即可畅游全国，边境口岸需办边防证。"),
            wuhanAccess = WuhanAccess(
                intro = "武汉九省通衢，高铁4小时覆盖大半主流目的地。",
                details = "天河机场与武汉站/汉口站均拥有密集航线与干线高铁。",
                flightHours = "1-4小时",
                roundTripRmbRange = listOf(400.0, 1800.0),
                transferHubs = listOf("武汉直飞", "武汉站高铁"),
            ),
            seasons = CountrySeasons(
                bestSeason = "4-5月 / 9-11月",
                spring = IntroDetails("春花烂漫", "江南与西南花期最佳，气温舒适。"),
                summer = IntroDetails("避暑高原", "推荐川西、青甘、新疆及东北。"),
                autumn = IntroDetails("金秋巅峰", "北疆喀纳斯、川西彩林、额济纳最美。"),
                winter = IntroDetails("雪乡与暖冬", "东北冰雪或云南海南暖冬皆宜。"),
            ),
            simSummary = "国内流量卡直通，无需换卡。",
            foreignerRestrictionsSummary = "部分高原边境线需提前办理边防证。",
            planSlugs = listOf("sample-wuhan-chuanxi"),
            imageQuery = "Sichuan Siguniang Mountain China",
            referenceUrl = "https://zh.wikivoyage.org/wiki/China",
        ),
        WorldCountry(
            iso2 = "JP",
            nameZh = "日本",
            nameEn = "Japan",
            continent = "Asia",
            capitalZh = "东京",
            capitalEn = "Tokyo",
            lat = 35.6762,
            lng = 139.6503,
            intro = "四季美学与极致轨道交通兼备，武汉直飞数小时可达的经典目的地。",
            details = "京都古刹、东京都市与北海道自然风光兼具，饮食精致且治安出色。",
            score = ScoreBreakdown(9.3, 9.0, 9.6, 8.0, 9.5, 9.8),
            archetype = "风景与人文兼备",
            avgDailyBudgetRmb = 520.0,
            visaForChinaPassport = VisaInfo("电子签", "需提前通过旅行社办理单次电子签或多年多次签。"),
            wuhanAccess = WuhanAccess(
                intro = "武汉可直飞或经上海/厦门快速中转至东京、大阪。",
                details = "早晚班选择丰富，提前购票淡季往返常在 1600-2600 元区间。",
                flightHours = "约3.5-6小时",
                roundTripRmbRange = listOf(1600.0, 3200.0),
                transferHubs = listOf("武汉直飞", "上海浦东"),
            ),
            seasons = CountrySeasons(
                bestSeason = "3-5月 / 10-11月",
                spring = IntroDetails("樱花季", "4月初本州樱花盛开，人流较集中。"),
                summer = IntroDetails("夏日祭", "花火大会与北海道花海值得专程前往。"),
                autumn = IntroDetails("红叶季", "11月中下旬京都关西红叶达到巅峰。"),
                winter = IntroDetails("雪国温泉", "北海道粉雪与白川乡点灯梦幻。"),
            ),
            simSummary = "eSIM/流量卡约 50-90 元/7天，即插即用。",
            foreignerRestrictionsSummary = "中国内地驾照不可直接租车，需提前熟悉 Suica 与现金零钱。",
            planSlugs = emptyList(),
            imageQuery = "Kyoto Kiyomizu-dera Japan",
            referenceUrl = "https://zh.wikivoyage.org/wiki/Japan",
        ),
        WorldCountry(
            iso2 = "TH",
            nameZh = "泰国",
            nameEn = "Thailand",
            continent = "Asia",
            capitalZh = "曼谷",
            capitalEn = "Bangkok",
            lat = 13.7563,
            lng = 100.5018,
            intro = "互免签证说走就走，夜市烟火、寺庙与海岛兼顾的高性价比首选。",
            details = "武汉直飞曼谷、清迈航线成熟，住宿与餐饮丰俭由人，非常适合穷游与新手。",
            score = ScoreBreakdown(8.8, 8.6, 8.5, 9.4, 9.2, 8.4),
            archetype = "人文与体验兼备",
            avgDailyBudgetRmb = 260.0,
            visaForChinaPassport = VisaInfo("免签", "中泰互免签证，持护照可直接入境停留。"),
            wuhanAccess = WuhanAccess(
                intro = "武汉天河机场直飞曼谷仅需约 3.5 小时。",
                details = "廉航与传统航司并存，大促往返含税低至千元以内。",
                flightHours = "约3.5小时",
                roundTripRmbRange = listOf(900.0, 2200.0),
                transferHubs = listOf("武汉直飞", "昆明/广州"),
            ),
            seasons = CountrySeasons(
                bestSeason = "11-2月",
                spring = IntroDetails("热季与泼水节", "4月宋干节狂欢，正午炎热。"),
                summer = IntroDetails("雨季错峰", "阵雨多但机酒价格最低。"),
                autumn = IntroDetails("水灯节", "11月清迈天灯极具仪式感。"),
                winter = IntroDetails("凉季黄金期", "晴朗舒适，适合海岛与古迹。"),
            ),
            simSummary = "Happy/AIS 游客卡 30-50 元/8天。",
            foreignerRestrictionsSummary = "部分时段禁酒令；建议抽查准备等值现金与返程机票。",
            planSlugs = emptyList(),
            imageQuery = "Bangkok Grand Palace Thailand",
            referenceUrl = "https://zh.wikivoyage.org/wiki/Thailand",
        ),
        WorldCountry(
            iso2 = "GE",
            nameZh = "格鲁吉亚",
            nameEn = "Georgia",
            continent = "Asia",
            capitalZh = "第比利斯",
            capitalEn = "Tbilisi",
            lat = 41.7151,
            lng = 44.8271,
            intro = "高加索雪山、古老修道院与世界红酒发源地，免签且消费极低。",
            details = "第比利斯老城、卡兹别克雪山和巴统黑海构成经典环线，性价比极高。",
            score = ScoreBreakdown(9.0, 9.4, 8.9, 9.5, 8.5, 7.2),
            archetype = "风景与人文兼备",
            avgDailyBudgetRmb = 280.0,
            visaForChinaPassport = VisaInfo("免签", "中国护照免签停留30天，准备往返机票与住宿单。"),
            wuhanAccess = WuhanAccess(
                intro = "通常经乌鲁木齐、北京或中东中转飞往第比利斯。",
                details = "乌鲁木齐直飞航程短，是武汉出发的热门拼接方案。",
                flightHours = "约11-15小时",
                roundTripRmbRange = listOf(3400.0, 5600.0),
                transferHubs = listOf("乌鲁木齐", "北京首都", "迪拜"),
            ),
            seasons = CountrySeasons(
                bestSeason = "5-6月 / 9-10月",
                spring = IntroDetails("雪山绿意", "高加索草甸初绿，性价比高。"),
                summer = IntroDetails("徒步季", "斯瓦涅季高山徒步路线全开。"),
                autumn = IntroDetails("采摘季", "卡赫季葡萄丰收，红叶配雪山。"),
                winter = IntroDetails("滑雪季", "古达乌里雪场消费远低于阿尔卑斯。"),
            ),
            simSummary = "Magti 实体卡或 eSIM 约 25-45 元。",
            foreignerRestrictionsSummary = "部分山区路况复杂，冬季防滑链与四驱必需。",
            planSlugs = emptyList(),
            imageQuery = "Gergeti Trinity Church Kazbegi Georgia",
            referenceUrl = "https://zh.wikivoyage.org/wiki/Georgia_(country)",
        ),
        WorldCountry(
            iso2 = "IT",
            nameZh = "意大利",
            nameEn = "Italy",
            continent = "Europe",
            capitalZh = "罗马",
            capitalEn = "Rome",
            lat = 41.9028,
            lng = 12.4964,
            intro = "文艺复兴艺术殿堂、古罗马遗迹与多洛米蒂阿尔卑斯群峰的完美融合。",
            details = "世界遗产数量全球领先，铁路网串联罗马、佛罗伦萨、威尼斯与米兰。",
            score = ScoreBreakdown(9.5, 9.3, 9.9, 7.6, 9.6, 8.7),
            archetype = "风景与人文兼备",
            avgDailyBudgetRmb = 650.0,
            visaForChinaPassport = VisaInfo("贴纸签", "需申请申根签证并录入指纹。"),
            wuhanAccess = WuhanAccess(
                intro = "经北京、上海、广州或迪拜/多哈中转飞往罗马或米兰。",
                details = "提前2-3个月订票往返常见 4500-6800 元。",
                flightHours = "约13-17小时",
                roundTripRmbRange = listOf(4500.0, 7800.0),
                transferHubs = listOf("北京首都", "上海浦东", "迪拜"),
            ),
            seasons = CountrySeasons(
                bestSeason = "4-6月 / 9-10月",
                spring = IntroDetails("花期晴好", "托斯卡纳绿浪起伏。"),
                summer = IntroDetails("旺季酷热", "多洛米蒂徒步最佳，南部较晒。"),
                autumn = IntroDetails("黄金秋光", "美食节与葡萄酒季，舒适宜人。"),
                winter = IntroDetails("淡季逛馆", "博物馆排队短，阿尔卑斯可滑雪。"),
            ),
            simSummary = "欧洲通用 eSIM 约 60-110 元/15天。",
            foreignerRestrictionsSummary = "老城设 ZTL 限行区；热门景点需注意随身防盗。",
            planSlugs = emptyList(),
            imageQuery = "Rome Colosseum Italy",
            referenceUrl = "https://zh.wikivoyage.org/wiki/Italy",
        ),
    )

    val plans: List<TravelPlan> = listOf(
        TravelPlan(
            slug = "sample-wuhan-chuanxi",
            collection = "asia_wuhan",
            countryIso2 = "CN",
            countryNameZh = "中国",
            regionLabel = "川西环线（预览样本）",
            title = "川西雪山彩林轻越野 7-15 日",
            segmentLabel = "武汉高铁/直飞成都接驳自驾",
            intro = "当前为内置预览方案；同步 `data/plans/` 后将自动加载 45 套完整 15 天深度方案。",
            details = "串联四姑娘山、塔公草原、稻城亚丁或丹巴藏寨，示范逐时日程、4平台酒店价格曲线、1-4人点菜和自驾对比能力。",
            score = ScoreBreakdown(9.4, 9.8, 8.8, 9.1, 8.9, 8.4),
            archetype = "风景为主",
            isSelfDriveRecommended = true,
            currency = CurrencyInfo("CNY", "¥", 1.0),
            heroPhotos = listOf(
                PhotoRef("四姑娘山双桥沟", "Siguniang Mountain Shuangqiaogou Sichuan", "https://zh.wikivoyage.org/wiki/Sichuan")
            ),
            wuhanDeparture = WuhanDeparture(
                intro = "武汉直飞成都天府或动车直达成都东，再异地取车进山最省时。",
                details = "飞抵成都仅需2小时，比武汉直接开车节省约2天高速时间与油费。",
                options = listOf(
                    WuhanDepartureOption("飞机", "WUH → TFU/CTU", "国航/川航/东航", "约2小时", 980.0, "淡季往返低至700元"),
                    WuhanDepartureOption("高铁", "汉口/武汉 → 成都东", "G/D次动车", "约8小时", 760.0, "行李无忧、班次密集"),
                ),
            ),
            selfDriveGuide = SelfDriveGuide(
                intro = "成都机场/火车站异地租 SUV 是最佳选择，兼顾体力与风景。",
                details = "G318与省道铺装较好，但高海拔垭口易遇突发雨雪与落石。",
                hubCity = "成都",
                recommendedVehicle = "四驱紧凑型SUV",
                dailyRentalRmb = 280.0,
                estimatedFuelRmb = 1200.0,
                estimatedTollsRmb = 350.0,
                totalDrivingKm = 1850.0,
                roadConditions = "主干道柏油路面，部分垭口急弯多。",
                altitudeAndSafetyTips = "海拔最高 4400m+，初抵勿剧烈奔跑，备氧气与抗高反用品。",
                wuhanDirectDriveComparison = WuhanDirectDriveComparison(
                    totalKmFromWuhan = 2400.0,
                    highwayRoute = "G50沪渝高速 → G42沪蓉高速 → 成都",
                    extraDrivingDays = 3.0,
                    estimatedTollsRmb = 1150.0,
                    estimatedFuelRmb = 1800.0,
                    verdict = "从武汉直接开车来回多耗时约3天，综合成本高于飞/高铁到成都租车。",
                ),
            ),
            foreignerRestrictions = ForeignerRestrictions(
                intro = "中国公民凭身份证通行；外籍或港澳台同行需注意部分区域报备。",
                details = "高原沿线加油站需携带驾驶证与身份证实名登记。",
                visaPolicy = "国内免签",
                drivingLicensePolicy = "持中国大陆 C1/C2 驾照即可。",
                paymentAndCash = "微信/支付宝全覆盖，备 300-500 元零钱防山区信号弱。",
                localAppBarriers = "高德地图提前下载四川省离线地图。",
                permitsAndSafetyTips = listOf("携带厚羽绒与冲锋衣", "关注折多山实时路况与交通管制"),
            ),
            simOptions = listOf(
                SimOption("自带", "中国电信/移动", 0.0, "原号流量漫游", 15, 1, true, "山区优先电信/移动信号。", "联通在部分偏远沟谷信号较弱。", "https://10000.cn"),
            ),
            seasons = PlanSeasons(
                bestSeason = "9月底-11月初",
                intro = "四季各具韵味，秋季彩林与雪山同框最具震撼力。",
                spring = SeasonDetail("高山杜鹃", "早晚仍冷，偶有春雪。", "-2~16°C", "中", "平季", "梨花与雪峰"),
                summer = SeasonDetail("绿野避暑", "偶发阵雨需防塌方。", "8~24°C", "高", "旺季", "塔公草原野花"),
                autumn = SeasonDetail("金秋巅峰", "能见度极高。", "-1~18°C", "极高", "峰值", "新都桥彩林"),
                winter = SeasonDetail("冰雪秘境", "注意暗冰与防滑链。", "-10~10°C", "低", "淡季", "日照金山"),
            ),
            stayZones = mapOf(
                "chengdu" to StayZone(
                    id = "chengdu", cityZh = "成都", cityLocal = "Chengdu", areaName = "春熙路/太古里周边",
                    intro = "交通与美食枢纽，适合进山前整备。", details = "地铁2/3号线直达，次日接送取车顺畅。",
                    hotels = listOf(
                        HotelOption(
                            id = "cd-1", name = "春熙里精选设计师民宿", localName = "Chunxi Design Stay",
                            roomType = "独立双人间", minPriceRmb = 188.0, maxPriceRmb = 288.0,
                            isOverBudgetFallback = false, rating = 4.7, reviewCount = 860,
                            intro = "近地铁口、隔音良好，性价比出色。", details = "含自助洗衣与行李寄存。",
                            lat = 30.6562, lng = 104.0806,
                            googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=30.6562,104.0806",
                            photos = listOf(PhotoRef("成都春熙路夜景", "Chunxi Road Chengdu", "")),
                            priceTrends12M = PriceTrends12M(
                                sourceNote = "样本趋势参考（RMB/晚）",
                                trip = listOf(190.0, 220.0, 200.0, 210.0, 260.0, 210.0, 250.0, 270.0, 230.0, 290.0, 200.0, 195.0),
                                ctrip = listOf(188.0, 215.0, 198.0, 205.0, 255.0, 208.0, 245.0, 265.0, 228.0, 285.0, 196.0, 192.0),
                                fliggy = listOf(185.0, 212.0, 195.0, 200.0, 248.0, 202.0, 240.0, 260.0, 222.0, 280.0, 190.0, 188.0),
                                agoda = listOf(205.0, 232.0, 210.0, 220.0, 275.0, 222.0, 262.0, 282.0, 240.0, 305.0, 212.0, 206.0),
                            ),
                            bookingLinks = BookingLinks(
                                trip = "https://www.trip.com", ctrip = "https://hotels.ctrip.com",
                                fliggy = "https://www.fliggy.com", agoda = "https://www.agoda.com",
                            ),
                        )
                    ),
                )
            ),
            restaurants = mapOf(
                "cd-noodle" to Restaurant(
                    id = "cd-noodle", name = "老街红油担担面馆", localName = "Old Street Dandan Noodles",
                    cityZh = "成都", mealTypes = listOf("breakfast", "lunch", "dinner"),
                    avgPriceRmb = 28.0, cuisineType = "川味小吃",
                    intro = "本地人排队的麻香担担面与红糖糍粑。", details = "可要求微辣或免辣，出餐极快。",
                    googleRating = 4.6, googleReviewCount = 412,
                    googleReviewExcerpt = "麻辣鲜香，价格实在，红油抄手皮薄馅足。",
                    reviewSources = listOf("Google Maps", "大众点评"),
                    lat = 30.659, lng = 104.072,
                    googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=30.659,104.072",
                    photos = listOf(PhotoRef("成都担担面", "Dandan noodles Sichuan", "")),
                    orderingPlans = mapOf(
                        "1" to OrderPlan(listOf(OrderDish("担担面", "Dandan Noodles", "小碗", 14.0), OrderDish("红油抄手", "Chili Wontons", "1份", 16.0)), 30.0, 30.0, "可点半份组合。"),
                        "2" to OrderPlan(listOf(OrderDish("担担面", "Dandan Noodles", "2碗", 28.0), OrderDish("凉粉", "Liangfen", "1份", 12.0), OrderDish("红糖冰粉", "Ice Jelly", "2碗", 18.0)), 58.0, 29.0, "冰粉解辣。"),
                        "3" to OrderPlan(listOf(OrderDish("担担面+抄手", "Combo", "3份", 72.0), OrderDish("夫妻肺片", "Spicy Beef", "1例", 28.0)), 100.0, 33.3, "拌菜先上。"),
                        "4" to OrderPlan(listOf(OrderDish("特色面食组合", "Noodle Set", "4份", 84.0), OrderDish("凉拌双拼", "Cold Platter", "1大份", 38.0), OrderDish("甜品冰粉", "Ice Jelly", "4碗", 32.0)), 154.0, 38.5, "可加点豆奶解辣。"),
                    ),
                )
            ),
            days = (1..7).map { d ->
                DayPlan(
                    dayNumber = d, tier = "core",
                    title = if (d == 1) "武汉抵达成都 · 整备与夜游" else "川西高原核心游览 Day $d",
                    cityZh = if (d == 1) "成都" else "四姑娘山/康定",
                    intro = "预览示例日程第 $d 天，完整 15 天数据请在同步离线包后体验或用 Gemini 实时生成。",
                    details = "包含逐时景点安排、交通接驳指引与 Google Maps 一键导航演示。",
                    stayZoneId = "chengdu", nightStayIntro = "入住交通便利的精选高分区域。",
                    meals = DayMeals(listOf("cd-noodle"), listOf("cd-noodle"), listOf("cd-noodle")),
                    dailyBaseTransportRmb = 40.0, dailyTicketsRmb = 80.0,
                    hourlyBlocks = listOf(
                        HourlyBlock(
                            timeRange = "08:30-10:30", type = "transit",
                            title = "出发与轨道交通接驳", localName = "Airport/Rail Transit",
                            intro = "示范 transitGuide 交通指引卡片。", details = "点击下方地标/导航按钮可调起 Google Maps。",
                            lat = 30.6562, lng = 104.0806, estimatedCostRmb = 15.0, costNote = "地铁/机场线",
                            googleMapsPlaceUrl = "https://www.google.com/maps/search/?api=1&query=30.6562,104.0806",
                            googleMapsDirUrl = "https://www.google.com/maps/dir/?api=1&destination=30.6562,104.0806",
                            photos = listOf(PhotoRef("成都地铁", "Chengdu Metro", "")),
                            transitGuide = TransitGuide(
                                intro = "地铁18号线快车直达市区。", details = "班次约15分钟一班，支持微信/支付宝乘车码。",
                                mode = "地铁", lineName = "18号线快车", ticketingMethod = "扫码乘车/自助机",
                                timetable = "06:00-23:30", fareLocal = "¥10", fareRmb = 10.0,
                                boardingSpotFinder = "航站楼GTC负一层地铁入口B口",
                                referenceUrl = "https://www.chengdurail.com",
                            ),
                        ),
                        HourlyBlock(
                            timeRange = "11:00-14:00", type = "attraction",
                            title = "核心观景与摄影体验", localName = "Scenic Highlight",
                            intro = "高原湖光与藏寨人文兼备。", details = "注意防晒与缓行补水。",
                            lat = 31.1066, lng = 102.8364, estimatedCostRmb = 80.0, costNote = "观光车+门票",
                            googleMapsPlaceUrl = "https://www.google.com/maps/search/?api=1&query=31.1066,102.8364",
                            googleMapsDirUrl = "https://www.google.com/maps/dir/?api=1&destination=31.1066,102.8364",
                            photos = listOf(PhotoRef("四姑娘山", "Mount Siguniang Sichuan", "")),
                        ),
                    ),
                )
            },
            costSummary = CostSummary(
                wuhanRoundTripRmb = 980.0, visaRmb = 0.0, simRmb = 0.0,
                contingencyPerDayRmb = 60.0, note = "样本估算含武汉往返成都大交通及高原应急备用金。",
            ),
        )
    )
}
