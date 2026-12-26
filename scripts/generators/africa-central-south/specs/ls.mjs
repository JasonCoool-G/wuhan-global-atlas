import { dep, sim, season, hotel, zone, rest, tg, blk, day, toMap } from "../helpers.mjs";

export const lsSpec = {
  slug: "ls-maseru-sani-maletsunyane",
  collection: "budget_paradise",
  countryIso2: "LS",
  countryNameZh: "莱索托",
  regionLabel: "莱索托天空王国·马莱楚尼亚内飞瀑与萨尼山口骑马",
  title: "莱索托15日云端天空王国四驱自驾：塞蒙孔骑巴索托矮马观192米飞瀑→卡采巨坝→塞赫拉巴泰贝→非洲最高酒吧萨尼山口",
  segmentLabel: "7日马塞卢-塔巴博修-莫里亚-塞蒙孔飞瀑精华 / 15日含马莱莱亚+卡采高山巨坝+塞赫拉巴泰贝世遗+萨尼山口",
  intro: "全球唯一全境海拔均在1400米以上的“天空王国（Kingdom in the Sky）”！身披彩纹巴索托毛毯骑着稳健山地矮马深入峡谷仰望192米马莱楚尼亚内单级飞瀑，盘旋非洲最高险峻天路打卡海拔2874米萨尼山口“非洲最高酒吧”，消费极低、零疟疾蚊虫！",
  details: "莱索托完全被南非群山温柔环抱，终年高海拔清凉无疟疾（彻底免吃防疟药！），更是南部非洲硬核四驱自驾与山地骑马徒步爱好者的隐世圣殿！前7日自约翰内斯堡提四驱车过马塞卢桥入境，探访建国圣山塔巴博修与莫里亚文化古镇，在塞蒙孔策马驰骋高原峡谷俯瞰非洲最高单级飞瀑马莱楚尼亚内（192米）与体验马莱莱亚草帽村落温情；后8日驰骋“非洲屋脊”环山天路打卡海拔3090米博科恩云崖、壮观的卡采高山双曲巨坝、世界双遗产塞赫拉巴泰贝高原岩石公园，最终登顶海拔2874米萨尼山口喝一杯“非洲最高酒吧”冰啤顺下德拉肯斯堡回南非！",
  score: {
    overall: 9.1,
    scenery: 9.6,
    culture: 8.6,
    value: 9.2,
    food: 7.4,
    transitEase: 6.9,
  },
  archetype: "风景与体验兼备",
  isSelfDriveRecommended: true,
  peakMonths: [11, 12, 1, 2, 3, 4],
  lowMonths: [6, 7, 8],
  currency: { code: "LSL", symbol: "M", rmbRate: 0.39 },
  heroPhotos: [
    { title: "塞蒙孔192米马莱楚尼亚内单级绝壁飞瀑", searchQuery: "Maletsunyane Falls Semonkong Lesotho canyon" },
    { title: "身披传统巴索托毛毯骑山地矮马穿行天空高原", searchQuery: "Basotho pony trekking blanket Lesotho mountains" },
    { title: "萨尼山口发卡天路与海拔2874米非洲最高酒吧", searchQuery: "Sani Pass Lesotho Drakensberg Highest Pub in Africa" },
    { title: "塞赫拉巴泰贝世界遗产高原奇石与卡采翡翠巨坝", searchQuery: "Sehlabathebe National Park Katse Dam Lesotho" },
  ],
  wuhanDeparture: {
    intro: "武汉无直飞，莱索托全境被南非环抱——最顺畅高性价比的飞法是飞抵南非约翰内斯堡（JNB）机场，提妥带跨国许可的四驱SUV仅自驾4.5小时直抵马塞卢口岸入境（亦可由约堡短飞马塞卢MSU，约1小时）！",
    details: "经深圳（国航）、香港（国泰）或迪拜/多哈/新加坡飞抵约翰内斯堡（JNB）往返仅约5,600-7,600元，且在JNB租四驱车的价格与车型选择完胜马塞卢本地！**关键提醒**：因进出莱索托必经南非二次入境，务必办妥【南非多次入境旅游签 + 莱索托官方e-Visa】双证！",
    options: [
      dep(
        "深圳/香港直飞约堡 + 机场提四驱跨国自驾（性价比与自由度第一）",
        "武汉 WUH → 深圳 SZX / 香港 HKG → 约翰内斯堡 JNB（租4×4跨马塞卢桥进、萨尼山口出返JNB）",
        "中国国际航空（深圳直飞约堡）/ 国泰航空（香港直飞约堡）",
        "总耗时约16-20小时 + 陆路4.5小时",
        5800,
        "JNB机场各大车行均支持开具莱索托跨国许可函（Cross-Border Letter，约R900-1500一次性），马塞卢进、萨尼山口出走德拉肯斯堡回约堡完美大环线！"
      ),
      dep(
        "中东/狮城联程抵约堡转短飞马塞卢（免开4.5小时南非段）",
        "武汉 WUH → 广州/上海 → 多哈 DOH / 迪拜 DXB / 新加坡 SIN → 约翰内斯堡 JNB → 马塞卢 MSU",
        "卡塔尔航空 / 阿联酋航空 + Airlink 联程",
        "总耗时约19-25小时",
        7200,
        "若选择直接飞马塞卢国际机场（MSU），下机仅30分钟入城，再从马塞卢当地租四驱或包本地向导车畅游。"
      ),
      dep(
        "埃塞航空亚的斯亚贝巴经约堡衔接线",
        "武汉 WUH → 广州 CAN / 成都 TFU → 亚的斯亚贝巴 ADD → 约翰内斯堡 JNB",
        "埃塞俄比亚航空（ET）联程",
        "总耗时约18-23小时",
        6200,
        "春节及暑假价格稳健，含两件23kg托运行李，方便携带高原防风羽绒与登山杖。"
      ),
    ],
  },
  selfDriveGuide: {
    intro: "莱索托堪称南部非洲“屋脊四驱自驾天堂”！西部主干道（马塞卢→莫里亚→塞蒙孔→卡采大坝→莫霍特隆→萨尼山口顶）已全面铺装高等级柏油山路，唯有深入塞赫拉巴泰贝世界遗产与翻越萨尼山口南非侧最后8公里陡峭砾石发卡弯强制要求**真四驱4×4高底盘越野车**！",
    details: "莱索托右舵靠左行驶，山路绵延起伏、垭口海拔常破3000米（最高蒂西卡山口达3240米！）。强烈建议在约翰内斯堡机场提**带4H/4L分动箱的高底盘四驱SUV/皮卡（如Toyota Fortuner / Hilux 4×4 / Suzuki Jimny）**，提车前至少提前1周邮件向租车行申请书面《莱索托跨国行驶许可函（Cross-Border Permit）》，并在马塞卢口岸缴约R50（约20元）道路通行费丝滑过境！",
    hubCity: "南非约翰内斯堡坦博机场（JNB）提还四驱车（跨马塞卢桥进、萨尼山口出大环线）",
    recommendedVehicle: "高底盘真四驱4×4 SUV或皮卡（如Toyota Fortuner / Hilux 4×4 / Suzuki Jimny 4×4，翻越萨尼山口南非段砾石险坡硬性要求4×4！）",
    dailyRentalRmb: 390,
    estimatedFuelRmb: 1450,
    estimatedTollsRmb: 140,
    totalDrivingKm: 2050,
    roadConditions: "莱索托A1/A2/A5/A8/A14等主要环山动脉已升级为崭新柏油天路，风景媲美川西G318与青藏线！但前往马莱莱亚最后7公里、塞赫拉巴泰贝保护区深处以及萨尼山口（Sani Pass）南非边界侧8公里是极端陡峭、多碎石发卡急弯的非铺装险道（南非边检明确禁止两驱轿车驶入萨尼山口！）；切忌在冬季大雪结冰或浓雾暴雨天硬闯萨尼山口！",
    altitudeAndSafetyTips: "天空王国自驾五大红线：①翻越萨尼山口南非侧8公里陡坡必须挂4L低速四驱并利用发动机制动缓降，遇暴雨落石或大雪封路时改走全柏油莫霍特隆→布塔布泰→克莱伦斯口岸回南非；②高海拔山路弯急坡陡，随时留意弯道盲区成群过马路的羊群、牧牛与骑着巴索托矮马的牧羊人，严控车速40-60km/h；③绝对禁止夜间赶盘山公路！无路灯且常有山雾与黑驴立于路中；④莱索托山区加油站间距较远，油箱过半即在莫里亚/塞蒙孔/塔巴采卡/莫霍特隆及时补满；⑤6-8月南半球冬季高地常降大雪致山口结冰，自驾需极度谨慎并优先选10-4月温暖花草季前往！",
    wuhanDirectDriveComparison: {
      totalKmFromWuhan: 17500,
      highwayRoute: "不可行陆路跨洲线（须穿越中亚、中东与东非战乱泥泞长廊逾17,500公里并办十余国海关车辆通行证）",
      extraDrivingDays: 55,
      estimatedTollsRmb: 6600,
      estimatedFuelRmb: 21000,
      verdict: "从武汉陆路驾车赴天空王国绝不现实。完美策略：武汉飞约堡机场直接提4×4四驱车，4.5小时经自由邦金门高地直入马塞卢，15天走完天空王国大环线再经萨尼山口优雅返回约堡！",
    },
  },
  foreignerRestrictions: {
    intro: "赴莱索托最关键的双证铁律：**提前办妥莱索托e-Visa（约150美元，审批偏慢务必提前1个月申请！）+ 必须持有南非多次入境签证**（否则离开莱索托将无法重新踏入南非返程！）。全境海拔1400米以上，**100%零疟疾风险**，无需服防疟药！",
    details: "莱索托马洛蒂（LSL）与南非兰特（ZAR）**1:1完全等值挂钩**，全境商店、加油站、酒店与餐厅100%直接收南非兰特现钞（但离开莱索托后马洛蒂在南非基本拒收，离境前花光马洛蒂只保留兰特即可！）。莱索托人（巴索托族）淳朴豪爽，身披醒目彩色羊毛毯（Basotho Blanket）与佩戴锥形巴索托草帽（Mokorotlo）是世界级人文奇观。",
    visaPolicy: "中国普通护照须提前通过莱索托官方电子签官网（evisalesotho.com）在线申请单次或多次旅游签：常规签证费高达**150美元（约1,088元）**且审核周期波动较大（常规2-4周，偶有延迟务必提前45天递交！需上传护照、照片、在职/资金证明、约堡往返机票及全程莱索托住宿单）。**重中之重**：莱索托被南非360度包围，你必须持**南非多次入境签（Multiple Entry）**才可顺利“南非→莱索托→南非”闭环出入境！若由黄热病疫区转机抵南非须备黄热病小黄本。",
    drivingLicensePolicy: "严格靠左行驶（右舵车）。中国驾照原件+官方英文公证件/认证翻译件全境通用；在南非约堡提车时**务必向车行书面购买并领取加盖公章的《莱索托跨国授权书（Cross-Border Letter）》**与车辆行驶证复印件，过马塞卢与萨尼口岸海关必查！",
    paymentAndCash: "南非兰特（ZAR）与莱索托马洛蒂（LSL）1:1通用！马塞卢大超市、加油站与主要旅舍（Semonkong / Malealea / Sani Mountain）均支持刷Visa/Mastercard实体卡，但山区村庄骑马向导小费、手工巴索托草帽、路边炭烤羊排与偏远加油站必须用兰特/马洛蒂现金！建议在南非过境前或马塞卢FNB/Standard Lesotho Bank ATM取R3,000现金备用。",
    localAppBarriers: "莱索托全境无Uber！除了高自由度四驱自驾外，非自驾客可依靠马塞卢至塞蒙孔/马莱莱亚/莫霍特隆的本地小巴（4+1共享出租或Combi中巴）及德班/安德伯格发往萨尼山口的四驱跟团日游；山区大部分山谷手机信号断续，务必提前离线下载 **Maps.me / Organic Maps** 与 **Google Maps 莱索托整国离线地图**！",
    permitsAndSafetyTips: [
      "【双重签证致命核查】千万不要只拿南非单次签进莱索托！一旦出南非进入莱索托，单次南非签即作废，回程过萨尼山口或马塞卢桥会被南非边检拒绝入境导致滞留！行前办南非签时务必勾选多次（Multiple Entry）。",
      "【高海拔温差与高原反应】莱索托海拔1500-3240米，昼夜温差常达20°C！即便是南半球盛夏1月，塞蒙孔与萨尼山口晚间也常降至5-8°C且山风刺骨，6-8月更会下暴雪跌至零下10°C，必带冲锋衣、抓绒/轻羽绒与保暖帽！",
      "【萨尼山口边检准点关门】莱索托高海拔口岸萨尼顶（Sani Top）与南非山脚边检严格仅在**06:00-18:00开放**（遇大雪浓雾可能临时封闭！），切记预留充裕下山时间在16:00前通过关口。",
      "【马塞卢夜间防扒与骑马安全】莱索托山区村落民风极其淳朴友好，但首都马塞卢夜间切勿独自步行穿行闹市偏巷；在塞蒙孔与马莱莱亚骑巴索托矮马下峡谷须穿包趾防滑鞋与耐磨长裤、遵从牵马向导口令。",
      "【绝对无疟疾红利】因海拔过高蚊虫无法传播疟原虫，莱索托全境属零疟疾安全区，带老人或怕吃抗疟药的旅人极其友好！",
    ],
  },
  simOptions: [
    sim(
      "马塞卢过境商区官方营业厅（山区信号霸主首选）",
      "Vodacom Lesotho",
      55,
      "30天 / 10GB-15GB 4G高速流量 + 本地语音",
      30,
      2,
      true,
      "莱索托网络覆盖率遥遥领先的第一巨头，连塞蒙孔、卡采大坝、莫霍特隆与萨尼顶附近都有稳健信号！",
      "跨过马塞卢桥进城5分钟即见Pioneer Mall红色Vodacom营业厅，持护照实名开卡（仅约M140即55元搞定10GB+流量！），顺便支持M-Pesa当地扫码。",
      "https://www.vodacom.co.ls/"
    ),
    sim(
      "全境唯二强力竞争对手（高原东部备选）",
      "Econet Telecom Lesotho (ETL)",
      52,
      "30天 / 12GB 4G数据套餐",
      30,
      2,
      true,
      "莱索托第二大本土全业务运营商，资费极为亲民，在马塞卢、塔巴采卡与部分山区镇表现不俗。",
      "同样须持护照在Pioneer Mall或镇区门店实名注册激活，双人同行推荐一人Vodacom、一人Econet互补。",
      "https://www.etl.co.ls/"
    ),
    sim(
      "南非实体卡跨国漫游衔接（省去频繁换卡折腾）",
      "Vodacom South Africa / MTN SA（开通南部非洲漫游包）",
      110,
      "15天 / 南部非洲跨国漫游流量叠加包",
      15,
      1,
      true,
      "从约翰内斯堡落地买南非卡若直接开通短途漫游，刚过马塞卢桥立刻不断网导航进城！",
      "但长期漫游单价仍高于莱索托本地Vodacom 55元大流量卡，建议进马塞卢城后换插本地卡更划算。",
      "https://www.vodacom.co.za/"
    ),
    sim(
      "国际数字eSIM与国内漫游包（保号收银行验证码）",
      "Airalo / Nomad 莱索托eSIM 或中国移动无忧行漫游包",
      165,
      "15天 / 3GB-5GB 流量（走Vodacom网络）",
      15,
      1,
      false,
      "免跑营业厅、落地过境即刻联网，主卡保留国内号收信用卡预授权验证码。",
      "塞赫拉巴泰贝世界遗产高原腹地基本无基站覆盖，出发前务必缓存Maps.me全莱索托离线地图。",
      "https://www.airalo.com/lesotho-esim"
    ),
  ],
  seasons: {
    bestSeason: "10-4月（南半球温暖青绿季：漫山野花翠绿、192米瀑布水量最磅礴、萨尼山口不封雪！）",
    intro: "与低海拔热晒非洲截然不同，高海拔天空王国莱索托最宜人的反而是**南半球温暖春夏（10-4月）**！此时满山绿草野花宛如瑞士阿尔卑斯、马莱楚尼亚内瀑布洪流轰鸣且绝无大雪封山困扰；6-8月严冬虽可看稀奇的“非洲滑雪场（Afriski）”与冰瀑，但高地严寒动辄零下且萨尼山口常因积雪封路。",
    spring: season(
      "（南半球10-11月春）全年黄金启幕季！山谷野花绽放、气温回暖晴朗少雷雨。",
      "寒冬退散、高山牧草返青，白昼20-25°C极其适合骑巴索托矮马与徒步塞赫拉巴泰贝奇石公园，萨尼山口路况干爽畅通！",
      "8-23°C",
      "中（骑马徒步黄金窗）",
      "中等偏上（1.05x-1.18x）",
      "高山野花草甸、清澈通透卡采巨坝、无雪畅行萨尼山口天路。"
    ),
    summer: season(
      "（南半球12-2月夏）马莱楚尼亚内192米瀑布满水巅峰！漫山翠绿似川西盛夏，午后偶有短雷阵雨。",
      "高海拔令盛夏白昼仅24-28°C无比凉爽避暑！午后山间常降1小时爽快雷雨随即放晴现彩虹，唯一须注意雨后塞赫拉巴泰贝土路泥泞必用四驱。",
      "12-27°C",
      "中高（圣诞元旦南非度假客）",
      "高位旺季（1.15x-1.32x）",
      "192米大瀑布最震撼满水轰鸣、苍翠如瑞士的非洲高山草甸、反季避暑天堂。"
    ),
    autumn: season(
      "（南半球3-5月初秋）全年摄影与自驾性价比之王！雨季刚歇瀑布仍丰、天高云淡金草漫山！",
      "3-4月雨水基本停歇、空气透亮能见度破百公里，白昼温润、山谷渐染金黄，游客骤减且尚未下雪，是四驱穿越天空王国最舒服的黄金窗！",
      "6-21°C",
      "中低（清幽舒朗）",
      "性价比极佳（0.88x-1.00x）",
      "清晰无雾萨尼山口全景、水量依然壮观的大瀑布、金秋漫山草帽牧民。"
    ),
    winter: season(
      "（南半球6-8月干冷冬）晴朗湛蓝可拍“非洲雪山冰瀑”与Afriski滑雪，但极其寒冷且山口偶封雪！",
      "高地白昼晒太阳约10-14°C、入夜暴跌至-8°C至0°C！马莱楚尼亚内瀑布常结成奇幻巨大冰柱，更能打卡非洲罕见滑雪场Afriski，惟自驾萨尼山口须紧盯雪情防冰冻封路。",
      "-6至14°C（山顶常降雪）",
      "低（滑雪季7月周末小高峰）",
      "全年较低（0.78x-0.90x）",
      "魔幻的非洲高山雪景与冰瀑奇观、Afriski非洲滑雪打卡、超清冷冽星空。"
    ),
  },
  stayZones: toMap([
    zone(
      "ls-maseru-morija",
      "马塞卢·莫里亚",
      "Maseru / Morija / Thaba Bosiu",
      "首都马塞卢安全绿区与巴索托建国圣山文化带（Maseru / Thaba Bosiu / Morija）",
      "跨越卡利登河大桥入城5分钟即抵换汇办卡中枢，向东半小时便是建国圣山塔巴博修与百年书香古镇莫里亚！",
      "马塞卢本身节奏朴实、消费极亲民，建议第一晚驻扎在历史气息浓厚的塔巴博修文化村或莫里亚树荫花园客栈（180-290元），清晨推窗即是连绵砂岩桌山与牧歌晨雾。",
      [
        hotel("ls-h-msu-1", "马塞卢阿瓦尼高原地标酒店", "Avani Lesotho Hotel & Casino", "独立双人间", 680, 1020, 4.4, 1180, -29.3088, 27.4985, "俯瞰马塞卢山谷的老牌绿地度假酒店，安保严密、配恒温泳池与全城最佳烤肉自助。", "商务与高品质过境中转首选。", { fallback: true, fallbackNote: "首都标志性四星高坡酒店高于300元档，列为品质备选；文化古镇与城郊有众多超高分百元客栈。" }),
        hotel("ls-h-msu-2", "莫里亚花园历史客栈", "Morija Guest Houses & Cultural Hub", "特色民宿", 185, 290, 4.7, 420, -29.6285, 27.5112, "坐落于1833年莱索托文化与印刷发源地莫里亚古镇！百年红砖砂岩小院绿树环抱，步行即抵博物馆与恐龙足印山！", "女主人热情如家人，供应地道巴索托炖羊排家常晚宴，静谧安全到极致。"),
        hotel("ls-h-msu-3", "塔巴博修巴索托文化村石屋", "Thaba Bosiu Cultural Village Chalets", "特色民宿", 235, 345, 4.5, 680, -29.3645, 27.6615, "正对莱索托开国明君莫舒舒一世圣山“黑夜之山”脚下！全部按传统巴索托石砌圆屋（Rondavel）筑造，配草帽形博物馆！", "清晨沐浴圣山第一缕金光徒步登顶，历史沉浸感全莱索托第一！"),
        hotel("ls-h-msu-4", "马塞卢背包客花园旅舍", "Maseru Backpackers / Foothills Guesthouse", "高分青旅床位", 125, 240, 4.4, 390, -29.3215, 27.4885, "距马塞卢桥口岸与Pioneer Mall仅8分钟车程的整洁院落旅舍，院内安全免费泊四驱车、含热早餐。", "方便入境首日办Vodacom卡、超市大采购后安稳过渡。"),
        hotel("ls-h-msu-5", "罗马山谷大学城青旅客栈", "Trading Post Guest House Roma", "特色民宿", 215, 315, 4.6, 510, -29.4525, 27.7215, "建于1903年百年老石砌驿站的网红花园客栈！位于前往塞蒙孔与马莱莱亚必经的翠绿罗马山谷，壁炉温暖、古董满屋！", "庭院鸟鸣溪潺，距莱索托国立大学与红岩绝壁仅一步之遥。"),
      ]
    ),
    zone(
      "ls-semonkong-malealea",
      "塞蒙孔·马莱莱亚",
      "Semonkong / Malealea",
      "192米飞瀑大本营“烟雾之地”与马莱莱亚草帽峡谷村（Semonkong / Malealea）",
      "莱索托灵魂核心双星！在海拔2200米的塞蒙孔骑巴索托山地矮马俯瞰非洲最高单级飞瀑马莱楚尼亚内，再宿百年传奇社区营地马莱莱亚听牧童手制金属乐队夜唱！",
      "塞蒙孔旅舍（Semonkong Lodge）与马莱莱亚旅舍（Malealea Lodge）是全南部非洲户外圈传奇地标，均设有超高性价比石屋宿舍、营位与经济双人圆屋（95-295元），直接对接官方认证巴索托骑马队！",
      [
        hotel("ls-h-sem-1", "塞蒙孔河岸石砌茅屋酒店(豪华套房)", "Semonkong Lodge (En-suite Rondavels)", "独立双人间", 580, 880, 4.7, 1340, -29.8415, 28.0462, "建于奔腾马莱楚尼亚内河畔的传奇石屋茅草度假营，自带全莱索托最火壁炉驴子酒吧（Duck & Donkey Tavern）！", "壁炉炭火噼啪作响，与来自全世界的硬核四驱与骑马探险客把酒言欢。", { fallback: true, fallbackNote: "塞蒙孔传奇河岸独立石砌套房旺季高于300元档，列为升级备选；同营地宿舍圆屋与露营仅百元即可共享全部壁炉与马队！" }),
        hotel("ls-h-sem-2", "塞蒙孔传奇河岸背包客石屋与营地", "Semonkong Lodge (Backpackers & Camp)", "高分青旅床位", 115, 245, 4.7, 1120, -29.8418, 28.0465, "只需一百多块就能入住大名鼎鼎的塞蒙孔河畔石砌暖炉宿舍或草坪营地，无缝参加次日巴索托矮马深入192米飞瀑峡谷远征！", "壁炉大堂暖气足、热水滚烫，夜晚漫天高原星河清冷璀璨。"),
        hotel("ls-h-sem-3", "马莱莱亚百年峡谷社区旅舍(经济圆屋)", "Malealea Lodge & Pony Trek Centre (Budget/Dorm)", "特色民宿", 135, 285, 4.7, 1480, -29.8265, 27.6062, "全南部非洲最负盛名的“草帽村落骑马天堂”！由1905年老商站改建，每晚当地牧童用废油桶与铁丝自制乐器献上感人合唱！", "提供平价传统茅草圆屋、石屋床位与绝佳山谷晚霞草坪，强烈建议连住两晚彻底融入巴索托温情！"),
        hotel("ls-h-sem-4", "莫霍洛瀑布景观社区石屋", "Maletsunyane Falls Community Guesthouse", "特色民宿", 155, 265, 4.5, 310, -29.8620, 28.0525, "更靠近192米飞瀑峡谷悬崖的质朴巴索托村民自营石屋，清晨步行20分钟即可独享无游客干扰的瀑布晨雾！", "村民大妈现烤农家高粱面包与炖羊汤，极富人情味且直惠社区。"),
        hotel("ls-h-sem-5", "塞蒙孔高山驿站平价双人间", "Semonkong High Altitude Inn", "独立双人间", 215, 298, 4.4, 280, -29.8455, 28.0512, "位于塞蒙孔镇高坡上的整洁独立暖气双人间，带电热毯与独立卫浴，怕冷又想控费的双人自驾客首选！", "开车5分钟即抵瀑布主马场与加油站，补给便利。"),
      ]
    ),
    zone(
      "ls-katse-bokong",
      "卡采巨坝·博科恩",
      "Katse Dam / Bokong / Afriski",
      "非洲屋脊3090米博科恩云崖、翡翠卡采大坝与马鲁蒂雪山（Katse / Bokong / Oxbow）",
      "驰骋海拔破三千米的“非洲屋脊”绝美盘山天路！住进俯瞰185米非洲最高双曲混凝土巨坝的翡翠山城与海拔3000米马鲁蒂冰瀑山谷！",
      "卡采大坝（Katse Dam）将奔腾群山化作深蓝壮阔的高原峡湾湖泊，周边马鲁蒂高山草甸与奥克斯博（Oxbow）河谷气候凉爽如瑞士，提供众多高性价比高山石屋与生态营地。",
      [
        hotel("ls-h-kat-1", "马利巴高山豪华生态石屋酒店", "Maliba Mountain Lodge (Tsehlanyane NP)", "独立双人间", 1180, 1850, 4.8, 720, -28.9265, 28.4315, "隐藏在塞赫拉尼亚内国家公园原始森林溪流边的全莱索托第一五星高山生态木屋！", "四周冰泉翠谷、星河垂挂，是天空王国顶级奢享标杆。", { fallback: true, fallbackNote: "国家公园核心顶级五星木屋远高于300元档，列为奢享备选；同公园河岸营地与卡采镇客栈极其亲民！" }),
        hotel("ls-h-kat-2", "塞赫拉尼亚内国家公园河畔平价木屋与营地", "Maliba River Lodge & Tšehlanyane Camp (Budget)", "特色民宿", 185, 298, 4.6, 540, -28.9285, 28.4295, "紧邻豪华木屋共享同一片绝美冰溪原始林谷！预算住河畔平价山屋或露营位即可免费徒步翠绿深潭与红岩步道！", "夏秋林间杜鹃野花烂漫、溪水清澈见底，完全没有非洲暑热。"),
        hotel("ls-h-kat-3", "卡采翡翠湖畔观坝客栈", "Katse Lodge (Standard Wing)", "独立双人间", 245, 365, 4.4, 620, -29.3365, 28.5015, "正对壮阔卡采翡翠高山湖与185米世界工程奇迹巨坝的山巅老牌客栈！清早推窗见晨雾飘浮在深蓝大坝水面上如仙境！", "距卡采大坝导览中心仅5分钟车程，餐厅可尝大坝现捞冰水虹鳟鱼！"),
        hotel("ls-h-kat-4", "奥克斯博马鲁蒂高地石屋旅舍", "New Oxbow Lodge (Budget / Backpackers)", "特色民宿", 195, 298, 4.5, 890, -28.7652, 28.6545, "海拔2550米马鲁蒂河畔的传奇高原飞钓与冬季滑雪大本营！距离海拔3222米Afriski非洲滑雪场仅20分钟车程！", "温暖红砖壁炉、热腾腾高原羊肉汤与满山野花草甸令人沉醉。"),
        hotel("ls-h-kat-5", "卡采村社区传统花园民宿", "Katse Village Highland B&B", "独立双人间", 165, 265, 4.4, 240, -29.3412, 28.4968, "质朴洁净的卡采高山社区家庭客栈，配厚实巴索托纯羊毛毯与热乎淋浴，极方便次日南穿高山天路直奔东部秘境！", "物价极低且停车安全宽敞。"),
      ]
    ),
    zone(
      "ls-sehlabathebe-sani",
      "塞赫拉巴泰贝·萨尼山口",
      "Sehlabathebe / Sani Top",
      "世界双遗产奇石湿地高原与海拔2874米萨尼顶“非洲最高酒吧”（Sehlabathebe / Sani Pass）",
      "莱索托最狂野孤绝的东部屋脊终章！深入游人绝迹的世界自然文化双遗产塞赫拉巴泰贝奇岩公园，最后站在海拔2874米萨尼悬崖喝一杯“非洲最高酒吧”冰啤再俯冲德拉肯斯堡绝壁！",
      "萨尼山口顶（Sani Top）直面南非德拉肯斯堡连绵两百公里的锯齿雪壁大断崖，住在崖边传奇背包客圆屋（仅145-295元）守望云海日出，绝对是毕生炫耀级旅行勋章！",
      [
        hotel("ls-h-san-1", "萨尼山巅悬崖石屋度假村(崖景套房)", "Sani Mountain Escape (Cliff Chalets)", "独立双人间", 680, 1080, 4.7, 1520, -29.5842, 29.2865, "紧贴海拔2874米萨尼大断崖悬崖边缘的传奇酒店，拥有全球打卡率最高的“非洲最高酒吧（Highest Pub in Africa）”！", "窗外就是垂直骤降千米的南非夸祖鲁纳塔尔无尽群山与日出云海！", { fallback: true, fallbackNote: "萨尼崖顶独立壁炉套房旺季高于300元档，列为纪念日备选；同度假村背包客石屋圆顶房仅两百元档即可同享最高酒吧与日出！" }),
        hotel("ls-h-san-2", "萨尼山口顶背包客圆屋与云海营地", "Sani Mountain Escape (Backpackers Rondavels)", "高分青旅床位", 155, 285, 4.7, 1180, -29.5845, 29.2862, "花不到两百元睡在海拔2874米“非洲最高酒吧”隔壁石砌暖炉圆顶屋！推门三步即占绝壁日出第一排机位与晚间壁炉牛尾炖锅！", "四驱车直接停在世界尽头般的山口悬崖草坪上，酷到无以复加！"),
        hotel("ls-h-san-3", "塞赫拉巴泰贝世界遗产官营生态木屋与营地", "Sehlabathebe National Park Lodge & Camp", "特色民宿", 195, 298, 4.6, 380, -29.8955, 29.1185, "直接住进全莱索托最隐世的联合国世界自然文化双遗产公园腹地！四周遍布奇诡砂岩巨拱、野马群与两千五百米高原碧水池！", "公园里经常一整天只有你一台四驱车，极致纯净震撼心灵！"),
        hotel("ls-h-san-4", "莫霍特隆高地石头驿站", "Mokhotlong Hotel / Senqu Hotel", "独立双人间", 195, 295, 4.3, 410, -29.2885, 29.0645, "莱索托东部最高海拔省会莫霍特隆（2200米）的整洁中转老旅舍，距南部非洲最高峰塔巴纳恩特莱尼亚纳（3482m）山口极近！", "是衔接卡采大坝、塞赫拉巴泰贝与萨尼山口的理想加油补给休整站。"),
        hotel("ls-h-san-5", "安德伯格山脚德拉肯斯堡花园客栈(下山口首站)", "Sani Lodge Backpackers Underberg (ZA Side)", "高分青旅床位", 145, 275, 4.7, 1080, -29.6625, 29.4425, "第14天盘旋惊险萨尼发卡天路顺利降落南非德拉肯斯堡山脚的第一座传奇绿荫旅舍！泳池草坪正对巍峨雪壁，洗尽高山风尘备战次日轻松回约堡！", "口碑在南部非洲户外圈封神，拥有超棒家庭自酿精酿与山脚徒步小径。"),
      ]
    ),
  ]),
  restaurants: toMap([
    // Maseru & Morija & Roma (7)
    rest("ls-r-msu-1", "No.7 Restaurant 马塞卢百年老宅庭院烤肉馆", "No.7 Restaurant Maseru", "马塞卢·莫里亚", ["lunch", "dinner"], "马塞卢口碑第一花园烧烤西非菜", 4.6, 1140, -29.3145, 27.4842, "马塞卢最受外交官与旅人追捧的绿树老宅餐厅！必尝软嫩入味的巴索托慢炖羊腱、草饲炭烤牛排与清凉本地马鲁蒂拉格啤酒！", "院落安全雅致、价格透明实惠（主菜约55-82元），入境首晚绝佳打开方式！", "Maseru's top garden restaurant—tender slow-braised lamb, juicy steaks, and crisp Maluti lagers.", [["巴索托香草慢炖嫩羊排配玉米糊", "Basotho Braised Lamb & Papa", "1份", 76], ["炭烤250克高原牧场臀排", "Highland 250g Rump Steak", "1份", 82], ["南非香肠配辣蔬与野菠菜", "Boerewors, Chakalaka & Moroho", "1份", 54], ["莱索托国民马鲁蒂啤酒", "Maluti Premium Lager 340ml", "1瓶", 16]]),
    rest("ls-r-msu-2", "Café What? 马塞卢文艺书咖早午餐馆", "Café What? Maseru", "马塞卢·莫里亚", ["breakfast", "lunch"], "首都时尚复古早午餐与手冲", 4.6, 980, -29.3168, 27.4892, "藏在马塞卢老商业院落里的宝藏文艺咖啡馆！满墙本土涂鸦艺术、醇香澳白、热压牛肉吐司与手工胡萝卜蛋糕深受年轻人喜爱。", "出城自驾赴塔巴博修与塞蒙孔前先吃一顿扎实元气早午餐并顺带两杯冰美式路上喝！", "Quirky, creative Maseru café serving top espresso, loaded breakfast wraps, and homemade cakes.", [["高原培根牛油果早午餐卷饼", "Café What Breakfast Wrap", "1份", 52], ["炭烤辣鸡芝士热压帕尼尼", "Peri-Peri Chicken Cheese Panini", "1份", 48], ["手工现烤肉桂胡萝卜蛋糕", "Spiced Carrot Cake Slice", "1块", 24], ["双份澳白咖啡", "Double Flat White", "1杯", 18]]),
    rest("ls-r-msu-3", "Thaba Bosiu Cultural Kitchen 建国圣山传统圆屋食堂", "Thaba Bosiu Cultural Village Restaurant", "马塞卢·莫里亚", ["breakfast", "lunch", "dinner"], "地道巴索托王室风味传统菜", 4.4, 580, -29.3645, 27.6615, "就在开国圣山塔巴博修脚下草帽穹顶传统餐厅里！一次尝遍巴索托国民玉米糊Papa、野生绿叶菜Moroho、炖牛尾与传统发酵高粱甜粥Motoho！", "文化氛围十足且消费实惠，爬完圣山下来吃一碗热乎炖肉瞬间满血！", "Traditional Basotho feast beneath the historic mountain—try hearty oxtail, moroho greens, and tangy motoho.", [["巴索托传统慢炖牛尾配玉米糊", "Basotho Stewed Oxtail & Papa", "1份", 68], ["清炒高原野生菠菜叶与南瓜", "Moroho Wild Greens & Pumpkin", "1份", 24], ["传统微酵高粱浓饮(Motoho)", "Traditional Motoho Sorghum Drink", "1杯", 14], ["炭烤农家山羊排配辣酱", "Grilled Highland Mutton Chops", "1份", 66]]),
    rest("ls-r-msu-4", "Morija Arts & Café 莫里亚百年古镇红砖花园茶屋", "Morija Museum & Arts Café", "马塞卢·莫里亚", ["breakfast", "lunch"], "书香古镇绿荫手工烘焙轻食", 4.6, 460, -29.6285, 27.5112, "紧邻1833年百年莫里亚博物馆与古老印刷所的宁静小茶屋！现烤全麦司康、自制高山炖肉派与现煮手冲咖啡温暖治愈。", "在绿树鸟鸣中听馆员讲述莱索托百年建国史与莫舒舒一世的外交智慧，惬意非凡！", "Peaceful historic courtyard in Morija offering homemade pies, fresh scones, and rich local history.", [["现烤巴索托羊肉酥皮派配沙拉", "Homemade Highland Lamb Pie", "1份", 48], ["农庄自制全麦司康配果酱", "Warm Wholewheat Scones & Jam", "2个", 24], ["番茄烤蔬菜热浓汤配硬包", "Hearty Highland Veg Soup", "1碗", 34], ["现磨滤泡热咖啡", "Fresh Mountain Coffee", "1杯", 16]]),
    rest("ls-r-msu-5", "Trading Post Veranda 罗马山谷百年驿站家常餐厅", "Trading Post Guest House Kitchen Roma", "马塞卢·莫里亚", ["breakfast", "lunch", "dinner"], "1903年石砌老驿站壁炉家常菜", 4.7, 410, -29.4525, 27.7215, "推开厚重木门仿佛回到1903年高原老商站！壁炉暖火旁供应农场现烤面包、高山炖羊肩与自制苹果酥，温暖到想多住一晚！", "驱车经过罗马山谷前往塞蒙孔或马莱莱亚极顺路的宝藏午餐点。", "Historic 1903 sandstone veranda serving wholesome slow-cooked lamb stews and fresh farm bread.", [["百年驿站慢炖迷迭香羊肩", "Slow-cooked Rosemary Lamb Stew", "1份", 72], ["现烤芝士菠菜农庄咸派", "Spinach & Cheddar Farm Quiche", "1份", 48], ["热焦糖苹果酥配香草奶油", "Warm Apple Crumble & Custard", "1份", 26], ["热南非红灌木茶", "Hot Rooibos Tea Pot", "1壶", 14]]),
    rest("ls-r-msu-6", "Maseru Shisa Nyama & Braai 马塞卢国民街头炭烤羊排排档", "Maseru Central Braai & Papa Stall", "马塞卢·莫里亚", ["lunch", "dinner"], "超低价街头现切现烤炭火肉", 4.4, 520, -29.3132, 27.4795, "马塞卢白昼最具烟火气的高性价比街头炭烤！仅需38元就能大口啃刚离炭火的鲜嫩牧场羊排、牛肉肠与热玉米糊！", "巴索托牧羊人放养在纯净高山草甸的羊肉毫无膻味、肉香极纯正！", "Unbeatable local braai in Maseru—smoky free-range highland lamb chops and steaming papa for a few maloti.", [["高山牧场现烤带骨羊排配玉米糊", "Highland Charcoal Lamb Chops & Papa", "1份", 46], ["炭火烤农夫牛肉香肠配辣蔬", "Grilled Boerewors & Chakalaka", "1份", 36], ["清炒高原甘蓝番茄菜", "Sauteed Cabbage & Tomato Relish", "1份", 14], ["冰镇莱索托姜啤汽水", "Stoney Ginger Beer", "1罐", 12]]),
    rest("ls-r-msu-7", "Regal Pioneer Mall Grill 先锋商城快捷西葡餐吧", "Ocean Basket / Pioneer Grill Maseru", "马塞卢·莫里亚", ["breakfast", "lunch", "dinner"], "安全商场便捷简餐与烤鸡", 4.4, 890, -29.3185, 27.4820, "就在马塞卢办Vodacom卡与大超市采买的Pioneer Mall内！空调干净、支持刷卡，单点半只霹雳辣烤鸡或烤鱼饭约55-68元极其省事。", "适合首日入境采购或最后归途高效快速补充热食。", "Clean, reliable mall dining right next to Vodacom and supermarkets—great peri-peri chicken and grilled fish.", [["明火霹雳辣炭烤半鸡配薯条", "Half Peri-Peri Grilled Chicken", "半只", 56], ["香煎蒜蓉海鱼柳配米饭", "Garlic Butter Grilled Hake & Rice", "1份", 64], ["农夫培根煎蛋热早餐", "Pioneer Morning Breakfast", "1份", 48], ["鲜榨橙汁冰饮", "Chilled Orange Juice", "1杯", 16]]),

    // Semonkong & Malealea (6)
    rest("ls-r-sem-1", "Duck & Donkey Tavern 塞蒙孔驴子与鸭子传奇壁炉酒馆", "Duck & Donkey Tavern Semonkong Lodge", "塞蒙孔·马莱莱亚", ["breakfast", "lunch", "dinner"], "高原峡谷传奇壁炉酒馆烤肉", 4.8, 1280, -29.8415, 28.0462, "全莱索托名气与氛围双冠王的石头壁炉酒馆！骑了一整天巴索托矮马冻得指尖发红，一推门钻进熊熊炉火旁大口啃高山羊排配冰镇马鲁蒂啤酒简直人生巅峰！", "单点招牌羊排、自制牛肉汉堡与现烤薄饼人均65-85元，夜夜欢歌笑语不断！", "Legendary roaring-fireplace stone tavern—warming highland lamb curry, hearty burgers, and icy Maluti beers.", [["塞蒙孔高山香辣慢炖羊肉饭", "Semonkong Highland Lamb Curry", "1份", 72], ["驴子酒馆招牌双层芝士牛肉堡", "Duck & Donkey Beef Burger & Chips", "1份", 62], ["炭烤牧场羊排配烤土豆角", "Grilled Mountain Lamb Chops", "1份", 78], ["莱索托马鲁蒂冰镇拉格", "Maluti Lager 340ml", "1瓶", 16]]),
    rest("ls-r-sem-2", "Semonkong Village Braai & Café 烟雾镇集市烟火烤肉摊", "Semonkong Local Braai Kitchen", "塞蒙孔·马莱莱亚", ["breakfast", "lunch"], "高海拔小镇平价炭烤与热粥", 4.4, 290, -29.8445, 28.0495, "塞蒙孔土路集市边身披毛毯牧民们聚集的滚烫炭火烤肉摊！不到35元就能吃上现烤带骨高山羊肉块、热玉米糊与甜发酵高粱粥Motoho！", "最真实的巴索托山地市井烟火，喝一碗暖胃高粱热饮防高寒超管用！", "Real highland village atmosphere—wrap up in a blanket and tuck into sizzling mutton chops and warm papa.", [["集市炭火现烤高山带骨羊肉", "Village Braai Mutton & Papa", "1份", 38], ["现烤农家全麦厚面包(Likahare)", "Fresh Basotho Steamed Bread (Leqebekoane)", "1份", 16], ["巴索托传统微酵高粱饮", "Local Motoho Drink", "1杯", 12], ["热红茶配鲜奶", "Hot Mountain Milk Tea", "1杯", 10]]),
    rest("ls-r-sem-3", "Malealea Lodge Boma Dining 马莱莱亚百年峡谷家常餐馆", "Malealea Lodge Restaurant", "塞蒙孔·马莱莱亚", ["breakfast", "lunch", "dinner"], "百年商站峡谷烤肉与自炊自助", 4.7, 940, -29.8265, 27.6062, "群山草帽村环抱的温馨木顶餐厅！清晨现煎丰盛骑马大早餐、午后炭烤牛肉汉堡与晚间家常高山炖羊排伴着当地牧童铁桶合唱令人热泪盈眶！", "价位公道厚道，也可自带食材于风景无敌的峡谷厨房自炊炭烤。", "Heartwarming mountain-valley dining accompanied by the famous Malealea village youth choir—wholesome and unforgettable.", [["马莱莱亚传统炖羊排配土豆泥", "Malealea Braised Lamb & Mash", "1份", 74], ["峡谷炭烤香肠牛肉热汉堡", "Canyon Boerewors & Beef Burger", "1份", 58], ["清晨骑马元气双蛋培根大早餐", "Pony Trekker's Full Breakfast", "1份", 52], ["马尔瓦焦糖热布丁配奶油", "Warm Malva Pudding", "1份", 24]]),
    rest("ls-r-sem-4", "Malealea Village Tea Hut 马莱莱亚山村手工油炸饼茶屋", "Malealea Community Bakery & Tea", "塞蒙孔·马莱莱亚", ["breakfast", "lunch"], "巴索托草帽村落农家现炸热饼", 4.6, 260, -29.8240, 27.6095, "骑马或徒步深入峡谷村落中途最暖心的农家小院！村里阿姨现炸金黄蓬松的巴索托油饼（Makoenya）配滚烫甜奶茶只要18元！", "边啃热腾腾炸面团边与穿着彩毯的巴索托老奶奶唠家常，温暖至极！", "Warm hospitality inside a real Basotho village—pillowy fried dough balls (makoenya) and sweet hot tea.", [["巴索托现炸金黄香软油饼(Makoenya)", "Fresh Fried Makoenya Doughnuts", "4个", 16], ["农家现蒸传统玉米窝头与豆泥", "Steamed Cornbread & Bean Stew", "1份", 28], ["高山草本薄荷热茶", "Wild Mountain Mint Tea", "1杯", 12], ["炭火现烤甜玉米", "Roasted Highland Corn", "1根", 10]]),
    rest("ls-r-sem-5", "Maletsunyane Rim Picnic Pack 192米瀑布悬崖马背荒野野餐", "Semonkong Pony Trek Picnic Basket", "塞蒙孔·马莱莱亚", ["lunch"], "大瀑布绝壁草甸现制骑马野餐", 4.8, 420, -29.8685, 28.0535, "骑马跋涉两小时抵达192米马莱楚尼亚内瀑布对面悬崖草甸！打开塞蒙孔旅舍现做打包的炭烤鸡肉卷、奶酪苹果与保温热茶，直面轰鸣白瀑享绝世野餐！", "清凉高空气里每一口三明治都香出天际，切记把全部包装纸带回不留一丝垃圾！", "Unforgettable cliff-edge picnic facing Africa's tallest single-drop waterfall after a thrilling pony trek.", [["旅舍现做烤鸡牛油果卷饼", "Packed Grilled Chicken Wrap", "1份", 46], ["高原风干牛肉条与奶酪块", "Highland Biltong & Cheddar Pack", "1份", 38], ["现烤燕麦坚果能量棒与脆苹果", "Oat Crunch Bar & Fresh Apple", "1套", 18], ["保温壶高原热红茶", "Flask of Hot Rooibos Tea", "1份", 14]]),
    rest("ls-r-sem-6", "Mafeteng / Roma Highway Pies 公路驿站现烤热肉派", "Roma Valley Roadside Bakery", "塞蒙孔·马莱莱亚", ["breakfast", "lunch"], "山谷自驾途中现烤派与热咖啡", 4.3, 310, -29.4560, 27.7165, "往返塞蒙孔与马莱莱亚盘山天路中途最救命的热派烘焙铺！滚烫酥脆的黑椒牛肉派与羊肉派配热美式仅38元。", "山路海拔高易饿，车里常备两只热派与一盒水果极其舒心。", "Handy highland highway pitstop for flaky hot pepper-steak and mutton pies.", [["现烤高山黑椒羊肉酥皮派", "Hot Highland Mutton Pie", "1个", 26], ["经典牛肉洋葱肉汁派", "Steak & Kidney / Onion Pie", "1个", 24], ["香肠卷配番茄酱", "Warm Sausage Roll", "1个", 20], ["热美式滤泡咖啡", "Hot Filter Coffee", "1杯", 14]]),

    // Katse Dam, Bokong & Oxbow (6)
    rest("ls-r-kat-1", "Katse Lodge Trout Dining 卡采翡翠大坝虹鳟鱼景观餐厅", "Katse Lodge Restaurant", "卡采巨坝·博科恩", ["breakfast", "lunch", "dinner"], "海拔两千米高山水库冷水虹鳟", 4.5, 580, -29.3365, 28.5015, "俯瞰185米宏伟卡采双曲大坝与深蓝湖面的高地明珠餐厅！必尝直接捕自冰凉大坝深水的香煎整条高山虹鳟鱼配杏仁黄油，鲜嫩惊艳！", "窗外碧水蓝天宛如阿尔卑斯高坝，人均仅70-85元即可享大坝级鲜鱼盛宴！", "Panoramic views over Katse Dam paired with ultra-fresh pan-fried highland trout in almond butter.", [["卡采深水冰泉杏仁黄油煎虹鳟鱼", "Pan-fried Katse Dam Mountain Trout", "1条", 78], ["高原红酒慢炖牛肉配土豆泥", "Highland Beef Stew & Mash", "1份", 66], ["清晨大坝雾景培根双蛋早餐", "Katse Sunrise Full Breakfast", "1份", 50], ["莱索托冰镇马鲁蒂拉格", "Maluti Lager", "1瓶", 16]]),
    rest("ls-r-kat-2", "New Oxbow Fireplace Bar 奥克斯博马鲁蒂河畔壁炉羊肉屋", "New Oxbow Lodge Tavern", "卡采巨坝·博科恩", ["breakfast", "lunch", "dinner"], "2550米马鲁蒂河谷壁炉暖餐", 4.5, 790, -28.7652, 28.6545, "坐落马鲁蒂清澈山溪边的传奇飞钓壁炉屋！驱车翻越3000米莫滕山口冻到打颤时进来喝一碗滚烫羊肉大麦浓汤、啃热烤三明治瞬间灵魂归位！", "夏天飞钓清凉、冬天烤火赏雪，充满纯正非洲阿尔卑斯暖意。", "Cosy crackling fireplace right by the Malibamat'so River—piping hot lamb soup, trout, and hearty grills.", [["马鲁蒂高山滚烫羊肉大麦浓汤", "Highland Lamb & Barley Soup", "1大碗", 38], ["现煎溪流虹鳟鱼配柠檬薯条", "Oxbow River Trout & Chips", "1条", 76], ["炭烤芝士培根烤吐司", "Toasted Bacon & Cheddar", "1份", 42], ["温暖香料热红酒/热巧", "Spiced Hot Chocolate / Glühwein", "1杯", 22]]),
    rest("ls-r-kat-3", "Sky Restaurant Afriski 非洲3222米滑雪场云端餐吧", "Sky Restaurant Afriski Mountain Resort", "卡采巨坝·博科恩", ["breakfast", "lunch"], "海拔3222米非洲之巅云端简餐", 4.5, 920, -28.8235, 28.7285, "全非洲罕见的高山滑雪场云端餐吧！无论冬天看雪道飞驰还是春夏骑山地车穿云海，点一张滚烫柴火窑烤薄披萨配热咖啡看着三千米雪峰都极酷！", "就在A1“非洲屋脊”公路旁零绕路顺停打卡，厕所洁净暖气超足！", "Dine at 3,222 metres at Africa's famous ski resort—wood-fired pizzas, hot soup, and crisp mountain air.", [["3222米云端现烤培根蘑菇薄披萨", "Afriski Wood-fired Pizza", "1张", 74], ["高山热牛肉芝士汉堡", "Sky Lodge Beef Burger & Fries", "1份", 64], ["滚烫番茄罗勒奶油浓汤", "Alpine Tomato Basil Soup", "1碗", 36], ["热卡布奇诺咖啡", "Hot Alpine Cappuccino", "1杯", 20]]),
    rest("ls-r-kat-4", "Maliba River Bistro 塞赫拉尼亚内国家公园溪畔简餐", "Maliba River Lodge Café", "卡采巨坝·博科恩", ["breakfast", "lunch", "dinner"], "国家公园原始林溪流露台菜", 4.6, 480, -28.9285, 28.4295, "紧邻冰凉清澈山溪的绿树木平台餐吧，徒步完国家公园瀑布林道回来点份香草烤鸡卷、热意面与鲜果汁极舒心！", "比五星主楼自助亲民一半，享受完全相同的顶级原始山林美景。", "Peaceful riverside terrace inside Ts'ehlanyane National Park—tasty chicken wraps, pastas, and cold drinks.", [["香草炭烤鸡肉牛油果卷饼", "River Bistro Chicken Avo Wrap", "1份", 56], ["慢炖肉酱意面配帕玛森芝士", "Highland Beef Bolognese", "1份", 60], ["清晨林间煎蛋松饼早饭", "Forest Morning Stack", "1份", 48], ["本地手工姜啤特饮", "Highland Rock Shandy", "1杯", 18]]),
    rest("ls-r-kat-5", "Bokong Nature Reserve Tea Stop 博科恩3090米悬崖云端茶站", "Bokong Visitor Centre & Tea Stop", "卡采巨坝·博科恩", ["breakfast", "lunch"], "非洲最高自然保护区观云茶点", 4.6, 360, -29.0695, 28.4235, "直接悬挑于3090米马法菲大瀑布冰崖之巅的观景中心！自带简单咖啡热茶与三明治简餐，脚下深邃山谷云涛滚滚美如仙境！", "自驾从奥克斯博南下卡采大坝途中必停的神级打卡补给站！", "Dramatic cliffside visitor centre at 3,090m overlooking Lepaqoa Falls—hot tea and simple snacks above the clouds.", [["云端热烤奶酪火腿三明治", "Cliffside Toasted Sandwich", "1份", 36], ["现烤全麦香蕉玛芬", "Homemade Banana Muffin", "1个", 18], ["高山热红茶配柠檬", "Hot Rooibos Lemon Tea", "1杯", 14], ["自备高山坚果干果路粮包", "Highland Trail Mix Snack", "1包", 20]]),
    rest("ls-r-kat-6", "Butha-Buthe Local Grill 布塔布泰北部山镇炭烤食堂", "Butha-Buthe Town Grill", "卡采巨坝·博科恩", ["breakfast", "lunch"], "北线门户小镇实惠传统烤肉", 4.3, 340, -28.7685, 28.2485, "进入北部马鲁蒂高地与塞赫拉尼亚内国家公园前最后一个大补给镇！38元大份炭烤牛肉配热玉米糊与炒甘蓝叶，顺道加满油箱备足干粮。", "物价低廉扎实，完全本地生活原貌。", "Friendly northern gateway grill in Butha-Buthe—filling grilled beef, pap, and greens before climbing the passes.", [["北镇炭火烤牛肉排配玉米糊", "Charcoal Beef Steak & Papa", "1份", 44], ["明火烤四分之一辣味鸡", "Quarter Flame-grilled Chicken", "1份", 34], ["热豆子番茄炖菜", "Savoury Highland Bean Stew", "1份", 20], ["莱索托冰镇橙味汽水", "Chilled Citrus Soda", "1罐", 12]]),

    // Sehlabathebe & Sani Top & Underberg (7)
    rest("ls-r-san-1", "The Highest Pub in Africa 海拔2874米非洲最高酒吧壁炉餐厅", "The Highest Pub in Africa (Sani Mountain Escape)", "塞赫拉巴泰贝·萨尼山口", ["breakfast", "lunch", "dinner"], "海拔2874米世界传奇悬崖酒馆", 4.7, 3280, -29.5842, 29.2865, "每个穿越莱索托的旅人此生必打卡的终极圣地！立于海拔2874米萨尼山口绝壁边，在熊熊燃木壁炉旁点一杯冰镇马鲁蒂生啤配滚烫慢炖高山牛尾（Oxtail）与现烤巴索托热面包，窗外是云海翻腾的德拉肯斯堡万丈群峰！", "虽然名气响彻全球但定价极其良心不宰客，主菜仅约60-85元、冰啤20元！必尝经典Glühwein热红酒驱寒！", "Bucket-list milestone at 2,874m—sit by the log fire eating rich oxtail stew and Maluti beer above the Drakensberg clouds!", [["2874米招牌红酒慢炖高山牛尾配热面包", "Highest Pub Oxtail Stew & Basotho Bread", "1份", 84], ["萨尼云端高山羊肉蔬菜派", "Sani Highland Mutton Pie & Chips", "1份", 68], ["滚烫热红酒(Glühwein)或热可可", "Sani Spiced Glühwein / Hot Choc", "1杯", 26], ["非洲最高海拔莱索托马鲁蒂啤酒", "Maluti Lager at 2,874m", "1瓶", 20]]),
    rest("ls-r-san-2", "Sani Top Breakfast Hearth 萨尼悬崖日出暖炉早餐屋", "Sani Mountain Breakfast Room", "塞赫拉巴泰贝·萨尼山口", ["breakfast"], "悬崖绝壁日出热早午餐", 4.6, 980, -29.5845, 29.2862, "清晨看完令人窒息的德拉肯斯堡万丈云海日出，一头扎进冒着咖啡香的石屋大口吃现煎培根双蛋、烤番茄、香肠与滚烫玉米粥！", "为接下来挂4L四驱盘旋俯冲萨尼山口险峻8公里发卡弯储备满格专注力！", "Hearty cooked breakfast overlooking the Sani Pass drop—fuel up properly before descending the switchbacks.", [["萨尼顶农夫双蛋香肠热早餐", "Sani Top Full Mountain Breakfast", "1份", 64], ["热腾腾蜂蜜高粱燕麦粥", "Warm Highland Sorghum Porridge", "1碗", 28], ["现烤涂黄油巴索托手工热面包", "Toasted Basotho Bread & Jam", "2片", 20], ["无限续杯高地浓咖啡", "Hot Mountain Filter Coffee", "1杯", 18]]),
    rest("ls-r-san-3", "Mokhotlong Highland Kitchen 莫霍特隆2200米高原小镇炖肉馆", "Senqu Restaurant Mokhotlong", "塞赫拉巴泰贝·萨尼山口", ["breakfast", "lunch", "dinner"], "东部最高省府实惠传统热餐", 4.3, 360, -29.2885, 29.0645, "海拔2200米的莱索托东部重镇莫霍特隆最整洁靠谱的热食馆！连走百公里荒凉高地天路后，一盘热气腾腾的炖羊肉、米饭与蔬菜汤只要50元暖透全身！", "顺道在镇上加油站加满油箱并采购进塞赫拉巴泰贝国家公园的三餐食材。", "Welcoming highland dining room in remote Mokhotlong—steaming mutton stew, warm pap, and strong tea.", [["莫霍特隆炖高山嫩羊肉配玉米糊", "Mokhotlong Lamb Stew & Papa", "1份", 56], ["明火烤鸡腿配薯条沙拉", "Grilled Chicken Quarter & Chips", "1份", 46], ["热蔬菜浓汤配农家面包", "Hot Vegetable Soup & Roll", "1碗", 28], ["热南非红茶", "Hot Rooibos Tea", "1杯", 14]]),
    rest("ls-r-san-4", "Sehlabathebe Park Bush Kitchen 塞赫拉巴泰贝世遗木屋自炊餐", "Sehlabathebe Eco Lodge Kitchen", "塞赫拉巴泰贝·萨尼山口", ["breakfast", "lunch", "dinner"], "世界双遗产腹地高山热食补给", 4.6, 260, -29.8955, 29.1185, "世遗奇石湿地公园方圆百里无人烟，提前于莫霍特隆/卡查斯内克超市备好鲜嫩羊排、热汤与意面在公园石屋大厨房暖炉边现煎现煮，幸福感无敌！", "亦可在公园餐厅提前预约热乎炖菜简餐，伴着门外野生羚羊与繁星用餐。", "Cosy highland lodge kitchen inside the remote UNESCO park—cook fresh highland chops or pre-order hearty stews.", [["现煎高山牧场草饲羊排", "Self-catered Highland Lamb Chops", "300g", 66], ["快手番茄牛肉意面热锅", "Highland Camp Beef Pasta", "1份", 44], ["清晨荒野双蛋吐司配手冲", "UNESCO Park Sunrise Breakfast", "1份", 36], ["热姜茶驱动高寒", "Hot Ginger Lemon Tea", "1杯", 14]]),
    rest("ls-r-san-5", "Sani Pass Village Shepherd Tea 萨尼村落巴索托牧羊人石屋茶点", "Sani Top Cultural Village Tasting", "塞赫拉巴泰贝·萨尼山口", ["lunch"], "高海拔牧民石屋现烤面包与自酿高粱酒", 4.7, 680, -29.5865, 29.2795, "距最高酒吧步行仅15分钟的真实巴索托石砌圆顶牧民村落！在冒着轻烟的茅草石屋里品尝老奶奶铁锅现烙滚烫农家厚面包，体验一口传统微酸白高粱酒（Joala）！", "充满真挚淳朴的高山人文温度，消费全部直惠高寒村落家庭。", "Step inside a real 2,850m Basotho stone rondavel for warm pot-baked bread and a sip of traditional sorghum beer.", [["铁锅柴火现烙巴索托传统圆面包", "Warm Pot-baked Basotho Bread", "1大块", 22], ["传统发酵白高粱村落饮品试饮", "Traditional Joala Sorghum Tasting", "1碗", 14], ["农家热炖杂豆玉米糊", "Village Bean & Corn Stew", "1份", 28], ["高山热奶茶", "Sweet Highland Tea", "1杯", 12]]),
    rest("ls-r-san-6", "Sani Lodge Mountain Bistro 安德伯格德拉肯斯堡山脚餐吧", "Sani Lodge Backpackers Kitchen Underberg", "塞赫拉巴泰贝·萨尼山口", ["breakfast", "lunch", "dinner"], "德拉肯斯堡山脚农场手工餐馆", 4.7, 890, -29.6625, 29.4425, "成功挂4L四驱征服萨尼山口九曲回肠险坡直降山脚后的第一顿大犒劳！供应惊艳全山的自制牛肉派、德拉肯斯堡鲜煎虹鳟鱼与手工精酿！", "窗外就是刚刚从三千米云端俯冲下来的巍峨绝壁，成就感满格！", "Idyllic Drakensberg foothill kitchen—savoury homemade pies, fresh mountain trout, and local craft beers.", [["德拉肯斯堡现烤黑啤牛肉酥皮派", "Homemade Steak & Ale Pie", "1份", 64], ["山溪香煎柠檬虹鳟鱼排", "Drakensberg Pan-fried Trout", "1条", 78], ["农庄丰盛双蛋培根热早饭", "Foothills Full Breakfast", "1份", 54], ["当地手工精酿琥珀艾尔", "Drakensberg Craft Amber Ale", "1杯", 24]]),
    rest("ls-r-san-7", "Lemon Tree Bistro Underberg 安德伯格山镇人气烘焙早午餐", "Lemon Tree Bistro Underberg", "塞赫拉巴泰贝·萨尼山口", ["breakfast", "lunch"], "山脚小镇手工烘焙与早午餐", 4.6, 740, -29.7892, 29.4965, "下萨尼山口后次日启程返回约翰内斯堡机场前的超赞早午餐据点！现烤蓝莓松饼、牛油果培根酸种吐司与香醇南非澳白让最后一段返程充满活力。", "顺道在安德伯格小镇加满油箱并买几袋南非风干肉与红茶手信。", "Cheerful Underberg town café serving superb sourdough brunches, baked treats, and flat whites for the drive north.", [["牛油果培根酸种烤吐司", "Bacon Avo Sourdough Toast", "1份", 54], ["南非烤鸡肉芝士热三明治", "Grilled Chicken Cheddar Toastie", "1份", 46], ["现烤蓝莓奶油司康", "Fresh Blueberry Scone & Cream", "1个", 22], ["双份南非招牌澳白", "Double Flat White", "1杯", 18]]),
  ]),
  days: [
    // Day 1
    day(
      "武汉飞抵约堡提四驱4×4、南穿自由邦金门高地跨越马塞卢桥初入天空王国",
      "马塞卢·莫里亚",
      "ls-maseru-morija",
      520,
      20,
      "落地南非约翰内斯堡坦博机场（JNB），提取提前办好《莱索托跨国许可函》的高底盘4×4四驱车！迎着高原晴空南驰420公里穿过壮阔自由邦草原，顺利过马塞卢桥边检迈入全境海拔超1400米的“天空王国”莱索托！",
      "强烈建议挑选清晨抵约堡的航班（如国航/国泰/卡航早班），09:00前提车出城约14:30轻松抵达马塞卢桥（Maseru Bridge）口岸，当天办妥Vodacom莱索托实名流量卡并在安全绿区休整倒时差。",
      "夜宿马塞卢安全花园客栈或塔巴博修建国圣山石屋。",
      [
        blk("08:00-09:15", "transit", "约堡机场提4×4四驱车核验《莱索托跨国许可函》出发", "JNB Airport 4x4 Pickup with Lesotho Cross-Border Permit", -26.1367, 28.2411, 390, "4×4四驱车日租含全险约390元/车(多人分摊)", "凭中国驾照原件+英文认证翻译件提车，**务必当场核验车行签章的莱索托跨国许可纸质原件**与备胎千斤顶！", "切记先用南非银行卡在JNB机场ATM取R3,000兰特现金（莱索托1:1通用！）。", tg("约堡提四驱跨国自驾", "约堡机场 JNB → N1/R26自由邦风景大道 → 马塞卢桥口岸(420km)", "提前至少1周邮件向Avis/Hertz/First/Bushlore预订4×4车型并书面申请Lesotho Cross-Border Permit", "09:15出城约14:15抵达马塞卢口岸，全柏油极平稳", "R980/天(含全险)+一次性跨国费R1,000", 390, "JNB航站楼对面Car Rental Building集中提车直接驶上高速", "马塞卢进、萨尼山口出闭环大环线的黄金起点，免高额异地还车费。", "切记确认护照同时持有南非多次签+彩色打印莱索托e-Visa批复函！")),
        blk("09:30-13:45", "drive", "自驾穿越自由邦无边向日葵牧场经莱迪布兰德赴马塞卢口岸", "Drive Johannesburg via Ladybrand to Maseru Border (420km)", -29.1945, 27.4562, 130, "油费及过路费约130元", "宽敞平坦的南非柏油公路一路向南，临近莱索托边境时平顶砂岩桌山群巍然浮现天际！中途在莱迪布兰德（Ladybrand）加油买热派。", "抵马塞卢桥边检先办南非出境盖章，驶过卡利登河桥抵莱索托边检出示e-Visa并缴约R50（20元）车辆路费丝滑入境！"),
        blk("14:30-15:30", "walk", "马塞卢先锋商城办Vodacom莱索托卡与超市备齐高原补给", "Pioneer Mall Maseru (Vodacom & Pick n Pay)", -29.3185, 27.4820, 20, "跨境车辆路费约20元(SIM已单列)", "入城仅5分钟即抵现代化先锋商城：办55元15GB Vodacom实名卡、买大桶矿泉水与明天登圣山的零食水果！", "商城内有安全地下停车场，可顺便在街头手工艺铺挑一顶标志性巴索托草帽！"),
        blk("15:45-16:45", "checkin", "马塞卢花园客栈或塔巴博修文化村入住安顿", "Maseru / Thaba Bosiu Check-in", -29.3215, 27.4885, 0, "住宿已计入酒店预算", "洗去二十小时跨洲飞行疲惫，感受海拔1600米马塞卢清爽干燥零蚊虫的高原空气！", "提前检查冲锋衣抓绒放于顺手位置，高原入夜温差立显。"),
        blk("17:00-18:15", "attraction", "马塞卢巴索托草帽工艺馆（Basotho Hat）与市中心砂岩老教堂打卡", "Basotho Hat Craft Shop & Maseru Cathedral", -29.3142, 27.4812, 0, "免费参观", "打卡全球最萌的地标建筑——造型宛如一顶巨大巴索托传统锥形草帽的国家级手工艺馆！细赏手织羊毛毯与高地陶艺。", "注意日落前驾车返回安全住处或餐厅院内泊车。"),
        blk("18:45-20:30", "meal", "No.7百年老宅花园首尝巴索托慢炖羊排与国民马鲁蒂冰啤", "No.7 Restaurant Maseru", -29.3145, 27.4842, 88, "巴索托炖羊排+玉米糊+马鲁蒂啤酒约88元", "用一顿极其鲜嫩零膻味的莱索托牧场慢炖羊排配冰爽马鲁蒂拉格为首入天空王国干杯！", "早睡倒时差，明早拜访莱索托建国圣山与百年文化古镇莫里亚！"),
        blk("20:45-21:30", "free", "整理高原防寒衣物与下载Maps.me全境离线轨迹", "Lesotho Offline Map Check", -29.3215, 27.4885, 0, "免费", "确认离线地图涵盖塞蒙孔、马莱莱亚、卡采与萨尼山口所有山谷支路。", "安心入眠。"),
      ]
    ),
    // Day 2
    day(
      "巴索托文明摇篮：攀登建国圣山塔巴博修、莫里亚百年古镇与亿年恐龙足印崖",
      "马塞卢·莫里亚",
      "ls-maseru-morija",
      65,
      55,
      "深入莱索托建国灵魂！上午随当地向导攀登“黑夜之山”塔巴博修（Thaba Bosiu）平顶绝壁堡垒，聆听开国雄主莫舒舒一世以弱胜强建立天空王国的传奇；下午探访1833年文化摇篮莫里亚古镇，在红砂岩崖顶亲眼触摸1.8亿年前侏罗纪恐龙清晰三趾足印！",
      "今日车程轻松仅约85公里全柏油路，既有史诗感满满的建国圣山全景，又有极少人知的露天野生恐龙脚印徒步，节奏悠然完美适应海拔！",
      "换宿莫里亚百年绿荫花园客栈（或罗马山谷1903老石驿站）。",
      [
        blk("08:00-08:50", "meal", "Café What?马塞卢文艺书咖早午餐卷饼与澳白咖啡", "Café What? Maseru", -29.3168, 27.4892, 66, "早午餐卷饼+双份澳白约66元", "在涂鸦咖啡馆慢享浓郁早茶，09:00启程沿东行柏油公路仅25公里即抵建国圣山脚下！", "穿抓地舒适运动鞋与防晒帽。"),
        blk("09:30-12:00", "attraction", "塔巴博修建国圣山（Thaba Bosiu）平顶堡垒徒步与莫舒舒一世陵寝", "Thaba Bosiu National Monument & Plateau Hike", -29.3665, 27.6712, 35, "官方博物馆与登顶向导门票约M90(约35元)", "沿着天然岩石隘口攀登25分钟登顶雄踞群山中央的“黑夜之山”！十九世纪巴索托雄主莫舒舒一世依托这座易守难攻的砂岩桌山屡次击退祖鲁与布尔大军，山顶360度群峰连绵、王室墓园肃穆庄严！", "向导生动还原“白天像小山、黑夜化巨峰”的传说，极富历史张力。"),
        blk("12:15-13:30", "meal", "塔巴博修文化村传统圆屋餐厅慢炖牛尾与高粱饮Motoho", "Thaba Bosiu Cultural Kitchen", -29.3645, 27.6615, 76, "慢炖牛尾玉米糊+传统高粱饮约76元", "在草帽形传统屋宇里尝鲜微酸醇厚的高粱饮Motoho与胶质满满炖牛尾！", "饭后驱车约1小时穿过田园丘陵抵南方书香古镇莫里亚（Morija）。"),
        blk("14:30-16:30", "attraction", "莫里亚博物馆百年文物 + 马科阿朗山巅1.8亿年清晰恐龙脚印轻徒步", "Morija Museum & Makhoarane Dinosaur Footprints Hike", -29.6325, 27.5155, 20, "博物馆及村童领路看恐龙足印约20元", "先在1833年建立的莱索托最古老文化中心看恐龙化石与巴索托王室档案，随后徒步45分钟攀上镇后翠绿砂岩山脊，亲手触摸刻在远古泥岩上的巨型侏罗纪三趾食肉恐龙足印！", "完全露天无铁栏围挡，站在亿年前恐龙踏过的山崖俯瞰莫里亚红瓦绿树绝美至极！"),
        blk("16:45-17:45", "checkin", "莫里亚红砖花园客栈入住与山镇悠闲茶歇", "Morija Guest House Check-in", -29.6285, 27.5112, 65, "今日油费摊销约65元", "安顿在满院蔷薇与老橡树环抱的幽雅老宅，在古镇安静街道逛逛Maeder House本土手工艺画廊。", "顺便请女主人帮忙了解明晨前往传奇马莱莱亚峡谷的最后7公里土石路况。"),
        blk("18:30-20:15", "meal", "莫里亚花园客栈预约家常炖羊排与现烤全麦面包晚宴", "Morija Guest House / Arts Café Supper", -29.6285, 27.5112, 74, "农家炖羊肉+手工面包+热红茶约74元", "感受最温暖宁静的莱索托山村之夜，明早出发深入全球户外客挚爱的草帽村落天堂——马莱莱亚峡谷！", "早睡充电。"),
        blk("20:30-21:15", "free", "准备明日骑巴索托矮马的耐磨长裤与薄手套", "Pony Trekking Clothes Prep", -29.6285, 27.5112, 0, "免费", "记住骑马长途穿棉质/户外柔软长裤（防大腿磨伤）及包头防滑徒步鞋！", "安眠享清冽高原静夜。"),
      ]
    ),
    // Day 3
    day(
      "闯入草帽村落牧歌天堂：穿行“天堂之门”垭口抵马莱莱亚、峡谷徒步与牧童夜唱",
      "塞蒙孔·马莱莱亚",
      "ls-semonkong-malealea",
      55,
      45,
      "驱车仅1.5小时翻越气势磅礴的“天堂之门（Gates of Paradise）”高山垭口，瞬间闯入宛如世外桃源的马莱莱亚幽深大峡谷！下午徒步探访博塔索瀑与古老桑族岩画，入夜围坐百年商站聆听巴索托牧童乐队震撼灵魂的手制乐器夜唱！",
      "马莱莱亚（Malealea）是莱索托最温柔动人的社区生态明珠：旅游收益直接资助当地小学与村落马主家庭，每一个遇见的巴索托牧羊人都会笑着用塞索托语高喊“Khotso（和平）！”向你致意。",
      "连住马莱莱亚百年峡谷社区旅舍（Malealea Lodge经济圆屋或背包客石屋）。",
      [
        blk("08:00-08:45", "meal", "莫里亚老镇热司康与手冲咖啡早餐出发", "Morija Arts & Café Breakfast", -29.6285, 27.5112, 46, "羊肉派/司康+咖啡约46元", "告别书香古镇莫里亚，沿着风景如画的A2南下转莫泰内山道驶向传奇马莱莱亚峡谷！", "最后约7公里为平稳砂石山道，挂四驱高底盘如履平地。"),
        blk("09:00-10:45", "drive", "翻越“天堂之门（Gates of Paradise）”高山垭口直降马莱莱亚大峡谷", "Drive Morija via Gates of Paradise Pass to Malealea (58km)", -29.8265, 27.6062, 55, "油费摊销约55元", "车过狭窄宏伟的“天堂之门”山口瞬间，连绵百里的蓝紫色马鲁蒂群山与错落散布的石砌茅草圆屋村落骤然展开在脚下，美得让人忍不住停车欢呼！", "10:45稳稳驶入百年绿树庭院马莱莱亚旅舍！"),
        blk("11:00-12:00", "checkin", "马莱莱亚1905年老商站传统茅草圆屋入住并预约明晨矮马远征", "Malealea Lodge Check-in & Pony Booking", -29.8265, 27.6062, 0, "住宿已计入酒店预算", "安顿好冬暖夏凉的传统石砌圆屋（Rondavel），在前台预约明日清晨出发的巴索托山地矮马半日/全日大峡谷巡游！", "顺便买一件地道彩色巴索托羊毛毯披上身，保暖又瞬间融入天空王国美学！"),
        blk("12:15-13:15", "meal", "马莱莱亚峡谷露台炭烤牛肉香肠汉堡午餐", "Malealea Lodge Boma Lunch", -29.8265, 27.6062, 66, "峡谷烤肠汉堡+热饮约66元", "面对千层青紫山谷大口干饭，听经理介绍下午免费/小额向导带领的瀑布与桑族岩画徒步路线。", "带好防晒帽、1.5L水与抓地登山鞋。"),
        blk("13:45-17:15", "attraction", "博塔索瀑布（Botsoela Waterfall）深谷徒步与两千年桑族岩画石窟", "Botsoela Waterfall & Bushman Rock Paintings Hike", -29.8425, 27.6195, 45, "村落青年认证向导费约45元", "跟随开朗幽默的马莱莱亚村落青年向导徒步穿过麦田与羊群牧道，先赏百米绝壁飞瀑注入碧绿潭水，再攀岩窟观赏两千年前桑族人绘制的伊兰大羚羊与狩猎壁画！", "沿途经过真实村落，买份16元阿姨现炸的热腾腾Makoenya油饼边走边吃！"),
        blk("17:30-18:45", "walk", "马莱莱亚悬崖草坪守望紫金夕阳映满马鲁蒂群峰", "Malealea Valley Sunset View", -29.8265, 27.6062, 0, "免费", "夕阳将远方绵延锯齿山脉染成梦境般的薰衣草紫与玫瑰红，炊烟从散落的圆顶茅屋缓缓升起，宛如油画。", "披上厚毛毯准备迎接非洲最质朴感人的音乐之夜！"),
        blk("19:00-21:00", "meal", "百年商站传统炖羊排晚宴 + 传奇马莱莱亚牧童自制乐器与村落青年大合唱！", "Malealea Dinner & Village Choir Performance", -29.8265, 27.6062, 82, "慢炖羊排土豆泥+布丁约82元(自由向乐队捐20元支持社区)", "当地少年用旧机油桶、山羊皮和单根铁丝自制成贝斯与鼓，奏响热烈质朴的巴索托民谣；随后村落合唱团无需任何麦克风，用天籁般的非洲多声部和声唱到全厅热泪盈眶！", "绝对是整趟莱索托旅程最直击心灵的文化之夜！"),
      ]
    ),
    // Day 4
    day(
      "马背上的天空王国：马莱莱亚骑巴索托山地矮马穿行峡谷村落与高地牧歌",
      "塞蒙孔·马莱莱亚",
      "ls-semonkong-malealea",
      0,
      215,
      "没有骑过步伐稳如越野车的“巴索托山地矮马（Basotho Pony）”，就不算真正到过莱索托！上午身披彩纹羊毛毯随牵马向导策马翻越峡谷溪流、探访偏远无公路的云端草帽山村，下午在农家学烙热面包、彻底沉醉于无手机干扰的慢牧歌！",
      "巴索托矮马由19世纪开普马在莱索托险峻高寒山区演化而来，体型敦实、性格极其温顺、专走悬崖碎石羊肠小道，哪怕零骑马经验的新手也能在本地马夫一对一护航下安心策马穿云！",
      "续住马莱莱亚百年峡谷社区旅舍，明早启程赴192米飞瀑大本营塞蒙孔！",
      [
        blk("07:45-08:30", "meal", "马莱莱亚骑马者丰盛双蛋培根大早餐", "Malealea Pony Trekker Breakfast", -29.8265, 27.6062, 56, "双蛋培根吐司+咖啡约56元", "穿戴舒适长裤、包头鞋与巴索托彩毯，08:45步入绿草马场与属于你的温顺巴索托矮马初次问好！", "马夫会细心调试马镫长度并手把手教控缰上下陡坡姿态。"),
        blk("09:00-13:00", "attraction", "马莱莱亚4小时巴索托矮马大峡谷策马远征（皮特松瀑布与云端山村）", "Malealea 4-Hour Basotho Pony Trek to Pitseng Valley", -29.8580, 27.5845, 215, "4小时巴索托矮马骑行含专业当地马夫约M550(约215元)", "蹄声嗒嗒踏过清澈山涧、攀上绝壁牧道，眼前连绵雪山草甸与披着各色毛毯的山地牧羊童宛如一幅流动的中世纪牧歌画卷！零基础新手亦能安全从容策马登高俯瞰万丈深谷！", "中途停驻山间清泉让爱马歇息饮水，向导为你拍出酷炫到爆的彩毯骑马史诗大片！"),
        blk("13:15-14:15", "meal", "马莱莱亚山村茶屋现炸金黄油饼Makoenya与农家玉米豆炖", "Malealea Village Tea Hut", -29.8240, 27.6095, 44, "现炸热油饼+玉米豆炖+野生薄荷茶约44元", "骑马归来先在村口农家小院大啃滚烫蓬松的巴索托油饼、喝一口清甜高山野薄荷茶，简单却无比幸福！", "顺手买一只村里手编的微型巴索托草帽钥匙扣支持村民。"),
        blk("14:30-16:30", "walk", "马莱莱亚百年村落学校文化公益漫步与峡谷摄影放松", "Malealea Village Community Walk & Rest", -29.8285, 27.6042, 0, "免费社区漫步", "放松微酸的大腿肌肉，逛逛由旅舍发展信托基金共建的村落小学与手工艺合作社，看夕阳把每一座石砌茅屋涂满温暖金黄。", "顺便检查四驱车机油冷却液与胎压，为明日盘旋爬升海拔2200米塞蒙孔做好准备！"),
        blk("16:45-18:15", "free", "马莱莱亚老商站草坪围炉晒夕阳与整理骑马大片", "Malealea Sunset Lawn Chill", -29.8265, 27.6062, 0, "免费", "端一杯马鲁蒂啤酒在百岁桉树荫下放空看群山变色，享受非洲最静谧治愈的下午时光。", "给相机电池全量充满电。"),
        blk("18:45-20:30", "meal", "马莱莱亚峡谷烤肉与马尔瓦热布丁告别晚宴", "Malealea Lodge Farewell Dinner", -29.8265, 27.6062, 78, "炭烤羊排/炖肉+马尔瓦布丁约78元", "向这片充满欢笑与和声的天堂峡谷依依告别！明天自驾驶入全莱索托最壮观的高原天路直抵“烟雾之地”塞蒙孔！", "早早安眠。"),
        blk("20:45-21:30", "free", "高原零光害绝美南半球银河仰望", "Malealea Starlight", -29.8265, 27.6062, 0, "免费", "海拔两千米澄澈暗夜下，璀璨银河肉眼仿佛伸手可摘。", "定好明早08:00启程闹钟。"),
      ]
    ),
    // Day 5
    day(
      "云端盘山驶向“烟雾之地”：翻越海拔2700米天路抵塞蒙孔、河畔壁炉首聚",
      "塞蒙孔·马莱莱亚",
      "ls-semonkong-malealea",
      85,
      0,
      "今天自驾莱索托最震撼的高山柏油景观公路之一！经罗马山谷一路爬升翻越海拔2700米雪山草甸垭口，午后抵达“烟雾之地”塞蒙孔（Semonkong），抢先步行初见马莱楚尼亚内深峡暮色并在全莱索托最火的“驴子与鸭子”石壁炉酒馆把酒言欢！",
      "马莱莱亚经莫里亚/罗马至塞蒙孔约165公里（车程约3.5小时），全程高颜值崭新柏油山路，每转过一道急弯皆是连绵百公里的无遮挡天空王国牧场大片！",
      "连住塞蒙孔传奇河岸石屋旅舍（Semonkong Lodge背包客石屋或高坡暖气双人间）。",
      [
        blk("07:45-08:30", "meal", "马莱莱亚早饭退房并驶出“天堂之门”重返主路", "Malealea Morning Departure", -29.8265, 27.6062, 48, "早饭咖啡约48元", "挥别亲切的马莱莱亚向导与爱马，驶出7公里砂石谷道重返丝滑柏油国道向东北进发！", "在罗马山谷路口加油站务必把油箱加至满格再冲高山垭口！"),
        blk("08:45-12:15", "drive", "自驾A5“烟雾之地天路”连翻三座海拔2600米+云端垭口抵塞蒙孔", "Drive Malealea via Roma to Semonkong (165km A5)", -29.8415, 28.0462, 85, "山路爬坡油费约85元", "沿着崭新如丝带般缠绕于翠绿高山脊线上的A5天路一路飙升！车窗外尽是披着花毯策马驰骋的巴索托骑士与漫山绵羊，宛如开车飞在云层之巅！", "中午12:15平稳驶入海拔2200米的塞蒙孔河畔传奇营地！"),
        blk("12:30-13:30", "checkin", "塞蒙孔传奇河岸石屋入住与壁炉大厅取暖", "Semonkong Lodge Check-in", -29.8415, 28.0462, 0, "住宿已计入酒店预算", "安顿好石墙厚实的圆顶暖屋，在前台预约明晨08:30骑巴索托矮马直赴192米马莱楚尼亚内大瀑布的经典全天/大半日行程！", "注意塞蒙孔海拔2200米，风吹体感极凉，立刻套上抓绒防风外套。"),
        blk("13:40-14:40", "meal", "Duck & Donkey驴子酒馆招牌高山羊肉咖喱午餐", "Duck & Donkey Tavern Semonkong", -29.8415, 28.0462, 74, "高山羊肉咖喱饭+热红茶约74元", "围着噼啪作响的石头壁炉大口吃暖身香浓羊肉咖喱，瞬间元气满满！", "下午轻松游逛充满高原边疆风情的塞蒙孔镇与瀑布上游草原。"),
        blk("15:00-17:30", "walk", "塞蒙孔高原牧民集市漫步与马莱楚尼亚内河岸奇岩夕照轻步", "Semonkong Town & River Gorge Edge Walk", -29.8445, 28.0495, 0, "免费漫步", "在海拔两千两百米的镇上邮局与铁匠铺前，你会惊奇看到满街拴在木桩上等候主人买日用品的“交通工具”不是摩托车，而是几十匹戴鞍的巴索托山地矮马！", "顺河岸轻步远望峡谷深处升腾的阵阵水雾——这正是地名“Semonkong（烟雾之地）”的由来！"),
        blk("18:30-20:30", "meal", "驴子与鸭子传奇壁炉酒馆炭烤牧场羊排与马鲁蒂啤酒狂欢夜", "Duck & Donkey Evening Grill", -29.8415, 28.0462, 88, "炭烤高山羊排+烤土豆+马鲁蒂拉格约88元", "与刚从瀑布204米世界最长商业悬崖速降（Abseil）归来的勇士们同桌碰杯！欢声笑语在熊熊壁炉火光中翻涌。", "早睡养神，明晨策马直面192米非洲最高单级飞瀑终极震撼！"),
        blk("20:45-21:30", "free", "检查明日骑马瀑布防风防水装备与广角长焦双镜头", "Maletsunyane Falls Prep", -29.8415, 28.0462, 0, "免费", "确认提前让旅舍厨房准备好明晨192米瀑布绝壁草甸打包野餐！", "枕着河水湍急清音酣眠。"),
      ]
    ),
    // Day 6
    day(
      "非洲最高单级飞瀑终极日：塞蒙孔策马驰骋高原峡谷、直面192米马莱楚尼亚内飞瀑与谷底彩虹",
      "塞蒙孔·马莱莱亚",
      "ls-semonkong-malealea",
      0,
      235,
      "莱索托核心7日最震撼的封面奇观！迎着高原旭日跨上巴索托矮马沿悬崖牧道驰骋，直抵192米垂直自由落体深渊——马莱楚尼亚内大瀑布（Maletsunyane Falls）！先在对岸绿崖绝美野餐，下午再徒步陡峭之字小径下切谷底仰望雷霆白练！",
      "马莱楚尼亚内瀑布落差高达192米（超过60层摩天楼！），是整个非洲最高的单级自由落体瀑布之一，夏季洪水滔天、冬季化作冰柱巨剑！胆大极限玩家更可在崖顶挑战破吉尼斯纪录的204米全悬空绳降（Abseil）！",
      "续住塞蒙孔传奇河岸石屋，享受最后壁炉星夜。",
      [
        blk("07:30-08:15", "meal", "塞蒙孔河岸暖屋早饭并领取马背绝壁野餐包", "Semonkong Lodge Early Breakfast", -29.8415, 28.0462, 52, "早饭热饮约52元", "穿戴巴索托羊毛毯、冲锋衣与抓地徒步鞋，在河岸马厩与经验老到的山地向导牵马启程！", "若不骑马，亦可开四驱车20分钟直抵瀑布东岸观景停车场轻松步行！"),
        blk("08:30-11:30", "attraction", "塞蒙孔高原策马奔赴192米马莱楚尼亚内大瀑布悬崖全景（含吉尼斯204米绳降悬崖）", "Pony Trek to 192m Maletsunyane Falls Rim Viewpoints", -29.8685, 28.0535, 235, "巴索托矮马骑行+向导费约M600(约235元；纯自驾观景免费)", "策马跨过山涧草坡、一绕过岩石山肩，眼前大地骤然撕裂出一道两百米深邃玄武岩峡谷——一道雪白雷霆飞瀑毫无阻挡纵身坠落192米深渊，轰鸣水雾冲天而起！", "站在对岸绝壁绿草坪上拍下人、巴索托骏马与192米白练飞瀑同框的无敌大片！"),
        blk("11:45-13:00", "meal", "192米大瀑布对岸悬崖草甸绝世野餐", "Maletsunyane Rim Cliffside Picnic", -29.8685, 28.0535, 48, "旅舍打包烤鸡卷+风干肉+热红茶约48元", "对着轰鸣的百九十米大瀑布与成群盘旋深渊的罕见秃鹫吃热茶三明治，地球上再难寻更霸气的野餐桌！", "饭后把马匹交由马夫照看，跟随向导开启热血谷底徒步！"),
        blk("13:15-16:00", "attraction", "陡峭之字崖道下切马莱楚尼亚内瀑布深谷底仰望百九十米雷霆水柱与冰潭", "Hike Down to the Base of Maletsunyane Falls Gorge", -29.8665, 28.0512, 0, "含于向导行程", "沿着陡峭碎石小道小心翼翼下撤至深邃谷底，站在寒气逼人的巨大水潭岩石滩上仰望高耸入云的192米水柱砸出狂风水雾，壮阔得令人失声惊叹！", "往返谷底约2小时颇考体力（尤其爬升回崖顶极喘），穿防滑鞋带足饮水缓步前行！"),
        blk("16:15-17:30", "walk", "夕阳策马/驱车悠然归返塞蒙孔河畔营地", "Sunset Return to Semonkong", -29.8415, 28.0462, 0, "免费", "沐浴着高原斜阳归来，轻轻拍拍辛劳一天步履如铁的巴索托小马表示感谢！", "回石屋冲个滚烫热水澡彻底舒缓双腿。"),
        blk("18:30-20:30", "meal", "驴子与鸭子酒馆双层芝士牛肉堡与马鲁蒂啤酒庆功晚宴", "Duck & Donkey Celebration Supper", -29.8415, 28.0462, 82, "双层牛肉堡+羊排分享+冰啤约82元", "庆祝成功上下征服192米大瀑布！明早告别塞蒙孔北上马塞卢东麓并一路切入全非洲最高海拔公路走廊——“非洲屋脊”卡采巨坝线！", "早睡恢复体力。"),
        blk("20:45-21:30", "free", "整理大瀑布照片与检查车况油量备战明日北上高山环线", "Katse Highland Drive Prep", -29.8415, 28.0462, 0, "免费", "确认明早出发前在塞蒙孔加油站补满油箱！", "安心甜睡。"),
      ]
    ),
    // Day 7
    day(
      "驰入“非洲屋脊”北线：告别烟雾之地北探科普洞穴屋、塞赫拉尼亚内国家公园原始林溪",
      "卡采巨坝·博科恩",
      "ls-katse-bokong",
      135,
      40,
      "核心7日完美收官并无缝开启北线雪山秘境！上午下抵低地顺访隐于巨型砂岩悬崖洞穴内的19世纪神秘原住民村落“科梅洞穴屋（Kome Caves）”，下午一路北驰闯入苍翠欲滴的塞赫拉尼亚内国家公园（Ts'ehlanyane NP）原始林溪！",
      "科梅洞穴屋（Kome Cave Dwellings）至今仍有当年为躲避动乱迁入天然红岩巨窟的巴索托后人世代居住，泥砌圆屋紧贴倾斜穹顶石壁极为奇特！傍晚入驻全莱索托唯一原始森林保护区溪畔平价山屋，听山泉潺潺安眠。",
      "夜宿塞赫拉尼亚内国家公园河畔平价木屋/营地（或北镇客栈）。",
      [
        blk("07:30-08:15", "meal", "塞蒙孔最后一份壁炉早茶退房加油北上", "Semonkong Morning Departure", -29.8415, 28.0462, 46, "早饭咖啡约46元", "加满油告别192米瀑布“烟雾之地”，沿绝美A5天路向北盘旋下抵罗马山谷转北行。", "路况全柏油流畅，沿途牧歌美景不断。"),
        blk("08:30-11:30", "drive", "自塞蒙孔经罗马转北穿行泰亚泰亚嫩山谷赴科梅洞穴村", "Drive Semonkong to Kome Cave Dwellings (145km)", -29.2425, 27.8485, 75, "油费摊销约75元", "翻山越岭穿行碧绿玉米梯田与红岩悬崖，约3小时平稳抵达隐藏于偏僻山谷中的世界罕见崖洞活态民居！", "最后数公里缓坡土石道四驱轻松通过。"),
        blk("11:45-13:00", "attraction", "科梅百年砂岩巨窟原住民村落（Kome Cave Dwellings）人文探奇", "Kome Cave Dwellings Historic Village", -29.2412, 27.8520, 20, "官方社区文化门票与讲解约M50(约20元)", "步入天然形成的高大倾斜砂岩巨洞，惊叹于19世纪初巴索托先民就地以牛粪黄土垒就的半穹顶圆屋竟完好保存至今且仍有第五代后人生活其中！", "讲解员真诚娓娓道来先祖躲避战祸的沧桑历史，极具文化震撼力。"),
        blk("13:15-14:15", "meal", "布塔布泰或沿途公路烤肉馆热牛肉玉米糊午饭", "Butha-Buthe Town Grill", -28.7685, 28.2485, 56, "炭烤牛肉玉米糊+汽水约56元", "继续沿A1向北100公里抵达北部重镇布塔布泰吃顿实惠热饭、加满油箱并采购未来两天高山小零食！", "随后东拐进苍翠山谷驶入莱索托最大国家公园塞赫拉尼亚内！"),
        blk("14:30-16:00", "drive", "拐入马鲁蒂北麓山谷直抵塞赫拉尼亚内国家公园原始林溪", "Drive Butha-Buthe to Ts'ehlanyane National Park (48km)", -28.9285, 28.4295, 60, "后段油费约60元", "一过公园大门（外籍门票约M50即20元），干爽高原画风骤变为郁郁葱葱的古老卢阿基（Che-Che）灌木原始森与清澈见底的碧绿冰溪！", "办理河畔平价山屋入住，瞬间跌入氧气爆棚的翠绿森林浴中！"),
        blk("16:15-17:45", "attraction", "塞赫拉尼亚内国家公园溪流瀑布轻徒步与天然蓝绿冰潭", "Ts'ehlanyane NP Forest River Pools Walk", -28.9325, 28.4360, 20, "国家公园门票约20元", "沿着溪流巨石轻松徒步1.5小时，清透冰凉的山泉奔涌跌入翡翠天然石潭，核心7日完美落幕！", "林间常现珍稀黑长尾雕与艳丽马鲁蒂太阳鸟。"),
        blk("18:30-20:15", "meal", "Maliba河畔简餐吧炭烤鸡肉卷与慢炖牛肉意面晚餐", "Maliba River Bistro", -28.9285, 28.4295, 76, "牛肉意面+手工姜啤约76元", "伴着森林溪水潺潺声享热饭，明天正式冲上海拔3222米非洲屋脊巅峰滑雪场与3090米博科恩悬崖云海！", "高原林谷夜凉如秋，早睡保暖。"),
      ]
    ),
    // Day 8
    day(
      "冲破三千米非洲屋脊：3090米博科恩冰瀑悬崖、3222米Afriski云巅与马鲁蒂河谷",
      "卡采巨坝·博科恩",
      "ls-katse-bokong",
      95,
      30,
      "延长8日史诗高空开篇！沿着全非洲海拔最高的柏油盘山公路A1冲破3000米云层！先后打卡海拔3222米非洲罕见高山滑雪场Afriski、3090米博科恩自然保护区万丈悬崖与冰瀑云海，夜宿2550米奥克斯博飞钓河谷壁炉屋！",
      "今天每一公里都在海拔2500-3240米之间飞驰，车窗外连绵秃山与墨绿色高山沼泽宛如苏格兰与川西稻城亚丁结合体，更是拍摄高山云海、野花草甸与非洲滑雪场奇景的绝版公路日！",
      "夜宿海拔2550米新奥克斯博河谷石屋旅舍（New Oxbow Lodge）。",
      [
        blk("08:00-08:45", "meal", "塞赫拉尼亚内河畔煎蛋松饼早饭出发冲刺三千米屋脊", "Maliba River Morning Breakfast", -28.9285, 28.4295, 48, "林间早饭+咖啡约48元", "离开原始林谷重上A1主干道一路向东急剧攀升，翻越壮观的莫滕山口（Moteng Pass，海拔2820米）直插云霄！", "爬坡连续发卡弯切记控制挡位减速让行慢速大卡车。"),
        blk("09:30-11:30", "drive", "翻越莫滕险峻盘山天路直抵海拔2550米奥克斯博与马哈拉斯山口（3222m）", "Moteng Pass & Mahlasela Pass Scenic Roof of Africa Drive", -28.8235, 28.7285, 95, "高山爬坡油费约95元", "车轮碾过3000米等高线，眼前只剩苍茫壮阔的马鲁蒂山脊线与湛蓝到发紫的天空，空气稀薄凛冽，令人热血沸腾！", "抵达位于海拔3222米马哈拉斯山口旁的传奇Afriski非洲高山度假村！"),
        blk("11:45-13:15", "meal", "Afriski海拔3222米非洲最高天空餐厅云端窑烤披萨午餐", "Sky Restaurant Afriski (3222m)", -28.8235, 28.7285, 86, "云端窑烤薄披萨+热卡布奇诺约86元", "在海拔超过三千两百米的非洲雪峰滑雪道旁啃一块刚出炉的热腾腾薄披萨！冬天（6-8月）雪道皑皑白雪满山滑雪者、春夏则满坡野花绿草与山地速降车手！", "顺道打卡全非洲最高海拔打卡标牌，炫酷朋友圈必发！"),
        blk("13:30-16:30", "attraction", "博科恩自然保护区（Bokong Nature Reserve）3090米悬崖云海与莱帕夸瀑布步道", "Bokong Nature Reserve (3090m) & Lepaqoa Falls Cliff", -29.0695, 28.4235, 30, "自然保护区外籍门票约M75(约30元)", "南拐驶上马法菲山口直抵全非洲海拔最高的自然保护区博科恩！悬挑于3090米悬崖边缘的木石访客中心俯瞰60米莱帕夸瀑布坠入万丈青谷（冬季整条瀑布彻底冻成60米巨大冰柱！）。", "沿高寒湿地泥炭沼泽步道轻徒步1小时，观赏罕见的冰鼠（Ice Rat）与珍稀高山火炬花！"),
        blk("16:45-18:00", "drive", "伴着高原金色斜阳返抵奥克斯博马鲁蒂溪谷旅舍入住", "Bokong to New Oxbow Lodge Check-in", -28.7652, 28.6545, 0, "已含油费", "入住海拔2550米清澈山溪环绕的新奥克斯博传奇石屋，瞬间被大厅温暖熊熊红砖壁炉拥抱！", "夜晚海拔极凉，加穿抓绒与羽绒背心防寒。"),
        blk("18:30-20:30", "meal", "New Oxbow壁炉酒馆高山滚烫羊肉大麦汤与冰泉虹鳟晚餐", "New Oxbow Fireplace Bar", -28.7652, 28.6545, 88, "羊肉大麦热汤+冰溪虹鳟+热红酒约88元", "喝一口滚烫浓鲜的高山羊肉大麦汤配鲜嫩溪流虹鳟，冰火交融的非洲高寒之夜令人彻底沉沦！", "早睡休养，明早深入世界级工程奇观——185米高的翡翠高峡卡采大坝！"),
        blk("20:45-21:30", "free", "高山凛冽星夜围炉听飞钓向导聊马鲁蒂传奇", "Oxbow Fireside Rest", -28.7652, 28.6545, 0, "免费", "记住明早10:00左右抵达卡采大坝导览中心可预约钻进大坝混凝土内部隧道参观！", "盖紧暖被安稳好眠。"),
      ]
    ),
    // Day 9
    day(
      "非洲最高双曲翡翠巨坝：驰骋马法菲天路直抵卡采大坝、深入百米坝心与高山峡湾湖",
      "卡采巨坝·博科恩",
      "ls-katse-bokong",
      75,
      35,
      "今天全心震撼于非洲水利工程巅峰——高达185米的卡采双曲混凝土大坝（Katse Dam）！不仅沿翡翠高山峡湾公路拍出媲美挪威的绝世山湖画卷，更能报名官方免费/平价导览乘电梯深入百米大坝混凝土内部廊道与漫步非洲最高高山植物园！",
      "莱索托被誉为“南部非洲水塔”，卡采大坝将马鲁蒂雪山清冽融水汇成深邃碧蓝的高峡平湖并跨越80公里地下隧洞供水南非约堡！住在卡采湖畔山巅客栈，推窗便是镜面绿湖与星海。",
      "夜宿卡采翡翠湖畔观坝客栈或卡采村社区传统客栈。",
      [
        blk("08:00-08:45", "meal", "奥克斯博壁炉早餐退房并向南驶入卡采翡翠大坝走廊", "Oxbow Morning Breakfast", -28.7652, 28.6545, 48, "热早饭+咖啡约48元", "沿着盘旋于湛蓝库区支流群山间的绝美公路南下约85公里直奔卡采大坝核心区！", "每一转弯皆是酷似瑞士卢塞恩与挪威峡湾的惊艳碧水深谷！"),
        blk("09:00-11:00", "drive", "自驾卡采高山峡湾盘山天路跨越马利巴马佐深谷大桥", "Drive Oxbow via Mafika Lisiu to Katse Dam (90km)", -29.3365, 28.5015, 75, "山路油费约75元", "居高临下俯瞰碧绿如祖母绿宝石的狭窄深谷水库在万丈群山间绵延百里，壮美程度令人不断靠边驻车拍照！", "11:00前抵达卡采大坝官方信息中心（Katse Dam Information Centre）报名上午或午后坝心导览！"),
        blk("11:15-13:00", "attraction", "卡采大坝（185米非洲最高双曲巨坝）官方工程师导览：直入百米坝体内部廊道！", "Katse Dam Wall & Internal Gallery Official Tour", -29.3372, 28.5062, 25, "官方大坝内部导览票约M60(约25元)", "戴上安全帽随水电讲解员走上185米高、710米宽的宏伟弧形大坝坝顶俯瞰深渊，再深入冰凉宏大的混凝土坝体内部检测廊道，亲耳听见千万吨高峡库水压迫大坝的震撼回响！", "工业工程美学与绝美高山湖光的双重视觉狂潮！"),
        blk("13:15-14:30", "meal", "Katse Lodge湖景餐厅冰泉杏仁黄油煎虹鳟鱼午宴", "Katse Lodge Trout Dining", -29.3365, 28.5015, 86, "卡采深水煎虹鳟鱼+冰镇马鲁蒂约86元", "面对脚下浩瀚翡翠大坝湖泊大快朵颐刚从冰凉库水捞出的鲜嫩虹鳟，堪称全莱索托最美景观餐！", "办理观坝客栈入住歇息半小时。"),
        blk("14:45-16:30", "attraction", "卡采非洲最高海拔高山植物园（Katse Botanical Garden）寻濒危螺旋芦荟", "Katse Botanical Garden (2200m)", -29.3345, 28.5032, 10, "植物园小额维护门票约10元", "探访专为拯救大坝蓄水区珍稀植物而建的2200米高山植物园！亲眼见证莱索托国花——排列出极致数学黄金螺旋的全球濒危国宝“螺旋芦荟（Spiral Aloe / Aloe polyphylla）”！", "满园高山奇花药草与无敌大坝远景极度治愈静心。"),
        blk("16:45-18:15", "walk", "卡采大坝西岸悬崖观景台守望深蓝湖面落日金霞", "Katse Reservoir West Cliff Sunset", -29.3395, 28.4985, 0, "免费", "夕阳将群峰与巨坝曲面染作流金紫褐，湖面如丝绸平静无波，彻底感受高地工程与自然的和谐苍茫。", "检查明天横贯东部高原天路赴莫霍特隆与世界双遗产塞赫拉巴泰贝的油箱状态！"),
        blk("18:45-20:30", "meal", "卡采客栈高原红酒慢炖牛肉晚餐与高寒星夜", "Katse Lodge Evening Dinner", -29.3365, 28.5015, 76, "高原炖牛肉+土豆泥+热红茶约76元", "早早蓄能，明天沿着雄浑苍凉的东高地天路深入全莱索托最野性秘境——莫霍特隆与南部非洲最高峰山麓！", "准备明日全天穿越东部高原干粮饮水。"),
      ]
    ),
    // Day 10
    day(
      "纵贯东高地云巅天路：卡采翻越塔巴采卡赴东部最高省会莫霍特隆与3482米第一峰远眺",
      "塞赫拉巴泰贝·萨尼山口",
      "ls-sehlabathebe-sani",
      125,
      0,
      "今天驱车横穿莱索托最孤绝辽阔的东北部高原腹地！经海拔2200米的塔巴采卡翻越连绵三千米山脊，一路抵东部屋脊重镇莫霍特隆（Mokhotlong），并远眺南部非洲最高峰——海拔3482米塔巴纳恩特莱尼亚纳（Thabana Ntlenyana）雄姿！",
      "莫霍特隆长期曾是全莱索托最偏远、全靠轻型飞机和驴队运物资的高寒边疆镇，如今崭新柏油天路直通却依然保留着满街披彩毯骑骏马牧民的纯粹古风！今晚在此加满油大采购，备战明日闯入终极秘境塞赫拉巴泰贝世界双遗产公园！",
      "夜宿莫霍特隆高地石头驿站（Senqu / Mokhotlong Hotel）。",
      [
        blk("07:45-08:30", "meal", "卡采大坝晨雾培根双蛋早餐退房出发", "Katse Sunrise Breakfast", -29.3365, 28.5015, 52, "大坝早餐约52元", "告别深蓝翡翠巨坝，先在卡采镇补满油箱，随即向南经塔巴采卡再折向东北驶入人烟稀少的东高地云巅天路！", "全线翻山越岭约210公里（需4.5-5小时慢开赏景）。"),
        blk("08:45-11:45", "drive", "翻越海拔2900米+塔巴采卡至莫霍特隆绝美无垠屋脊山脊道", "Drive Katse via Thaba-Tseka Highland Ridge to Mokhotlong", -29.5225, 28.6085, 125, "高原长途盘山油费约125元", "行驶在仿佛地球脊梁般连绵不绝的起伏荒草高山顶，几乎一小时才错一辆对向来车，唯有漫山彩点般的牛羊与身披彩色毛毯吹笛的巴索托牧童相伴！", "中午时分穿过深邃壮丽的奥兰治河（Senqu River，南部非洲第一大河源头！）大峡谷！"),
        blk("12:15-13:30", "meal", "莫霍特隆Senqu高原餐厅56元热炖羊肉玉米糊午宴", "Senqu Restaurant Mokhotlong", -29.2885, 29.0645, 68, "莫霍特隆炖羊肉+热蔬菜汤+红茶约68元", "抵海拔2200米东部最高省府莫霍特隆！一碗滚烫羊肉与蔬菜汤瞬间温暖高寒旅途！", "办理高地老旅舍入住并去镇上超市加购明后两天进塞赫拉巴泰贝世界遗产的鲜羊排、蔬菜、木炭与饮水。"),
        blk("13:45-15:00", "checkin", "莫霍特隆高地石头驿站入住与超市采购世遗公园补给", "Mokhotlong Hotel Check-in & Provisioning", -29.2885, 29.0645, 0, "住宿已计入酒店预算", "顺便给四驱车加满油、查清全车胎压并检验备胎完好，明日将驶入全莱索托最偏远狂野的塞赫拉巴泰贝土石山道！", "加满油出莫霍特隆即有充足续航直抵公园与萨尼顶！"),
        blk("15:15-17:30", "attraction", "东出莫霍特隆赴蒂西卡山口（Tlaeeng/Black Mountain Pass）遥望3482米南部非洲最高峰", "Black Mountain Pass (3240m) & Thabana Ntlenyana View", -29.5125, 29.2085, 0, "免费公路奇观", "趁下午斜阳极佳，驱车先探莫霍特隆东南高原奇峰与海拔破3200米的黑山山口（Black Mountain Pass），壮丽远眺海拔3482米的南部非洲最高峰塔巴纳恩特莱尼亚纳（意为“美丽小山”）！", "山风猎猎、苍鹰展翼，真正站在南部非洲最高屋脊之上！"),
        blk("18:00-19:15", "walk", "莫霍特隆古风高原马市街景与传统毛毯商铺漫游", "Mokhotlong Blanket Shops & Town Dusk", -29.2865, 29.0615, 0, "免费逛览", "在莱索托最接地气的东部牧民大本营，见识各式皇家图腾（如Victoria England / Sandringham经典玉米棒花纹）纯羊毛巴索托毛毯，价格远比马塞卢景区实在！", "买一条轻暖披肩或经典毛毯既御寒又是最地道传家宝手信！"),
        blk("19:30-21:00", "meal", "莫霍特隆烤鸡热汤简餐并整理明日闯塞赫拉巴泰贝四驱装备", "Mokhotlong Evening Supper", -29.2885, 29.0645, 58, "烤鸡薯条+热汤约58元", "早早歇息，明天将驾驶四驱越野车向南切入极少人类涉足的联合国世界双遗产奇石湿地——塞赫拉巴泰贝国家公园！", "核对离线轨迹确保每一处分岔口精准无误。"),
      ]
    ),
    // Day 11
    day(
      "深入游人绝迹的世界双遗产：四驱穿越奇岩天路闯入塞赫拉巴泰贝高原湿地公园",
      "塞赫拉巴泰贝·萨尼山口",
      "ls-sehlabathebe-sani",
      115,
      40,
      "硬核四驱探险高光日！从莫霍特隆一路向南穿越起伏浩瀚的森库河上游大峡谷与壮阔马泰贝莱山道，踏入莱索托唯一联合国世界自然与文化双遗产——塞赫拉巴泰贝国家公园（Sehlabathebe NP）！整座海拔2400米的奇石花海湿地常常被你彻底独享！",
      "塞赫拉巴泰贝（意为“高原之盾”）因交通偏远、必须四驱方能深入，每年仅接待寥寥数百名外国探险家！一踏进公园，千姿百态的巨型天然红砂岩拱门、成百座澄澈高山镜面池与濒危胡兀鹫扑面而来！",
      "连住塞赫拉巴泰贝世界遗产官营生态石屋（配厨房暖炉，彻底隐世仙境）。",
      [
        blk("07:30-08:15", "meal", "莫霍特隆热早饭满油启程南下森库河谷秘境", "Mokhotlong Morning Departure", -29.2885, 29.0645, 42, "早饭热饮约42元", "把昨日买好的鲜羊排、果蔬与两箱饮水稳妥装车，08:15沿着壮观绝伦的A14向南挺进塞赫拉巴泰贝！", "注意后段转入塞赫拉巴泰贝的35公里支道为多碎石搓板山路，挂4H四驱缓行最稳。"),
        blk("08:30-13:00", "drive", "四驱纵贯东高地森库大河谷与马泰本山道直抵世界双遗产公园大门", "4x4 Drive Mokhotlong to Sehlabathebe National Park (155km)", -29.8955, 29.1185, 115, "四驱越野油费约115元", "窗外层叠深邃的大裂谷、翠绿悬崖瀑布与零星散落的巴索托石屋美得像魔戒中土原野！中午13:00顺利抵达海拔2400米的塞赫拉巴泰贝大门办入园证（约40元）。", "管理员热情登记后，你可能是本周唯一住进这座世遗公园的外国自驾客！"),
        blk("13:15-14:30", "checkin", "塞赫拉巴泰贝世界遗产现代生态木屋入住与简易热午餐", "Sehlabathebe Eco Lodge Check-in & Lunch", -29.8955, 29.1185, 48, "自炊快手热意面蔬菜约48元", "惊叹于这座隐藏在荒野深处却建得极为宽敞明亮的官营生态石屋！落地窗直望漫山红砂岩奇峰与高山花海草甸！", "趁着下午阳光通透立刻轻装出发徒步探索魔幻砂岩大拱门与高山镜湖！"),
        blk("14:45-17:45", "attraction", "塞赫拉巴泰贝天然砂岩巨拱门、魔鬼烟囱石林与千座高山岩池秘境徒步", "Sehlabathebe Sandstone Arches & Alpine Rock Pools Hike", -29.9085, 29.1245, 40, "世界双遗产公园外籍门票约M100(约40元)", "漫步于两亿年风化雕琢出的奇幻砂岩蘑菇石林、高耸天然巨石拱门与清澈见底如天空之镜的高山湿岩潭之间！抬头常见珍稀濒危的胡兀鹫（Bearded Vulture）张开三米巨翼滑翔头顶，水中闪耀全球仅存于此的稀世“马鲁蒂小鱼”！", "无任何商业栏杆、无任何游客喧嚣，天地间只剩风声与绝美地质奇迹！"),
        blk("18:00-18:45", "walk", "世遗公园落地窗木露台迎候德拉肯斯堡锯齿雪壁紫霞日落", "Sehlabathebe Escarpment Sunset", -29.8955, 29.1185, 0, "免费", "远方著名的“魔鬼指节（Devil's Knuckles）”锯齿峭壁在残阳下泛起神秘玫瑰红光，震撼得说不出话！", "入夜山风寒冷刺骨，点燃壁炉或打开暖气开始做丰盛高山晚餐！"),
        blk("19:00-20:45", "meal", "塞赫拉巴泰贝石屋暖炉自煎牧场羊排与热姜茶星夜晚宴", "Sehlabathebe Bush Kitchen Dinner", -29.8955, 29.1185, 76, "自备鲜羊排+蔬菜意面+热姜茶约76元", "在两千四百米海拔的世遗木屋里滋滋煎香莫霍特隆买来的顶配高山羊排，推门便是全非洲最纯净无光害的南十字星河！", "明日将用整上午深度探索公园最深处的史前桑族岩画洞穴与瀑布峡谷！"),
        blk("21:00-21:30", "free", "荒野暗夜星轨拍摄与早睡蓄力", "Sehlabathebe Starlight", -29.8955, 29.1185, 0, "免费", "零城市光害令星光璀璨到仿佛触手可及。", "盖暖被安然好眠。"),
      ]
    ),
    // Day 12
    day(
      "高原之盾隐世徒步日：塞赫拉巴泰贝桑族古老岩画洞穴、措埃利凯大瀑布与野马草甸",
      "塞赫拉巴泰贝·萨尼山口",
      "ls-sehlabathebe-sani",
      0,
      40,
      "在全莱索托最纯粹的世界双遗产公园里放慢步调深呼吸一整天！随公园护林员步行探寻隐藏在奇岩洞穴里的千年前桑族狩猎鱼群岩画、观赏奔涌坠入翠谷的措埃利凯瀑布（Tsoelikana Falls）与湿地野马羚羊群！",
      "塞赫拉巴泰贝（Sehlabathebe）是南非乌哈兰巴—德拉肯斯堡世界自然文化双遗产跨越国界延伸进莱索托的皇冠明珠，留出完整一天不赶车深度徒步，才算真正配得上跋山涉水来到这里！",
      "续住塞赫拉巴泰贝世界遗产生态石屋，明晨出发直扑全趟行程压轴传奇——海拔2874米萨尼山口非洲最高酒吧！",
      [
        blk("07:30-08:15", "meal", "石屋清晨双蛋吐司与热手冲咖啡欣赏草甸晨霜", "Sehlabathebe Sunrise Breakfast", -29.8955, 29.1185, 38, "自炊早饭+手冲约38元", "推窗看洁白晨雾轻轻飘过紫色奇岩与金黄高山草甸，喝完热咖啡随公园友好护林员出发轻徒步！", "备好防晒、轻便雨衣、望远镜与1.5L水。"),
        blk("08:30-12:15", "attraction", "措埃利凯瀑布（Tsoelikana Falls）与史前桑族捕鱼洞穴岩画秘境环线徒步", "Tsoelikana Falls & San Rock Art Shelters Guided Walk", -29.9215, 29.1380, 40, "次日门票约40元(请公园护林员导览另给适量小费约40元)", "沿着碧绿如茵的高山泥炭湿地与清澈溪流前行，先抵达飞流直下清潭的措埃利凯瀑布，再钻进隐蔽岩穴细观数千年前桑族先民细腻描绘的跃水鱼群、大羚羊与祭祀舞者壁画！", "沿途草甸常遇矫健的野生灰斑羚、豺狼与成群奔跑的高原马匹！"),
        blk("12:45-14:00", "meal", "世遗石屋阳伞露台现烤三明治与高山果蔬午休", "Sehlabathebe Lodge Terrace Lunch", -29.8955, 29.1185, 46, "自制三明治热汤+鲜果约46元", "晒着高原清澈温暖的午间阳光放空喝茶，彻底摆脱城市焦虑与信息过载。", "下午轻松驱车或步行至公园东缘断崖边界俯瞰万丈南非山谷！"),
        blk("14:30-17:15", "attraction", "德拉肯斯堡跨国大断崖东缘观景（Bushman's Nek Escarpment）绝壁云海", "Sehlabathebe Eastern Escarpment Cliff Rim", -29.8685, 29.1685, 0, "含于公园门票", "站在莱索托与南非交界的2600米巨型锯齿悬崖之巅，一侧是莱索托平缓奇岩花海、另一侧则是垂直塌陷千米翠绿起伏的夸祖鲁纳塔尔大平原，震撼无比！", "极易看到胡兀鹫与开普秃鹫借上升热气流从脚下悬崖滑过！"),
        blk("17:30-18:45", "walk", "漫步奇石牧场告别日落与检查车况整理全套行装", "Sehlabathebe Final Dusk Walk", -29.8955, 29.1185, 0, "免费", "彻底检验四驱轮胎胎壁无扎钉、备胎充足，准备明晨北上直登此行压轴奇迹——海拔2874米萨尼山口顶！", "拍下最后一张奇石金晖大片。"),
        blk("19:00-20:45", "meal", "世遗石屋最后一场暖炉羊排浓汤清仓大餐", "Sehlabathebe Farewell Supper", -29.8955, 29.1185, 74, "清仓羊排热汤面约74元", "为两天零游人包场世界双遗产公园的绝世隐逸感碰杯！", "早睡备战明晨冲刺“非洲最高酒吧”萨尼山口顶！"),
        blk("21:00-21:30", "free", "核对明日行车路线与萨尼顶圆屋入住确认", "Sani Top Arrival Prep", -29.8955, 29.1185, 0, "免费", "确认离线地图标清经塔巴采卡/莫霍特隆东转萨尼山口顶的全柏油连接线！", "安心甜睡。"),
      ]
    ),
    // Day 13
    day(
      "云巅传奇打卡日：北驰东高地登顶海拔2874米萨尼山口、巴索托牧民石屋与非洲最高酒吧狂欢夜",
      "塞赫拉巴泰贝·萨尼山口",
      "ls-sehlabathebe-sani",
      115,
      45,
      "终极传奇降临！驱车离开塞赫拉巴泰贝沿东高地壮丽天路直插海拔2874米悬崖之巅——萨尼山口顶（Sani Top）！下午步行探访云端巴索托牧民石屋品尝铁锅热面包，傍晚一脚踏进“非洲最高酒吧（Highest Pub in Africa）”围壁炉吃滚烫高山牛尾喝冰啤看万丈云海！",
      "塞赫拉巴泰贝返回A14北上再东转经莫霍特隆方向至萨尼顶约195公里（约4.5小时，最后45公里为已升级铺装的高海拔云端景观柏油路，穿过海拔3240米黑山山口直抵萨尼顶！）。睡在悬崖边圆顶石屋，明晨不出房门即可坐看非洲最美绝壁日出！",
      "夜宿海拔2874米萨尼山巅悬崖背包客圆屋（Sani Mountain Escape Rondavels）。",
      [
        blk("07:30-08:15", "meal", "塞赫拉巴泰贝清晨快手早茶撤营启程", "Sehlabathebe Departure Breakfast", -29.8955, 29.1185, 36, "简早咖啡约36元", "向静谧如仙境的世遗奇石公园挥手作别，驾驶四驱车稳步驶出35公里碎石山道重返主干线！", "沿途再次掠过壮阔的森库大河谷。"),
        blk("08:30-13:00", "drive", "四驱纵贯东高地翻越3240米黑山山口直冲海拔2874米萨尼山口顶", "Drive Sehlabathebe via Black Mountain Pass to Sani Top (195km)", -29.5842, 29.2865, 115, "高山翻越油费约115元", "随着A14崭新云端公路一路飙上3240米黑山垭口（全南部非洲最高机动车通车山口！），远方萨尼峡谷豁口豁然洞开，万丈云海如白浪般涌至脚边！", "中午13:00稳稳把四驱车停在悬崖边缘传奇的“非洲最高酒吧”石屋门前！"),
        blk("13:15-14:15", "checkin", "2874米萨尼山巅石砌圆顶屋入住并打卡非洲最高酒吧地标木牌", "Sani Mountain Escape Rondavel Check-in", -29.5845, 29.2862, 0, "住宿已计入酒店预算", "安顿进厚石墙圆顶屋，在海拔2874米标志木牌前拍下四驱车与德拉肯斯堡万丈绝壁同框的殿堂级打卡照！", "寒风劲吹，套上羽绒冲锋衣与巴索托彩毯出门！"),
        blk("14:30-16:15", "attraction", "萨尼顶巴索托云端牧民石屋村落人文探访：品铁锅热面包与高粱酒", "Sani Top Living Basotho Shepherd Village Walk", -29.5865, 29.2795, 45, "村落向导与面包试饮礼金约M115(约45元)", "步行15分钟走入建于海拔2850米凛冽高原上的真实石砌茅草村落！在冒着温暖轻烟的圆屋里吃老奶奶现烙铁锅巴索托厚面包、抿一口微酸发酵白高粱酒Joala，听牧民讲述高寒生活智慧！", "极其真诚质朴的高海拔人文收尾，温暖治愈。"),
        blk("16:30-18:15", "walk", "萨尼大断崖悬崖边缘守望云海翻滚与俯瞰脚下8公里九曲发卡天路", "Sani Pass Escarpment Rim & Switchbacks View", -29.5835, 29.2875, 0, "免费绝景悬崖", "沿着崖边步径向下望去——明天你要亲手驾车征服的那8公里惊险绝壁碎石发卡弯如银线般垂入千米云雾深谷，肾上腺素瞬间拉满！", "18:00后寒意逼人，直接钻进十步外暖烘烘的传奇最高酒吧！"),
        blk("18:30-20:45", "meal", "The Highest Pub in Africa非洲最高酒吧壁炉红酒牛尾与热红酒狂欢夜！", "The Highest Pub in Africa Dinner (2874m)", -29.5842, 29.2865, 95, "招牌红酒慢炖牛尾+巴索托面包+马鲁蒂啤/热红酒约95元", "在海拔2874米的壁炉炭火旁举起冰镇马鲁蒂啤酒与滚烫香料热红酒，大口咬下酥烂脱骨的高山牛尾，听满屋四驱硬汉吹嘘各自越野传奇，这一夜简直封神！", "记得核对明日萨尼山口天气预报确保无大雪暴雾封路！"),
        blk("21:00-21:30", "free", "萨尼绝壁2874米璀璨星空与检查四驱4L低速齿轮状态", "Sani Top Final Prep", -29.5845, 29.2862, 0, "免费", "早早盖上双层厚被安眠，明晨06:00守候非洲最震撼绝壁云海日出，随后挂4L四驱征服萨尼山口天路！", "定好日出前闹钟。"),
      ]
    ),
    // Day 14
    day(
      "终极四驱成人礼：萨尼山口绝壁云海日出、挂4L俯冲900米九曲发卡天路重返南非德拉肯斯堡",
      "塞赫拉巴泰贝·萨尼山口",
      "ls-sehlabathebe-sani",
      95,
      0,
      "全行程最热血沸腾的驾驶巅峰！清晨推门迎着喷薄而出的红日跃出德拉肯斯堡千里云海，在莱索托最高口岸盖上离境章，挂上4L低速四驱稳健盘旋俯冲垂直落差逾千米的传奇碎石发卡天路——萨尼山口（Sani Pass），平稳重返南非翠绿德拉肯斯堡山麓！",
      "萨尼山口南非段全长8公里虽为崎岖砾石连续发卡陡弯，但只要开着真4×4挂4L低速档靠发动机制动缓降（时速10-20km/h、遇上山车靠山体礼让）、天气晴朗干燥，绝对安全可控且成就感爆棚！下午抵达安德伯格绿树旅舍舒展回血！",
      "夜宿南非德拉肯斯堡山脚传奇安德伯格旅舍（Sani Lodge Backpackers），次日仅5.5小时高速顺畅返约堡机场。",
      [
        blk("05:45-06:45", "attraction", "海拔2874米萨尼大断崖绝壁千里云海日出震撼守望", "Sani Pass Cliff Sunrise Over Drakensberg Sea of Clouds", -29.5838, 29.2872, 0, "免费绝版日出", "裹着彩色巴索托羊毛毯站在悬崖石栏边，注视火红朝阳缓缓刺破脚下绵延百公里的银白翻腾云海，德拉肯斯堡玄武岩绝壁瞬间燃烧成万丈金红！", "拍完日出立刻冲进温暖石屋大吃热乎早饭。"),
        blk("07:00-08:00", "meal", "萨尼顶悬崖石屋农夫双蛋热早饭与高粱粥能量加满", "Sani Top Breakfast Hearth", -29.5845, 29.2862, 68, "萨尼农夫大早餐+浓咖啡约68元", "吃饱扎实热量，确认最后花光口袋里所有莱索托马洛蒂纸币（保留南非兰特），08:15驶向百米外的莱索托萨尼出境边检站！", "礼貌盖上莱索托出境章，深吸一口气，切入4L低速四驱挡！"),
        blk("08:30-10:45", "drive", "挂4L低速四驱盘旋俯冲“非洲十大传奇天路”萨尼山口8公里碎石发卡绝壁！", "4x4 Descent of Sani Pass Switchbacks (2874m to 1544m)", -29.6025, 29.3185, 65, "油费摊销约65元(过境免额外收费)", "沿着悬崖峭壁开凿的“冰角（Ice Corner）”“大弯道（Big Bend）”一路九曲回肠盘旋骤降1300米！每过一弯回望上方高耸入云的巨型石壁与飞瀑都令人尖叫连连！约1.5小时抵达山脚南非边检站出示**南非多次入境签**丝滑重返南非！", "切记全程挂4L低速挡避免长踩刹车过热，礼让艰难爬坡的上行车队；若万一遇大雪暴雾封口则改走北线全柏油莫霍特隆→克莱伦斯返南非！"),
        blk("11:00-12:15", "checkin", "抵达德拉肯斯堡山脚安德伯格Sani Lodge传奇绿荫旅舍入住休整", "Sani Lodge Backpackers Underberg Check-in", -29.6625, 29.4425, 30, "下山后段油费约30元", "刚从狂野三千米天路凯旋落地，立刻被南非夸祖鲁纳塔尔翠绿如画的奶牛牧场与蓝花楹山谷拥抱！洗个痛快热水澡把四驱满身红泥洗净！", "抬头仍可仰望刚才飞跃下来的高耸锯齿雪壁，自豪感直冲天际！"),
        blk("12:30-13:45", "meal", "Sani Lodge山脚农场餐厅黑啤牛肉派与手工琥珀精酿庆功午宴", "Sani Lodge Mountain Bistro", -29.6625, 29.4425, 86, "黑啤牛肉酥皮派+手工琥珀艾尔约86元", "为安全零擦挂征服全莱索托大环线与传奇萨尼山口高举精酿碰杯！现烤酥皮派香气四溢！", "午后慢步山脚清澈小溪与农场小径彻底放松双腿。"),
        blk("14:30-17:00", "walk", "南德拉肯斯堡山麓赫梅维尔湖（Himeville）自然保护区与安德伯格慢逛", "Himeville Nature Reserve & Underberg Village Walk", -29.7485, 29.5125, 15, "小额保护区入园约15元", "悠闲漫步于水草丰美的山脚湖畔，看优雅的跳羚、斑马与蓝鹤倒映在雄伟德拉肯斯堡雪峰阴影下，顺便去安德伯格小镇给明天长途高速返约堡加满油箱！", "顺道在小镇农庄商店补购几袋南非红灌木茶与本地果酱手信。"),
        blk("18:30-20:30", "meal", "Sani Lodge香煎德拉肯斯堡山溪虹鳟鱼告别晚宴", "Sani Lodge Evening Trout Dinner", -29.6625, 29.4425, 84, "香煎山溪虹鳟鱼+饮品约84元", "整理全部行李与巴索托毛毯、草帽手信，明早沿笔直平坦的南非N3国家高速轻松5.5小时直奔约堡坦博机场还车飞返武汉！", "早睡确保明日高速充沛精力。"),
      ]
    ),
    // Day 15
    day(
      "德拉肯斯堡晨风北返约堡：N3高速公路畅驰还四驱车、机场退税联程飞返武汉",
      "塞赫拉巴泰贝·萨尼山口",
      "ls-sehlabathebe-sani",
      220,
      0,
      "最后一段轻松丝滑的高速归程！上午在安德伯格喝完最后一杯香浓南非澳白，顺着宽阔笔直的南非N3高速北上530公里（约5.5小时）直抵约翰内斯堡坦博国际机场（JNB），顺利满油还四驱车、办理退税并搭乘晚间国际航班飞返武汉！",
      "安德伯格至约堡坦博机场全程优质高等级柏油与四车道高速公路，建议08:00准点出发，14:00前稳稳抵达机场还车，充裕对接19:00以后的晚班国际航班（国航/国泰/卡航/阿航/埃航主流回程皆在晚间起飞！），从容零紧张。",
      "搭乘晚间国际航班飞返武汉天河机场，圆满收官15日天空王国莱索托云端自驾史诗。",
      [
        blk("07:15-08:00", "meal", "Lemon Tree安德伯格山镇烘焙馆酸种吐司与双份澳白出发", "Lemon Tree Bistro Underberg", -29.7892, 29.4965, 68, "牛油果培根酸种吐司+澳白约68元", "吃顿精致热早饭，最后核对护照、南非与莱索托全套出入境章以及租车合同原件，08:00准点启程北上！", "沿风景优美的R617穿过纳塔尔中地（Natal Midlands）农庄带驶入宽阔N3高速。"),
        blk("08:15-13:45", "drive", "驰骋南非N3国家高速公路穿越纳塔尔中地与自由邦返抵约堡机场（530km）", "Drive Underberg via N3 Highway to OR Tambo Airport (JNB)", -28.2735, 29.1265, 220, "长途油费及N3高速费合计约220元", "宽敞笔直的N3双向四车道高速平稳舒适，中途在哈里斯密斯（Harrismith）或范里嫩山口（Van Reenen's Pass）大型Engen服务区加油喝咖啡舒展身体！", "13:45前提前抵达JNB机场外加油站将油箱补满。"),
        blk("14:00-15:00", "checkin", "坦博国际机场Car Rental大楼验车还4×4四驱车与解冻押金", "JNB Airport 4x4 Car Return", -26.1367, 28.2411, 0, "租车已计前段", "驶入还车专用道完成验车并索取零车损确认电子单据，15天两千公里天空王国+萨尼山口完美零事故凯旋！", "拉着行李过人行连廊5分钟轻松直抵国际出发大厅！"),
        blk("15:15-16:15", "meal", "约堡坦博机场航站楼热烤鸡简餐与整理手信箱", "OR Tambo Airport Terminal Lunch", -26.1367, 28.2411, 64, "Nando's或机场热餐+饮品约64元", "在国际出发前最后吃一顿熟悉的南非烤鸡热饭，把沉甸甸的巴索托羊毛毯与手信全部塞入托运行李称重！", "切记充电宝锂电池全放随身背包。"),
        blk("16:30-18:00", "walk", "JNB国际值机托运直挂武汉、VAT退税与免税店红茶补货", "JNB International Check-in & VAT Refund", -26.1367, 28.2411, 0, "南非境内满R250商品可退15%税", "顺畅完成国际联程值机直挂武汉（WUH），在安检前后办理南非境内采购工艺品的VAT退税并花掉剩余南非兰特零钞！", "安检井然有序，留足充裕时间在登机口歇脚。"),
        blk("18:15-19:15", "free", "回味15天天空王国192米飞瀑、彩毯策马与2874米非洲最高酒吧大片", "Departure Gate Photo Backup", -26.1367, 28.2411, 0, "免费", "把手机相机珍藏的每一帧高原银河与发卡天路双份备份，给武汉亲友报平安！", "换上宽松舒适长途机舱装。"),
        blk("19:30-21:30", "transit", "登机经深圳/香港/多哈/迪拜联程飞返武汉天河国际机场", "JNB International Flight Home to WUH", -26.1367, 28.2411, 0, "国际回程已计入大交通", "登上宽体远程客机腾空告别苍茫辽阔的南部非洲高原，次日平安降落武汉天河机场，15日零疟疾天空王国四驱史诗圆满落幕！", "带着一条正宗彩色巴索托羊毛毯回到武汉过冬绝对酷爆全场！", tg("国际远程联程航班", "约翰内斯堡 JNB → 深圳/香港/多哈/迪拜 → 武汉 WUH", "JNB国际A/B出发厅提前3小时开放托运，行李直挂武汉天河机场", "主流晚间19:30-22:30起飞，次日晚抵汉，总耗时约16-21小时", "含于往返联程票", 0, "OR Tambo国际出发大厅现代清晰，免税与休息设施完备", "完美闭环“马塞卢进、萨尼山口出”高能环线。", "长途机舱多喝温水，祝归程安顺！")),
      ]
    ),
  ],
  costSummary: {
    wuhanRoundTripRmb: 5800,
    visaRmb: 1768,
    simRmb: 55,
    contingencyPerDayRmb: 100,
    note: "签证费含南非多次签(~680元)+莱索托官方e-Visa($150≈1,088元)。莱索托境内物价极低、零疟疾且景点几乎零商业宰客！按2-4人分摊JNB提4×4四驱车全险油费估算（含武汉往返、双签、骑马飞瀑、世遗公园与全程百元石屋壁炉餐宿）：4人拼车15日总预算仅约13,200-15,500元/人（2人约15,600-17,800元/人）；7日核心精华段约9,800-11,500元/人！",
  },
};
