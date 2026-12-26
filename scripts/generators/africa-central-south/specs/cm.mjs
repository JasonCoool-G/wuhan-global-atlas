import { dep, sim, season, hotel, zone, rest, tg, blk, day, toMap } from "../helpers.mjs";

export const cmSpec = {
  slug: "cm-yaounde-kribi-mountcameroon-waza",
  collection: "budget_paradise",
  countryIso2: "CM",
  countryNameZh: "喀麦隆",
  regionLabel: "喀麦隆微缩非洲·克里比入海瀑布与西非最高火山",
  title: "喀麦隆15日微缩非洲全览：雅温得梅福猿林→克里比洛贝入海瀑布与俾格米独木舟→西部丰班苏丹王宫→林贝黑滩与4040米火山",
  segmentLabel: "7日杜阿拉-雅温得-梅福灵长类-克里比洛贝瀑布精华 / 15日含西部丰班苏丹王宫+巴富萨姆酋长国+林贝黑滩与喀麦隆火山评估线",
  intro: "名副其实的“微缩非洲（Africa in Miniature）”！在几内亚湾罕见的克里比白沙滩见证洛贝瀑布直接飞坠入大西洋的奇观，划独木舟深入热带雨林拜访巴卡俾格米村，再北上西部法语高原探秘拥有六百年历史的丰班苏丹王宫与巴米累克神秘酋长国！",
  details: "喀麦隆一国囊括热带雨林、大西洋海滩、西非第一高峰喀麦隆活火山（4040m）与两百多个民族的古老酋长文化！**本方案严格遵循分区安全原则**：核心7日纵贯治安平稳的法语区主干（杜阿拉/雅温得—梅福黑猩猩大猩猩森林救护区—克里比白沙滩、洛贝入海瀑布与洛贝河独木舟）；延长8日深耕文化底蕴冠绝中非的西部法语高原（丰班巴蒙苏丹王国、巴富萨姆与巴富特传统酋长国），并结合实时安全核查衔接西南沿海林贝火山黑沙滩与布埃亚喀麦隆活火山（严格避开极北省博科圣地边境与西北/西南内陆动荡带）。消费亲民，一顿鲜烤克里比大海鱼不到50元！",
  score: {
    overall: 8.6,
    scenery: 9.0,
    culture: 9.1,
    value: 8.8,
    food: 8.7,
    transitEase: 6.5,
  },
  archetype: "人文与风景兼备" === "风景与人文兼备" ? "风景与人文兼备" : "风景与人文兼备",
  isSelfDriveRecommended: false,
  peakMonths: [11, 12, 1, 2],
  lowMonths: [7, 8, 9],
  currency: { code: "XAF", symbol: "FCFA", rmbRate: 0.0119 },
  heroPhotos: [
    { title: "克里比洛贝瀑布直接坠入大西洋白沙滩奇观", searchQuery: "Chutes de la Lobé Kribi waterfall ocean Cameroon" },
    { title: "丰班巴蒙苏丹古王宫与百年黄铜工艺街", searchQuery: "Foumban Royal Palace Bamoun Sultanate Cameroon" },
    { title: "林贝火山黑沙滩与大西洋云雾中的喀麦隆火山", searchQuery: "Mount Cameroon Limbe black sand beach" },
    { title: "梅福原始热带雨林获救黑猩猩与低地大猩猩", searchQuery: "Mefou Primate Sanctuary gorilla chimpanzee Cameroon" },
  ],
  wuhanDeparture: {
    intro: "武汉无直飞，最免签省心的是经亚的斯亚贝巴（ADD）转埃塞俄比亚航空直抵经济中心杜阿拉（DLA）或首都雅温得（NSI），亦可经伊斯坦布尔（IST）或巴黎（CDG）转机！",
    details: "建议买【杜阿拉DLA进、雅温得NSI出】（或杜阿拉往返）联程票，埃塞航空经亚的斯亚贝巴直达杜阿拉与雅温得免第三方过境签且含两件23kg托运行李，淡季往返约6,400-8,800元；土耳其航空经伊斯坦布尔同样便捷顺畅。",
    options: [
      dep(
        "埃塞航空亚的斯亚贝巴直飞杜阿拉/雅温得（免签首选）",
        "武汉 WUH → 广州 CAN / 成都 TFU → 亚的斯亚贝巴 ADD → 杜阿拉 DLA / 雅温得 NSI",
        "埃塞俄比亚航空（ET）联程",
        "总耗时约18-24小时（含中转3-5小时）",
        6800,
        "无需欧洲申根过境签，可灵活选DLA进NSI出少走回头路，落地口岸凭e-Visa预批准完成生物录指纹贴签。"
      ),
      dep(
        "土耳其航空经伊斯坦布尔联程（舱位与转机体验优）",
        "武汉 WUH → 广州/上海/北京 → 伊斯坦布尔 IST → 杜阿拉 DLA / 雅温得 NSI",
        "土耳其航空（TK）联程",
        "总耗时约19-25小时",
        7400,
        "伊斯坦布尔机场免过境签且中转设施顶级，常有特价连接中非各国。"
      ),
      dep(
        "法航巴黎直飞杜阿拉/雅温得（已有申根签备选）",
        "武汉 WUH → 北京/上海/香港 → 巴黎 CDG → 杜阿拉 DLA / 雅温得 NSI",
        "法国航空（AF）联程",
        "总耗时约20-26小时",
        8200,
        "航班频密稳定，但中国护照经巴黎戴高乐转机需提前确认机场过境政策与航站楼衔接。"
      ),
    ],
  },
  foreignerRestrictions: {
    intro: "赴喀麦隆须提前在官方 **evisacam.cm** 平台在线申办电子旅游签（缴费预批后按指引于使馆或抵达机场录指纹贴签），并**强制查验国际黄热病疫苗证书（小黄本）**！**安全分区红线**：严禁前往极北省（瓦扎公园/乍得湖周边博科圣地风险区）及西北/西南英语区内陆冲突乡道，仅畅游治安平稳的南部沿海、雅温得、克里比与西部法语高原（林贝/布埃亚行前须再复核最新领事安全通报）！",
    details: "喀麦隆为法英双语国家（占主体的中/南/西/沿海地区通行法语，林贝/布埃亚通行英语），提前下载 **Google Translate 法语离线包** 如虎添翼！全境属热带恶性疟疾高发区，务必咨询医生备防疟预防药并每晚挂蚊帐喷30%+DEET驱蚊液。",
    visaPolicy: "中国普通护照须登录喀麦隆官方电子签证系统（evisacam.cm）在线填写行程、上传护照、酒店确认单、往返机票、资金证明与**黄热病小黄本扫描件**并在线缴纳签证费（常规短游约100,000 XAF即约1,190元），获发带二维码的在线预批准函（Online Travel Authorization）后，再按驻华使馆或机场口岸最新规程完成生物识别贴签入境（审理预留2-3周，行前必查使馆最新贴签要求！）。**切记携带纸质国际黄热病疫苗小黄本原件，缺本拒入！**",
    drivingLicensePolicy: "本方案强烈不推荐普通游客自驾（`isSelfDriveRecommended: false`）：喀麦隆路警关卡极多、城际路况复杂且杜阿拉/雅温得拥堵混乱。利用口碑极佳的VIP空调城际大巴（如 **Finexs Voyages / Touristique Express / Général Express**）与本地持证双语向导包车，安全省心又便宜！",
    paymentAndCash: "中非法郎（XAF，与欧元固定汇率挂钩 1 EUR ≈ 655.96 XAF）为绝对现金主导！除首都和杜阿拉大型国际酒店外，餐厅、大巴站、手工艺市集与克里比渔滩95%仅收中非法郎现钞！建议携带**欧元现钞（最保值易换！）**或使用Société Générale、UBA、Ecobank、Afriland First Bank银行ATM取现（优先带Visa卡，接受度远高于Mastercard）。",
    localAppBarriers: "杜阿拉与雅温得市区强烈推荐使用安全一口价本地网约车软件 **Yango**（避免路边拦黄色合乘出租扯皮，极便宜安全！）；城际大巴选 **Finexs Voyages**（杜阿拉↔雅温得/克里比）或 **Général Express**（赴西部巴富萨姆），提前1天或当日早上到其专属发车站购VIP空调对号座；离线地图必备 **Maps.me / Organic Maps**。",
    permitsAndSafetyTips: [
      "【分区安全绝对红线】严禁踏入极北省边境（博科圣地与绑架高风险，故本线不赴北部瓦扎公园而深耕安全的西部苏丹王国与南部雨林海滩！）；西北/西南英语区近年偶有分离主义冲突与周一“鬼城日（Ghost Town Monday）”罢工，前往西南海滨林贝与布埃亚前必须复核驻喀麦隆使馆最新安全提醒且严格避开周一出行，若遇局势收紧立即将D12-13无缝切换为雅温得周边埃博加雨林或延长克里比慢度假！",
      "【强制黄热病小黄本与防疟】无打满10天的国际黄热病疫苗本将无法登机或入境；全境热带低地高发恶性疟疾，必喷DEET驱蚊液并遵医嘱服防疟药。",
      "【护照随身核验与防拍照禁令】喀麦隆公路与城内警查极频，务必随身带护照原件或经警局认证的清晰护照+签证复印件备查；严禁拍摄总统府、军警检查站、政府部委与制服士兵！",
      "【克里比海滩与雅温得防扒】克里比海滩轻松友好，但杜阿拉与雅温得闹市收好手机背包不露富，入夜一律乘Yango点对点出行不走暗街。",
      "【饮水与肠胃防护】严禁饮用自来水与路边不洁冰块，全程认准当地国民密封矿泉水（Supermont / Tangui，约5元大瓶）。",
    ],
  },
  simOptions: [
    sim(
      "杜阿拉/雅温得机场到达厅与市区营业厅（覆盖最稳第一）",
      "MTN Cameroon",
      55,
      "30天 / 12GB-15GB 4G高速流量 + 本地语音（支持MoMo）",
      30,
      2,
      true,
      "喀麦隆综合覆盖率与4G信号第一巨头，雅温得、克里比海滩、巴富萨姆与林贝一路稳健通网！",
      "落地DLA/NSI机场或市区醒目黄色MTN门店持护照原件拍照实名登记激活（约10分钟），花4,500 XAF（约55元）开通月度大流量包超耐用，且支持开通MTN Mobile Money方便买大巴票！",
      "https://www.mtn.cm/"
    ),
    sim(
      "法语区并驾齐驱龙头备选（西部高原信号强）",
      "Orange Cameroun",
      55,
      "30天 / 15GB 4G数据套餐",
      30,
      2,
      true,
      "橙色Orange在首都雅温得、克里比与西部丰班巴富萨姆法语区网速极快，Orange Money普及率极高。",
      "同样持护照实名登记现场激活；强烈建议结伴出行一人办MTN、一人办Orange实现全境无死角信号！",
      "https://www.orange.cm/"
    ),
    sim(
      "国营通信商4G高性价比流量卡（Blue）",
      "Camtel (Blue)",
      45,
      "30天 / 15GB-20GB Blue 大流量包",
      30,
      3,
      true,
      "喀麦隆国有电信推出的Blue 4G品牌，单位流量价格冠绝全国，大城市刷视频传照片飞快。",
      "偏远雨林与乡村覆盖弱于MTN/Orange，适合主要城市与酒店备用高速热点。",
      "https://www.camtel.cm/"
    ),
    sim(
      "国际数字eSIM与国内漫游备份（免换卡收短信）",
      "Airalo / Nomad 喀麦隆eSIM 或 Nexttel / 中国移动漫游包",
      165,
      "15天 / 3GB-5GB 漫游流量（接MTN/Orange网络）",
      15,
      1,
      false,
      "飞机落地瞬间连网呼叫Yango安全接机，同时主卡保留国内号接收银行验证与航班消息。",
      "机场换完本地55元MTN/Orange实体卡后，可将主力数据切至本地卡立省三分之二话费。",
      "https://www.airalo.com/cameroon-esim"
    ),
  ],
  seasons: {
    bestSeason: "11月下旬–次年2月底（大旱季：少雨晴朗、克里比碧海蓝天、攀喀麦隆火山与游西部高原最佳！）",
    intro: "喀麦隆临近赤道且拥有非洲降雨量最高的西南火山迎风坡（德本查地区年降雨逾万毫米！），选对**11-2月干爽旱季**直接决定你是沐浴阳光逛瀑布王宫还是天天困在倾盆热带暴雨中！",
    spring: season(
      "（3-5月小雨季）阵雨渐增但万物青翠如画，芒果牛油果大丰收！",
      "3-4月尚有大段明媚晴空，克里比海滩温热、西部高原清凉宜人，5月起阵雨频密起来，游客稀少物价亲民。",
      "22-32°C（西部高原16-26°C）",
      "中低（错峰清静）",
      "中等偏低（0.88x-0.98x）",
      "满街极甜热带芒果与红毛丹、水量充沛的洛贝入海瀑布、舒爽西部草地高原。"
    ),
    summer: season(
      "（6-8月重雨季）西南林贝与杜阿拉暴雨倾盆！不推荐登山与海滨游。",
      "几内亚湾西南季风带来连续暴雨，喀麦隆火山滑湿云封、克里比风浪大且疟蚊高发；唯独雅温得与内陆相对缓和，酒店处于全年冰点价。",
      "21-29°C（极潮湿）",
      "低（雨季淡季）",
      "全年最低（0.76x-0.86x）",
      "全年最低宿费、磅礴奔涌的雨季洛贝大瀑布（须备全套防雨装）。"
    ),
    autumn: season(
      "（9-11月雨季尾转旱）9-10月仍多暴雨，11月中旬起骤然天晴迎来黄金序幕！",
      "11月下旬晴空回归、瀑布水量依然丰沛而草木青翠、尚未进入圣诞旺季人潮，是抢先锁定高颜值与性价比的绝佳窗口！",
      "21-31°C",
      "低转中（11月底升温）",
      "温和均衡（0.92x-1.08x）",
      "11月底放晴后的克里比清澈蓝海、丰班古王宫金光、干爽重启的火山步道。"
    ),
    winter: season(
      "（12-2月大旱季巅峰）全境最晴朗少雨黄金季！克里比度假、梅福探猿与登顶喀麦隆火山满分窗口！",
      "蓝天明媚、蚊虫减少、西部高地白昼25°C夜间14°C清爽宜人！克里比海滩海水清澈平静，更是每年挑战4040米喀麦隆火山（含传奇火山马拉松季）的绝对黄金期！",
      "22-33°C（西部高地14-26°C）",
      "高（圣诞新年海滨旺季）",
      "全年最高（1.15x-1.32x）",
      "晴空克里比洛贝入海瀑布彩虹、干爽登喀麦隆火山、最佳西部苏丹王宫与酋长国巡礼。"
    ),
  },
  stayZones: toMap([
    zone(
      "cm-yaounde-douala",
      "雅温得·杜阿拉",
      "Yaoundé / Douala",
      "雅温得巴斯托斯使馆绿区与杜阿拉博纳普里索安全商圈（Bastos / Bonapriso）",
      "七丘之城首都雅温得绿树凉爽，邻近梅福原始猿林救护地；海港经济心脏杜阿拉直连国际航班与南赴克里比高速！",
      "杜阿拉选治安最优、树荫清雅的Bonapriso/Akwa区，雅温得必住使馆云集、高分餐厅遍地的Bastos绿坡区，安保严密且叫Yango极便捷。",
      [
        hotel("cm-h-yd-1", "雅温得希尔顿七丘地标酒店", "Hilton Yaoundé", "独立双人间", 1250, 1950, 4.4, 2450, 3.8615, 11.5162, "俯瞰雅温得市中心五月二十日大道的国家级老牌五星地标，安保与泳池配套一流。", "国际会议与高品质落脚备选。", { fallback: true, fallbackNote: "首都五星商务地标远超300元档，列为高品质备选；巴斯托斯使馆区与杜阿拉有众多两百元高分精品旅舍。" }),
        hotel("cm-h-yd-2", "雅温得巴斯托斯树荫精品客栈", "Residence La Falaise / Bastos Garden Guesthouse", "独立双人间", 245, 360, 4.5, 580, 3.8925, 11.5125, "坐落全雅温得最安全优雅的巴斯托斯使馆区！步行即达高分法非小馆与超市，配不断电发电机与洁净空调大房。", "前台热情熟悉梅福猿林拼车包车，性价比完胜商务酒店。"),
        hotel("cm-h-yd-3", "雅温得修道院山顶和平旅舍", "Monastère des Bénédictins du Mont Fébé (Guest Wing)", "独立双人间", 175, 275, 4.7, 620, 3.9045, 11.4955, "藏在海拔千米费贝山顶绿荫里的百年本笃会修道院客房与传奇中非艺术博物馆！推窗俯瞰整座七丘之城日落，清幽安全到极致！", "预算党在雅温得的传奇私藏秘境，院内手工陶器与百件古代部落木雕堪比国家级展馆！"),
        hotel("cm-h-yd-4", "杜阿拉博纳普里索花苑客栈", "Hôtel Résidence La Falaise Bonapriso (Budget) / Casa Douala", "独立双人间", 235, 345, 4.4, 490, 4.0285, 9.6985, "距杜阿拉国际机场仅10分钟车程的树荫安全住宅区！洁净空调房与免费Wi-Fi，落地当晚彻底免去拥堵焦躁。", "出门步行可达高分面包坊与Finexs大巴发车区，安全系数全杜阿拉最高。"),
        hotel("cm-h-yd-5", "杜阿拉阿克瓦旅人经济客栈", "Hôtel Lumière Akwa / Douala Design Guestroom", "独立双人间", 195, 295, 4.3, 410, 4.0485, 9.6995, "紧邻杜阿拉商业核心与大教堂的平价整洁酒店，24小时门禁与强劲空调，方便次日一早乘空调车直奔克里比白沙滩。", "附近满是现烤牛肉串Soya摊与平价法式面包店。"),
      ]
    ),
    zone(
      "cm-kribi",
      "克里比海滩",
      "Kribi",
      "大西洋椰林细白沙滩与洛贝入海瀑布湾（Plage de Tara / Grand Batanga / Lobé）",
      "喀麦隆最治愈的“非洲里维埃拉”！细软金白沙滩、满岸现烤大西洋鲜海鱼大虾，距全球罕见直接坠入大西洋的洛贝瀑布仅7公里！",
      "克里比远离大城喧嚣、民风淳朴欢脱，住在南侧安静的塔拉海滩（Tara Plage）或巴坦加海滩椰林木屋（180-298元），推门踩细沙看渔民独木舟归航，性价比逆天！",
      [
        hotel("cm-h-krb-1", "克里比伊隆巴海崖精品度假村", "Hôtel Ilomba Kribi", "独立双人间", 680, 1020, 4.5, 860, 2.8985, 9.8985, "紧邻洛贝入海瀑布北侧无边椰林细白滩的老牌法式热带花园度假村，泳池直连碧浪！", "克里比最具口碑的度假风范标杆。", { fallback: true, fallbackNote: "一线海崖法式度假村高于300元档，列为升级备选；同片金白海滩有多家两百元高分椰林木屋。" }),
        hotel("cm-h-krb-2", "塔拉白滩椰林平价海景木屋", "Tara Plage Bungalows Kribi", "特色民宿", 215, 298, 4.6, 540, 2.9125, 9.9012, "克里比口碑极佳的一线白沙滩法式家庭经营椰屋！推窗就是满滩椰树与温柔海浪，自家海鲜烤鱼厨艺全滩前三！", "安全宁静，距克里比灯塔与洛贝入海瀑布骑摩的或包车仅10分钟。"),
        hotel("cm-h-krb-3", "洛贝瀑布海湾生态木屋", "Les Gîtes de Kribi / Lobé Beach Eco Cabins", "特色民宿", 185, 290, 4.5, 410, 2.8855, 9.8995, "距洛贝大瀑布轰鸣入海口步行仅10分钟的质朴热带绿荫木屋！伴着海浪与瀑布双重水声安眠，清晨独享空无一人的入海奇瀑！", "老板熟识靠谱的洛贝河上游独木舟船夫，带你静静探访雨林深处的巴卡俾格米村落。"),
        hotel("cm-h-krb-4", "巴坦加白沙静谧海滨旅社", "Hôtel du Phare / Résidence Jully Kribi", "独立双人间", 225, 330, 4.4, 480, 2.9365, 9.9085, "靠近克里比百年德式红白灯塔与热闹渔港烤鱼街的整洁空调双人间，步行5分钟逛鲜鱼市集大快朵颐！", "停车与交通极便利，兼顾看海与吃货效率。"),
        hotel("cm-h-krb-5", "克里比棕榈院落背包客客舍", "Auberge Les Palmiers Kribi", "高分青旅床位", 125, 235, 4.4, 310, 2.9325, 9.9105, "热带果树环抱的超高性价比家庭小院，提供干净带蚊帐床位与平价双人风扇/空调房，极受环球背包客喜爱。", "院内可免费寄存装备并预约平价海上渔船体验。"),
      ]
    ),
    zone(
      "cm-west-foumban",
      "西部高原·丰班与巴富萨姆",
      "Foumban / Bafoussam / Dschang",
      "六百年巴蒙苏丹王国古都与巴米累克草地高原酋长国（Foumban / Bafoussam / Bandjoun）",
      "全喀麦隆文化浓度最高、气候最凉爽宜人的法语高原！漫步六百年丰班苏丹王宫与百米黄铜铸造艺术长街，走进雕梁画栋的班琼古老草地酋长国大殿！",
      "西部省海拔1100-1600米，终年22-26°C清爽似云南、绿丘如画且治安极其平和友好！住进丰班百年手工艺风情客栈或昌市（Dschang）湖畔文明博物馆旁客舍（155-285元），深度沉浸西非最璀璨的皇室工艺与酋长文化！",
      [
        hotel("cm-h-wst-1", "巴富萨姆阿拉马纳高原精品酒店", "Hôtel Altitel / Zingana Bafoussam", "独立双人间", 580, 880, 4.4, 620, 5.4765, 10.4185, "西部首府巴富萨姆硬件最稳健的现代花园酒店，配泳池与地道法非融合餐厅。", "方便辐射班琼酋长国与巴纳山谷。", { fallback: true, fallbackNote: "省府高星花园酒店高于300元档，列为舒适备选；丰班与昌市有众多高性价比特色人文客栈。" }),
        hotel("cm-h-wst-2", "丰班苏丹古都工匠花园客栈", "Hôtel Baba / Palais Foumban Guesthouse", "独立双人间", 165, 275, 4.5, 410, 5.7265, 10.9012, "步行8分钟直抵宏伟巴蒙苏丹古王宫与百年工匠大街（Rue des Artisans）！院落绿荫清爽、充满浓厚非洲伊斯兰王国古韵。", "清晨听悠扬古街风声醒来，老板热心引荐世代相传的失蜡法黄铜铸造大师工坊！"),
        hotel("cm-h-wst-3", "昌市高原湖畔气候中心客栈", "Centre Climatique de Dschang (Historic Bungalows)", "特色民宿", 195, 295, 4.5, 580, 5.4445, 10.0565, "始建于1940年代的传奇法式高山避暑湖畔木屋群！海拔1400米清凉无蚊、绿草垂柳环绕着非洲顶级“文明博物馆（Musée des Civilisations）”！", "性价比感人且充满老电影复古优雅韵味，高原夜晚安宁到极致。"),
        hotel("cm-h-wst-4", "巴富萨姆班琼文化村平价旅馆", "Résidence Bandjoun / Talotel Bafoussam", "独立双人间", 185, 285, 4.4, 340, 5.3745, 10.4125, "紧靠著名的班琼传统酋长国（Chefferie de Bandjoun）与当代艺术中心的干净安全平价旅舍。", "交通顺畅直达Général Express空调大巴站，周边烤鱼与高原烧烤摊云集。"),
        hotel("cm-h-wst-5", "巴纳奇岩火山湖高原客栈", "Auberge de Bana / Manengouba Eco Camp", "特色民宿", 155, 265, 4.6, 290, 5.1465, 10.2785, "坐落西部壮丽双子火山口湖马嫩古巴山麓（海拔1900米）的质朴高原牧民石屋与生态营地！清晨推门即是翡翠双火山湖与漫山牧群！", "气候冷凉如欧洲阿尔卑斯，彻底颠覆你对中非闷热丛林的刻板印象！"),
      ]
    ),
    zone(
      "cm-limbe-buea",
      "林贝·布埃亚火山海岸",
      "Limbe / Buea (Mount Cameroon)",
      "大西洋火山熔岩黑沙滩与海拔4040米西非最高活火山门户（Limbe / Buea）",
      "坐拥全球罕见的火山熔岩细黑沙滩、非洲百年热带植物园与野生猩猩救护中心，抬头便是高耸入云的4040米西非第一高峰喀麦隆活火山（Fako）！",
      "林贝（Limbe）濒临几内亚湾，距杜阿拉仅75公里（约1.5小时平滑公路），海风习习且英语畅通！行前务必复核领事安全通报并避开周一出行；若遇临时安全收紧可随时原地切换回克里比南滩或雅温得周边生态林。",
      [
        hotel("cm-h-lim-1", "林贝海浪黑沙滩悬崖度假酒店", "Seme Beach Hotel Limbe", "独立双人间", 680, 1080, 4.4, 940, 4.0415, 9.1085, "独占喀麦隆最绝美火山黑沙滩与矿泉泳池的老牌海滨地标度假村，面朝赤道几内亚比奥科火山岛遥相呼应！", "夕阳下漆黑柔沙闪耀银光，极具魔幻冰岛热带混血质感。", { fallback: true, fallbackNote: "一线火山黑沙滩度假村高于300元档，列为品质备选；林贝港湾与布埃亚山麓有多家两百元高分旅舍。" }),
        hotel("cm-h-lim-2", "林贝植物园海湾精品客栈", "Fini Hotel Bobende / Limbe Botanic Garden Guesthouse", "独立双人间", 225, 335, 4.5, 490, 4.0125, 9.1985, "步行可达1892年百年林贝热带植物园、野生动物救助中心与热火朝天的唐海滩（Down Beach）烤鱼大排档！", "安保完善、房间洁净空调凉爽，轻松体验英语海滨风情。"),
        hotel("cm-h-lim-3", "布埃亚喀麦隆火山门户山麓旅舍", "Mountain Hotel Buea (Standard) / Mount Cameroon Eco Lodge", "特色民宿", 235, 345, 4.5, 580, 4.1565, 9.2315, "坐落海拔1000米喀麦隆活火山凉爽山腰的百年德式历史建筑群！直接对接官方Mount Cameroon Ecotourism登山向导与背夫团队！", "终年凉爽云雾缭绕，可远望火山熔岩旧道与绵延翠绿茶园。"),
        hotel("cm-h-lim-4", "维多利亚海风平价家庭客栈", "Victoria Guest House Limbe", "独立双人间", 175, 280, 4.4, 340, 4.0165, 9.2055, "林贝市中心闹中取静的实惠独立空调房，店主热情提供最新海岸路况与包车去杜阿拉的可靠联系。", "走路8分钟直抵大西洋海滩炭烤鲜鱼街，性价比满分。"),
        hotel("cm-h-lim-5", "德本查瀑布火山岩海岸客舍", "Bakingili / Mile 6 Beach Bungalows Limbe", "特色民宿", 195, 298, 4.5, 320, 4.0585, 9.0825, "紧邻1999年喀麦隆火山炽热熔岩直接奔流入大西洋凝固而成的奇特黑石海岸！傍晚看滚滚海浪撞击漆黑玄武岩熔岩柱，无比震撼！", "清静原始、夜晚海涛阵阵，地质控必打卡！"),
      ]
    ),
  ]),
  restaurants: toMap([
    // Yaoundé & Douala (8)
    rest("cm-r-yd-1", "Chez Wou / Le Biniou 雅温得巴斯托斯国菜恩多莱名店", "Chez Mekongo / Le Safoutier Yaoundé", "雅温得·杜阿拉", ["lunch", "dinner"], "正宗喀麦隆国菜与法非烧烤", 4.6, 1340, 3.8915, 11.5135, "雅温得巴斯托斯使馆区人气极旺的绿树花园烤肉馆！必尝喀麦隆第一国菜Ndolé（花生碎、鲜虾牛肉与甘苦叶慢炖）配软糯炸甜芭蕉与大块烤鱼！", "环境安全优雅、本地名流与外籍人士齐聚，人均只需55-80元吃出满满喀麦隆风味！", "Top Yaoundé garden spot for creamy peanut-and-bitterleaf ndolé, juicy grilled fish, and cold 33 Export beers.", [["喀麦隆国菜花生苦叶炖虾肉(Ndolé)", "Ndolé Royal aux Crevettes & Viande", "1份", 68], ["喀麦隆名菜总经理炸芭蕉炖鸡(Poulet DG)", "Poulet DG (Directeur Général)", "1份", 66], ["炭烤香草整条大西洋鲈鱼配木薯棒", "Poisson Braisé & Miondo", "1条", 62], ["喀麦隆国民33出口冰啤", "33 Export Beer 650ml", "1大瓶", 14]]),
    rest("cm-r-yd-2", "La Salsa / Mami Nyanga 雅温得巴斯托斯炭烤鱼吧", "Mami Nyanga Grill Bastos", "雅温得·杜阿拉", ["lunch", "dinner"], "地道明火炭烤鲜鱼与Soya肉串", 4.5, 980, 3.8935, 11.5112, "每到傍晚白烟袅袅香气飘出半公里的传奇露天炭烤鱼名店！现点鲜鱼刷上蒜姜胡椒绿酱明火慢烤，配手抓炸甜芭蕉与微酸木薯条Bobolo只要50元！", "再加一把15元撒满花生辣椒粉的炭烤Soya牛肉串，配冰镇Castel大瓶啤酒爽翻天！", "Smoky charcoal-grilled fish slathered in ginger-herb marinade with hot plantains and spicy soya skewers.", [["明火蒜姜绿酱炭烤整鱼(Poisson Braisé)", "Bar Braisé aux Épices Camerounaises", "1条", 56], ["炭火花生辣粉牛肉串(Soya)", "Brochettes de Soya au Piment", "1把", 24], ["金黄香甜油炸芭蕉片(Plantain Frit)", "Banane Plantain Frite", "1份", 14], ["卡斯特尔大瓶冰镇拉格", "Castel Beer 650ml", "1大瓶", 14]]),
    rest("cm-r-yd-3", "Boulangerie Acropole 雅温得老牌法式烘焙早午餐屋", "Boulangerie Acropole Yaoundé", "雅温得·杜阿拉", ["breakfast", "lunch"], "百年法式长棍、可颂与咸派", 4.5, 1520, 3.8685, 11.5175, "法语非洲的隐秘福利——雅温得满街媲美巴黎的现烤法棍、牛油可颂与热压三明治！清晨来一份刚出炉巧克力可颂配浓郁喀麦隆高山咖啡不到35元！", "空调洁净、适合出发去梅福猿林前买齐三明治路餐与冰果汁。", "Parisian-quality croissants, crusty baguettes, and strong Cameroonian espresso right in central Yaoundé.", [["现烤酥脆法式黄油牛角包", "Croissant au Beurre", "2个", 20], ["热烤鸡肉奶酪法棍三明治", "Baguette Poulet Fromage", "1份", 36], ["法式菠菜培根现烤咸派", "Quiche Lorraine Maison", "1块", 32], ["喀麦隆高地热拿铁", "Café Crème du Cameroun", "1杯", 16]]),
    rest("cm-r-yd-4", "Le Mont Fébé Monastery Café 费贝山顶修道院素雅餐吧", "Monastère du Mont Fébé Tea Room", "雅温得·杜阿拉", ["breakfast", "lunch"], "山顶修道院俯瞰全城轻食", 4.6, 460, 3.9045, 11.4955, "在雅温得最高山巅修道院绿树庭院俯瞰七座翠绿山丘！供应简单洁净的自制果酱面包、热带鲜果盘与山间清茶，宁静神圣。", "参观完修道院珍贵的古老部落雕塑博物馆在此歇脚发呆最惬意。", "Serene hilltop monastery terrace overlooking all seven hills of Yaoundé—fresh fruit, bread, and highland tea.", [["修道院手工果酱全麦吐司早茶", "Pain Maison & Confiture Tropicale", "1份", 32], ["新鲜木瓜芒果凤梨拼盘", "Assiette de Fruits Tropicaux", "1大盘", 22], ["现煎蘑菇草本蛋卷", "Omelette aux Herbes", "1份", 36], ["热姜茶或喀麦隆红茶", "Thé Chaud au Gingembre", "1杯", 12]]),
    rest("cm-r-yd-5", "Le Grilladin Bonapriso 杜阿拉使馆绿区法非烤肉馆", "Le Grilladin Bonapriso Douala", "雅温得·杜阿拉", ["lunch", "dinner"], "杜阿拉口碑第一炭烤海鲜与牛排", 4.5, 1680, 4.0275, 9.6992, "杜阿拉博纳普里索安全树荫区人气最高老店！大西洋烤大虾、香烤整鱼与喀麦隆招牌总经理鸡Poulet DG（炸芭蕉+嫩鸡+蔬菜浓汁一锅炖）香浓下饭！", "安全舒适、空调强劲，落地杜阿拉或返程前夕的头号稳妥大餐！", "Bonapriso's go-to grill for rich Poulet DG, smoky prawns, and crisp salads in a relaxed setting.", [["招牌总经理炸芭蕉蔬菜炖鸡(Poulet DG)", "Poulet DG Traditionnel", "1份", 68], ["蒜香柠檬烤杜阿拉大虾", "Gambas Grillées de Douala", "1份", 84], ["炭烤嫩牛排配黑椒酱薯条", "Entrecôte Grillée au Poivre", "1份", 76], ["冰镇33出口啤酒", "33 Export Cold", "1瓶", 14]]),
    rest("cm-r-yd-6", "Saga Africa Douala 杜阿拉传统国菜与大河鲜食堂", "Saga Africa Bonapriso / Akwa", "雅温得·杜阿拉", ["lunch", "dinner"], "高人气喀麦隆传统菜合集", 4.5, 1120, 4.0345, 9.6965, "集合喀麦隆十大地区传统名菜的明亮地道食府！从北部的炖羊到西部的黑酱Koki豇豆糕、南部的Ndolé与森林野菜炖Eru一站式尝遍！", "菜品干净明了配图易懂，人均只需55-75元即可开启味觉“微缩非洲”！", "Showcase of Cameroon's regional dishes—try smoky eru with water fufu, steamed koki beans, and creamy ndolé.", [["西南森林炖野菜配熏鱼牛肉(Eru)", "Eru & Water Fufu Traditionnel", "1份", 58], ["香蕉叶蒸豇豆棕榈糕(Koki)配甜芭蕉", "Koki de Haricots & Plantain", "1份", 38], ["喀麦隆传统花生酱炖牛肉(Mbongo)", "Mbongo Tchobi (Black Spice Fish Stew)", "1份", 64], ["冰爽自制洛神花姜汁饮(Foléré)", "Jus de Foléré (Hibiscus Ginger)", "1杯", 12]]),
    rest("cm-r-yd-7", "Beignets Haricots Bouillie 喀麦隆国民街头早餐老摊(BHB)", "Coin BHB Akwa / Bastos Morning Stall", "雅温得·杜阿拉", ["breakfast"], "喀麦隆灵魂国民三件套早餐", 4.6, 520, 4.0465, 9.7012, "喀麦隆人每天早晨最幸福的铁三角“BHB”：滚烫蓬松的法式炸面球（Beignets）+ 香浓五香炖红豆（Haricots）+ 微甜细腻玉米热粥（Bouillie）——满满一盘竟然只需12元！", "挑清晨人潮最旺现炸现卖的热摊，咬一口外酥内软的热面球蘸咸香红豆，绝妙味觉碰撞！", "Cameroon's beloved daily breakfast ritual: hot puffy beignets, spiced red beans, and sweet warm porridge for $1.50.", [["现炸热蓬松甜面球(Beignets)", "Beignets Soufflés Chauds", "6个", 8], ["喀麦隆五香洋葱炖红豆(Haricots)", "Haricots Sautés aux Épices", "1碗", 10], ["热滑微甜柠檬玉米米糊(Bouillie)", "Bouillie de Maïs Chaude", "1碗", 8], ["鲜烤热带焦糖花生包", "Cacahuètes Grillées", "1包", 8]]),
    rest("cm-r-yd-8", "Zéphyr Café Bakery 杜阿拉博纳普里索早午餐烘焙", "Zéphyr Café Bonapriso Douala", "雅温得·杜阿拉", ["breakfast", "lunch"], "现代时尚法式咖啡简餐", 4.5, 940, 4.0292, 9.6978, "树荫街角空调清凉的法式咖啡轻食馆，现做鸡肉牛油果卷、手冲喀麦隆单品咖啡与手工水果挞水准极高。", "落地或出发去机场前发消息歇脚的完美现代绿洲。", "Bright, air-conditioned Bonapriso café with crisp pastries, wraps, and great Cameroonian coffee.", [["烤鸡牛油果法式帕尼尼", "Panini Poulet Avocat", "1份", 48], ["火腿奶酪现煎蛋卷配法棍", "Omelette Jambon Fromage", "1份", 44], ["新鲜热带芒果水果挞", "Tartelette à la Mangue", "1块", 24], ["双份冰美式咖啡", "Café Glacé Double", "1杯", 18]]),

    // Kribi Beach & Lobé Falls (6)
    rest("cm-r-krb-1", "Plage des Pêcheurs Kribi 克里比渔民白滩碳烤大虾鲜鱼排档", "Marché aux Poissons & Grillades de Kribi", "克里比海滩", ["lunch", "dinner"], "一线白沙滩渔民直烤大西洋海鲜", 4.7, 1680, 2.9395, 9.9052, "来克里比灵魂头号必打卡！赤脚坐在白沙滩彩伞下，渔民刚从木船提上来鲜活乱跳的巨型大西洋海虾（Crevettes，喀麦隆国名Cameroon即源于葡语“大虾河”！）与整条红鲷当场木炭直烤，蘸蒜蓉姜椒青酱人均60-85元爽到尖叫！", "一定要点一盘“克里比烤大虾”，因为整个国家的名字就是葡萄牙航海家当年被这里遍地大虾震撼而取的！", "The very coast that gave Cameroon ('River of Prawns') its name—giant freshly caught prawns grilled over charcoal on the sand!", [["克里比“国名由来”炭烤大西洋巨虾", "Gambas Géantes Braisées de Kribi", "350g", 78], ["炭火蒜姜烤当日整条红鲷鱼", "Bar / Bossu Braisé Entier", "1条", 58], ["金黄油炸甜芭蕉与鲜木薯棒(Miondo)", "Plantains Frits & Miondo", "1份", 16], ["冰凉鲜剖大椰青或33冰啤", "Coco Frais / 33 Export", "1份", 14]]),
    rest("cm-r-krb-2", "Tara Plage Sunset Grill 塔拉白滩法非海景木屋餐馆", "Restaurant Tara Plage Kribi", "克里比海滩", ["breakfast", "lunch", "dinner"], "静谧椰林沙滩海鲜法非融合", 4.6, 780, 2.9125, 9.9012, "建于细软白沙与摇曳椰树间的浪漫木平台，海浪轻拍仅距餐桌几米！招牌香煎柠檬石斑鱼排、烤海虾意面与芒果可丽饼出品极稳且不宰客！", "夕阳下吹着几内亚湾微风品鲜鱼配冰饮，完全媲美东南亚高档海滩餐吧。", "Idyllic beachfront deck on Tara Plage serving tender grilled grouper, prawn pasta, and mango crêpes.", [["香煎大西洋石斑鱼柳配柠檬黄油", "Filet de Mérou Citron Beurre", "1份", 72], ["蒜香番茄海虾细意面", "Spaghetti aux Crevettes de Kribi", "1份", 68], ["清晨法式可颂水果拼盘早饭", "Petit-Déjeuner Tropical Plage", "1份", 42], ["焦糖芒果现烙法式可丽饼", "Crêpe Mangue Caramel", "1份", 26]]),
    rest("cm-r-krb-3", "Chutes de la Lobé Cliff Grill 洛贝入海大瀑布畔露天烤鱼棚", "Grillades des Chutes de la Lobé", "克里比海滩", ["lunch"], "世界奇观入海瀑布正对面炭烤", 4.6, 940, 2.8815, 9.8982, "就坐在洛贝大瀑布奔腾冲入蔚蓝大西洋白沙滩的岩石畔！听着滚滚瀑布轰鸣配大洋浪涛，吃刚炭烤出炉的大虾与炸甜芭蕉，视野独步全球！", "记得提前和热情摊主敲定清晰价格（通常整鱼约50元、大虾盘约75元），美味又绝景。", "Dine literally metres from the roaring Lobé Falls crashing directly into the Atlantic Ocean—grilled fish and cold drinks.", [["瀑布口炭烤大西洋鲜鱼配木薯棒", "Poisson Braisé des Chutes", "1条", 62], ["蒜蓉辣椒烤克里比海虾", "Brochettes de Crevettes Grillées", "1份", 74], ["热带鲜切凤梨木瓜拼盘", "Ananas & Papaye Fraîche", "1盘", 16], ["冰镇鲜榨洛神花汁或啤酒", "Jus de Foléré / Castel", "1杯", 14]]),
    rest("cm-r-krb-4", "Le Phare Kribi 百年德式红白灯塔海风餐吧", "Restaurant du Phare Kribi", "克里比海滩", ["breakfast", "lunch", "dinner"], "百年老灯塔旁海滨西非简餐", 4.4, 620, 2.9375, 9.9065, "紧靠1906年德国殖民时代留下的优雅红白灯塔与老教堂！午间海风穿堂而过，主打清爽金枪鱼沙拉、蒜蓉牛排与香酥鱿鱼圈。", "拍完灯塔落日步行1分钟坐下吹风吃饭极惬意。", "Historic seaside spot right by Kribi's 1906 lighthouse serving crisp calamari, tuna salads, and cold beer.", [["香酥油炸克里比鲜鱿鱼圈", "Calamars Frits à la Criée", "1份", 62], ["蒜蓉黑椒炭烤牛肉串配薯条", "Brochettes de Boeuf & Frites", "1份", 56], ["印度洋——大西洋鲜金枪鱼沙拉", "Salade Niçoise au Thon Frais", "1份", 48], ["冰镇鲜榨百香果汁", "Jus de Passion Frais", "1杯", 16]]),
    rest("cm-r-krb-5", "Chez Jojo Kribi 克里比镇老字号国菜Ndolé小馆", "Chez Jojo Centre Kribi", "克里比海滩", ["lunch", "dinner"], "海滨小镇平价正宗喀麦隆菜", 4.5, 420, 2.9345, 9.9112, "连吃两天炭烤海鲜想换换浓厚酱汁家常味？来镇上这家朴实干净老馆花45元吃一碗浓香粘稠的鲜虾Ndolé、黑汤鱼Mbongo Tchobi配嫩炸芭蕉！", "Mbongo Tchobi是用非洲特有烤焦香料熬出的深黑色鱼汤，微辛咸鲜惊艳味蕾！", "Beloved local Kribi canteen for authentic black-spice mbongo tchobi fish stew and shrimp ndolé.", [["喀麦隆南部特色黑香料鱼汤(Mbongo Tchobi)", "Mbongo Tchobi au Poisson Frais", "1份", 56], ["鲜虾花生苦叶国菜(Ndolé)", "Ndolé aux Crevettes de Kribi", "1份", 58], ["芭蕉叶蒸软糯嫩木薯棒(Bobolo)", "Bâtons de Manioc (Bobolo)", "2根", 10], ["冰镇百香果姜汁饮", "Jus de Gingembre Maison", "1杯", 12]]),
    rest("cm-r-krb-6", "Pâtisserie de la Plage 克里比晨光法式可颂早茶馆", "Boulangerie Patisserie Kribi Centre", "克里比海滩", ["breakfast", "lunch"], "海滨法式热面包早茶", 4.4, 380, 2.9355, 9.9102, "清晨06:30出炉滚烫香脆法棍与巧克力卷的海滩镇面包房，买两只热牛角包配本地热咖啡再赴洛贝河独木舟探雨林正合适！", "价格不到国内三分之一，热烘烘的香气超治愈。", "Warm French baguettes, pain au chocolat, and strong morning espresso in downtown Kribi.", [["热烤法式巧克力卷与可颂", "Pain au Chocolat & Croissant", "2个", 18], ["热煎蛋番茄法棍三明治", "Baguette Omelette Tomate", "1份", 28], ["新鲜芒果木瓜水果杯", "Salade de Fruits Frais", "1杯", 16], ["现煮黑咖啡", "Café Noir Expresso", "1杯", 12]]),

    // West Region: Foumban, Bafoussam & Dschang (6)
    rest("cm-r-wst-1", "Le Palais des Arts Foumban 丰班苏丹古都工匠街传统餐厅", "Restaurant Royal Foumban", "西部高原·丰班与巴富萨姆", ["lunch", "dinner"], "巴蒙古王国特色高原炖肉与玉米糊", 4.5, 460, 5.7275, 10.9025, "紧邻六百年宏伟丰班苏丹王宫与工匠长街！必尝巴米累克与巴蒙高原最骄傲的传统大菜：黑胡椒森林烤山羊、黄酱玉米糊Couscous与嫩绿秋葵炖鸡！", "高原气候凉爽、物价极度感人，一桌丰盛两人餐人均仅45-60元！", "Authentic Bamoun highland cuisine steps from Foumban Palace—fragrant peppered goat and golden corn couscous.", [["巴蒙高原黑胡椒慢炖嫩山羊", "Chèvre Braisée aux Épices Bamoun", "1份", 58], ["西部经典香蕉叶蒸豇豆糕(Koki)", "Koki Traditionnel & Plantain", "1份", 36], ["黄棕榈酱玉米糊配炖土鸡", "Poulet Sauce Jaune & Couscous Maïs", "1份", 56], ["高原鲜榨百香果洛神饮", "Jus Naturel de Foléré", "1杯", 12]]),
    rest("cm-r-wst-2", "Bafoussam Grill & Kondré 巴富萨姆高原传奇炖芭蕉山羊馆", "Chez Tante Marie Kondré Bafoussam", "西部高原·丰班与巴富萨姆", ["lunch", "dinner"], "西部第一名菜Kondré芭蕉炖肉", 4.6, 580, 5.4755, 10.4165, "来到喀麦隆西部巴米累克大本营绝不可错过当地节庆头牌名菜——**Kondré（用高原青芭蕉、带骨嫩山羊/牛肉与二十种野生香料慢火焖出金黄浓汁的一锅鲜）**！", "软糯香甜的青芭蕉吸饱浓醇肉汤，一口下去暖透凉爽高原胃！", "The ultimate West Region feast: rich spiced kondré (slow-braised goat with tender green plantains) in Bafoussam.", [["巴米累克节庆头牌青芭蕉香料焖羊肉(Kondré)", "Kondré de Chèvre aux Épices de l'Ouest", "1大碗", 62], ["炭火烤高原牛肉串配辣花生粉", "Soya de Bafoussam", "1把", 24], ["喀麦隆总经理炒芭蕉鸡(Poulet DG)", "Poulet DG de l'Ouest", "1份", 60], ["冰镇33出口啤酒", "33 Export 650ml", "1大瓶", 14]]),
    rest("cm-r-wst-3", "Centre Climatique Lakeside 昌市高原碧湖复古法式餐厅", "Restaurant du Centre Climatique Dschang", "西部高原·丰班与巴富萨姆", ["breakfast", "lunch", "dinner"], "1940年代高山湖景复古法餐", 4.5, 620, 5.4445, 10.0565, "俯瞰海拔1400米清澈碧湖与文明博物馆的法式避暑山庄大露台！主打嫩煎高原牛排、蒜蓉烤鸡与现烤法式焦糖布丁，凉风习习无比惬意！", "人均约60-80元享百年老殖民避暑胜地的优雅慢食。", "Retro 1940s lakeside pavilion in cool Dschang—juicy pepper steaks, roast chicken, and lake breezes.", [["高原黑椒炭烤嫩牛排配薯条", "Steak au Poivre de Dschang", "1份", 72], ["蒜香香草半只烤鸡配时蔬", "Demi-Poulet Rôti aux Herbes", "半只", 56], ["法式高原蛋卷与现烤法棍早餐", "Petit-Déjeuner du Lac", "1份", 42], ["喀麦隆西部高山手冲黑咖啡", "Café Arabica de l'Ouest", "1杯", 16]]),
    rest("cm-r-wst-4", "Foumban Craft Street Coffee 丰班黄铜工匠街阿拉比卡咖啡屋", "Café des Artisans Foumban", "西部高原·丰班与巴富萨姆", ["breakfast", "lunch"], "喀麦隆西部单品阿拉比卡现烘吧", 4.6, 310, 5.7255, 10.9005, "喀麦隆西部火山高地出产全非洲顶级的醇厚阿拉比卡咖啡！逛完百米黄铜铸造与木雕长街，坐下喝一杯现磨西部单品拿铁配热鸡肉卷饼简直太绝！", "可顺手带两袋当地农庄新鲜烘焙的阿拉比卡咖啡豆，香浓无酸涩！", "Freshly roasted West Cameroon Arabica coffee right on Foumban's historic artisan street.", [["喀麦隆西部高原单品阿拉比卡拿铁", "Arabica de l'Ouest Latte", "1杯", 18], ["现烤炭火鸡肉卷饼", "Wrap Poulet Grillé", "1份", 40], ["现烤甜香蕉蜂蜜蛋糕", "Gâteau à la Banane Maison", "1块", 18], ["冰镇鲜榨甘蔗青柠汁", "Jus de Canne Citron", "1杯", 12]]),
    rest("cm-r-wst-5", "Bandjoun Chefferie Café 班琼古酋长国旁高原小馆", "Table de Bandjoun", "西部高原·丰班与巴富萨姆", ["breakfast", "lunch"], "传统酋长国村落家常简餐", 4.5, 290, 5.3745, 10.4125, "参观完雕花巨柱高耸入云的班琼古老酋长国大殿与当代艺术中心后，步行即达的清幽院落小馆！一碗热乎Koki豇豆糕配烤鸡腿与当地棕榈酒体验令人沉醉！", "还能尝一口西部高原微微起泡甘甜的天然新鲜拉菲亚棕榈酒（Vin de Raphia）！", "Cosy local terrace near the iconic Bandjoun Chiefdom—sample steamed koki, grilled chicken, and sweet raphia palm wine.", [["班琼炭火烤走地鸡腿配芭蕉", "Poulet Braisé de Bandjoun", "1份", 46], ["传统热蒸豇豆糕(Koki)与嫩木薯", "Koki Chaud & Manioc", "1份", 32], ["高原新鲜天然拉菲亚棕榈甜饮试尝", "Vin de Raphia Frais (Taster)", "1杯", 12], ["鲜切甜牛油果与西红柿沙拉", "Salade d'Avocat des Hauts Plateaux", "1份", 18]]),
    rest("cm-r-wst-6", "Manengouba Highland Camp Kitchen 双子火山湖牧场烤羊餐", "Auberge Manengouba Kitchen", "西部高原·丰班与巴富萨姆", ["breakfast", "lunch", "dinner"], "1900米火山湖牧场暖炉简餐", 4.6, 230, 5.1465, 10.2785, "攀游完壮观的“雌雄双子翡翠火山湖（Lacs Jumeaux de Manengouba）”吹着山风冻得搓手时，一碗滚烫羊肉炖土豆配热姜茶瞬间暖透全身！", "全部食材产自脚下肥沃火山灰牧场，原汁原味清甜爽口。", "Warm highland comfort food beside the twin crater lakes of Mount Manengouba—hearty stews and ginger tea.", [["火山牧场慢炖羊肉土豆锅", "Ragoût d'Agneau du Volcan", "1份", 62], ["炭火现烤高山玉米与芝士吐司", "Maïs Grillé & Toast Fromage", "1份", 30], ["清晨高原双蛋面包配咖啡", "Petit-Déjeuner de Montagne", "1份", 38], ["滚烫野生姜蜜茶", "Infusion Gingembre Miel", "1杯", 12]]),

    // Limbe & Buea Coastal Volcano (6)
    rest("cm-r-lim-1", "Down Beach Fish Market Limbe 林贝唐海滩炭烤火山海岸鲜鱼", "Down Beach Grilled Fish Stalls Limbe", "林贝·布埃亚火山海岸", ["lunch", "dinner"], "林贝第一烟火大西洋烤鱼海鲜街", 4.7, 1420, 4.0095, 9.2015, "全林贝最具魔力的美食奇观！几十排露天明火烤架沿黑沙滩排开，渔船刚卸下的巨型巴拉库达、红鲷、大虾刷满绿草本辣酱碳烤出炉，配炸甜芭蕉与冰啤只要48-75元！", "英语交流极其顺畅、摊主阿姨热情欢笑，一边吹海风一边看渔民拉网简直绝了！", "Limbe's legendary Down Beach fish grills—fresh barracuda, snapper, and prawns sizzling right beside the volcanic surf.", [["唐海滩炭烤大西洋鲜红鲷/梭鱼", "Down Beach Charcoal Snapper / Barracuda", "1条", 56], ["蒜蓉辣椒烤林贝海虾串", "Spicy Grilled Limbe Prawns", "1份", 72], ["金黄油炸甜芭蕉配烤山药", "Fried Plantain & Roasted Yam", "1份", 16], ["冰镇卡斯特尔或33大瓶啤", "Ice-cold 33 Export / Castel", "1大瓶", 14]]),
    rest("cm-r-lim-2", "Botanic Garden Terrace Limbe 百年热带植物园绿荫餐厅", "Limbe Botanic Garden Café", "林贝·布埃亚火山海岸", ["breakfast", "lunch"], "1892年热带植物园百年古树茶室", 4.5, 680, 4.0125, 9.1985, "坐落于始建于1892年的全非洲最古老热带植物园内！逛完百年巨型肉豆蔻、可可与橡胶树荫，在海风露台品尝西南招牌野菜炖Eru与鲜榨热带果汁！", "清凉静谧、绿荫蔽日，步行出园3分钟直抵林贝野生动物中心！", "Shady terrace inside the historic 1892 Botanic Garden—try authentic southwest Cameroon Eru and chilled tropical juices.", [["喀麦隆西南招牌森林野菜炖牛肉鱼(Eru)", "Southwest Eru & Water Fufu", "1份", 54], ["植物园炭烤香草鸡配香米", "Botanic Grilled Chicken & Rice", "1份", 52], ["鲜榨芒果凤梨热带冰汁", "Fresh Mango Pineapple Juice", "1杯", 16], ["喀麦隆高山黑咖啡", "Local Highland Coffee", "1杯", 14]]),
    rest("cm-r-lim-3", "Seme Beach Cliff Terrace 火山黑沙滩海浪露台餐吧", "Seme Beach Restaurant Limbe", "林贝·布埃亚火山海岸", ["breakfast", "lunch", "dinner"], "一线黑沙滩海景炭烤西非料理", 4.4, 820, 4.0415, 9.1085, "面向闪耀银光火山黑沙滩与大海远方比奥科火山岛的绝景露台！单点炭烤整鱼、蒜蓉烤鸡或薄底海鲜披萨人均65-85元即可享全海岸最佳视野！", "下午来喝杯冰啤踩踩神奇火山黑细沙，避暑又出片。", "Dramatic black-sand beach deck facing Bioko Island—wood-fired seafood pizzas and grilled catch of the day.", [["黑沙滩窑烤海鲜鲜虾薄披萨", "Seme Beach Seafood Pizza", "1张", 72], ["蒜香柠檬炭烤整条海鱼", "Volcanic Coast Grilled Fish", "1条", 68], ["热带牛油果大虾清爽沙拉", "Prawn & Avocado Ocean Salad", "1份", 58], ["新鲜冰椰青", "Chilled Green Coconut", "1只", 14]]),
    rest("cm-r-lim-4", "Buea Mountain Hotel Veranda 布埃亚百年火山山庄茶座", "Mountain Hotel Buea Terrace", "林贝·布埃亚火山海岸", ["breakfast", "lunch", "dinner"], "海拔千米云雾火山怀旧烤肉", 4.4, 610, 4.1565, 9.2315, "依偎在4040米喀麦隆活火山翠绿山腰的殖民风老建筑露台！山雾缭绕凉爽宜人，走完火山低坡步道下来喝热姜茶吃烤羊排与喀麦隆辣椒牛肉汤（Pepper Soup）简直救命！", "著名的喀麦隆高原辣椒汤（Pepper Soup）用热带豆蔻与香茅慢炖，发汗驱寒一绝！", "Historic foothill terrace on Mount Cameroon—warming aromatic goat pepper soup and hearty grills in crisp mountain air.", [["喀麦隆招牌香草山羊辣椒暖身汤(Pepper Soup)", "Cameroonian Goat Pepper Soup & Plantain", "1大碗", 54], ["火山山庄炭烤嫩牛排配薯角", "Buea Highland Rump Steak", "1份", 74], ["清晨双蛋培根热早饭", "Mount Cameroon Hiker Breakfast", "1份", 48], ["热姜柠蜂蜜茶", "Hot Ginger Lemon Tea", "1杯", 14]]),
    rest("cm-r-lim-5", "Buea Town Eru & Achu House 布埃亚英语山城国民地道馆", "Mami's Kitchen Buea Town", "林贝·布埃亚火山海岸", ["breakfast", "lunch"], "巴克韦里火山族地道热饭", 4.5, 340, 4.1525, 9.2412, "布埃亚大学城旁人气爆棚的本地家常食堂！不到40元吃上一大盘西南英语区灵魂名菜Achu（打制芋泥配亮黄色香料肉汤）或软香Eru！", "热情爽朗的布埃亚英语师生全员光顾，地道又超实惠。", "Authentic student-favourite kitchen in Buea serving yellow-soup achu cocoyam and piping hot eru.", [["西南传统芋泥配亮黄香料肉汤(Achu)", "Traditional Achu & Yellow Soup", "1份", 46], ["炭烤山坡辣牛肉串配烤山药", "Buea Soya Beef & Roast Yam", "1份", 36], ["现炸金黄甜面球与红豆", "Hot Puff-Puff & Spiced Beans", "1份", 16], ["鲜榨甜橙冰汁", "Fresh Mountain Orange Juice", "1杯", 12]]),
    rest("cm-r-lim-6", "Bakingili Lava Coast Grill 1999火山熔岩入海口渔棚", "Bakingili Lava Flow Beach Stall", "林贝·布埃亚火山海岸", ["lunch"], "火山黑熔岩海滩现烤鲜鱼", 4.5, 290, 4.0585, 9.0825, "紧靠1999年喀麦隆火山大喷发灼热岩浆直冲入大西洋留下的壮观黑色玄武岩熔岩流海岸！边看海浪击打奇异凝固岩浆边吃45元现烤鲜海鱼配木薯，魔幻至极！", "顺道探访不远处全球降雨量最高村落之一的德本查（Debundscha）红白老灯塔！", "Unforgettable coastal grill beside the 1999 Mount Cameroon lava flow—freshly grilled fish and cold drinks.", [["熔岩海岸渔民现烤当日鲜海鱼", "Lava Coast Charcoal Fish", "1条", 48], ["香烤甜芭蕉与蒜蓉辣酱", "Grilled Plantain & Piment", "1份", 14], ["现切冰甜凤梨块", "Fresh Sweet Pineapple", "1份", 12], ["冰镇卡斯特尔啤酒", "Cold Castel Beer", "1瓶", 14]]),
  ]),
  days: [
    // Day 1
    day(
      "武汉飞抵喀麦隆海港杜阿拉：小黄本核验通关、办MTN卡与首尝总经理炖鸡",
      "雅温得·杜阿拉",
      "cm-yaounde-douala",
      85,
      0,
      "经亚的斯亚贝巴顺利降落几内亚湾经济大港杜阿拉（DLA）！凭喀麦隆e-Visa预批准函与强制黄热病小黄本完成生物贴签通关，办55元15GB MTN实名卡并换妥中非法郎，入驻安全树荫区博纳普里索品尝喀麦隆国民名菜Poulet DG！",
      "杜阿拉机场距治安最好的博纳普里索（Bonapriso）使馆绿区仅10分钟车程，落地直接用Yango或预约专车避开混乱黑车，首日轻松休整并预订明晨早班VIP大巴直赴七丘首都雅温得！",
      "夜宿杜阿拉博纳普里索树荫安全客栈。",
      [
        blk("13:00-14:45", "transit", "杜阿拉机场e-Visa生物贴签入境、办MTN卡并乘Yango抵博纳普里索", "Douala International Airport (DLA) to Bonapriso", 4.0061, 9.7195, 85, "Yango专车或机场固定出租约7,000 XAF(约85元)", "核验**黄热病小黄本**与e-Visa预批二维码完成生物指纹贴签入境，到达厅办MTN实名流量卡并用欧元现钞/银行ATM备妥中非法郎，呼叫Yango仅10分钟入博纳普里索绿区。", "切忌在航站楼外与无牌拉客换汇者搭讪。", tg("Yango网约专车 / 客栈接机", "杜阿拉机场 DLA → 博纳普里索安全绿区(5km)", "连上本地SIM或机场Wi-Fi叫Yango，或提前请客栈举牌接机", "车程约10-20分钟（视雨季道路情况）", "4,000-7,000 XAF", 85, "DLA到达厅外即见MTN/Orange专亭与整齐的接机车位", "零折腾直达杜阿拉最优雅安全的使馆绿区。", "顺手记牢护照首页与签证贴纸清晰拍照备份于手机以备路检。")),
        blk("15:00-16:00", "checkin", "博纳普里索绿荫客栈入住安顿与预订明早雅温得VIP大巴", "Bonapriso Guesthouse Check-in", 4.0285, 9.6985, 0, "住宿已计入酒店预算", "安顿行李、换上轻爽透气夏装，向前台确认明早07:30发往首都雅温得的Finexs Voyages VIP大巴发车点。", "喷好含30%+DEET防蚊液并检查房间蚊帐完好。"),
        blk("16:15-17:30", "walk", "杜阿拉当代艺术中心（doual'art）与老城帕戈德古王宫外观漫步", "doual'art Contemporary Space & Palais des Rois Bell (La Pagode)", 4.0455, 9.6875, 0, "免费外览与艺术空间", "探访1905年融合中式飞檐与欧式洋楼奇特混血风格的贝尔王古宫（人称“宝塔La Pagode”），顺逛非洲极富盛名的独立当代艺术空间doual'art！", "白昼用Yango点对点串联景点安全又清凉，日落前归回博纳普里索绿区。"),
        blk("18:00-19:30", "meal", "Le Grilladin博纳普里索首尝喀麦隆招牌“总经理炸芭蕉炖鸡(Poulet DG)”", "Le Grilladin Bonapriso Douala", 4.0275, 9.6992, 84, "总经理鸡Poulet DG+冰镇33啤酒约84元", "第一次品尝喀麦隆最具喜庆仪式感的国民大菜：香煎金黄甜芭蕉、嫩滑鸡块与胡萝卜彩椒浓汁完美融合，香甜咸鲜直接征服中国胃！", "配一口冰爽大瓶33 Export国民拉格啤酒扫除长途疲惫。"),
        blk("19:45-20:45", "walk", "博纳普里索安全树荫街区短暂散步与超市购饮用水", "Bonapriso Evening Supply Walk", 4.0292, 9.6978, 12, "大瓶Supermont矿泉水与零食约12元", "记住全程饮用密封瓶装水，切忌喝自来水或路边碎冰。", "早早回房休息倒时差。"),
        blk("21:00-21:45", "free", "检查法语离线翻译包与明日大巴随身证件包", "Yaoundé Coach Prep", 4.0285, 9.6985, 0, "免费", "确认护照原件放贴身腰包，大巴沿途常有正规交警核查身份证件，从容微笑出示即可。", "安心入眠。"),
        blk("21:45-22:15", "free", "核对防疟用药打卡与定好06:30起床闹钟", "Malaria Prophylaxis Check", 4.0285, 9.6985, 0, "免费", "如按医嘱规律服防疟药，设好每日固定手机提醒绝不漏服。", "好梦。"),
      ]
    ),
    // Day 2
    day(
      "挺进七丘花园首都：杜阿拉乘VIP空调大巴抵雅温得、百年费贝修道院艺术珍藏与巴斯托斯国菜夜",
      "雅温得·杜阿拉",
      "cm-yaounde-douala",
      95,
      35,
      "清晨打卡喀麦隆灵魂12元街头早餐BHB后，搭乘Finexs豪华VIP空调巴士沿全柏油国道3.5小时穿行热带雨林抵海拔750米凉爽的“七丘之城”首都雅温得！下午探访隐藏于千米山巅本笃会修道院内的惊世中非古代木雕博物馆与国家博物馆！",
      "雅温得因海拔750米且绿丘连绵，气温比湿热的杜阿拉凉快舒爽得多，治安与街景也更为整洁有序。今晚住在高分修道院山顶静谧客房或巴斯托斯使馆绿区，蓄力迎接明日梅福原始雨林大猩猩黑猩猩！",
      "连住雅温得巴斯托斯使馆绿区客栈或费贝山顶修道院和平客舍。",
      [
        blk("06:45-07:20", "meal", "杜阿拉老街12元国民三件套早餐BHB（炸面球+五香红豆+玉米热粥）", "Akwa Morning BHB Stall Douala", 4.0465, 9.7012, 24, "BHB三件套+烤花生+瓶装水约24元", "体验全喀麦隆最滚烫接地气的清晨仪式感！刚出油锅的松软Beignets面球蘸咸香浓豆与微甜热粥，便宜美味到惊艳！", "随即乘Yango抵达Finexs Voyages发车厅登上08:00发往首都的VIP空调大巴。"),
        blk("08:00-11:45", "transit", "Finexs豪华VIP空调巴士沿N3雨林公路3.5小时直抵首都雅温得", "Douala to Yaoundé Finexs VIP Coach (240km)", 3.8615, 11.5162, 65, "Finexs VIP大巴约5,500 XAF(约65元)", "穿行苍翠壮阔的桑纳加河大桥与高大热带雨林阔叶林带，空调舒适准点，上午11:45平稳驶入翠绿七丘之城雅温得！", "抵达后叫Yango 15分钟入驻安全优雅的巴斯托斯绿区或费贝山顶修道院！", tg("VIP豪华空调城际大巴", "杜阿拉Finexs总站(Akwa/Mboppi) → N3国道 → 埃代阿 → 雅温得Mvan总站(240km)", "发车前30分钟带护照在Finexs Voyages VIP窗口购实名对号座票（务必选VIP车厢宽大空调足！）", "每日06:00-18:00每小时滚动发车，车程约3.5-4小时", "5,000-6,000 XAF(VIP)", 65, "雅温得Mvan客运站出站直接在安全主道叫Yango进巴斯托斯使馆区", "杜阿拉与首都之间最成熟、安全、性价比极高的公路动脉。", "切记保管好大巴底舱行李托运牌，贵重相机电脑全程背在身前。")),
        blk("12:00-13:00", "checkin", "雅温得巴斯托斯绿区客栈/费贝修道院入住与敲定明早梅福猿林专车", "Yaoundé Bastos / Mont Fébé Check-in", 3.8925, 11.5125, 0, "住宿已计入酒店预算", "感受高原首都丝丝凉风与满城葱翠，通过前台预约明早08:00包车往返45公里外梅福原始灵长类救护林！", "步行5分钟去吃首都高分正宗喀麦隆烤鱼与国菜。"),
        blk("13:15-14:30", "meal", "Mami Nyanga巴斯托斯炭火蒜姜烤整鱼与Soya肉串午宴", "Mami Nyanga Grill Bastos", 3.8935, 11.5112, 74, "炭烤整鱼+木薯棒+Soya串+冰饮约74元", "在绿树微风下啃鲜嫩喷香的明火绿酱烤鱼配炸甜芭蕉，满嘴辛香热辣回味无穷！", "餐毕叫Yango打卡雅温得最具人文深度的两大国宝展馆！"),
        blk("14:45-16:15", "attraction", "雅温得国家博物馆（原总统府白宫）与统一纪念碑螺旋塔", "National Museum of Cameroon & Reunification Monument", 3.8602, 11.5138, 25, "博物馆门票约2,000 XAF(约25元)", "走进法式洁白殖民原总统府，纵览喀麦隆十个大区两百余部落的神秘王座、青铜仪仗与独立史诗；再打卡1970年代充满复古未来主义美感的统一螺旋纪念碑！", "记得严禁对着邻近现役军事设施拍照。"),
        blk("16:30-18:00", "attraction", "费贝山顶百年本笃会修道院（Mont Fébé）中非古代艺术珍宝馆与全城日落全景", "Benedictine Monastery Museum & Mont Fébé Sunset View", 3.9045, 11.4955, 40, "修道院博物馆门票10元+往返Yango约30元", "登上雅温得制高点，步入隐世修道院珍藏的逾四百件巴米累克、巴蒙与贝蒂古部落百年木雕、面具与皇室串珠椅！黄昏在露台俯瞰整座绿树红瓦的七丘首都渐染金色暮霞！", "绝对是雅温得最具灵气与审美的私藏景点！"),
        blk("18:45-20:30", "meal", "巴斯托斯花园餐厅正宗喀麦隆第一国菜Ndolé花生苦叶炖虾肉晚宴", "Le Safoutier / Bastos Garden Dinner", 3.8915, 11.5135, 86, "国菜Ndolé虾肉+甜芭蕉+33大瓶冰啤约86元", "甘苦微香的野生苦叶经过反复焯洗，融进绵密烤花生泥与弹牙大虾牛肉里，配软甜油炸芭蕉堪称一绝！", "早睡期待明天深入翠绿原始雨林近距离探望西部低地大猩猩与黑猩猩家族！"),
      ]
    ),
    // Day 3
    day(
      "原始雨林灵长类奇遇：深入梅福猿林救护地近观大猩猩与山魈 + 恩永河独木舟生态林",
      "雅温得·杜阿拉",
      "cm-yaounde-douala",
      155,
      145,
      "离开都市仅一小时，一头扎进郁郁葱葱的梅福国家公园热带原始雨林！探访全非洲最具口碑的灵长类动物保护中心——梅福猿林（Mefou Primate Sanctuary），近距离凝望获救西部低地大猩猩、黑猩猩与彩面山魈在巨大天然雨林围场里自由爬树嬉戏！",
      "由英国保育慈善组织Ape Action Africa与喀麦隆政府共建的梅福猿林绝非狭小动物园，每一块半野生雨林栖息地高达数公顷参天巨木，门票100%直接资助反野味盗猎与孤儿猿猴养育！下午顺游雅温得大型工艺品集市挑精美中非木雕。",
      "续住雅温得巴斯托斯绿区或费贝修道院，明晨启程南奔大西洋白沙滩克里比！",
      [
        blk("07:30-08:15", "meal", "Boulangerie Acropole现烤黄油可颂与喀麦隆高山热拿铁早茶", "Boulangerie Acropole Yaoundé", 3.8685, 11.5175, 48, "双可颂+咸派+热拿铁约48元", "吃饱法式热早茶、打包两份鸡肉法棍，08:30登上包车向南驶出首都穿越45公里红土绿林直抵梅福国家公园！", "穿防滑长裤、长袖防蚊装并喷足30%+DEET驱蚊液！"),
        blk("08:30-09:45", "drive", "穿行中非原始热带阔叶林红土大道抵梅福国家公园大门", "Drive Yaoundé to Mefou National Park (45km)", 3.6195, 11.5525, 155, "包车往返梅福拼摊约155元", "路旁高大红木、香蕉林与手提木薯筐的微笑村民一路掠过，转入翠绿茂密雨林小道即抵宁静肃穆的梅福保护基地！", "听保育员讲解禁止大声喧哗、禁止投喂食物与保持安全观察距离原则。"),
        blk("09:45-12:45", "attraction", "梅福灵长类原始雨林保护中心（Mefou）：零距离守望银背低地大猩猩、黑猩猩与山魈群", "Mefou Primate Sanctuary Guided Rainforest Tour", 3.6185, 11.5535, 145, "外籍保育门票与认证向导约12,000 XAF(约145元)", "沿着遮天蔽日的雨林树荫步道徐行，亲眼直面重达200公斤的威严银背西部低地大猩猩（Western Lowland Gorilla）家族、聪明淘气在几十米高大树梢荡秋千的黑猩猩群，以及色彩如京剧脸谱般绚丽的巨型山魈（Mandrill）！", "保育员饱含深情地讲述每一只孤儿大猩猩重获森林家园的故事，令人无比动容！"),
        blk("13:00-14:00", "meal", "梅福雨林荫下树亭法棍野餐与热带水果茶歇", "Mefou Forest Gazebo Picnic", 3.6195, 11.5525, 36, "打包法棍三明治+路边鲜切甜菠萝约36元", "在蝉鸣鸟叫的原始林荫下享受微风野餐，顺路在村口花几块钱买一兜极甜的红毛丹或烤玉米！", "14:15乘车返回清凉的雅温得市区。"),
        blk("15:15-17:00", "walk", "雅温得大型传统手工艺中心（Centre Artisanal）与老城人文扫街", "Centre Artisanal de Yaoundé", 3.8645, 11.5195, 0, "免费逛艺廊", "汇聚全喀麦隆最全的巴米累克手工彩珠面具、巴蒙黄铜小像、木鼓与手工象牙果雕（绝无真象牙！），摊位整齐有序方便提前摸底价格、留待西部丰班直接源头淘宝！", "顺逛周边繁华法式书店与咖啡角感受中非文化首府脉动。"),
        blk("17:15-18:15", "walk", "巴斯托斯超市补货与确认明晨南下克里比直达空调班车", "Yaoundé Bus Prep & Supermarket", 3.8915, 11.5125, 0, "免费", "雅温得至克里比已全线升级优质柏油公路（经埃代阿约4.5小时），提前买妥Transcam/Finexs直达克里比空调车票最省心！", "把泳衣、凉鞋与防水手机袋装入易取夹层。"),
        blk("18:45-20:30", "meal", "巴斯托斯老牌法非烤肉馆炭烤鱼与焦糖芭蕉告别雅温得晚宴", "Yaoundé Bastos Farewell Grill", 3.8925, 11.5135, 82, "烤鱼+炸芭蕉+洛神花冰饮约82元", "告别凉爽七丘首府，明天一脚踩进几内亚湾梦幻金白海滩——克里比（Kribi）！", "早睡充电。"),
      ]
    ),
    // Day 4
    day(
      "驰向几内亚湾“非洲里维埃拉”：雅温得南抵克里比白沙滩、百年德式灯塔与国名大虾首宴",
      "克里比海滩",
      "cm-kribi",
      85,
      0,
      "乘舒适空调大巴穿越285公里苍翠南方原始雨林直抵大西洋岸！午后踏上椰影婆娑的克里比细白沙滩，打卡1906年百年红白德式老灯塔，傍晚赤脚冲进渔民海鲜白滩大啖赋予整个喀麦隆国名的“大西洋巨虾”炭烤！",
      "喀麦隆（Cameroon）国名正是1472年葡萄牙船队惊呼“Rio dos Camarões（大虾之河）”演变而来！今天彻底切换为赤脚热带度假节奏，在温柔海浪与满滩烤虾香气里彻底融化！",
      "连住克里比塔拉白滩椰林木屋或洛贝海湾生态木屋。",
      [
        blk("07:15-07:50", "meal", "雅温得清晨热可颂咖啡与赴Mvan客运总站登车", "Yaoundé Mvan Terminal Departure", 3.8225, 11.5185, 38, "早饭咖啡+Yango至车站约38元", "提前30分钟抵达Mvan客运站对应克里比直达空调专车候车厅，把行李领牌存进底舱。", "选靠窗位欣赏一路绵延几百公里震撼的赤道巨木雨林与高耸棕榈海！"),
        blk("08:00-12:45", "transit", "直达空调大巴穿越南部原始雨林285公里抵大西洋海滨城克里比", "Yaoundé to Kribi Coastal Highway Coach (285km)", 2.9375, 9.9105, 65, "直达空调中大巴约5,500 XAF(约65元)", "经过壮阔的桑纳加河埃代阿大桥南切沿海雨林大道，约4.5小时后眼前骤然闪出湛蓝耀眼的几内亚湾大西洋海浪！", "抵达克里比站后搭10分钟摩的或正规出租直抵塔拉白沙滩木屋！", tg("城际直达空调客车", "雅温得Mvan南站 → 埃代阿(Edéa) → 克里比客运站(285km)", "当日早07:30或提前1天于Transcam/Finexs/Buca Voyages购直达克里比空调车票", "08:00发车，约12:45平稳抵达克里比镇中心", "5,000-6,000 XAF", 65, "克里比站出口聚集大量明码议价的摩的与蓝黄出租，10分钟即达塔拉海滩", "全柏油穿林直抵海滨，性价比极高且省去在埃代阿中途折腾换车。", "切记在克里比入镇口检查站微笑配合交警核验护照复印件！")),
        blk("13:00-14:00", "checkin", "克里比塔拉白滩椰林木屋入住与第一时间跃入暖洋", "Tara Plage Kribi Check-in & Swim", 2.9125, 9.9012, 20, "镇至海滩短驳约20元", "打开茅草木屋门帘，眼前十米就是柔软金白细沙与27°C清澈温热的大西洋海浪，瞬间冲散五小时旅途疲倦！", "跟老板提前约好明晨探索全球罕见“洛贝瀑布直接坠海”与洛贝河独木舟探俾格米森林村！"),
        blk("14:15-15:15", "meal", "Tara Plage海景露台香煎柠檬石斑鱼柳与冰椰青午宴", "Tara Plage Sunset Grill", 2.9125, 9.9012, 82, "香煎石斑鱼柳+芒果可丽饼+椰青约82元", "赤脚踩着细沙大啖嫩滑无刺的几内亚湾石斑鱼，热带海风吹得整个人都轻飘飘的！", "饭后稍作歇凉，傍晚乘车10分钟去老渔港看灯塔日落并冲向传奇大虾白滩！"),
        blk("15:45-17:30", "walk", "克里比1906年百年红白德式老灯塔、圣约瑟夫教堂与金色细沙海滨漫步", "Kribi 1906 Lighthouse & St Joseph Cathedral", 2.9375, 9.9065, 0, "免费海滨地标", "沿着长长的渔民白滩漫步至1906年留存至今的精致红白灯塔，旁邻百年红顶海滨天主教堂，夕阳下数十条彩绘木渔船陆续满载巨虾红鲷归港！", "充满质朴欢快的西非大西洋海港生活画卷。"),
        blk("17:45-19:45", "meal", "克里比渔民白沙滩炭烤“国名大西洋巨虾”与整条红鲷海鲜狂欢宴！", "Plage des Pêcheurs Grilled Prawns Kribi", 2.9395, 9.9052, 92, "大西洋巨虾350g+炭烤红鲷分享+木薯棒+33冰啤约92元", "在海浪轻拍的白滩排档大口剥着鲜甜弹脆、炭火焦香的克里比巨型海虾，终于切身品尝到喀麦隆名字背后的顶级馈赠！", "吃完叫固定出租10分钟安全返回椰林海滩木屋听浪安眠！"),
        blk("20:00-21:00", "free", "沙滩吊床听几内亚湾海潮与准备明日洛贝瀑布及独木舟装备", "Lobé Falls & Pygmy Village Prep", 2.9125, 9.9012, 0, "免费", "备好速干泳装、防滑涉水凉鞋、驱蚊液与防水袋，明天将亲眼见证瀑布直接飞入大洋的地球奇观！", "枕涛好梦。"),
      ]
    ),
    // Day 5
    day(
      "世界罕见瀑布直坠大洋奇观：克里比洛贝大瀑布冲海 + 洛贝河独木舟探秘巴卡俾格米雨林村",
      "克里比海滩",
      "cm-kribi",
      45,
      145,
      "全球仅有极少数瀑布直接跌入浩瀚海洋，而喀麦隆克里比的洛贝大瀑布（Chutes de la Lobé）正是其中最震撼的联合国世界遗产预备奇观！上午亲临白浪与淡水瀑布正面相撞的梦幻海滩，随后划着木独木舟溯静谧红树林上游而进，以平等尊重姿态探访古老巴卡俾格米（Baka Pygmies）森林聚落！",
      "洛贝河清澈棕红的雨林河水顺着层层黑色花岗岩阶梯直接砸进蔚蓝几内亚湾白沙滩，你甚至可以坐在淡水瀑布池里一边冲天然水疗、一边平视十米外滚滚大西洋海浪！",
      "续住克里比白沙滩椰林木屋。",
      [
        blk("07:45-08:30", "meal", "克里比海滩法式热巧克力卷、鲜果与浓郁咖啡早茶", "Pâtisserie / Tara Plage Morning", 2.9125, 9.9012, 46, "热带早茶约46元", "迎着柔美大西洋朝霞吃饱早饭，08:45乘车仅10分钟直达克里比南端7公里处的传奇洛贝大瀑布！", "穿泳衣在里面、外罩速干短裤与防滑凉鞋，随时可下水在瀑布浅潭畅游！"),
        blk("09:00-11:15", "attraction", "洛贝大瀑布（Chutes de la Lobé）：淡水轰鸣白瀑直接跃入湛蓝大西洋白沙滩奇观！", "Chutes de la Lobé Waterfalls Entering the Atlantic", 2.8815, 9.8982, 45, "往返接驳25元+瀑布社区保育门票约20元", "亲眼震撼于宽逾百米的湍急淡水大河在茂密热带雨林尽头骤然飞坠二十米，化作银白雷鸣水帘一头扎进翻涌大西洋海滩！站在巨石沙洲同时把雨林瀑布、黑礁、白沙与碧海装入一帧画面！", "在瀑布下游清凉安全浅潭冲个天然瀑布按摩浴，随后登上等候在河口的传统手凿木独木舟！"),
        blk("11:30-13:45", "attraction", "洛贝河静谧热带雨林独木舟溯流 + 巴卡俾格米（Baka）传统森林草药文化交流", "Lobé River Dugout Canoe & Baka Pygmy Forest Village", 2.8745, 9.9285, 125, "双人独木舟船夫+社区森林文化礼金约10,500 XAF(约125元)", "伴着木桨划破镜面幽绿河道的轻柔水声穿入遮天蔽日的赤道原始雨林隧道！登岸拜访世代与森林共生的巴卡俾格米长老，聆听他们如何辨认上百种治愈热带疾病的神奇树皮草药，欣赏充满生命律动的传统森林拍手歌谣！", "请切记保持平等尊重：不猎奇俯视、不乱塞现金糖果，通过船夫公平支付社区合作费并礼貌征询拍照许可！"),
        blk("14:00-15:15", "meal", "洛贝大瀑布岩石正对面露天烤棚鲜烤大虾与冰镇洛神花汁午宴", "Chutes de la Lobé Cliff Grill", 2.8815, 9.8982, 84, "瀑布口炭烤大虾+鲜鱼分享+洛神花冰饮约84元", "回到瀑布海滩听着水声轰鸣大嚼刚出炭炉的蒜蓉海虾与甜凤梨，彻底陶醉在这片地球独一无二的水海秘境！", "15:30悠闲返回塔拉白沙滩享受热带躺平放空时光！"),
        blk("16:00-18:00", "walk", "埃博梅（Ebodjé）海龟保护海岸方向漫游或白滩椰林彻底放空泳游", "Grand Batanga / Tara Beach Slow Swim & Sunset", 2.9125, 9.9012, 0, "免费白沙滩", "脱掉手表和行程压力，在温暖细沙与金色椰林下看渔夫撒网、读一页书或跳进碧波迎夕阳！", "喜欢海龟生态者若逢11-2月产卵季还可请本地向导顺赴南端埃博梅海龟保育村聆听护龟故事。"),
        blk("18:45-20:30", "meal", "Chez Jojo地道小馆喀麦隆南部灵魂黑香料鱼汤Mbongo Tchobi晚餐", "Chez Jojo Centre Kribi", 2.9345, 9.9112, 72, "黑香料鱼汤Mbongo+鲜虾Ndolé+冰姜饮约72元", "尝鲜喀麦隆南方最神秘奇特的乌黑浓香鱼汤Mbongo Tchobi（烤香野生坚果香料慢熬而成，咸鲜回甘完全惊艳！），配微酸木薯条绝了！", "明晨离开浪漫克里比，经杜阿拉或内陆高速一路攀升迈入截然不同的凉爽西部高原古王国！"),
        blk("20:45-21:30", "free", "整理热带海滩衣物并取出薄长袖备战明日1400米清凉西部高原", "West Highlands Packing", 2.9125, 9.9012, 0, "免费", "西部巴富萨姆与丰班海拔超千米夜晚凉爽宜人，打包备好外套与长裤。", "早睡养精蓄锐。"),
      ]
    ),
    // Day 6
    day(
      "由大西洋海岸直攀千尺绿高原：克里比北上经埃代阿与杜阿拉挺进西部草地王国巴富萨姆",
      "西部高原·丰班与巴富萨姆",
      "cm-west-foumban",
      115,
      0,
      "告别温暖湿润的大西洋海滨！乘早班空调长途车向北经埃代阿穿越翠绿香蕉种植园带，沿着壮阔的西部山地盘山公路一路攀升至海拔1450米的巴米累克文化首府——巴富萨姆（Bafoussam），当晚用一碗全喀麦隆最香浓的节庆青芭蕉焖山羊Kondré接风洗尘！",
      "今日完成从海平面0米到1450米西部草地高原的完美垂直跨越！车窗外由闷热赤道密林神奇切换为起伏如绿绒地毯的高原牧场、火山锥与瀑布山涧，气候瞬间变成24°C舒适春风！",
      "连住巴富萨姆班琼文化村平价旅馆（或昌市湖畔客栈）。",
      [
        blk("06:45-07:20", "meal", "克里比白滩最后一杯热咖啡可颂告别大海", "Kribi Dawn Departure", 2.9355, 9.9102, 36, "热早茶与短驳车站约36元", "挥别温柔白沙滩与大虾排档，前往克里比总站搭乘07:30经杜阿拉中转（或包拼车直切N5）北上西部高原的空调快车！", "随身备妥防晕车薄荷膏与路粮烤花生应对午后盘山爬升。"),
        blk("07:30-15:00", "transit", "空调城际快车经杜阿拉接Général Express攀登西部草地高原抵巴富萨姆", "Kribi via Douala to Bafoussam Highland Coach (420km)", 5.4765, 10.4185, 115, "克里比→杜阿拉(50元)+杜阿拉→巴富萨姆VIP大巴(65元)合计约115元", "上午沿海雨林穿行2.5小时抵杜阿拉无缝接驳口碑极佳的Général Express豪华大巴北上N5高原风景线！翻越恩孔桑巴（Nkongsamba）与巴纳（Bana）青翠陡壁盘山路，15:00呼吸着清凉花香平稳驶入巴富萨姆！", "中途经停恩孔桑巴时满窗都是绵延无边的热带凤梨与咖啡山谷！", tg("两段无缝VIP空调城际巴士", "克里比总站 → 杜阿拉(2.5h) → Général Express VIP → 恩孔桑巴 → 巴富萨姆(4h)", "克里比乘07:30早班直抵杜阿拉换乘11:00发往巴富萨姆的Général Express空调对号座", "全天白昼约7-7.5小时含换乘，15:00前稳抵巴富萨姆", "9,500 XAF合计(约115元)", 115, "杜阿拉Mboppi/Bepanda大巴站内Général Express设独立有序VIP候车厅", "公认喀麦隆西部线发车最密、最准点舒适的国民大巴公司。", "下车即感气温比杜阿拉直降十度，清凉无蚊极其惬意！")),
        blk("15:15-16:15", "checkin", "巴富萨姆/班琼客栈安顿并享受清凉无蚊高原空气", "Bafoussam / Bandjoun Guesthouse Check-in", 5.3745, 10.4125, 0, "住宿已计入酒店预算", "洗去一天奔波车尘，换上长袖外套感受西部高地22°C如昆明般舒爽宜人的黄昏空气！", "顺手联系可靠本地出租司机规划明天游览班琼百年古酋长国与北赴六百年丰班苏丹古都！"),
        blk("16:30-18:00", "walk", "巴富萨姆高原蔬果市集漫步尝鲜2元高原甜牛油果与百香果", "Bafoussam Highland Market Stroll", 5.4755, 10.4165, 15, "买满袋高原牛油果百香果约15元", "西部高原肥沃火山土堪称“喀麦隆的菜篮子”！遍地比拳头还大、绵密如奶油的免费级超廉价高山牛油果、草莓与热烤玉米令人狂喜！", "巴米累克民众极其勤劳热情，街道秩序比沿海都市整洁得多。"),
        blk("18:30-20:30", "meal", "Chez Tante Marie大啖巴米累克第一节庆名菜Kondré青芭蕉香料焖羊肉！", "Chez Tante Marie Kondré Bafoussam", 5.4755, 10.4165, 84, "青芭蕉焖山羊Kondré+Soya肉串+33啤酒约84元", "一碗冒着浓郁香料热气的巴米累克灵魂大菜Kondré端上桌——软糯香甜的高原青芭蕉吸饱了慢炖带骨羊肉汁，好吃到连盘底都刮干净！", "早睡休息，明天走进全非洲建筑最瑰丽神秘的巴米累克传统酋长国大殿与六百年巴蒙苏丹王宫！"),
        blk("20:45-21:30", "free", "整理相机镜头与备妥明日人文深度导览零钱", "Chiefdom & Sultanate Prep", 5.3745, 10.4125, 0, "免费", "记住进入传统酋长国神圣议事厅务必保持庄重安静、遵循宫廷讲解员关于脱帽与可拍区域的提示！", "在清凉高原盖上薄被睡得格外香甜。"),
        blk("21:30-22:00", "free", "预习巴米累克与巴蒙王国六百年传承史话", "Grassfields History Note", 5.3745, 10.4125, 0, "免费", "丰班苏丹恩乔亚（Sultan Njoya）在19世纪末独自发明了一整套非洲本土文字“巴蒙文”，堪称人类文明奇迹！", "安眠。"),
      ]
    ),
    // Day 7
    day(
      "非洲古老酋长国震撼揭秘：班琼雕梁画栋酋长王宫 + 东赴六百年丰班巴蒙苏丹古都",
      "西部高原·丰班与巴富萨姆",
      "cm-west-foumban",
      85,
      95,
      "核心7日人文登顶压轴！上午步入以15米高耸尖顶茅屋与百根精美手雕图腾巨柱闻名的班琼古酋长国（Chefferie de Bandjoun），下午东行70公里跨越努恩河闯入拥有600余年活态传承、充满神秘黄铜铸艺与自创非洲古文字的丰班巴蒙苏丹王国（Foumban）！",
      "喀麦隆西部草地高原是撒哈拉以南非洲极少数完整保留中世纪活态酋长国建筑与宫廷礼仪的文化高地！这一天的人文美学冲击力完全不亚于摩洛哥非斯或埃塞俄比亚拉利贝拉！",
      "连住丰班苏丹古都工匠花园客栈，明早沉浸式探索古王宫与百米铸铜工匠长街。",
      [
        blk("08:00-08:45", "meal", "高原客栈早茶与驱车15分钟直抵班琼古酋长国", "Bandjoun Morning Arrival", 5.3745, 10.4125, 36, "早饭热咖啡约36元", "迎着清爽高原晨曦抵达隐于古树密林深处的巴米累克最高艺术殿堂——班琼大酋长王宫！", "在宫门礼貌购买官方文化导览票并跟随身着传统刺绣长袍的王室解说员入宫。"),
        blk("09:00-11:30", "attraction", "班琼传统酋长国（Chefferie de Bandjoun）15米尖顶图腾大殿、秘密神林与博物馆", "Bandjoun Chiefdom Palace & Museum", 5.3755, 10.4132, 65, "王宫博物馆导览+相机许可约5,500 XAF(约65元)", "仰望用数万根竹木绑扎挑高15米的宏伟尖顶大殿（Nemo）！每一根撑柱皆由百年老匠人整木精雕着祖先神兽、豹子与双头蛇图腾，走进旁邻的精致酋长博物馆赏珠饰王座、古老秘社面具与皇家鼓乐！", "顺道可参观几步之遥的国际知名当代艺术殿堂Bandjoun Station（由喀麦隆艺术家巴泰勒米·托古创建）。"),
        blk("11:45-12:45", "meal", "班琼村落庭院热蒸Koki豇豆糕、烤鸡与鲜拉菲亚棕榈甜饮午餐", "Table de Bandjoun", 5.3745, 10.4125, 62, "烤走地鸡+热Koki糕+棕榈甜饮约62元", "尝一口微甜微起泡的高原现采天然拉菲亚棕榈汁配香热芭蕉叶豇豆糕，纯正西部民俗味蕾大满足！", "饭后驱车70公里（约1.5小时平滑柏油大道）东抵传奇巴蒙古都丰班！"),
        blk("13:00-14:45", "transit", "沿N6平坦高原大道跨努恩河东赴六百年巴蒙苏丹古都丰班（70km）", "Bafoussam/Bandjoun to Foumban (70km N6)", 5.7265, 10.9012, 85, "拼车/舒适小巴约40元+市内短驳约45元", "沿着肥沃红土玉米田与起伏火山高原东跨努恩河大桥，迎面矗立起极具伊斯兰阿拉伯与黑非洲混血风貌的古老丰班城门！", "抵达后安顿进紧挨苏丹王宫与工匠街的复古花园客栈。", tg("城际舒适中巴 / 拼车专车", "巴富萨姆车站 → N6全柏油公路 → 努恩河大桥 → 丰班古都中心(70km)", "巴富萨姆东站每20分钟发车往丰班，或与司机包车顺串联班琼直抵丰班仅约1.5小时", "全天滚动发车，车程约1.5小时路况极佳", "2,500-4,000 XAF(拼车)", 85, "丰班镇中心广场下车，步行5-8分钟即达巴蒙苏丹古王宫大门", "丝滑穿梭西部两大核心古文明高地，全程清凉零闷热。", "注意保管相机，拍王宫大门卫士前务必先微笑征询同意！")),
        blk("15:00-17:30", "attraction", "初探丰班百年手工工匠长街（Rue des Artisans）：失蜡法黄铜铸造现场与木雕大师坊", "Foumban Rue des Artisans Brass Casting & Carving Street", 5.7255, 10.9005, 30, "工匠工坊免费参观(小费/体验约30元)", "长达一公里的泥砖古街两旁遍布上百间代代相传的传统家族工坊！亲眼看大师用千年失蜡法将熔融火红铜汁浇入泥模铸出双头蛇（巴蒙王室力量图腾）、彩珠王冠与精巧古琴，绝非义乌流水货！", "顺坐工匠街咖啡馆喝一杯现烘喀麦隆西部阿拉比卡手冲拿铁，核心7日完美收官！"),
        blk("18:00-19:00", "walk", "丰班大清真寺广场黄昏古都烟火漫步与看夕阳映照古王宫尖塔", "Foumban Central Mosque Square Sunset", 5.7278, 10.9035, 0, "免费漫步", "在夕阳紫霞中眺望建于1917年的双塔古王宫与热闹祥和的伊斯兰-非洲交融古街，时光仿佛倒流三百年！", "准备享用正宗巴蒙宫廷风味高原炖山羊晚宴。"),
        blk("19:15-21:00", "meal", "Le Palais des Arts丰班王宫旁黑胡椒慢炖山羊与黄酱玉米糊晚餐", "Restaurant Royal Foumban", 5.7275, 10.9025, 76, "巴蒙黑胡椒炖山羊+黄酱炖鸡+洛神饮约76元", "香嫩浓郁的巴蒙高原香料羊肉配细腻金黄玉米糊，为明早正式步入巴蒙苏丹百年古王宫与惊世双头蛇现代博物馆预热！", "早睡安眠。"),
      ]
    ),
    // Day 8
    day(
      "活态六百年苏丹王国：丰班巴蒙苏丹古王宫、双头蛇新王室博物馆与库塔巴工艺漫游",
      "西部高原·丰班与巴富萨姆",
      "cm-west-foumban",
      65,
      85,
      "延长8日人文高光开篇！清晨步入建于1917年、由天才国王恩乔亚仿德国总督府融合巴蒙风格亲手设计的丰班苏丹古王宫（Palais Royal de Foumban），再探全新落成、外形酷似巨型盘绕双头蛇与蜘蛛图腾的震撼新巴蒙王室博物馆！",
      "丰班巴蒙王国创立于1394年，至今已传承逾二十任苏丹！这里不仅珍藏着世界独一无二的自创“巴蒙古文字（Shü-mom）”手卷、镶满玻璃彩珠与贝壳的历代苏丹王座，其全新建成的双头蛇地标博物馆更被誉作全非洲最具视觉冲击力的当代建筑奇观之一！",
      "午后西返或直抵海拔1400米清幽碧湖山城昌市（Dschang），夜宿1940年代复古湖畔木屋。",
      [
        blk("08:00-08:45", "meal", "工匠街咖啡馆单品西部阿拉比卡拿铁与热鸡肉卷早茶", "Café des Artisans Foumban", 5.7255, 10.9005, 58, "西部阿拉比卡拿铁+鸡肉卷+香蕉糕约58元", "迎着凉爽古都晨光喝饱香醇本地单品咖啡，步行5分钟跨入六百年巴蒙苏丹古王宫宏伟大门！", "着装得体大方（忌过短露肩背心入王室圣地）。"),
        blk("09:00-11:45", "attraction", "丰班百年苏丹古王宫（Palais Royal）+ 震撼巨型双头蛇新巴蒙王室博物馆！", "Foumban Royal Palace & Iconic New Bamoun Kings Museum", 5.7285, 10.9042, 85, "古王宫+全新双头蛇博物馆联票及官方向导约7,000 XAF(约85元)", "步入三层砖红拱廊古王宫细观19代历任苏丹的巨型彩珠王座、青铜烟斗与天才苏丹恩乔亚百年前亲笔创制的“巴蒙文”手稿与自制活字印刷机！再走进门前造型狂野如双头蛇与巨蛛缠绕的新王室博物馆，建筑与藏品双双封神！", "若运气极佳恰逢周五传统朝会日，更有机会远观苏丹仪仗骑马出巡盛景！"),
        blk("12:00-13:00", "meal", "丰班古街老馆热蒸Koki豇豆糕与冰鲜榨甘蔗汁午饭", "Foumban Artisan Street Lunch", 5.7265, 10.9012, 48, "Koki糕+烤鸡+甘蔗柠檬汁约48元", "临别丰班前挑一件心仪的纯手工失蜡铸造小黄铜双头蛇挂坠或彩珠面具作传世纪念！", "13:15乘车向西经巴富萨姆直抵海拔1400米的优雅避暑大学湖城——昌市（Dschang）！"),
        blk("13:15-16:00", "transit", "公路西返经巴富萨姆穿翠绿茶丘直抵海拔1400米避暑湖城昌市（120km）", "Foumban via Bafoussam to Dschang Lakeside (120km)", 5.4445, 10.0565, 65, "空调中巴/拼车两段合计约65元", "沿着满山绿色桉树、高地菜园与连绵火山丘陵西行仅2.5小时，便踏入全喀麦隆最宁静清雅的高原湖城昌市！", "径直入住1940年代历史感满满的湖畔气候中心复古木屋！", tg("西部高原城际中巴 / 拼车", "丰班 → 巴富萨姆(1.2h) → 昌市湖滨(1h，全柏油120km)", "丰班车站随时发车至巴富萨姆无缝转车赴昌市，或直接拼车直达", "约2.5小时，沿途高原田园景色美若画卷", "4,500-5,500 XAF", 65, "昌市湖滨汽车点步行或3分钟摩的即达Centre Climatique木屋区", "串联丰班古都与昌市顶级文明博物馆的最顺畅高原短驳。", "昌市海拔高、早晚仅14-16°C且几乎无蚊，记得添件薄毛衣或卫衣！")),
        blk("16:15-17:45", "attraction", "昌市非洲文明博物馆（Musée des Civilisations）——全喀麦隆现代展陈天花板！", "Musée des Civilisations Dschang", 5.4425, 10.0585, 35, "门票约3,000 XAF(约35元)", "坐落于翡翠人工湖畔、屋顶呈优雅非洲茅屋曲线的国家级现代博物馆！用极高审美与双语展板一气呵成梳理全喀麦隆四大生态文明圈——草地王国、撒哈拉苏丹、森林俾格米与沿海萨瓦水乡的壮阔史诗！", "绝对是所有法语中非国家中布展水准数一数二的惊艳展馆！"),
        blk("18:00-18:45", "walk", "昌市碧湖垂柳夕阳漫步与眺望远方班布托斯山脉剪影", "Dschang Municipal Lake Sunset Walk", 5.4435, 10.0575, 0, "免费环湖漫步", "夕阳把平静湖面与周边红瓦校园映成浪漫金蓝，慢走一圈彻底放空身心。", "走进湖畔1940年代复古法式餐馆享凉夜大餐！"),
        blk("19:00-20:45", "meal", "Centre Climatique复古湖畔露台黑椒嫩牛排与西部手冲咖啡晚宴", "Restaurant du Centre Climatique Dschang", 5.4445, 10.0565, 86, "高原黑椒嫩牛排+西部阿拉比卡咖啡约86元", "在海拔1400米星光下切一块多汁高原牛排，明天将驱车深入西部最震撼的自然秘境——马嫩古巴双子翡翠火山口湖！", "早睡养足明晨登山脚步。"),
      ]
    ),
    // Day 9
    day(
      "云端火山双子镜湖奇观：昌市南赴马嫩古巴山（Mount Manengouba）徒步雌雄双子翡翠火山湖",
      "西部高原·丰班与巴富萨姆",
      "cm-west-foumban",
      155,
      55,
      "打破常规游客认知的喀麦隆西部顶级秘境自然日！由昌市向西南穿越奇峻的桑楚大断崖（Falaise de Santchou）直赴海拔2411米死火山马嫩古巴（Mount Manengouba），骑马或徒步闯入巨型破火山口牧场，直面一蓝一绿、被姆博族奉为神灵的“雌湖与雄湖”双子火山湖！",
      "马嫩古巴双子火山湖（Lacs Jumeaux）藏在海拔1900米云雾牧场破火山口里：大而柔美的“雌湖”清澈碧绿可安全近观、深不可测的“雄湖”则被陡峭峭壁环抱呈现幽邃宝蓝色，草坡上牧民牵着白牛悠然走过，美得像冰岛与苏格兰高地失落非洲！",
      "夜宿马嫩古巴山麓生态牧场石屋（或返抵恩孔桑巴/巴纳高地客栈）。",
      [
        blk("07:30-08:15", "meal", "昌市湖畔法式蛋卷法棍早餐与包四驱专车出发", "Dschang Lakeside Morning Departure", 5.4445, 10.0565, 46, "早饭咖啡约46元", "穿防滑登山鞋、带抓绒冲锋衣与两升饮水，08:30乘提前约好的四驱高底盘向导车向西南奔驰！", "沿途盘旋骤降壮阔的桑楚大悬崖再沿巴纳火山脊爬升，风光步步惊心！"),
        blk("08:30-11:30", "drive", "穿行桑楚翠绿大断崖经巴纳与恩孔桑巴攀上海拔1900米马嫩古巴破火山口", "4x4 Drive Dschang via Santchou Cliff to Mount Manengouba (115km)", 5.0325, 9.8325, 155, "四驱越野全天包车拼摊约155元", "车轮碾过陡峭火山灰土石牧道直冲海拔1900米巨型破火山口盆地！云雾骤然散开，一片宛如冰岛高地的碧绿无树火山草原、成群白角牧牛与清澈溪流惊艳铺展！", "在山麓牧民营地办妥社区小额入山费与当地向导！"),
        blk("11:45-15:00", "attraction", "马嫩古巴神圣双子火山湖（Lacs Jumeaux：雌湖与雄湖）破火山口徒步奇观", "Mount Manengouba Twin Crater Lakes (Female & Male Lakes) Hike", 5.0355, 9.8295, 55, "社区保育门票+当地向导约4,500 XAF(约55元)", "漫步绿草如茵的古火山口草甸，先抵碧绿平静如玉盘的“雌湖（Lac Femelle）”，再攀上火山锥脊线俯瞰藏于深邃环形岩壁中宝石蓝色的“雄湖（Lac Mâle）”！微风吹动云影掠过双湖水面，堪称中非最仙高地奇观！", "体力充沛者可顺道花1小时攀上火山口外缘俯瞰远方几内亚湾云海！"),
        blk("15:15-16:30", "meal", "马嫩古巴火山牧场石屋滚烫羊肉土豆炖锅与野姜蜜茶", "Manengouba Highland Camp Kitchen", 5.1465, 10.2785, 72, "火山牧场炖羊肉+热姜茶约72元", "吹着海拔近两千米的清冽山风喝一碗滚烫鲜美的牧场炖羊肉配烤甜玉米，瞬间幸福感爆棚！", "顺道向博罗罗富拉尼游牧民微笑问候，感受草原牧歌宁静。"),
        blk("16:45-18:15", "walk", "巴纳（Bana）高地奇岩山谷夕阳漫步与云雾摄影", "Bana Highland Village Sunset Walk", 5.1465, 10.2785, 0, "免费漫步", "在海拔千七百米的翠绿山谷静静看云海漫过火山锥，空气甜美到让人忍不住深呼吸！", "检查明天顺畅南下大西洋火山黑沙滩城林贝（Limbe）的路况与安全通报！"),
        blk("18:30-20:15", "meal", "高地石屋炭烤玉米、芝士吐司与草原炖菜简餐", "Manengouba / Bana Evening Supper", 5.1465, 10.2785, 64, "简餐炖菜+热茶约64元", "在高寒零蚊的星空草原安稳休整，明天南下仅3小时直抵奇异的大西洋黑沙滩与4040米西非最高活火山门户林贝！", "记得核实非周一（避开西南英语区周一停市日）再下山入林贝！"),
        blk("20:30-21:15", "free", "整理火山双湖冰岛感大片与检查海滨泳装", "Limbe Coast Prep", 5.1465, 10.2785, 0, "免费", "把泳装与凉鞋再度翻出，明天将从清凉火山湖直降热带火山熔岩黑海岸！", "早睡安眠。"),
      ]
    ),
    // Day 10
    day(
      "降临火山黑沙滩之城：南赴林贝百年热带植物园、猿猴救护中心与唐海滩炭烤鱼狂欢",
      "林贝·布埃亚火山海岸",
      "cm-limbe-buea",
      115,
      75,
      "告别西部法语高原一路南下大西洋岸！经过苍翠棕榈与橡胶林直抵海风拂面的英语火山港城——林贝（Limbe，旧称维多利亚）！下午探访始建于1892年的非洲百年植物园与林贝野生动物中心，傍晚冲向黑沙滩唐海滩（Down Beach）烟火烤鱼长街！",
      "**安全提示**：林贝与布埃亚紧靠大西洋主干道，常规白昼平稳但出发前须再核对最新领事提醒并严格避开周一；如遇临时安全收紧，此3日可100%无缝替换为返克里比南端埃博梅海龟秘境+雅温得埃博加雨林慢度假！",
      "连住林贝植物园海湾精品客栈或维多利亚海风客栈。",
      [
        blk("07:30-08:15", "meal", "高原牧场早饭退房启程南奔大西洋黑沙滩", "Highland Departure Breakfast", 5.1465, 10.2785, 42, "早饭热饮约42元", "告别清凉火山湖，沿着翠绿起伏的公路经恩孔桑巴、提科（Tiko）阔叶蕉林平原直抵几内亚湾岸林贝！", "一踏入西南省，耳畔语言瞬间由法语切换成欢快醇厚的喀麦隆英语！"),
        blk("08:30-12:00", "transit", "公路南下穿过万亩橡胶香蕉园直抵海滨火山城林贝（165km）", "Manengouba / Nkongsamba via Mutengene to Limbe (165km)", 4.0125, 9.1985, 115, "舒适拼车/包车南下直抵林贝约115元", "越靠近海滨，右侧海拔4040米如巨兽般巍峨矗立在云层中的西非最高峰——喀麦隆活火山愈发摄人心魄！", "中午12:00前稳稳入驻安全整洁的林贝海湾客栈！", tg("西部至西南海滨包车/直达拼车", "巴纳/恩孔桑巴 → N5公路 → 穆滕格内 → 林贝海滨(165km)", "提前与前日同车队包车直达林贝最省事安全（务必避开西南区周一停市日！）", "08:30出发约12:00抵林贝植物园海湾，全程约3.5小时", "9,500 XAF/人拼车", 115, "直接送达林贝植物园海湾客栈门禁院内，省去途中频繁换乘", "安全直贯高地火山湖与大西洋火山黑沙滩两大奇景。", "行前24小时务必再向林贝客栈确认当日公路通行顺畅。")),
        blk("12:15-13:00", "checkin", "林贝海湾客栈入住洗尘并换清爽热带装", "Limbe Bay Guesthouse Check-in", 4.0125, 9.1985, 0, "住宿已计入酒店预算", "安顿行李，步行5分钟直抵已有130多年历史的苍翠林贝热带植物园吃午饭躲烈日！", "英语沟通极顺畅，本地人笑容亲切热情。"),
        blk("13:15-15:00", "attraction", "林贝1892年百年热带植物园（Limbe Botanic Garden）巨树秘境与历史花园餐", "Limbe Botanic Garden (1892) & Lunch", 4.0125, 9.1985, 85, "门票约25元+园内西南野菜炖Eru午饭约60元", "漫步于1892年由德国植物学家建立的传奇植物王国！巨型百年木棉树、肉桂丁香与可可古树直通大西洋浪花边，在绿荫茶屋大口品尝喀麦隆西南招牌野菜炖Eru配Water Fufu！", "园内还安静留存着一战百年历史老墓园与热带兰花温室。"),
        blk("15:15-17:15", "attraction", "林贝野生动物救助中心（Limbe Wildlife Centre）：珍稀黑猩猩、鬼狒与大猩猩保育课", "Limbe Wildlife Centre (Drills, Gorillas & Chimps)", 4.0135, 9.2005, 50, "外籍保育门票约4,000 XAF(约50元)", "就在植物园马路对面！极具教育意义与爱心的国际猿类救护中心，能近距离观察全球极度濒危、仅栖息于喀麦隆与赤几雨林的稀世“鬼狒（Drill）”以及穿山甲科普展！", "全部票款投入森林孤儿灵长类保育，意义非凡。"),
        blk("17:30-18:45", "walk", "林贝海湾黑沙滩日落漫步看远海火山岛与归港彩船", "Limbe Volcanic Coast Sunset Stroll", 4.0095, 9.2015, 0, "免费海岸散步", "沿着独一无二的深灰漆黑火山细沙滩散步，夕阳余晖照在黑沙与白浪上泛出奇特金属光泽，远方海上赫然浮现赤道几内亚比奥科岛三千米火山剪影！", "19:00前步行直冲全城烟火之王——唐海滩烤鱼大排档！"),
        blk("19:00-20:45", "meal", "Down Beach唐海滩露天炭烤梭鱼、海虾与冰镇33啤酒狂欢夜！", "Down Beach Fish Market Grills Limbe", 4.0095, 9.2015, 82, "炭烤大西洋鲜红鲷+辣海虾+炸甜芭蕉+冰啤约82元", "几十家热火朝天的碳烤架在黑沙滩夜风里飘满姜蒜烤鱼香！现挑整鱼现烤配金黄甜芭蕉只要五十多块，痛快到想连吃三晚！", "餐毕乘短驳安全回栈早歇，明晨直探1999年灼热火山熔岩奔流入海奇景！"),
      ]
    ),
    // Day 11
    day(
      "冰火交锋火山黑海岸：1999熔岩入海口、塞梅黑沙滩踏浪与世界雨极德本查百年灯塔",
      "林贝·布埃亚火山海岸",
      "cm-limbe-buea",
      95,
      35,
      "今天全线沿着喀麦隆活火山直坠大西洋的震撼西海岸公路慢游！亲脚踏上1999年火山爆发奔涌入海凝固而成的黑色玄武岩熔岩流，打卡大西洋岸绝美塞梅黑沙滩（Seme Beach），再北探被称为“地球最湿润角落之一”的德本查百年红白灯塔！",
      "全程仅约75公里往返全柏油绝美海滨道，一侧是高耸4040米浓荫密布的巨型活火山体、另一侧是惊涛拍岸的深蓝大西洋与漆黑火山岩，视觉冲击力媲美夏威夷大岛与冰岛黑沙滩！",
      "夜宿林贝海湾客栈或上山入住海拔千米清凉的布埃亚山麓历史酒店。",
      [
        blk("08:00-08:45", "meal", "林贝客栈早饭并雇可靠本地包车沿着熔岩西海岸出发", "Limbe Morning Departure", 4.0125, 9.1985, 42, "早饭咖啡约42元", "抹足防晒带泳装与防滑涉水鞋，08:45沿着紧贴大西洋悬崖与活火山脚的绝美西岸公路向西北驶去！", "沿途经过万亩茂密油棕园与碧绿海岸村落。"),
        blk("09:15-11:15", "attraction", "塞梅火山黑沙滩（Seme Beach）与天然矿泉海滨踏浪摄影", "Seme Volcanic Black Sand Beach Limbe", 4.0415, 9.1085, 35, "黑沙滩入场与矿泉区小额票约35元", "踩在细腻如丝、因含火山磁铁矿而在朝阳下闪耀银黑光辉的天然黑沙滩上！背后翠绿椰林摇曳，眼前雪白海浪狠狠卷过漆黑细沙，画面高级感炸裂！", "跳进温暖大西洋或在天然矿泉泳池惬意畅游。"),
        blk("11:30-13:00", "attraction", "巴金吉利（Bakingili）1999年火山熔岩奔流入海奇观与黑石海崖", "Bakingili 1999 Mount Cameroon Lava Flow Coast", 4.0585, 9.0825, 0, "免费地质奇观", "亲眼见证喀麦隆火山1999年大喷发时滚烫岩浆冲断旧公路、一路倾泻直冲大西洋后冷却凝固出的数公里漆黑锯齿玄武岩熔岩原！如今嫩绿热带蕨类已悄悄在黑石缝隙重生，沧海桑田令人震撼！", "在熔岩海滩旁质朴渔棚吃一顿刚打捞上岸的炭烤海鱼午饭！"),
        blk("13:15-14:30", "meal", "Bakingili熔岩海滩渔棚48元现烤鲜鱼与冰镇甜凤梨午宴", "Bakingili Lava Coast Grill", 4.0585, 9.0825, 68, "熔岩滩烤海鱼+烤芭蕉+凤梨+冰啤约68元", "对着奇特黑熔岩浪花大啃焦香鲜鱼，绝无商业游客打扰，纯粹到极致！", "餐毕继续沿海岸向北20分钟打卡地理迷必朝圣的地球雨极灯塔！"),
        blk("14:50-16:30", "attraction", "德本查（Debundscha）世界降雨量极值地标百年灯塔与隐秘火山口湖", "Debundscha 1904 Lighthouse (One of Earth's Wettest Places)", 4.1085, 8.9855, 95, "全天西岸包车拼摊约95元，灯塔外览免费", "打卡年均降水量突破一万毫米的“非洲雨极”德本查！1904年德式红白灯塔静静守护在惊涛黑石之上，旱季12-2月来访反而蓝天晴朗、绝美无比，顺道远眺神秘的德本查火山口碧湖！", "拍下地理发烧友专属的极值打卡照后顺路折返并盘山30分钟上抵海拔千米凉爽布埃亚！"),
        blk("17:15-18:15", "checkin", "上山入驻海拔1000米布埃亚喀麦隆火山山麓历史旅舍", "Buea Mountain Hotel / Eco Lodge Check-in", 4.1565, 9.2315, 0, "住宿已计入酒店预算", "仅半小时盘山路即从炎热黑海岸蹿升至20°C清凉云雾缭绕的百年老德属喀麦隆首府布埃亚！联系Mount Cameroon Ecotourism官方办公室敲定明晨火山半日/一日生态轻徒步向导！", "夜风微凉，套上冲锋衣倍感舒爽。"),
        blk("18:30-20:30", "meal", "Buea百年山庄露台喀麦隆招牌山羊辣椒暖身汤（Pepper Soup）与牛排晚宴", "Buea Mountain Hotel Veranda", 4.1565, 9.2315, 86, "香草山羊辣椒暖汤+炭烤嫩牛排+热姜茶约86元", "喝一口辛香滚烫、发汗驱寒的非洲豆蔻草本山羊辣椒汤，准备明晨踏上西非最高活火山的云雾森林坡！", "早睡备战明日4040米巨峰山腰探险！"),
      ]
    ),
    // Day 12
    day(
      "西非第一活火山云雾步径：布埃亚攀探喀麦隆火山（Mount Cameroon）雨林营地与百年德式古迹",
      "林贝·布埃亚火山海岸",
      "cm-limbe-buea",
      65,
      195,
      "亲脚踏上高达4040米的西非第一高峰——喀麦隆活火山（本地称Mongo ma Ndemi“伟大之山”）！随官方认证巴克韦里族山地向导自布埃亚火山口大门轻装攀登原始云雾雨林至一号营地（Hut 1，海拔1835米）乃至高山草甸分界线，下午慢游1901年德国总督红顶行宫与托莱翡翠茶山！",
      "完全登顶4040米需重装露营3天2夜，而精选【一日精华轻装攀至1835-2200米火山雨林线与热带高山草原带】完美适配大众体能：穿过巨型树蕨、野生兰花与火山熔岩洞穴，俯瞰整片几内亚湾与云海！",
      "夜宿布埃亚山麓历史旅舍或下山返林贝海滨休整。",
      [
        blk("06:45-07:30", "meal", "布埃亚山庄双蛋热早饭与向导核对火山徒步许可", "Buea Hiker Breakfast", 4.1565, 9.2315, 48, "登山热早饭+咖啡约48元", "换上抓地防滑登山鞋、长裤防荨麻并带足2升水、防风冲锋衣与能量坚果，07:45由官方认证巴克韦里向导带队从海拔950米博卡奥大门起攀！", "如遇当日局势提醒不宜登山，则原地改往托莱茶园或提前返克里比享受静谧白滩！"),
        blk("08:00-13:00", "attraction", "喀麦隆活火山（Mount Cameroon）热带云雾雨林至一号营地（1835m）生态攀登", "Mount Cameroon Rainforest to Hut 1 (1835m) Day Trek", 4.1845, 9.2115, 195, "官方Mount Cameroon Ecotourism登山入山费+认证向导与背夫合计约16,500 XAF(约195元)", "穿行如侏罗纪公园般参天的巨型云雾雨林、百年古藤与火山黑土小径，垂直爬升900米突破树线抵海拔1835米一号营地（Hut 1）！回望云海破开处，脚下布埃亚红屋、林贝黑海岸与茫茫大西洋一览无余！", "林间偶见喀麦隆山特有高山珍鸟与古老熔岩隧道，成就感炸裂！"),
        blk("13:15-14:15", "meal", "布埃亚大学城Mami's Kitchen品尝46元西南灵魂名菜黄汤芋泥Achu！", "Mami's Kitchen Buea Town", 4.1525, 9.2412, 56, "西南传统黄汤芋泥Achu+烤牛肉串+甜橙汁约56元", "下山浑身舒畅大汗淋漓，来一大盘当地最具特色的香滑捣芋泥蘸辛香亮黄棕榈肉汤Achu，瞬间补充两千大卡！", "顺回旅舍洗个热水澡换上轻松棉麻衣。"),
        blk("14:45-16:30", "attraction", "布埃亚1901年俾斯麦喷泉、百年德式红顶总督宫外观与托莱（Tole）翡翠山腰茶园", "Buea 1901 German Colonial Heritage & Tole Tea Estate", 4.1585, 9.2345, 65, "下午短途包车约65元，参观免费", "探访喀麦隆曾作为德属殖民首府留下的百年石砌总督府旧址与俾斯麦古泉，驱车15分钟走进紧贴火山南坡翠绿欲滴的百年托莱高山茶园拍照品茗！", "云雾轻抚翠绿茶垄，画面静谧优美宛如斯里兰卡努沃勒埃利耶！"),
        blk("16:45-18:00", "walk", "布埃亚山腰观景平台静赏夕阳把4040米火山云峰染金", "Mount Cameroon Peak Sunset Watch", 4.1565, 9.2315, 0, "免费", "远望刚刚亲脚踏上的雄伟活火山巨影，向大自然的恢弘力量深深致敬。", "整理登山靴与防尘衣物，明天轻松启程1.5小时返回大港杜阿拉！"),
        blk("18:30-20:30", "meal", "布埃亚或林贝Seme海崖海鲜披萨与烤鱼庆功晚宴", "Buea / Limbe Farewell Supper", 4.0415, 9.1085, 84, "海鲜烤鱼/披萨+冰镇啤酒约84元", "为安全完成西非最高火山云雾生态徒步碰杯庆贺！", "早睡享受深度放松。"),
        blk("20:45-21:30", "free", "检查全部手信与返杜阿拉接驳安排", "Douala Return Prep", 4.1565, 9.2315, 0, "免费", "记住提前两天回杜阿拉留足充裕国际航班缓冲与红树林秘境生态日！", "安稳好眠。"),
      ]
    ),
    // Day 13
    day(
      "重返大港海湾生态游：布埃亚/林贝返回杜阿拉、沃里河口红树林乘舟与法式海鲜夜",
      "雅温得·杜阿拉",
      "cm-yaounde-douala",
      95,
      125,
      "上午仅1.5小时轻松公路返抵杜阿拉博纳普里索绿区洗尘安顿！下午跳出闹市拥堵，乘舟探秘隐藏在杜阿拉南缘的“杜阿拉—埃代阿国家公园（Douala-Edéa）”红树林泻湖与无人海滨沙嘴，领略鲜为人知的中非大河口野趣！",
      "提前两天回到起飞大港杜阿拉，不仅100%消除城际交通延误隐患，更让你有机会以慢节奏深度体验杜阿拉最具生活感的法式烘焙、本土艺术与河口湿地生态！",
      "连住杜阿拉博纳普里索安全树荫客栈。",
      [
        blk("08:00-08:45", "meal", "林贝/布埃亚清晨热早饭挥别火山黑海岸", "Limbe/Buea Farewell Breakfast", 4.0125, 9.1985, 44, "早饭咖啡约44元", "乘预约拼车沿着平坦林荫公路向东跨越芒戈河大桥仅75公里（约1.5-2小时）返回经济大港杜阿拉！", "顺路可在提科/穆滕格内路边摊买两串超甜烤玉米与红香蕉！"),
        blk("09:00-11:00", "transit", "舒适拼车1.5小时经提科蕉林平稳返抵杜阿拉博纳普里索", "Limbe to Douala Bonapriso (75km)", 4.0285, 9.6985, 95, "拼车/专车直返杜阿拉约95元", "穿过连绵不绝的翠绿香蕉园与橡胶林，上午11:00稳稳回到最熟悉安全的博纳普里索树荫区！", "先放好行李洗把冷水脸，准备下午小众河口红树林乘船生态探奇！", tg("区域拼车 / 预约专车", "林贝/布埃亚 → 提科(Tiko) → 沃里河大桥 → 杜阿拉博纳普里索(75km)", "提前一晚通过林贝客栈预约熟悉路况的蓝牌直达专车（避开周一）", "09:00发车，约11:00抵达杜阿拉安全绿区", "7,000-9,000 XAF/人拼车", 95, "客栈大门口直发直抵博纳普里索客栈院落", "快速丝滑回港，提前两天锁死国际回程零延误保险！", "进杜阿拉主桥偶有通勤缓行，早09:00出发恰好错开早高峰！")),
        blk("11:15-12:15", "checkin", "博纳普里索花苑客栈回住整理清洗火山灰登山靴", "Bonapriso Return Check-in", 4.0285, 9.6985, 0, "住宿已计入酒店预算", "把伴随半个月的登山靴擦净、换上清爽轻便装，联系本地生态向导赴城南沃里河口红树林水道。", "顺便检查钱包中非法郎余额，规划最后两日伴手礼开销。"),
        blk("12:30-13:45", "meal", "Saga Africa杜阿拉十大地区传统风味拼盘午宴", "Saga Africa Douala", 4.0345, 9.6965, 76, "黑香料鱼汤+Koki糕+洛神花冰饮约76元", "补齐前面还没吃全的喀麦隆地方特色名菜，顺喝一杯酸甜冰爽的现熬红洛神花姜汁Foléré解暑！", "14:00出发奔赴城郊静谧广袤的红树林渔村水道！"),
        blk("14:15-17:30", "attraction", "杜阿拉沃里河口（Wouri）与马诺卡红树林渔村木船生态慢游", "Wouri Estuary & Manoka Mangrove Fishing Village Boat Tour", 3.8545, 9.6525, 125, "拼生态木艇与向导约10,500 XAF(约125元)", "乘当地彩绘长木艇钻进遮天蔽日的几内亚湾红树林迷宫水道！观赏色彩绚丽的蓝胸翠鸟、招潮蟹与建于孤岛沙嘴上的古老熏鱼渔村，看渔民用红树硬木慢熏鲜美大西洋海鱼，彻底远离杜阿拉都市喧嚣！", "日落前返抵码头，满眼温柔金霞映照苍翠红树林。"),
        blk("18:30-20:30", "meal", "Le Grilladin博纳普里索大西洋蒜香大虾与嫩牛排晚宴", "Le Grilladin Bonapriso Douala", 4.0275, 9.6992, 90, "蒜香大虾+黑椒牛排分享+33啤酒约90元", "再次沉醉于杜阿拉最靠谱海鲜烤肉馆的鲜嫩滋味！", "明天在杜阿拉享受悠闲手信采购与法非文化慢收官。"),
        blk("20:45-21:30", "free", "备份全趟喀麦隆高清照片与核对后日国际航班值机", "Douala Photo Backup", 4.0285, 9.6985, 0, "免费", "把洛贝入海瀑布、巴蒙双头蛇王宫、马嫩古巴双子湖与火山黑沙滩大片统统安全备份。", "安心好梦。"),
      ]
    ),
    // Day 14
    day(
      "杜阿拉人文与味蕾收官日：花市工艺淘宝、海事博物馆、奔加白胡椒伴手礼与告别晚宴",
      "雅温得·杜阿拉",
      "cm-yaounde-douala",
      65,
      25,
      "最后整日在杜阿拉慢悠悠采风淘宝！探访藏身老港的杜阿拉海事博物馆，逛全城最美露天鲜花工艺市场（Marché des Fleurs），更务必囤上几袋享誉全球米其林大厨的喀麦隆国宝级地理标志珍品——“奔加白胡椒（Poivre de Penja）”与西部高山咖啡豆！",
      "奔加白胡椒（Penja White Pepper）生长在喀麦隆火山灰土壤中，是撒哈拉以南非洲首个荣获欧盟原产地地理标志（PGI）保护的顶级香料！在杜阿拉大超市或奔加专卖店仅售巴黎米其林店五分之一价格，带回武汉送厨艺爱好者直接封神！",
      "续住杜阿拉博纳普里索树荫客栈，明晨轻松10分钟抵机场飞返武汉。",
      [
        blk("08:30-09:30", "meal", "Zéphyr Café法式可颂帕尼尼与双份冰美式慢早餐", "Zéphyr Café Bonapriso", 4.0292, 9.6978, 62, "帕尼尼+芒果挞+冰美式约62元", "不赶闹钟的惬意法式早晨，写几张喀麦隆明信片回味十四天“微缩非洲”的五彩画卷。", "09:45叫Yango 10分钟漫游老港历史文化地标。"),
        blk("10:00-11:45", "attraction", "杜阿拉海事博物馆（Musée Maritime）与圣彼得保罗大教堂百年拱廊", "Maritime Museum of Douala & Saints Peter and Paul Cathedral", 4.0435, 9.6885, 25, "海事馆门票约2,000 XAF(约25元)", "走进外形宛如一艘扬帆白色巨轮的现代海事博物馆，细赏萨瓦族长达二十米、雕饰着神兽船首的传统竞渡独木舟（Pirogue de Course，每年十二月恩贡多水神节狂欢主角！）与百年港史！顺游洁白优雅的阿克瓦大教堂。", "展馆空调极凉快，人少好拍又有深度！"),
        blk("12:00-13:30", "walk", "杜阿拉露天鲜花与工艺市场（Marché des Fleurs）淘最后木雕彩布与奔加白胡椒！", "Marché des Fleurs & Carrefour Market Bonapriso", 4.0315, 9.6945, 0, "免费逛市集(手信自选)", "逛遍满目繁花、乌木面具与精致彩珠包的花市，随后步入博纳普里索大型Carrefour/Super U法资超市狂囤真空密封的**正宗奔加白胡椒（Poivre Blanc de Penja）**、喀麦隆可可黑巧与西部阿拉比卡咖啡豆！", "质量保真、明码标价支持刷Visa卡，彻底避免机场高价！"),
        blk("13:45-15:00", "meal", "博纳普里索地道老店二刷国菜Ndolé花生苦叶炖虾肉与炸甜芭蕉", "Bonapriso Ndolé Farewell Lunch", 4.0285, 9.6995, 76, "国菜Ndolé+甜芭蕉+洛神冰饮约76元", "离境前最后好好回味一口让全世界吃货着迷的喀麦隆国菜Ndolé，浓香醇厚唇齿留香！", "下午回客栈打包封箱、称重核验行李不超23kg。"),
        blk("15:30-17:30", "walk", "博纳普里索树荫画廊漫步与清点清空口袋中非法郎现钞", "Bonapriso Galleries & Cash Check", 4.0275, 9.6985, 65, "全天Yango交通摊销约65元", "顺逛街区当代艺术小画廊，把口袋剩余中非法郎留下明日餐费与机场车费，其余花光买巧克力与胡椒手信（XAF离境不易兑换）！", "严密包裹丰班黄铜艺品与瓶装白胡椒放入托运行李中心。"),
        blk("18:30-20:30", "meal", "杜阿拉海鲜烤鱼大餐与33冰啤盛大告别晚宴", "Douala Farewell Seafood Grill", 4.0275, 9.6992, 90, "蒜蓉烤整鱼+海虾分享+33冰啤约90元", "举杯向十四天走过的热带雨林、入海奇瀑、六百年苏丹古都、双子翡翠火山湖与4040米活火山干杯致敬！", "早睡备战明日国际航班归航武汉！"),
        blk("20:45-21:30", "free", "办理国际航班线上值机选座与核对黄热病小黄本护照全套文件", "DLA Flight Check-in Prep", 4.0285, 9.6985, 0, "免费", "确认护照、小黄本与电子机票均置于随身登机小包最外层，锂电池充电宝切勿托运。", "安然好眠。"),
      ]
    ),
    // Day 15
    day(
      "杜阿拉国际机场从容出境经亚的斯亚贝巴/伊斯坦布尔联程飞返武汉",
      "雅温得·杜阿拉",
      "cm-yaounde-douala",
      65,
      0,
      "在树荫凉爽的博纳普里索享用最后一杯喀麦隆单品咖啡与法式可颂，15分钟轻松抵杜阿拉国际机场（DLA），提前3小时办妥国际联程托运直挂武汉天河机场，带着一箱米其林级奔加白胡椒与“微缩非洲”传奇记忆归航！",
      "杜阿拉机场距博纳普里索仅5公里（15分钟车程），但国际出发安检与边检排队偶慢，提前3小时抵达从容办手续最踏实。",
      "搭乘国际联程航班平安返抵武汉，圆满收官15日喀麦隆微缩非洲全览。",
      [
        blk("08:00-09:00", "meal", "博纳普里索最后一杯现磨咖啡与热牛角包告别早餐", "Bonapriso Farewell Bakery", 4.0292, 9.6978, 44, "热可颂+拿铁约44元", "慢悠悠享用喀麦隆最后一份法式早茶，复核全部行李重量与无任何违禁野生动植物制品。", "向热情周到的客栈主人道一声“Merci beaucoup!”。"),
        blk("09:15-09:45", "walk", "客栈退房最后清点登机包并呼叫Yango送机", "Bonapriso Check-out", 4.0285, 9.6985, 0, "免费", "把未开封的奔加白胡椒与咖啡豆均稳妥装在托运行李中。", "预留充裕时间避免市区早间车流。"),
        blk("09:50-10:20", "transit", "Yango专车15分钟直抵杜阿拉国际机场出发大厅", "Bonapriso to Douala International Airport (DLA)", 4.0061, 9.7195, 65, "Yango专车约5,500 XAF(约65元)", "仅15分钟平滑车程即抵DLA国际航站楼，切记机场外围与军警严禁拍照！", "礼貌出示护照与行程单截图进入出发值机大厅。", tg("Yango专车 / 客栈送机", "博纳普里索 → 杜阿拉国际机场(DLA，约5km)", "Yango App下单或请客栈叫合作出租车一口价5,000-6,000 XAF", "车程仅15-20分钟，建议国际起飞前3小时抵达", "5,000-6,000 XAF", 65, "DLA国际出发层入口有明确航司分流指示与行李手推车", "紧邻机场核心安全绿区，彻底告别堵车误机烦恼。", "国际值机时再次确认行李条直挂最终目的地武汉（WUH）！")),
        blk("10:30-12:00", "checkin", "DLA国际联程值机行李直挂武汉与礼貌通过出境边检", "DLA International Check-in & Immigration", 4.0061, 9.7195, 0, "含于国际联程票", "于埃塞航空/土航柜台领取全程联程登机牌并确认两件行李直挂武汉，有序通过安检与出境查验。", "如有少量剩余中非法郎可在安检后免税小店买水、明信片或喀麦隆黑巧花光。"),
        blk("12:15-13:05", "meal", "杜阿拉机场出发区法式热三明治与最后一杯冰饮", "DLA Departure Lounge Café", 4.0061, 9.7195, 54, "法棍三明治+冰饮约54元", "在候机区吹空调休整吃顿热餐，向国内家人发消息播报起飞班次。", "给手机相机满电并整理好长途机舱降噪耳机与眼罩。"),
        blk("13:15-13:55", "walk", "登机口回味15天洛贝瀑布、梅福大猩猩、丰班王宫与黑沙滩史诗记忆", "DLA Gate Photo Review", 4.0061, 9.7195, 0, "免费", "短短15天从赤道海洋穿行至西部高原古王国与四千米活火山，收获了极具独创性的深度非洲档案！", "关注广播准备登机。"),
        blk("14:15-19:30", "transit", "登机经亚的斯亚贝巴/伊斯坦布尔联程飞返武汉天河国际机场", "DLA International Flight Home to WUH", 4.0061, 9.7195, 0, "国际回程已计入大交通", "客机掠过绿宝石般的几内亚湾海岸腾空返航，经中转枢纽无缝衔接次日顺利降落武汉天河国际机场！", "回汉后务必遵医嘱按疗程服完回程抗疟预防尾程药，并妥善保存黄热病小黄本（终身有效！）。", tg("国际远程联程航班", "杜阿拉 DLA → 亚的斯亚贝巴 ADD / 伊斯坦布尔 IST → 武汉 WUH", "DLA值机领取全程联程登机牌，托运行李直挂武汉天河机场", "主流午后或傍晚起飞，次日晚抵汉，总返程约19-24小时", "含于往返联程票", 0, "DLA国际登机口集中便捷，登机有序", "圆满收官微缩非洲喀麦隆15日山海人文史诗。", "长途机舱多补温水、按时舒展双腿，祝一路顺风！")),
      ]
    ),
  ],
  costSummary: {
    wuhanRoundTripRmb: 6800,
    visaRmb: 1190,
    simRmb: 55,
    contingencyPerDayRmb: 115,
    note: "喀麦隆境内食宿与VIP大巴极其亲民（海鲜大虾鱼排55-85元、优质客栈165-290元）。按2-4人分摊局部包车估算（含武汉往返机票、喀麦隆e-Visa、VIP长途空调车、梅福猿林、克里比独木舟俾格米村、丰班王宫博物馆、马嫩古巴双子湖、喀麦隆火山轻徒步及全段食宿）：15日总预算约15,200-18,200元/人；7日杜阿拉-雅温得-克里比-西部精华段约10,800-12,800元/人。",
  },
};
