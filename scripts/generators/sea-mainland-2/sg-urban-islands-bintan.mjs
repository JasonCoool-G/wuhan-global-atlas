import { hotel, zone, dish, rest, blk, tblk, tg, day } from "./helpers.mjs";

export const planSpec = {
  slug: "sg-urban-islands-bintan",
  collection: "asia_wuhan",
  countryIso2: "SG",
  countryNameZh: "新加坡",
  regionLabel: "新加坡建筑美学与外岛+民丹岛跨海双境（狮城深度人文·南部山脊·外岛·印尼民丹岛）",
  title: "狮城深度建筑外岛+民丹巴淡跨海双境15日：星耀樟宜·娘惹组屋·乌敏与南部群岛→55分钟快船畅游印尼民丹/巴淡岛",
  segmentLabel:
    "核心7日（星耀樟宜-市政文博/牛车水/小印度/甘榜格南-中峇鲁/加东娘惹与组屋美食-南部山脊/麦里芝树梢吊桥/湿地-圣约翰/拉扎鲁斯/乌敏岛/圣淘沙）+ 延长8日（丹那美拉55分钟跨海印尼民丹岛蓝湖沙丘/红树林萤火虫/丹戎槟榔旧城海鲜与巴淡岛慢海岛-重返狮城收官）",
  intro:
    "彻底打破「新加坡只有鱼尾狮、两天就逛完且贵到肉痛」的刻板印象！前7天像建筑师与本地食客一样深挖狮城灵魂：登50层公共组屋云端花园、穿行加东五彩娘惹排屋与中峇鲁百年弧形街区、徒步麦里芝高空树梢吊桥、跳岛南部无人白沙滩拉扎鲁斯与1960年代原始离岛乌敏岛，狂炫20家米其林级平价小贩中心；后8天花55分钟乘跨国快船直插印尼「狮城后花园」民丹岛与巴淡岛，以三分之一物价解锁蓝湖沙丘、红树林萤火虫与生猛奎笼海鲜！",
  details:
    "武汉常年多班直飞新加坡樟宜仅4.5–5小时，且中新互免30天免签！本线巧妙组合「新加坡高分精品胶囊/设计青旅+30元米其林小贩中心」与「印尼民丹/巴淡超高性价比海岛」，并详尽拆解**新加坡→印尼民丹岛e-VOA/VOA落地签、1小时跨国时差与重返新加坡前必二次填报免费SGAC电子入境卡**等硬核实操，让你丝滑玩转跨海双境！",
  score: {
    overall: 9.2,
    scenery: 8.9,
    culture: 9.3,
    value: 8.6,
    food: 9.7,
    transitEase: 9.8,
  },
  archetype: "人文与体验兼备",
  isSelfDriveRecommended: false,
  peakMonths: [2, 3, 6, 7, 8, 12],
  lowMonths: [5, 9, 10, 11],
  currency: {
    code: "SGD",
    symbol: "S$",
    rmbRate: 5.42,
  },
  heroPhotos: [
    {
      title: "星耀樟宜40米室内森林谷雨漩涡奇观",
      searchQuery: "Jewel Changi Airport Rain Vortex Singapore waterfall",
    },
    {
      title: "新加坡加东如切百年五彩娘惹排屋建筑群",
      searchQuery: "Joo Chiat Katong colorful Peranakan shophouses Singapore",
    },
    {
      title: "南部外岛拉扎鲁斯岛新月形透明白沙滩与龟屿",
      searchQuery: "Lazarus Island St John Island Singapore turquoise lagoon",
    },
    {
      title: "印尼民丹岛黄金沙丘蒂芙尼蓝湖与丹戎槟榔海鲜奎笼",
      searchQuery: "Bintan Island Gurun Pasir Busung Blue Lake Indonesia",
    },
  ],
  wuhanDeparture: {
    intro: "武汉天河(WUH)常年多班直飞新加坡樟宜国际机场(SIN)仅需4.5–5小时，落地即是全球排名第一的航空艺术殿堂「星耀樟宜」！",
    details:
      "南航与酷航全年高频稳定执飞武汉直飞新加坡，淡季往返常低至1400–2200元；落地樟宜机场绿线地铁(MRT)直通牛车水/武吉士仅35分钟，去丹那美拉渡轮码头乘船往民丹岛更是仅距樟宜10分钟车程！",
    options: [
      {
        mode: "武汉直飞新加坡樟宜(SIN)（绝对主力首选）",
        route: "武汉天河(WUH) ⇄ 新加坡樟宜国际机场(SIN)",
        carriers: "酷航(Scoot) / 南方航空(CZ)",
        duration: "约4小时50分钟直飞",
        roundTripRmb: 1680,
        tips: "酷航常有惊爆促销价（基础票不含托运需按需加购）；南航全服务含23kg托运行李且航班时刻极佳，强烈优先直飞不中转！",
      },
      {
        mode: "武汉经广州/香港中转飞新加坡（节假日比价备选）",
        route: "武汉天河(WUH) → 广州(CAN) / 香港(HKG) → 新加坡樟宜(SIN)",
        carriers: "新加坡航空 / 国泰航空 / 南方航空",
        duration: "约7–9小时",
        roundTripRmb: 2150,
        tips: "春节国庆直飞紧俏时，经广港转乘五星新航/国泰舒适度极佳且餐食惊艳。",
      },
      {
        mode: "武汉直飞吉隆坡(KUL) + 陆路/45分钟短飞衔接新加坡",
        route: "WUH → KUL → SIN（或新柔长堤巴士入新）",
        carriers: "亚洲航空 / 巴泽航空",
        duration: "约8–10小时",
        roundTripRmb: 1580,
        tips: "中马与中新皆免签，若直飞新加坡旺季大涨可经吉隆坡低成本灵活衔接。",
      },
    ],
  },
  foreignerRestrictions: {
    intro: "中新互免30天免签但每次入境前3天必免费填报SGAC；跨海赴印尼民丹/巴淡须办50万印尼盾落地签(VOA/e-VOA)，且**乘船返新加坡属于二次国际入境，必须再次填报一份全新SGAC**！",
    details:
      "新加坡法律极为严明、治安全球顶尖；跨海印尼廖内群岛（民丹/巴淡）民风温和友善、旅游开发成熟。牢记新加坡严禁口香糖销售、禁电子烟、公共交通严禁饮食饮水，并切记新加坡(UTC+8)与印尼民丹/巴淡(UTC+7)存在**1小时时差**！",
    visaPolicy:
      "**三段式跨境通关全攻略（务必收藏！）**：\n1. **首入新加坡**：中国普通护照享中新互免签证停留最长30天，抵达前3天内于官方 `eservices.ica.gov.sg/sgarrivalcard`（或MyICA App）免费填报 **第1次SGAC电子入境卡**，刷中国电子护照走自助闸机15秒极速过关！\n2. **跨海入印尼民丹岛/巴淡岛**：中国护照进入印尼必须办理 **印尼旅游落地签(VOA)或提前在线申请电子落地签(e-VOA)**（官方唯一官网 `evisa.imigrasi.go.id`，费用50万印尼盾 ≈ 230元人民币，停留30天；护照有效期须大于6个月且至少2页空白页！民丹BBT码头、丹戎槟榔与巴淡码头均可现场刷卡/付现办VOA，但提前办好e-VOA下船直接走电子通道免排队！同时行前免费填报印尼海关电子申报码）。\n3. **乘船重返新加坡（极易踩坑！）**：从巴淡/民丹坐船回新加坡属于**全新的二次国际入境**！中新互免支持多次免签入境，但务必在回程前72小时内**再次登录MyICA免费填报第2份全新SGAC电子入境卡**，方能顺利刷闸机二次入境狮城！",
    drivingLicensePolicy:
      "新加坡地铁(MRT)与双层巴士网络堪称世界公交标杆，市区ERP拥堵费与高昂停车费使自驾毫无必要；印尼民丹岛与巴淡岛则采用高性价比包车与Grab/Gojek出行最省心安全，因此全程不推荐自驾（`isSelfDriveRecommended: false`）。",
    paymentAndCash:
      "**新加坡段**：几乎全境支持Visa/Mastercard非接闪付（可直接拿芯片外币卡/Apple Pay直接嘀新加坡地铁MRT和公交车！免买EZ-Link卡！）、支付宝与微信；唯独传统**小贩中心(Hawker Centre)老摊位与去乌敏岛的$4木驳船仅收新币现金(SGD)**，建议备S$150–200新币零钞。\n**印尼民丹/巴淡段**：除拉古洼大型度假村外，丹戎槟榔夜市、奎笼海鲜与巴淡食阁均收**印尼盾现金(IDR)**（可在新加坡牛车水珍珠坊Crante/Arcade或巴淡码头用新币最优汇率换印尼盾，或于BCA/Mandiri ATM取现）。",
    localAppBarriers:
      "新加坡全能交通用 **Google Maps + Citymapper**，打车与点餐用 **Grab / Gojek / CDG Zig**，订民丹岛渡轮首选官网 **brf.com.sg (Bintan Resort Ferries)** 或 **sindoferry.com.sg**，订巴淡返新加坡渡轮首选 **batamfast.com / sindoferry.com.sg**，订南部外岛渡轮用 **islandcruise.com.sg**；在印尼民丹与巴淡同样无缝通用 **Grab** 与 **Gojek**！",
    permitsAndSafetyTips: [
      "【新印跨海1小时时差红线】新加坡为东八区(UTC+8)，印尼民丹岛与巴淡岛为东七区(UTC+7，比新加坡慢1小时)！所有渡轮船票均标注「出发码头当地时间」，切勿算错1小时错过末班渡轮！",
      "【新加坡高压法治红线】严禁携带及吸食任何电子烟（重罚甚至驱逐）、严禁携带口香糖入境、地铁公交车厢与站台严禁喝白开水与进食（罚款S$500）、禁止乱丢垃圾与非吸烟区抽烟；小贩中心用餐完毕**必须自行将餐盘归还至指定回收架(Tray Return)**否则违法罚款！",
      "【麦里芝树梢吊桥周一闭桥】新加坡中央集水区麦里芝「树梢吊桥(TreeTop Walk)」每周一例行关闭养护且最后入桥时间为16:30（单向通行！），务必合理错开周一并带足饮水防晒。",
      "【南部外岛与乌敏岛补给提示】拉扎鲁斯岛与圣约翰岛上几乎无便利店与餐馆，登岛前务必在滨海南码头或牛车水备足饮用水、防晒霜与野餐简餐；乌敏岛仅码头村有餐馆，租单车记得试好刹车防下陡坡打滑。",
      "【民丹岛红树林防蚊与丹戎槟榔海鲜】参加民丹思梦河黄昏红树林萤火虫游船请涂驱蚊液、勿用强光闪光灯照射萤火虫；在丹戎槟榔与巴淡吃鲜活奎笼海鲜务必先问清每100克/公斤价格再下单。",
    ],
  },
  simOptions: [
    {
      channel: "出发前买「新马印多国通用」实体卡/eSIM（双境跨海不断网最省心！）",
      provider: "Singtel + Telkomsel 漫游联卡（经Trip.com / Airalo亚洲多国eSIM）",
      priceRmb: 58,
      dataPlan: "15天 新加坡+印尼跨国通用 每日2GB 5G/4G高速流量",
      validityDays: 15,
      difficulty: 1,
      realNameRequired: false,
      intro: "强烈首选！乘快船从新加坡丹那美拉跨海峡抵达印尼民丹/巴淡那瞬间自动无缝切网Telkomsel，彻底告别双卡折腾！",
      details: "确保套餐明确覆盖Singapore(Singtel/StarHub)与Indonesia(Telkomsel，印尼海岛信号第一)，飞机和渡轮落地即刻连网叫Grab与展示e-VOA/SGAC！",
      purchaseLink: "https://www.airalo.com/asia-esim",
    },
    {
      channel: "新加坡樟宜机场或7-11购Singtel hi!Tourist 5G卡",
      provider: "Singtel（新加坡第一运营商，连南部外岛与乌敏岛信号全满！）",
      priceRmb: 65,
      dataPlan: "14天 100GB 5G高速流量 + 附带东南亚(含印尼)漫游流量约3–5GB！",
      validityDays: 14,
      difficulty: 1,
      realNameRequired: true,
      intro: "Singtel官方S$12游客卡在新加坡本岛+乌敏岛+拉扎鲁斯岛5G满格，而且自带数GB亚太漫游流量可直接覆盖民丹/巴淡岛！",
      details: "樟宜机场Changi Recommends柜台或市区Cheers/7-11凭护照实名购买，性价比超高！",
      purchaseLink: "https://www.singtel.com/personal/products-services/mobile/prepaid-plans/hi-tourist",
    },
    {
      channel: "印尼民丹/巴淡码头或市区补购Telkomsel本地卡（重度流量党）",
      provider: "Telkomsel（印尼国企霸主，民丹蓝湖/红树林/巴淡覆盖无死角）",
      priceRmb: 48,
      dataPlan: "15天 25GB 4G高速流量（仅印尼段使用）",
      validityDays: 15,
      difficulty: 2,
      realNameRequired: true,
      intro: "若仅买了纯新加坡卡，抵民丹BBT或巴淡码头可花约10万印尼盾购Telkomsel卡（需现场IMEI登记注册）。",
      details: "比直接买新印多国联卡略繁琐，推荐作为大流量视频创作者备选。",
      purchaseLink: "https://www.telkomsel.com/en/perdana/tourist-prepaid-card",
    },
    {
      channel: "三大运营商新马印东南亚包天漫游包（应急双卡备用）",
      provider: "中国移动 / 中国联通 / 中国电信",
      priceRmb: 98,
      dataPlan: "15天 东南亚多国包天不限量（免翻墙直连微信高德）",
      validityDays: 15,
      difficulty: 1,
      realNameRequired: false,
      intro: "无需换卡且同时横跨新加坡与印尼两国，适合双卡副槽兜底与接收银行短信验证码。",
      details: "过境丹那美拉与巴淡码头期间充当稳定备份链路，防止单卡突发失联。",
      purchaseLink: "https://www.10086.cn/",
    },
  ],
  seasons: {
    bestSeason: "2月–4月与 6月–9月（相对干爽晴朗，南部外岛与民丹岛东岸风平浪静最适合跳岛浮潜！）",
    intro: "新加坡与民丹/巴淡紧邻赤道北纬1度，全年恒温25–32°C无四季寒冬！全年皆宜深度城市美学与美食漫游，唯独11–1月东北季风期午后暴雨较频密且民丹岛东岸浪较大。",
    spring: {
      intro: "2月下旬–4月是一年中降雨最少、天空最湛蓝通透的舒适季，非常适合南部山脊徒步与拉扎鲁斯外岛！",
      details: "2月恰逢牛车水盛大新春花灯与妆艺大游行(Chingay)；3–4月阳光明媚、民丹岛蓝湖与东岸白滩海面平如镜面。",
      tempRangeC: "25–33°C",
      crowdLevel: "中（春节高峰外极舒适）",
      priceIndex: "平季适中",
      highlights: "拉扎鲁斯绝美透明碧海、牛车水新春盛典、干爽晴朗的城市建筑摄影！",
    },
    summer: {
      intro: "6–8月是新加坡热卖会(GSS)、7月榴莲季(猫山王大丰收！)与8月9日国庆焰火盛典叠加的超级嘉年华季！",
      details: "此时民丹岛与巴淡岛处于全年海况最平稳清澈的旱爽窗口，去民丹东岸特里科拉与白沙岛浮潜堪称无敌；7月牛车水与芽笼猫山王榴莲香飘全城！",
      tempRangeC: "26–33°C",
      crowdLevel: "高（暑期亲子+8月国庆）",
      priceIndex: "旺季偏高（早订胶囊/民丹房）",
      highlights: "猫山王榴莲季无限狂欢、滨海湾国庆彩排烟花、民丹岛全年最美玻璃海！",
    },
    autumn: {
      intro: "9–10月人潮回落且物价松动，9月中旬更有震撼全球的滨海湾F1夜间街道赛与10月小印度屠妖节(Deepavali)璀璨灯海！",
      details: "避开F1比赛周末3天（酒店飙涨3倍！），其余9–10月时段错峰打卡狮城与民丹岛性价比极高！",
      tempRangeC: "25–32°C",
      crowdLevel: "低至中（F1赛事周末除外）",
      priceIndex: "平季超值",
      highlights: "小印度屠妖节炫目彩灯街、错峰独享乌敏岛与民丹蓝湖！",
    },
    winter: {
      intro: "11–1月进入东北季风多雨季，常见痛快酣畅的午后雷阵雨（约1–2小时即放晴），气温反而最凉爽宜人(24–30°C)！",
      details: "圣诞跨年乌节路灯海与滨海湾烟花气氛拉满；注意12–1月民丹岛东岸特里科拉风浪较大不适合出海浮潜，此时游民丹应侧重蓝湖、丹戎槟榔人文、红树林萤火虫与拉古洼避风礁湖！",
      tempRangeC: "24–30°C",
      crowdLevel: "高（圣诞元旦）",
      priceIndex: "旺季微涨",
      highlights: "乌节路童话圣诞灯海、凉爽湿润的城市美术馆+小贩美食慢游、红树林萤火虫！",
    },
  },
  stayZones: {
    "sg-chinatown-civic": zone(
      "sg-chinatown-civic",
      "新加坡",
      "Chinatown & Civic District, Singapore",
      "牛车水历史街区与克拉码头市政文博圈",
      "狮城控费与地段效率双天花板！出门步行即达麦士威天天鸡饭、佛牙寺、松发肉骨茶、老巴刹与三条核心地铁线，去滨海南外岛码头与港湾圣淘沙均仅3站地铁！",
      "新加坡独立双人酒店常年700–1200元，精明自由行控费强烈推荐牛车水/克拉码头屡获设计大奖的高分精品胶囊舱(185–295元/晚，独立静音遮光+高颜值淋浴)，双人追求独立套房亦提供2家高口碑兜底酒店！",
      [
        hotel("sg-cc1", "牛车水KINN设计美学精品胶囊酒店", "KINN Capsule Hotel Singapore", "精品胶囊", 235, 345, 4.8, 1890, 1.2862, 103.8482, "被设计杂志盛赞为「新加坡颜值第一的侘寂极简胶囊酒店」！柔粉奶白原木色调、配独立窗帘/静音风机与香氛沐浴，步行4分钟直达克拉码头与牛车水地铁站！", "彻底颠覆青旅印象，女独行客与年轻情侣同样赞不绝口，自带绝美露台公区与现磨免费咖啡！"),
        hotel("sg-cc2", "牛车水Wink摩登历史骑楼胶囊馆", "Wink Capsule Hostel @ Mosque Street", "精品胶囊", 215, 320, 4.6, 2140, 1.2838, 103.8442, "坐落于牛车水摩士街百年南洋彩色骑楼内的经典口碑胶囊舱，提供单人舱与罕见的「双人情侣大胶囊舱」！", "下楼即达牛车水地铁站与佛牙寺，含免费自助早餐且卫浴维护极净。"),
        hotel("sg-cc3", "牛车水宝塔街Atelier高分精品旅舍", "Atelier Hostel Singapore", "精品胶囊", 188, 285, 4.7, 1320, 1.2832, 103.8451, "由百年老店铺改建的复古极简胶囊客栈，仅20余个精选舱位故极其安静私密，步行5分钟至麦士威熟食中心！", "免费提供现煮早餐、茶水与行李寄存，适合轻装出海民丹岛期间暂存大箱！"),
        hotel("sg-cc4", "牛车水Mono百年黑白极简设计酒店", "Hotel Mono Singapore", "独立双人间", 760, 1120, 4.5, 2450, 1.2836, 103.8445, "将六栋百年历史南洋老店屋以极具冲击力的纯粹黑白极简线条重塑的狮城网红设计酒店！", "独立卫浴空调双人间位置无敌，适合追求独立私密空间的双人高品质兜底之选。", { isOverBudgetFallback: true, fallbackNote: "新加坡核心区独立双人间酒店普遍定价650–1200元，此为牛车水高分设计兜底备选；控费请优先选本区188–235元KINN/Wink精品胶囊舱。" }),
        hotel("sg-cc5", "市政区福南Lyf潮流共享设计酒店", "lyf Funan Singapore", "独立双人间", 860, 1280, 4.6, 3680, 1.2912, 103.8501, "直通政府大厦地铁站与福南科技文化商场的年轻设计公寓酒店，步行5分钟直达新加坡国家美术馆与赞美广场！", "带共享烘焙厨房、空中花园与极速Wi-Fi，市政建筑爱好者双人独立房首选兜底。", { isOverBudgetFallback: true, fallbackNote: "市政文博核心地段独立设计套房，属超预算品质兜底选项；控费请选牛车水精品胶囊舱。" }),
      ]
    ),
    "sg-kampongglam-bugis": zone(
      "sg-kampongglam-bugis",
      "新加坡",
      "Kampong Glam & Bugis, Singapore",
      "甘榜格南哈芝巷、武吉士与小印度多元文化圈",
      "色彩与香料最浓郁的狮城多元灵魂区！清晨看金顶苏丹回教堂、白天钻哈芝巷潮牌彩墙、步行10分钟跨入竹脚小印度，绿线地铁更直通樟宜与丹那美拉渡轮码头！",
      "武吉士(Bugis)与劳明达(Lavender)沿线聚集了全新加坡性价比最高的精品胶囊与南洋风独立小酒店。",
      [
        hotel("sg-kb1", "甘榜格南Cube百年店屋精品胶囊酒店", "Cube Boutique Capsule Hotel @ Kampong Glam", "精品胶囊", 245, 355, 4.6, 1520, 1.3018, 103.8602, "正对苏丹回教堂金色穹顶与巴索拉步行街的高质感胡桃木胶囊酒店！每个隔音舱配折叠小书桌、保险箱与大行李抽屉！", "下楼30步就吃百年Zam Zam印度煎饼与阿拉伯茶，地段与私密感拉满！"),
        hotel("sg-kb2", "甘榜格南The Pod极简商务胶囊酒店", "The Pod Boutique Capsule Hotel Beach Road", "精品胶囊", 225, 330, 4.6, 2680, 1.3025, 103.8622, "新加坡高端极简商务胶囊鼻祖！免费供应自助热早点、现磨咖啡、免费洗衣烘衣与熨衣服务，体验堪比四星酒店！", "步行5分钟至哈芝巷与尼诰大道/武吉士双地铁站，控费神店！"),
        hotel("sg-kb3", "惹兰勿刹Dream Lodge极净太空舱旅舍", "Dream Lodge Singapore (Lavender)", "精品胶囊", 178, 265, 4.7, 1640, 1.3095, 103.8592, "藏身于南洋风情惹兰勿刹历史老店屋的超高口碑精品太空舱，步行3分钟可达瑞春百年点心与吊桥头大华米其林肉脞面！", "极净空调空间，绿线劳明达站直达樟宜机场与丹那美拉方向零换乘！"),
        hotel("sg-kb4", "武吉士ST Signature智能设计小酒店", "ST Signature Bugis Beach / Jalan Besar", "独立单间", 640, 960, 4.5, 1890, 1.2982, 103.8572, "狮城主打高坪效的现代智能设计小酒店，提供独立卫浴小双间，位置紧邻武吉士地铁与甘榜格南。", "相比传统千元五星极具性价比，适合想要独立房间又不愿破千的双人兜底选择。", { isOverBudgetFallback: true, fallbackNote: "新加坡市区独立卫浴酒店常规均价600–900元，属超预算独立房备选；控费请优先选本区178–245元The Pod/Cube高端胶囊舱。" }),
        hotel("sg-kb5", "武吉士悦乐南洋泳池大酒店", "Village Hotel Bugis by Far East Hospitality", "独立双人间", 840, 1250, 4.4, 4920, 1.3022, 103.8588, "矗立于甘榜格南与武吉士交界处的老牌四星级高楼酒店，房间面积在新加坡罕见宽敞且带泳池俯瞰苏丹金顶！", "出门即达哈芝巷、阿拉伯街与武吉士地铁站，家庭与舒适党稳妥兜底。", { isOverBudgetFallback: true, fallbackNote: "武吉士核心四星泳池酒店，定价高于300元；控费请优先选本区精品胶囊舱。" }),
      ]
    ),
    "sg-katong-tiongbahru": zone(
      "sg-katong-tiongbahru",
      "新加坡",
      "Katong, Joo Chiat & Tiong Bahru, Singapore",
      "加东如切五彩娘惹排屋与东海岸慢生活区",
      "狮城本地中产与建筑控最着迷的东区宝藏！满街马卡龙粉蓝百年娘惹老排屋、328加东叻沙、金珠肉粽与东海岸海风单车道，且距丹那美拉赴民丹岛码头与樟宜机场仅15分钟车程！",
      "住在加东如切(Katong/Joo Chiat)不仅体验最纯粹的娘惹市井美学，第8天清晨赴丹那美拉渡轮码头赶早船去民丹岛更是快到飞起！",
      [
        hotel("sg-kt1", "如切Betel Box娘惹文化高分旅舍", "Betel Box Backpackers Hostel Joo Chiat", "高分青旅床位", 148, 225, 4.6, 1180, 1.3125, 103.9005, "深耕加东如切二十余年的传奇娘惹文化主题精品旅舍！下楼即是如切路百年彩屋与老牌叻沙摊，老板经常带客走冷门宵夜美食线！", "干净明亮含简易早点，是建筑控深入东区加东的最强控费落脚点！"),
        hotel("sg-kt2", "加东K Space如切极简精品胶囊馆", "K Space Inn 14 / Heritage Pod Katong", "精品胶囊", 195, 285, 4.5, 640, 1.3112, 103.9018, "位于东区静谧老街的现代清爽胶囊房，步行8分钟即可打卡如切标志性五彩娘惹排屋与328加东叻沙！", "紧邻汤申-东海岸线(TEL)马林百列/丹戎加东地铁站，直连滨海湾与丹那美拉极顺畅！"),
        hotel("sg-kt3", "如切老街81经典经济独立房", "Hotel 81 Sakura / Tristar Joo Chiat (Off-Peak)", "独立双人间", 295, 460, 4.2, 1650, 1.3138, 103.8998, "加东如切少有能在淡平季跌进300元档的合法合规「独立双人间」经济酒店，麻雀虽小五脏俱全，配独立冷气卫浴！", "位于芽笼士乃与如切交界美食圈，楼下24小时都能吃到马来沙爹与印度煎饼。"),
        hotel("sg-kt4", "加东智选假日海风设计酒店", "Holiday Inn Express Singapore Katong", "独立双人间", 860, 1280, 4.5, 2940, 1.3052, 103.9052, "矗立于加东正中心、下楼过街即达金珠肉粽与328加东叻沙的现代舒适标准双人间，房价含丰盛自助热早！", "距丹那美拉码头仅15分钟打车，追求舒适标间的极佳兜底之选。", { isOverBudgetFallback: true, fallbackNote: "加东核心品牌四星级独立标间含早，房价高于300元；控费请优先选本区148–295元旅舍/经济房。" }),
        hotel("sg-kt5", "加东英迪格百年娘惹美学奢华精品酒店", "Hotel Indigo Singapore Katong", "独立双人间", 1180, 1780, 4.7, 2380, 1.3055, 103.9048, "以原百年如切警察局为门面、将土生华人娘惹瓷砖、雕花屏风与顶楼无边泳池演绎到艺术巅峰的狮城设计传奇！", "建筑与设计迷梦想打卡的顶配娘惹酒店，纪念日奢享一晚终生难忘。", { isOverBudgetFallback: true, fallbackNote: "洲际旗下顶级娘惹美学设计酒店，属高预算品质兜底选项；控费请选本区如切平价胶囊或经济房。" }),
      ]
    ),
    "id-bintan-lagoi-trikora": zone(
      "id-bintan-lagoi-trikora",
      "民丹岛",
      "Bintan Island (Lagoi, Tanjung Pinang & Trikora)",
      "印尼民丹岛丹戎槟榔人文港、特里科拉东岸与拉古洼度假区",
      "距新加坡仅55分钟船程却物价直降三分之二！选丹戎槟榔市区或原生态特里科拉东岸200元就能住进宽敞泳池海景房、下楼狂炫奎笼鲜海鲜；预算充裕也可奢享拉古洼帐篷与海滨度假村！",
      "注意：拉古洼(Lagoi)北部为封闭式高端度假圈（打车贵且餐厅偏贵），而丹戎槟榔与特里科拉东岸才是真正原汁原味、物美价廉且距蓝湖、500罗汉寺与海鲜奎笼最近的宝藏住区！",
      [
        hotel("bt-h1", "丹戎槟榔奥图现代精品城市酒店", "Alltrue Hotel Bintan Tanjung Pinang", "独立双人间", 215, 315, 4.6, 1280, 0.9162, 104.4552, "民丹岛首府丹戎槟榔口碑名列前茅的清爽现代设计酒店，步行可达百年海滨与阿考老街夜市，距水六海鲜奎笼仅10分钟车程！", "免费提供流畅Wi-Fi与丰盛印尼自助早点，前台代约去蓝湖沙丘与500罗汉寺包车极划算！"),
        hotel("bt-h2", "民丹岛拉古纳海滨精品旅馆", "Nite & Day Laguna Bintan Tanjung Pinang", "独立双人间", 168, 255, 4.5, 980, 0.9235, 104.4438, "正对丹戎槟榔渔港与鹏延加古岛摆渡码头的明快高性价比酒店，出门5分钟坐小木船登苏丹古岛零折腾！", "空调强劲、床品洁净，用不到200元预算换来宽敞舒适独立大床房！"),
        hotel("bt-h3", "民丹特里科拉东岸椰林沙滩木屋", "Marjoly Beach Resort / Trikora Beach Club", "特色民宿", 258, 395, 4.5, 860, 1.0785, 104.6458, "隐匿于民丹岛东岸绵延椰林与细腻白沙滩之上的原生态海滨度假小屋！推门赤脚踩浪花、直面南中国海璀璨日出，距白沙浮潜岛码头仅5分钟！", "远离拉古洼高价团客，在渔民奎笼旁听海风吃现捞鲜鱼惬意到飞起！"),
        hotel("bt-h4", "民丹拉古洼安梦沙漠风奢华野奢帐篷", "The ANMON Resort Bintan (Lagoi Glamping)", "特色民宿", 980, 1520, 4.7, 2940, 1.1585, 104.3245, "毗邻全东南亚最大6.3公顷人造海水水晶湖(Treasure Bay)的网红摩洛哥沙漠风洁白空调野奢大帐篷！每个帐篷带独立冷气与星光淋浴！", "距新加坡BBT快船码头仅10分钟免费班车，出片率爆表的高预算度假兜底神选。", { isOverBudgetFallback: true, fallbackNote: "拉古洼高端度假区网红野奢帐篷，定价高于300元；控费请优先选本区丹戎槟榔与特里科拉168–260元高口碑独立酒店。" }),
        hotel("bt-h5", "民丹岛娜湾花园海滨大度假村", "Nirwana Resort Hotel Bintan", "独立双人间", 840, 1320, 4.5, 4280, 1.1745, 104.3312, "坐落于民丹北海岸私家洁白月牙湾、自带海景无边泳池与标志性海上奎笼海鲜阁的老牌五星综合度假村！", "提供BBT码头免费穿梭巴士，适合追求躺平海滩全套服务的品质兜底。", { isOverBudgetFallback: true, fallbackNote: "拉古洼大型五星海滩度假村，属超预算度假兜底备选；控费请优先选丹戎槟榔/特里科拉经济精品房。" }),
      ]
    ),
    "id-batam-nagoya-nongsa": zone(
      "id-batam-nagoya-nongsa",
      "巴淡岛",
      "Batam Island (Nagoya & Harbour Bay)",
      "印尼巴淡岛名古屋美食商圈与港湾快船码头区",
      "新加坡人周末私藏的「美食、平价SPA与免税海鲜后花园」！住名古屋(Nagoya)或港湾码头(Harbour Bay)200元即享高分现代设计酒店，次日步行/5分钟车程直登55分钟返新快船！",
      "巴淡岛港湾码头(Harbour Bay)有高频快船55分钟直返新加坡港湾中心(HarbourFront/VivoCity)，住在名古屋与港湾周边吃海鲜、做百元精油SPA、赶回程船全线零痛点！",
      [
        hotel("bm-h1", "巴淡岛ARTOTEL先锋艺术设计酒店", "ARTOTEL Batam (Nagoya)", "独立双人间", 225, 335, 4.7, 1680, 1.1398, 104.0068, "极具印尼当代涂鸦艺术与潮流美学的超高口碑设计酒店！房间宽敞明快、床品极舒适，打Grab 5分钟即达A2美食阁与威威活海鲜！", "楼下满是平价正宗印尼古法精油SPA馆（90分钟全身推拿仅约90–120元人民币！）。"),
        hotel("bm-h2", "巴淡名古屋宜必思尚品活力酒店", "Ibis Styles Batam Nagoya", "独立双人间", 238, 355, 4.6, 2140, 1.1482, 104.0115, "雅高旗下明亮现代的泳池品质酒店，带大型室外泳池与高水准印尼自助早餐，距港湾渡轮码头仅10分钟车程！", "性价比极高，国际连锁品控让人住得安心又舒服。"),
        hotel("bm-h3", "巴淡港湾码头Zest瑞士风快捷酒店", "Zest Hotel Harbour Bay Batam", "独立双人间", 175, 265, 4.5, 1980, 1.1528, 103.9985, "直接建在「港湾渡轮码头(Harbour Bay Ferry Terminal)」隔壁的绝对枢纽神房！下楼步行3分钟吃威威活海鲜大餐，D14清晨更是走3分钟直登返新加坡快船！", "极度省时省力，适合轻快无忧返新衔接！"),
        hotel("bm-h4", "巴淡名古屋Fave清新精品旅馆", "favehotel Nagoya Batam", "独立双人间", 162, 240, 4.5, 2450, 1.1425, 104.0102, "正对名古屋山购物中心与A2夜市食阁的超高性价比洁净酒店，出门全是千层糕老店与百元印尼按摩坊！", "不到180元享标准独立空调房与热水，预算友好度满分。"),
        hotel("bm-h5", "巴淡农萨梦帝国悬崖海景泳池别墅", "Montigo Resorts Nongsa Batam", "特色民宿", 1180, 1850, 4.6, 3620, 1.1965, 104.0882, "被誉为「小圣托里尼」的纯白全海景私人无边泳池双层悬崖独栋别墅！直望一海之隔的新加坡摩天楼天际线！", "若多人结伴平摊或想为巴淡慢海岛升级奢华体验，堪称绝美兜底之选。", { isOverBudgetFallback: true, fallbackNote: "农萨海岸顶奢私家无边泳池全海景别墅，属超预算奢享兜底备选；控费请优先选本区名古屋/港湾162–238元高分酒店。" }),
      ]
    ),
  },
  restaurants: {
    "sg-tiantian-maxwell": rest(
      "sg-tiantian-maxwell", "麦士威天天海南鸡饭（米其林必比登）", "Tian Tian Hainanese Chicken Rice @ Maxwell", "新加坡", ["lunch", "dinner"], "新加坡国菜小贩地标", 4.4, 14800, 1.2804, 103.8448,
      "蝉联米其林必比登的狮城国民图腾！金黄油润的鸡油香兰饭粒粒分明，滑嫩冰镇白切鸡淋满琥珀酱油汁，沾一口秘制酸辣姜蒜红椒酱直击灵魂！（周一休档，隔壁阿仔鸡饭同样高水准！）",
      "同在麦士威熟食中心还可一并点一杯老伴豆花与鲜榨金桔甘蔗水，35元人民币吃出顶配国菜午餐！",
      "鸡皮爽脆像果冻、鸡肉嫩到筷子一夹即离骨，鸡油香米单吃都能干两大碗！",
      [
        dish("招牌滑嫩白切海南鸡饭（中份）", "Tian Tian Signature Chicken Rice (M)", "1份", 34),
        dish("加份嫩滑去骨鸡腿白切鸡", "Extra Poached Chicken Drumstick", "1小盘", 28),
        dish("麦士威老伴顺滑冰豆花", "Lao Ban Soya Beancurd", "1盒", 11),
        dish("现榨冰镇青柠甘蔗水", "Fresh Sugarcane Juice with Lemon", "1大杯", 11),
      ]
    ),
    "sg-chinatown-complex": rest(
      "sg-chinatown-complex", "牛车水大厦小贩中心（全岛最大熟食圣殿）", "Chinatown Complex Market & Food Centre", "新加坡", ["breakfast", "lunch", "dinner"], "新加坡最大平民食阁", 4.5, 18900, 1.2824, 103.8431,
      "汇聚超260个传奇老摊的新加坡最大熟食中心！一站打卡了凡油鸡饭、1950年代炭炒黑酱油炒粿条、现拉肠粉与S$3古早味花生糊，人均30元吃到扶墙！",
      "记得按绿/红/蓝/黄区号寻摊，切记饭后将餐盘主动放回回收处遵守新加坡法令！",
      "烟火气全狮城第一！油鸡饭、鲜蛤炒粿条和炭烤沙爹全部三四块新币搞定，好吃到哭！",
      [
        dish("牛车水招牌秘制豉油油鸡饭/面", "Soya Sauce Chicken Rice / Noodle", "1份", 28),
        dish("猛火镬气鲜蛤蜡肠炒粿条", "Char Kway Teow with Cockles", "1盘", 27),
        dish("传统古早石磨花生芝麻糊", "Traditional Peanut & Sesame Paste", "1碗", 14),
        dish("现冲冰镇南洋薏米水/罗汉果", "Homemade Barley / Luo Han Guo", "1杯", 8),
      ]
    ),
    "sg-oldairport": rest(
      "sg-oldairport", "旧机场路熟食中心（狮城吃货终极殿堂）", "Old Airport Road Food Centre", "新加坡", ["lunch", "dinner"], "新加坡第一美食圣地", 4.6, 22400, 1.3082, 103.8858,
      "新加坡本地老饕公认综合水准全岛第一的超级熟食中心！必吃「南星福建炒虾面」、新美香浓汤五香卤面、老伴豆花与炭烤香酥沙爹！",
      "位于加东与市区之间（黄线达科达站步行5分钟），建议傍晚空腹前来连吃四摊！",
      "南星福建炒虾面吸满浓郁虾头高汤每一口都在爆鲜，卤面浓郁丝滑，全岛无敌！",
      [
        dish("南星招牌细米粉黄面湿炒福建虾面", "Nam Sing Hokkien Fried Prawn Mee", "1盘", 34),
        dish("新美香经典五香卤肉溏心蛋卤面", "Xin Mei Xiang Lor Mee", "1碗", 32),
        dish("炭火现烤马来鸡猪沙爹配黄瓜洋葱", "Chuan Kee Charcoal Satay (6 Sticks)", "6串", 26),
        dish("冰镇鲜青柠马蹄清凉水", "Iced Water Chestnut Lime Drink", "1杯", 10),
      ]
    ),
    "sg-tiongbahru-mkt": rest(
      "sg-tiongbahru-mkt", "中峇鲁熟食中心（楗柏非遗水粿与卤面）", "Tiong Bahru Market & Food Centre", "新加坡", ["breakfast", "lunch"], "中峇鲁传统早午食阁", 4.5, 16500, 1.2851, 103.8324,
      "坐落于1930年代网红老组屋核心的清爽通风二楼大食阁！必打卡米其林必比登「楗柏水粿(Jian Bo Shui Kueh)」——蒸得嫩白弹滑的米糕碗盛满咸香菜脯碎与虾米辣酱！",
      "顺手再来一碗中峇鲁卤面与手工现包潮州笋粿，30元吃出百年南洋老组屋早茶精髓！",
      "楗柏水粿软嫩清甜配咸香菜脯绝配！二楼干净通风，楼下还是极好逛的本地花市菜场！",
      [
        dish("楗柏米其林必比登菜脯蒸水粿", "Jian Bo Chwee Kueh (5 Pieces)", "5枚", 16),
        dish("中峇鲁老牌鲨鱼肉五香卤面", "Tiong Bahru Lor Mee", "1碗", 28),
        dish("潮州手工现蒸香脆沙葛笋粿", "Teochew Soon Kueh (2 Pieces)", "2个", 14),
        dish("南洋古早热黑咖啡乌配炼乳", "Kopi C Siew Dai", "1杯", 8),
      ]
    ),
    "sg-tiongbahru-bakery": rest(
      "sg-tiongbahru-bakery", "中峇鲁法式烘焙旗舰老店", "Tiong Bahru Bakery (Eng Hoon Street)", "新加坡", ["breakfast", "lunch"], "狮城人气法式烘焙", 4.4, 5420, 1.2842, 103.8335,
      "坐落于中峇鲁白色弧形Art Deco百年组屋街角的人气烘焙标杆！采用法国顶级发酵黄油现烤的金黄脆壳焦糖酥(Kouign-Amann)与原味可颂香气飘满整条恩群街！",
      "逛完中峇鲁独立书店与黑胶店进来吹吹冷气，配一杯丝滑澳白(Flat White)完美平衡古早与摩登。",
      "焦糖酥外层焦脆微甜内里层层起酥奶香爆棚，坐在复古白墙街角拍照极文艺！",
      [
        dish("镇店招牌法式焦糖起酥蛋糕", "Kouign-Amann Signature Pastry", "1枚", 32),
        dish("现烤法国黄油手工原味可颂", "Handmade French Butter Croissant", "1枚", 26),
        dish("中峇鲁精品手冲/澳白拿铁", "Artisan Flat White / Latte", "1杯", 34),
        dish("烟熏三文鱼牛油果脆法棍（半份）", "Smoked Salmon Sandwich Half", "1份", 42),
      ]
    ),
    "sg-328-katong": rest(
      "sg-328-katong", "加东328正宗娘惹椰浆叻沙总店", "328 Katong Laksa (East Coast Road)", "新加坡", ["breakfast", "lunch", "dinner"], "新加坡头号娘惹叻沙", 4.4, 8920, 1.3052, 103.9022,
      "曾凭一碗汤粉击败地狱厨神戈登·拉姆齐的新加坡娘惹传奇！特色在于将粗米粉全部剪短，**不给筷子只用陶瓷大勺舀起浓香椰浆虾汤、鲜虾、鱼饼与嫩血蛤一口吞下**！",
      "一定要加点一串现烤香辣乌达鱼肉条(Otak-Otak)蘸满叻沙椰浆汤吃，辣香浓郁回甘绝顶！",
      "剪短的粗粉吸满滚烫浓醇椰香虾米汤，用大勺痛快舀着吃配上烤乌达简直绝杀！",
      [
        dish("镇店328正宗娘惹鲜虾鱼饼剪粉叻沙", "328 Katong Laksa (Small / Regular)", "1碗", 38),
        dish("芭蕉叶炭烤香辣马鲛鱼肉乌达", "Grilled Otak-Otak", "2片", 16),
        dish("南洋手工椰浆香兰红豆糕", "Nyonya Kueh / Coconut Dessert", "1份", 12),
        dish("冰镇鲜青柠薏米水", "Homemade Iced Barley Lime", "1杯", 11),
      ]
    ),
    "sg-kimchoo-nyonya": rest(
      "sg-kimchoo-nyonya", "金珠肉粽（百年娘惹蓝花粽与娘惹糕）", "Kim Choo Kueh Chang (Joo Chiat)", "新加坡", ["breakfast", "lunch"], "百年非遗娘惹小吃", 4.4, 3420, 1.3056, 103.9045,
      "1945年创立于加东如切的娘惹饮食活化石老店！招牌「娘惹肉粽」用蝶豆花染出淡淡幽蓝糯米，裹入冬瓜糖、芫荽籽五香炒肉碎，咸甜交织香到灵魂发颤！",
      "一楼还摆满斑兰九层糕、椰丝球(Ondeh-Ondeh)与红龟粿，二楼更有免费开放的精美娘惹珠绣与瓷器文化展馆！",
      "娘惹甜咸口肉粽惊艳到颠覆认知！一口咬爆椰糖流心的斑兰糯米球太上头了！",
      [
        dish("百年招牌娘惹蝶豆花冬瓜五香肉粽", "Traditional Nyonya Rice Dumpling", "1只", 28),
        dish("爆浆马六甲椰糖斑兰椰丝球", "Ondeh-Ondeh (4 Pieces)", "4颗", 16),
        dish("五彩手工娘惹九层糕与糯米咖椰糕", "Kueh Lapis & Kueh Salat Assortment", "2件", 18),
        dish("冰镇南洋酸梅桔子饮", "Calamansi Plum Drink", "1杯", 11),
      ]
    ),
    "sg-tekka-centre": rest(
      "sg-tekka-centre", "竹脚中心小印度食阁（全岛第一印度香饭）", "Tekka Centre Hawker Food Court Little India", "新加坡", ["breakfast", "lunch", "dinner"], "小印度平民美食总汇", 4.4, 21500, 1.3062, 103.8508,
      "踏入小印度第一站必冲的超级烟火食阁！必排「Allauddin's Briyani」米其林必比登印度黄姜羊肉香饭与隔壁现拉泡沫印度拉茶配洋葱鸡蛋甩饼(Prata)！",
      "细长蓬松的印度巴斯马蒂长米裹满豆蔻肉桂红花油香，里面深藏一整块炖到一抿脱骨的大羊腿肉，只要35元人民币管饱！",
      "Allauddin羊肉香饭配清凉酸奶黄瓜酱绝到封神！隔壁现甩香脆印度煎饼才8块钱！",
      [
        dish("米其林必比登印度香料炖羊肉黄姜香饭", "Allauddin's Mutton / Chicken Dum Briyani", "1大盘", 38),
        dish("现甩香脆鸡蛋洋葱印度抛饼配咖喱", "Roti Prata Egg & Plain with Curry", "2张", 18),
        dish("小印度街头现拉泡沫姜味热拉茶", "Teh Halia Tarik", "1杯", 10),
        dish("传统印度香料炸米饼(Vadai)", "Prawn / Masala Vadai", "2枚", 14),
      ]
    ),
    "sg-zamzam": rest(
      "sg-zamzam", "甘榜格南百年Zam Zam印度馅煎饼", "Singapore Zam Zam Restaurant (North Bridge Rd)", "新加坡", ["breakfast", "lunch", "dinner"], "甘榜格南百年地标老店", 4.3, 14600, 1.3021, 103.8585,
      "始于1908年正对金顶苏丹回教堂的百年传奇清真名店！师傅在门口热铁板上炫技甩出薄如蝉翼的巨型面皮，塞满香料碎牛肉/鹿肉/鸡肉、鸡蛋与洋葱煎成金黄方饼「Murtabak」！",
      "切块蘸浓郁微辣咖喱肉汁配甜脆腌红洋葱片，配一杯鲜红玫瑰露冰奶(Bandung)，几代新加坡人百吃不厌！",
      "百年老店名不虚传！牛肉煎饼外脆里嫩肉馅爆满，蘸咖喱汁配冰拉茶绝佳！",
      [
        dish("百年招牌香料牛肉/鸡肉大煎饼(小份)", "Signature Beef / Chicken Murtabak (Small)", "1大份", 42),
        dish("猎奇鲜嫩香料鹿肉印度馅煎饼", "Deer Meat Murtabak (Small)", "1大份", 48),
        dish("现甩脆边鸡蛋印度抛饼", "Egg Roti Prata", "1张", 12),
        dish("南洋经典玫瑰露冰奶/印度拉茶", "Bandung / Teh Tarik", "1杯", 11),
      ]
    ),
    "sg-yakun-hq": rest(
      "sg-yakun-hq", "亚坤咖椰吐司中国街总店（1944年老铺）", "Ya Kun Kaya Toast (Far East Square HQ)", "新加坡", ["breakfast", "lunch"], "新加坡国民传统早茶", 4.4, 6840, 1.2832, 103.8482,
      "发迹于1944年的新加坡国民早餐灵魂总店！极薄深褐碳烤吐司烤至饼干般酥脆，夹进冰凉厚切咸黄油片与自熬香甜斑兰咖椰酱，蘸撒满黑酱油白胡椒的滑溜半熟养生蛋吃！",
      "记住本地点咖啡黑话：「Kopi C Siew Dai（淡奶少糖热咖啡）」或「Kopi O Kosong（无糖纯黑咖）」，一秒变地道狮城老饕！",
      "烤到脆薄香酥的吐司配融化咸牛油与浓香咖椰，再蘸半熟蛋液简直灵魂暴击！",
      [
        dish("经典A套餐：炭烤咖椰牛油吐司+双半熟蛋+南洋咖啡", "Set A: Kaya Toast with Butter, 2 Soft-Boiled Eggs & Kopi", "1全套", 34),
        dish("法式蛋煎软吐司配斑兰咖椰酱套餐", "French Toast with Kaya Set", "1套", 36),
        dish("现蒸松软南洋咖椰牛油面包", "Steamed Kaya Butter Bread", "1份", 18),
        dish("南洋古早冰奶茶(Teh Peng)", "Iced Milk Tea (Teh Peng)", "1杯", 14),
      ]
    ),
    "sg-songfa-bkt": rest(
      "sg-songfa-bkt", "松发肉骨茶克拉码头老店（米其林必比登）", "Song Fa Bak Kut Teh (11 New Bridge Rd)", "新加坡", ["lunch", "dinner"], "潮州派胡椒肉骨茶标杆", 4.5, 19800, 1.2889, 103.8468,
      "1969年手推车起家的新加坡潮州派白胡椒清汤肉骨茶头牌！排骨炖得软嫩离骨，热汤里满是浓烈砂拉越白胡椒与整颗绵软蒜头清香，最爽的是**服务员拎着铜壶免费无限续加滚烫原汤**！",
      "必点酥脆油条撕段泡汤、卤焖入味卤扣肉或卤猪脚配清炒芥兰，空调冷气里喝出一身微汗超治愈！",
      "白胡椒蒜香清汤暖胃提神到极致，无限续汤太良心了，卤扣肉和油条必点！",
      [
        dish("招牌原味潮州白胡椒排骨肉骨茶（免费无限加汤）", "Pork Ribs Soup (Regular)", "1碗", 48),
        dish("浓香软烂潮州秘制卤大肠/卤扣肉（小份）", "Braised Pork Belly / Pig's Trotter (S)", "小份", 42),
        dish("现炸脆油条与潮州酸咸菜拼盘", "Dough Fritters (Youtiao) & Salted Veg", "1套", 18),
        dish("清甜解腻自煮冰镇薏米水", "Homemade Barley Water", "1杯", 11),
      ]
    ),
    "sg-taiwah-noodle": rest(
      "sg-taiwah-noodle", "吊桥头大华猪肉粿条面（米其林一星小贩）", "Hill Street Tai Hwa Pork Noodle (Crawford Lane)", "新加坡", ["breakfast", "lunch", "dinner"], "米其林一星国民面食", 4.2, 6840, 1.3052, 103.8626,
      "全球极少数多年蝉联「米其林一星」却只卖40多元的平民潮州肉脞面(Bak Chor Mee)传奇！弹牙扁蛋面(Mee Pok)拌入秘制浙江黑醋、香脆扁鱼干、辣椒酱、猪油渣、嫩猪肝与手工云吞！",
      "避开12:00–13:30午高峰（建议上午09:45或下午15:30错峰仅排15分钟！），酸香微辣镬气直冲脑门！",
      "浙江黑醋与烤香扁鱼干调出的干拌酱简直神来之笔！猪肝烫到恰到好处极嫩滑！",
      [
        dish("米其林一星招牌黑醋扁鱼干拌肉脞面", "Signature Bak Chor Mee (Mee Pok Dry, S/M)", "1碗", 44),
        dish("潮州鲜肉紫菜手工云吞肉丸汤", "Pork Ball & Wanton Seaweed Soup", "1碗", 38),
        dish("大杯冰镇老式酸柑酸梅水", "Iced Lime Plum Drink", "1杯", 11),
        dish("加点古早脆炸鱼干云吞（按需）", "Extra Crispy Dried Sole Fish & Wantons", "1份", 16),
      ]
    ),
    "sg-laupasat-satay": rest(
      "sg-laupasat-satay", "老巴刹百年维多利亚铸铁夜市「沙爹一条街」", "Lau Pa Sat Satay Street (Stall 7 & 8)", "新加坡", ["dinner"], "狮城标志性露天沙爹夜市", 4.5, 29400, 1.2806, 103.8504,
      "每天19:00准时封路摇身变为摩天金融大楼峡谷下烟雾缭绕的露天「沙爹狂欢一条街」！首推口碑最稳的7号&8号「Best Satay」炭烤鸡肉、牛肉、羊肉与大虎虾沙爹串！",
      "焦甜炭香肉串蘸满浓稠微辣菠萝花生酱，配黄瓜、紫洋葱、马来粽(Ketupat)与冰虎牌啤酒，堪称最经典的狮城魔幻夜体验！",
      "站在百年维多利亚铁艺穹顶与摩天楼中间撸炭烤沙爹和烤大虾，烟火氛围无敌！",
      [
        dish("Best Satay招牌鸡牛羊混合沙爹10串拼盘", "Mixed Chicken/Beef/Mutton Satay (10 Sticks)", "10串", 48),
        dish("炭烤大只去壳鲜虎虾沙爹串", "Charcoal Grilled Jumbo Prawn Satay (4 Sticks)", "4串", 44),
        dish("马来粽、青瓜紫洋葱与浓香菠萝花生蘸酱", "Ketupat Rice Cake & Peanut Sauce", "1份", 10),
        dish("冰镇鲜榨青柠甘蔗水/冰红茶", "Large Iced Sugarcane / Lime Juice", "1杯", 14),
      ]
    ),
    "sg-newton-food": rest(
      "sg-newton-food", "纽顿熟食中心（《摘金奇缘》同款海鲜夜市）", "Newton Food Centre", "新加坡", ["dinner"], "狮城明星海鲜宵夜广场", 4.3, 21200, 1.3119, 103.8395,
      "因电影《摘金奇缘》名扬全球的狮城经典露天海鲜排档！避开主动拉客高价摊，认准米其林必比登推介的「兴记现炒脆边蚝煎(Heng)」与「关记参巴炭烤魔鬼鱼」！",
      "每份明码实价，2–3人点齐魔鬼鱼、蚝煎、麦片虾与烤鸡翅人均仅65–85元，吃出地道狮城夜宵仪式感！",
      "兴记胡萝卜糕和酥脆蚝煎锅气惊人！烤魔鬼鱼涂满红亮参巴酱配挤青柠汁太爽了！",
      [
        dish("兴记米其林推介香脆生蚝蛋煎/菜头粿", "Heng Crispy Oyster Omelette / Carrot Cake", "小份", 38),
        dish("芭蕉叶参巴辣酱炭烤魔鬼鱼", "BBQ Sambal Stingray (Small)", "小份", 68),
        dish("炭火现烤焦糖蜜汁南洋鸡翅", "BBQ Chicken Wings (4 Pieces)", "4只", 36),
        dish("冰镇鲜榨甘蔗水", "Fresh Sugarcane Juice", "1大杯", 14),
      ]
    ),
    "sg-eastcoast-lagoon": rest(
      "sg-eastcoast-lagoon", "东海岸人工湖美食村（全岛唯一海滨小贩中心）", "East Coast Lagoon Food Village", "新加坡", ["lunch", "dinner"], "海滨椰风烧烤食阁", 4.5, 16800, 1.3069, 103.9348,
      "紧贴新加坡东海岸白沙滩与椰影单车道的海景露天小贩中心！吹着马六甲海峡凉风吃炭烤鸡翅、砂锅福建虾面、蚝煎与超大杯鲜榨甘蔗水，惬意到极点！",
      "逛完加东娘惹排屋骑单车或打车8分钟即达，绝少旅行团全是周末放松的新加坡本地家庭！",
      "坐在海风大树下吃炭烤鸡翅配炒福建面和冰甘蔗水，这才是本地人最爱的新加坡周末！",
      [
        dish("东海岸人气炭火烤焦香鸡翅", "BBQ Chicken Wings (4 Pieces)", "4只", 34),
        dish("锅气浓汤海鲜炒福建虾面", "Lagoon Fried Hokkien Prawn Mee", "1盘", 32),
        dish("参巴辣酱烤魔鬼鱼/苏东", "Grilled Sambal Stingray / Squid (Small)", "小份", 58),
        dish("超大杯冰镇青柠甘蔗水", "Jumbo Iced Sugarcane Lime", "1大杯", 14),
      ]
    ),
    "sg-changivillage": rest(
      "sg-changivillage", "樟宜村熟食中心（国际传奇椰浆饭总坛）", "Changi Village Hawker Centre (Mizzy Corner)", "新加坡", ["breakfast", "lunch", "dinner"], "东区海滨传奇食阁", 4.5, 15200, 1.3892, 103.9882,
      "紧邻去乌敏岛渡轮码头步行2分钟的新加坡东端美食圣地！必排「Mizzy Corner」或「International Muslim Food」的酥脆香料炸鸡翅椰浆饭(Nasi Lemak)与招牌冰镇红豆珍多刨冰！",
      "登乌敏岛前花25元吃一盘蓬松香兰椰浆饭配脆炸鸡翅、炸江鱼仔、煎蛋与甜辣参巴酱，体力直拉满格！",
      "蓬松浓郁的香兰叶椰浆饭绝非普通饭堂可比！脆炸鸡翅滚烫多汁，去乌敏岛必吃！",
      [
        dish("Mizzy招牌香兰椰浆饭配脆炸鸡翅乌达", "Signature Chicken Wing & Otah Nasi Lemak", "1份", 28),
        dish("传统马来香脆炸鱼配参巴椰浆饭", "Fried Selar Fish Nasi Lemak", "1份", 26),
        dish("南洋亚答糖红豆珍多冰", "Cendol / Ice Kacang Changi", "1碗", 14),
        dish("现冲冰镇南洋美禄/拉茶", "Iced Milo / Teh Tarik", "1杯", 10),
      ]
    ),
    "sg-amoystreet": rest(
      "sg-amoystreet", "厦门街熟食中心（米其林必比登最密集食阁）", "Amoy Street Food Centre", "新加坡", ["breakfast", "lunch"], "CBD金融区米其林食阁", 4.5, 14200, 1.2793, 103.8468,
      "藏在摩天金融区与百年天福宫之间、小小两层楼竟云集近十家米其林必比登推介摊档的「卷王食阁」！必吃「汉记潮州鲜鱼片汤」「和记红烧牛肉粉」与「超好面」！",
      "避开工作日12:00–13:15白领午餐高峰（10:45或13:45到场），花30元吃出米其林顶级水平！",
      "汉记鱼片汤厚切鲜甜零腥味，汤头清醇带着淡淡紫菜蒜酥香，吃完回味一整天！",
      [
        dish("汉记米其林必比登厚切潮州鲜鱼片米粉汤", "Han Kee Sliced Fish Soup with Bee Hoon", "1大碗", 36),
        dish("和记百年红烧浓汁牛腩牛肉粉", "Hoo Kee / Hong Kee Beef Noodle", "1碗", 34),
        dish("超好面米其林推介松露油叉烧云吞面", "A Noodle Story Singapore-Style Ramen", "1碗", 46),
        dish("冰镇手工无糖菊花罗汉果茶", "Homemade Chrysanthemum Tea", "1杯", 9),
      ]
    ),
    "sg-sweechoon": rest(
      "sg-sweechoon", "瑞春百年传统手工点心馆", "Swee Choon Tim Sum Restaurant (Jalan Besar)", "新加坡", ["breakfast", "lunch", "dinner"], "百年南洋港式深夜点心", 4.3, 15800, 1.3082, 103.8568,
      "1962年开业于惹兰勿刹老店屋的新加坡夜宵点心图腾！招牌「面线粿(Mee Suah Kueh)」、流沙奶黄包、脆皮炸虾肠粉与小笼包现蒸现煎，营业至深夜！",
      "外脆里滑的独家「面线粿」将细面线油煎成金黄酥饼、蘸蒜辣汁绝美，一顿点心茶人均55元超满足！",
      "面线粿和流沙奶黄包绝对必点！走完一整天夜里钻进百年老店吃热腾腾点心太治愈！",
      [
        dish("瑞春独家镇店香脆煎面线粿", "Mee Suah Kueh (2 Pieces)", "2块", 18),
        dish("爆浆咸蛋黄流沙奶黄包", "Salted Egg Custard Pau (2 Pieces)", "2个", 20),
        dish("现炸脆皮网丝鲜虾红米肠粉", "Crispy Prawn Chee Cheong Fun", "1份", 28),
        dish("鲜肉爆汁手工小笼包", "Shanghai Xiao Long Bao (4 Pieces)", "4只", 24),
      ]
    ),
    "sg-seahim": rest(
      "sg-seahim", "海皇熟食中心（登圣淘沙前宝藏食阁）", "Seah Im Food Centre (HarbourFront)", "新加坡", ["breakfast", "lunch", "dinner"], "港湾圣淘沙平价补给站", 4.4, 9840, 1.2662, 103.8192,
      "正对怡丰城(VivoCity)与巴淡渡轮码头的本地宝藏平民食阁！去圣淘沙玩或刚从巴淡岛下船时，绕开高价景区餐饮来这里吃一碗20元「Inspirasi马来香辣卤面(Mee Rebus)」与鲜鸡汤米粉(Mee Soto)！",
      "热乎浓稠的红薯香料卤汁裹满黄面配溏心蛋与青辣椒，配一杯10元现榨鲜橙汁简直神仙补给！",
      "去圣淘沙前在这里花25元吃撑简直太聪明！马来鸡丝汤面和炸虾饼超级香！",
      [
        dish("Inspirasi招牌马来红薯香料卤面", "Inspirasi Mee Rebus", "1碗", 22),
        dish("马来香草手撕鸡肉汤米粉配炸薯饼", "Mee Soto Ayam with Begedil", "1碗", 24),
        dish("新加坡南洋炭烤咖喱鸡饭", "Malay Curry Chicken Rice", "1份", 28),
        dish("鲜榨冰镇热带青柠蔗汁", "Fresh Lime Sugarcane Juice", "1杯", 10),
      ]
    ),
    "bt-seienam-kelong": rest(
      "bt-seienam-kelong", "民丹丹戎槟榔「水六海上奎笼海鲜阁」", "Sei Enam Seafood Restaurant Tanjung Pinang", "民丹岛", ["lunch", "dinner"], "民丹岛头号平价奎笼海鲜", 4.5, 4280, 0.9098, 104.4622,
      "民丹岛本地华人与新加坡老饕跨海专程朝圣的超级海上木栈道海鲜酒楼！必点廖内群岛独门国宝贝类——「白灼贡贡海螺(Gong Gong)」与香浓印尼黑胡椒大蟹、脆麦片虾！",
      "价格仅为新加坡东海岸珍宝海鲜的三分之一！贡贡螺用牙签挑出脆弹螺肉蘸酸甜蒜蓉辣椒酱鲜掉眉毛，人均75元吃到扶墙！",
      "白灼贡贡海螺肉质紧实鲜甜到惊呼！麦片大虾和清蒸石斑新鲜生猛，价格太感人了！",
      [
        dish("廖内民丹岛国宝白灼贡贡海螺(配酸辣蘸汁)", "Steamed Gong Gong Sea Snails (Small)", "1盘", 34),
        dish("印尼南洋金丝麦片奶油大虎虾", "Cereal Butter Prawns (Small)", "小份", 58),
        dish("印尼特色辣酱爆炒鲜嫩马来空心菜", "Kangkung Belacan Bintan", "1盘", 20),
        dish("鲜砍原只民丹岛清甜大青椰", "Kelapa Muda Segar", "1颗", 10),
      ]
    ),
    "bt-akau-nightmkt": rest(
      "bt-akau-nightmkt", "丹戎槟榔阿考百年老街夜市广场", "Akau Potong Lembu Night Food Court", "民丹岛", ["dinner"], "民丹岛烟火夜市总汇", 4.5, 3620, 0.9228, 104.4472,
      "丹戎槟榔最具南洋怀旧与印尼烟火气的露天大排档广场！华族、潮汕、客家与马来摊位一字排开：炭炒海鲜粿条、印尼沙爹、烤魔鬼鱼、鲜榨牛油果巧克力冰与15元整盘炒蛤蜊！",
      "坐满本地下班居民，完全零游客溢价，花35元就能连炫三四个摊位吃到心花怒放！",
      "这里才是真实的民丹岛！炒海鲜粿条锅气爆棚，鳄梨巧克力冰沙浓稠到插勺子不倒！",
      [
        dish("丹戎槟榔潮汕风味镬气鲜虾炒粿条", "Kwetiau Goreng Seafood Akau", "1盘", 20),
        dish("印尼炭烤鸡肉沙爹配甜酱花生汁", "Sate Ayam Madura (10 Sticks)", "10串", 22),
        dish("印尼招牌浓稠鲜鳄梨巧克力冰沙", "Jus Alpukat Coklat", "1大杯", 12),
        dish("香辣炭烤印尼玉米/炸香蕉芝士", "Pisang Goreng Keju / Jagung Bakar", "1份", 12),
      ]
    ),
    "bt-kopi-hawaii": rest(
      "bt-kopi-hawaii", "丹戎槟榔夏威夷古早南洋咖啡店", "Kedai Kopi Hawaii / Batu 10 Tanjung Pinang", "民丹岛", ["breakfast", "lunch"], "丹戎槟榔老牌早茶室", 4.5, 1860, 0.9185, 104.4512,
      "充满旧南洋华社怀旧情调的丹戎槟榔清晨茶室！必点印尼版古早味炭烤咖椰牛油面包、香浓棉兰风味拉茶、马来酸辣米暹(Mee Siam)与热乎鱼丸粿条汤！",
      "满屋都是讲潮州话、闽南话与印尼语的悠闲本地老人，18元吃出一顿元气满满的传统早餐！",
      "炭烤面包抹满厚牛油咖椰配两颗甘榜溏心蛋和浓香印尼黑咖，才十来块钱！",
      [
        dish("丹戎槟榔古早炭烤咖椰牛油面包配半熟蛋", "Roti Bakar Kaya & Telur Setengah Matang", "1套", 14),
        dish("印尼潮汕手打海鱼丸鲜汤粿条", "Kwetiau Sup Bakso Ikan", "1碗", 18),
        dish("酸甜微辣马来特色炒米暹", "Mee Siam Bintan", "1盘", 16),
        dish("现冲浓郁印尼炼乳冰咖啡", "Kopi Susu Es", "1杯", 8),
      ]
    ),
    "bt-warung-yeah": rest(
      "bt-warung-yeah", "拉古洼海湾平价印尼炒饭与冲浪小馆", "Warung Yeah! Lagoi Bay Bintan", "民丹岛", ["lunch", "dinner"], "拉古洼平价口碑简餐", 4.4, 1420, 1.1862, 104.3545,
      "在消费高昂的拉古洼度假区北部难得一见的亲民明码好店！面朝拉古洼白沙滩草坪，提供正宗印尼甘榜炒饭(Nasi Goreng)、沙爹鸡串与冰鲜椰青，免被天价度假村绑架！",
      "色彩明亮充满巴厘岛海滩风情，逛完蓝湖或红树林在北部海湾歇脚吃顿热饭极舒心。",
      "在拉古洼居然能花40元吃到这么好吃的印尼炒饭配虾片沙爹和鲜椰子，性价比救星！",
      [
        dish("印尼国民招牌沙爹煎蛋虾片炒饭", "Nasi Goreng Kampung Special", "1份", 38),
        dish("巴厘风味香辣鸡肉炒印尼黄面", "Mie Goreng Ayam", "1盘", 34),
        dish("炭烤印尼甜酱油香料鸡翅", "Ayam Bakar Kecap Manis", "1份", 38),
        dish("原只冰镇热带嫩青椰", "Fresh Young Coconut", "1颗", 16),
      ]
    ),
    "bt-trikora-kelong": rest(
      "bt-trikora-kelong", "特里科拉东岸渔村海上奎笼小灶", "Trikora Coast Traditional Kelong Warung", "民丹岛", ["lunch", "dinner"], "民丹东岸原生态海鲜", 4.6, 780, 1.0842, 104.6485,
      "直接架在民丹东岸蔚蓝清浅海水之上的质朴木桩渔民奎笼小店！海风穿堂而过、脚下浪花轻拍，现捞现烤当早刚出网的南海红鲷鱼、蒜蓉烤大虾与印尼参巴空心菜！",
      "没有奢华装修却拥有百万级绝美碧海视野，整条烤鲜鱼配两菜一饭人均仅60元！",
      "看着透明蓝海吹着椰风啃刚烤好的脆皮南海红鲷鱼配甜辣参巴酱，简直神仙日子！",
      [
        dish("渔村现烤整条印尼甜辣酱南海红鲷鱼", "Ikan Bakar Sambal Kecap (Whole)", "1条", 52),
        dish("白灼特里科拉鲜活海虾/贡贡螺", "Steamed Fresh Sea Prawns / Gong Gong", "1盘", 42),
        dish("印尼蒜香虾酱炒脆空心菜", "Cah Kangkung Belacan", "1盘", 18),
        dish("冰镇鲜青柠苏打/嫩椰汁", "Es Jeruk Nipis / Coconut", "1杯", 10),
      ]
    ),
    "bm-weywey-seafood": rest(
      "bm-weywey-seafood", "巴淡港湾威威海滨活海鲜酒楼", "Wey Wey Live Seafood Harbour Bay Batam", "巴淡岛", ["lunch", "dinner"], "巴淡岛口碑第一海鲜", 4.5, 6840, 1.1538, 103.9972,
      "坐落于巴淡港湾海滨、每逢周末坐满专程坐船来炫海鲜的新加坡食客的传奇平价海鲜酒楼！夕阳西下直望对岸新加坡天际线，大啖白灼贡贡螺、咸蛋黄酥炸鲜鱿鱼与蒜蓉蒸生蚝！",
      "明码实价新鲜度无敌，同样一桌菜比海峡对岸的新加坡便宜一半以上，人均75–90元吃出顶级满足！",
      "咸蛋黄鱿鱼外酥里嫩裹满沙沙咸蛋香！白灼贡贡海螺和奶油虾闭眼盲点全部惊艳！",
      [
        dish("威威镇店金沙咸蛋黄酥炸鲜鱿鱼", "Salted Egg Yolk Crispy Calamari (S)", "小份", 52),
        dish("巴淡招牌白灼鲜甜贡贡海螺", "Boiled Gong Gong Snails", "1盘", 32),
        dish("蒜蓉姜葱清蒸本地海鱼块/炒花甲", "Ginger Garlic Stir-Fried Clams (Lala)", "1盘", 34),
        dish("南洋招牌鲜椰子冰冻布丁", "Whole Fresh Coconut Pudding", "1颗", 18),
      ]
    ),
    "bm-a2-foodcourt": rest(
      "bm-a2-foodcourt", "巴淡名古屋A2超级星光美食广场", "A2 Food Court Nagoya Batam", "巴淡岛", ["lunch", "dinner"], "巴淡岛头号烟火食阁", 4.5, 8920, 1.1432, 104.0108,
      "巴淡岛规模最大、烟火气最炸裂的夜市美食大广场！汇聚上百摊印尼与华人精华：现烤印尼甜酱油巴东烤鸡(Ayam Bakar)、铁板魔鬼鱼、炸脆鸭饭(Bebek Goreng)与鲜打鳄梨巧克力冰！",
      "只需人民币30–45元即可摆满一桌印尼街头经典美食，晚上还有轻松吉他弹唱气氛超赞！",
      "脆皮炸鸭配手工辣参巴酱绝了！还有15元一大盘的炭烤鸡肉沙爹和冰镇珍多甜水！",
      [
        dish("印尼招牌香脆香料炸鸭饭配手工参巴酱", "Bebek Goreng Sambal Ijo/Merah", "1份", 32),
        dish("甜酱油炭火现烤巴东走地鸡饭", "Ayam Bakar Kecap & Lalapan", "1份", 26),
        dish("炭烤鸡肉羊肉沙爹10串拼盘", "Batam Charcoal Satay (10 Sticks)", "10串", 24),
        dish("印尼人气浓稠鲜鳄梨巧克力冰沙", "Es Alpukat Coklat", "1大杯", 14),
      ]
    ),
    "bm-mie-tarempa": rest(
      "bm-mie-tarempa", "巴淡招牌淡美兰金枪鱼炒面老铺", "Mie Tarempa Batam Centre / Sungai Panas", "巴淡岛", ["breakfast", "lunch"], "廖内群岛非遗特色面", 4.6, 5420, 1.1325, 104.0398,
      "来到巴淡岛绝不能错过的廖内群岛独有非遗名面——「淡美兰炒面(Mie Tarempa)」！微宽弹牙手工蛋面配撕碎现炒的香辣海金枪鱼肉、豆芽与酸甜腌青椒，可选干炒、半湿(Lembab)与热汤三种火候！",
      "强推「半湿滑蛋海鲜金枪鱼款(Mie Tarempa Lembab Seafood)」配现炸鱼肉馅角仔(Luti Gendang)，一碗只要15元人民币惊艳无比！",
      "半湿炒法吸饱鲜美金枪鱼酱汁微辣鲜甜，配刚出锅热乎酥松的Luti Gendang鱼肉包封神！",
      [
        dish("镇岛招牌半湿海鲜金枪鱼淡美兰炒面", "Mie Tarempa Lembab Seafood", "1盘", 18),
        dish("经典干炒微辣金枪鱼肉淡美兰面", "Mie Tarempa Kering Ikan Tongkol", "1盘", 16),
        dish("廖内传统香酥金枪鱼馅炸面包角", "Luti Gendang (3 Pieces)", "3枚", 12),
        dish("传统南洋冰拉茶(Teh Tarik)", "Teh Tarik Es Batam", "1杯", 8),
      ]
    ),
  },
  days: [
    day(
      "武汉直飞花园狮城：星耀樟宜40米雨漩涡森林→牛车水百年南洋骑楼→老巴刹露天沙爹夜",
      "新加坡",
      "sg-chinatown-civic",
      35,
      0,
      "从武汉直飞仅4.5小时轻盈降落全球第一航空奇观「新加坡樟宜机场(SIN)」！下机直奔免费开放的星耀樟宜仰望40米室内雨漩涡天瀑，乘绿线MRT直抵牛车水打卡佛牙寺、麦士威天天鸡饭，夜幕下在摩天楼峡谷间的百年老巴刹露天沙爹街开启狮城味蕾狂欢！",
      "落地前务必确认已免费填好「第1次新加坡SGAC电子入境卡」！持中国电子护照走Autogate自动闸机15秒入境，在樟宜直接刷Visa/Mastercard非接闪付或Apple Pay即可畅搭全岛MRT地铁与巴士，零门槛丝滑开局！",
      "入住牛车水高颜值精品胶囊酒店(如KINN/Wink)或设计独立酒店，步行吃遍老城精华。",
      [
        blk("12:30–13:45", "attraction", "落地新加坡樟宜机场→打卡建筑奇观「星耀樟宜」40米室内雨漩涡森林谷", "Jewel Changi Airport Rain Vortex & Shiseido Forest Valley", 1.3602, 103.9897, 0, "星耀樟宜主体与雨漩涡瀑布全免费参观", "刷中国电子护照15秒免签丝滑入境，领好行李若想轻装可先寄存在星耀1楼行李处(或顺路欣赏)，步入萨夫迪设计的玻璃穹顶热带森林谷，仰望高达40米、凌空穿透五层绿植飞泻而下的世界最高室内瀑布，并看机场轻轨凌空穿瀑驶过的科幻奇景！", "同步启用提前备好的新印多国eSIM或于到达厅买Singtel 5G游客卡，换备约S$200新币现金供小贩中心与乌敏岛渡船使用！"),
        tblk(
          "14:00–14:50",
          "乘樟宜机场绿线MRT地铁仅40分钟直抵牛车水历史老城",
          "MRT East-West Line: Changi Airport (CG2) → Tanah Merah → Outram Park / Chinatown",
          1.2842,
          103.8442,
          13,
          "MRT单程约S$2.2（直接刷芯片Visa/Mastercard或Apple Pay嘀卡进闸！）",
          "于T2/T3地下层刷非接信用卡或Apple Pay直接进闸搭绿线地铁，在丹那美拉(Tanah Merah)同站台对面轻松换乘往Tuas Link方向列车，35分钟平稳直达市区核心欧南园/牛车水！",
          "切记新加坡地铁站台与车厢内严禁喝水与进食，违者重罚S$500！",
          tg(
            "新加坡地铁 (MRT)",
            "东西线 (Green Line EW) 樟宜机场 → 丹那美拉换乘 → 欧南园/牛车水",
            "无需买实体EZ-Link卡！直接拿带非接标识的Visa/Mastercard实体卡或Apple Pay/Google Pay直接刷闸机自动扣费（SimplyGo系统）",
            "05:31–23:18，每5–7分钟一班，全程约40–45分钟",
            "S$2.20",
            13,
            "樟宜机场T2与T3之间地下B2层「Train to City」清晰绿色指引标志",
            "比打车省下120元人民币且完全不堵车，冷气极足建议车厢内备件薄衬衫。",
            "在丹那美拉站仅需走出车门走5步至对面站台即可换向市区列车，丝滑无台阶！",
            "https://www.lta.gov.sg/"
          )
        ),
        blk("15:00–15:45", "checkin", "牛车水精品设计胶囊/旅馆入住与换轻便凉装", "Chinatown Boutique Stay Singapore", 1.2862, 103.8482, 0, "快速入住并轻装出门", "安顿好行李体验新加坡超高水准的极简胶囊/骑楼酒店空间，穿好舒适步行鞋开启南洋历史文化初巡！", "牛车水是狮城唯一能在一条街上同时见到佛寺、印度庙与清真寺并肩矗立的多元奇迹！"),
        blk("16:00–17:30", "attraction", "牛车水佛牙寺龙华院、百年马里安曼兴都庙与詹美回教堂三教同街漫步", "Buddha Tooth Relic Temple, Sri Mariamman Temple & Jamae Mosque", 1.2815, 103.8442, 0, "三座历史殿堂全免费入内参观（遮肩过膝）", "沿桥南路漫步仅三百米，依次走过朱红盛唐风佛牙寺（四楼藏金塔舍利与顶楼万佛兰花园）、新加坡最古老的1827年南印度彩雕塔门马里安曼兴都庙与清雅墨绿詹美清真寺，深刻感受狮城百年多元共生基因！", "进入印度庙与佛寺须脱鞋或穿披肩（门口免费提供围裙），保持安静礼敬。"),
        blk("17:45–18:40", "meal", "麦士威熟食中心抢先打卡「天天海南鸡饭」与冰甘蔗水", "Maxwell Food Centre (Tian Tian Chicken Rice)", 1.2804, 103.8448, 45, "天天海南鸡饭+老伴豆花+青柠甘蔗水约S$8.5", "趁18:00晚高峰排队未达顶峰抢先在麦士威熟食中心大快朵颐嫩滑鸡油饭配红辣酱与丝滑冰豆花！（记住用完餐务必亲自把托盘放回回收架！）", "如恰逢周一天天休档，同食阁阿仔海南鸡饭与真真粥品同样惊艳！"),
        blk("19:00–20:00", "walk", "穿行直落亚逸古街(Telok Ayer)、百年天福宫与直抵金融区灯火摩天峡谷", "Telok Ayer Street & Thian Hock Keng Temple", 1.2811, 103.8475, 0, "免费历史海岸线漫步", "沿着新加坡填海前的原始古海岸线直落亚逸街散步，欣赏1840年零一颗铁钉建成的闽南妈祖古庙天福宫(外景夜灯)，一抬头背后已是流光溢彩的现代摩天写字楼矩阵！", "古今碰撞的剧烈建筑张力正是新加坡最迷人的城市名片。"),
        blk("20:15–21:45", "meal", "百年老巴刹维多利亚铁艺穹顶「露天沙爹一条街」炭烤宵夜狂欢！", "Lau Pa Sat Satay Street (Stall 7 & 8)", 1.2806, 103.8504, 65, "Best Satay 7&8号档鸡牛虎虾沙爹拼盘+甘蔗水均摊约S$12", "走入1894年苏格兰铸铁八角穹顶的老巴刹，在每晚封路变身的文达街(Boon Tat St)露天炭火沙爹摊点一份鸡牛虾沙爹配浓香花生菠萝酱，举杯致敬完美的狮城第一夜！", "早睡休整，明早畅游市政殖民建筑与三大民族缤纷彩巷！"),
      ]
    ),
    day(
      "狮城建筑与多元民族万花筒：亚坤总店→国家美术馆→甘榜格南哈芝巷→小印度彩屋香料香",
      "新加坡",
      "sg-kampongglam-bugis",
      25,
      110,
      "今天全情穿梭于新加坡最浓缩的文化与建筑瑰宝！清晨从1944年亚坤总店炭烤咖椰吐司开局，沉浸于由殖民最高法院与市政厅惊艳合体改建的「新加坡国家美术馆」，下午由洁白赞美广场步行进入金色穹顶「甘榜格南哈芝巷」，傍晚一头扎进满街茉莉花环与咖喱香的「小印度」！",
      "所有景点连成一条丝滑的西南→东北步行与短程地铁线，绝不走回头路，夜晚无缝入住甘榜格南/武吉士文化圈！",
      "宿甘榜格南/武吉士精品胶囊或设计酒店，下楼即是哈芝巷与百年印度煎饼！",
      [
        blk("08:00–08:45", "meal", "亚坤1944年远东广场中国街总店：炭烤咖椰牛油吐司与半熟养生蛋", "Ya Kun Kaya Toast Far East Square HQ", 1.2832, 103.8482, 34, "经典A套餐含双半熟蛋与南洋咖啡约S$6.3", "打卡新加坡最正宗的国民早茶总店！将脆薄吐司夹冰咸黄油蘸入撒满胡椒酱油的滑嫩半熟蛋，一口浓香唤醒狮城清晨！", "退房将行李用MRT 2站转放至武吉士/甘榜格南下榻酒店（或晚间顺路搬，同城仅10分钟）。"),
        blk("09:00–10:15", "walk", "市政历史轴线建筑漫步：旧国会艺术之家、维多利亚剧院、加文纳百年铁桥与鱼尾狮远景", "Civic District, Cavenagh Bridge & Singapore River", 1.2882, 103.8518, 0, "免费殖民建筑走廊漫步", "沿新加坡河优雅的百年殖民白色廊柱群漫步，走过1869年禁行牛车的苏格兰造加文纳百年悬索铁桥，仰望新古典主义维多利亚音乐厅与大草场(Padang)，读懂莱佛士登陆两百年的城邦起点。", "清晨十点前光线柔美、洁白建筑与绿树蓝天对比绝佳！"),
        blk("10:30–12:45", "attraction", "新加坡国家美术馆（东南亚最大视觉艺术殿堂+建筑改建巅峰之作）", "National Gallery Singapore", 1.2902, 103.8515, 110, "外籍全馆通票S$20", "由两座国家级历史古迹——前最高法院圆顶大厅与前市政厅无缝架设金色铝合金几何天幕融合而成的惊世建筑神作！不仅可免费走上昔日大法官席与隐秘囚犯暗道，更可系统欣赏东南亚与南洋先驱画派大师陈文希、钟泗宾的绝世真迹，顶楼草坪更藏着无敌俯瞰滨海湾金沙全景免费机位！", "冷气凉爽艺术氛围顶级，建筑控在此光拍光影走廊与连桥就能呆足2小时！"),
        blk("13:00–13:50", "walk", "赞美广场(CHIJMES)百年哥特修道院中庭与福南创意绿洲轻逛", "CHIJMES Historic Convent Courtyard", 1.2952, 103.8521, 0, "免费打卡纯白哥特尖顶回廊", "步行5分钟步入19世纪纯白新哥特修道院改建的赞美广场（《摘金奇缘》梦幻婚礼取景地），在蓝天草坪与彩色花窗回廊拍大片后乘地铁1站至武吉士！", "随后步行3分钟直奔苏丹金顶脚下的百年清真名店吃午饭！"),
        blk("14:00–15:00", "meal", "甘榜格南百年Zam Zam印度馅煎饼(Murtabak)与冰镇玫瑰露奶", "Singapore Zam Zam Restaurant", 1.3021, 103.8585, 48, "招牌牛肉/鹿肉大煎饼+冰玫瑰露奶约S$9", "在1908年老店大快朵颐酥脆焦香、馅料爆满的传统香料煎饼蘸热咖喱汁，顺手办理甘榜格南酒店入住稍作午休避晒！", "甘榜格南下午四点光线斜照苏丹金顶与彩墙最绝美！"),
        blk("15:45–17:30", "attraction", "甘榜格南金顶苏丹回教堂、巴索拉椰树街与网红涂鸦潮街「哈芝巷(Haji Lane)」", "Sultan Mosque, Bussorah Street & Haji Lane", 1.3022, 103.8591, 0, "全区免费探索", "沿着棕榈摇曳的巴索拉步行街仰望1928年建成的宏伟金色穹顶苏丹回教堂（底座一圈亮晶晶竟是由当年贫困教民捐赠的无数玻璃酱油瓶底拼成！），转身钻进色彩炸裂的百年窄巷哈芝巷淘本地独立设计师买手店、胶片相机铺与街头巨幅涂鸦！", "阿拉伯街还可以闻香选购无酒精纯花香精油香水小瓶。"),
        blk("18:00–20:30", "meal", "漫步「小印度(Little India)」陈东龄故居彩屋、维拉玛卡里拉曼兴都庙与竹脚中心羊肉香饭", "Little India, Tan Teng Niah House & Tekka Centre", 1.3065, 103.8512, 48, "竹脚中心米其林印度羊肉香饭+甩饼+姜味拉茶约S$9", "步行12分钟瞬间跨入声色香味全面爆发的小印度！打卡彩虹糖果般艳丽的陈东龄百年华人老别墅、逛飘满新鲜茉莉花环香气的实龙岗路与繁复华丽的百年兴都庙，晚上钻进竹脚中心狂炫Allauddin米其林必比登印度羊肉香饭配现拉泡沫姜茶！", "饭后精力尚足可顺逛24小时营业的神奇迷宫百货「慕斯达法(Mustafa Centre)」见识狮城最奇特平价杂货海洋！"),
      ]
    ),
    day(
      "建筑控狂喜日：50层达士岭组屋云端花园→中峇鲁Art Deco老区→加东如切五彩娘惹排屋→东海岸美食村",
      "新加坡",
      "sg-katong-tiongbahru",
      35,
      35,
      "今天全情解锁新加坡令全世界城市规划师顶礼膜拜的「公共组屋(HDB)与土生华人娘惹建筑美学」！上午花S$6登顶50层达士岭空中连廊花园，漫步1930年代流线型中峇鲁老组屋吃楗柏水粿；午后奔赴东区加东如切打卡马卡龙彩屋、328加东叻沙与百年金珠娘惹肉粽，夜晚在全岛唯一海滨小贩中心吹椰风撸烤翅！",
      "这条「达士岭→中峇鲁→加东如切→东海岸」建筑与吃货双料路线完全贴合新加坡本地人最骄傲的生活肌理，绝非走马观花游客路线！",
      "今晚换住加东如切(Katong/Joo Chiat)东区旅舍/酒店，感受慢悠悠的娘惹社区夜色！",
      [
        blk("08:30–09:30", "attraction", "登顶50层世界级公共组屋神作「达士岭(The Pinnacle@Duxton)」空中连廊花园！", "The Pinnacle@Duxton 50th-Storey Skybridge", 1.2768, 103.8412, 35, "游客空中花园门票S$6（须于1G座管理处刷卡/非接支付）", "搭乘高速电梯直冲163米高空、横跨七栋50层政府公共组屋楼顶的世界最长空中花园！一边脚踏跑道花坛俯瞰牛车水红瓦屋顶与世界第一繁忙的丹戎巴葛集装箱海港，一边惊叹新加坡竟把如此无敌景观建成了普通市民的安居福利房！", "切记保持安静不打扰楼下居民生活，晴天俯瞰整个中南海岸与圣淘沙清晰震撼！"),
        blk("09:45–11:15", "walk", "漫游新加坡首个1930年代Art Deco老组屋社区「中峇鲁(Tiong Bahru)」+ 楗柏水粿与法式可颂", "Tiong Bahru Art Deco Estates, Market & Tiong Bahru Bakery", 1.2845, 103.8332, 48, "楗柏水粿+卤面+法式焦糖酥/咖啡约S$9", "乘公车2站步入宛如邮轮舷窗与圆弧阳台的1930年代「战前现代主义老组屋群」中峇鲁！先上中峇鲁熟食中心吃米其林必比登楗柏菜脯水粿，再漫步恩群街逛独立文创选书店(Woods in the Books)、老壁画墙并在中峇鲁烘焙老店买一块酥到掉渣的焦糖可颂！", "白墙圆角楼梯、绿树凉风与咖啡香构成了全狮城最具文青胶片感的社区。"),
        tblk(
          "11:30–12:15",
          "乘全新棕色汤申-东海岸线(TEL)直达东区娘惹心脏「加东如切」",
          "MRT Thomson-East Coast Line (TEL): Havelock → Marine Parade / Tanjong Katong",
          1.3042,
          103.9045,
          12,
          "MRT单程约S$2.1（刷非接卡进闸）",
          "搭全新通车的棕色汤东线地铁穿过滨海湾直抵东区马林百列/加东核心区，出站即见满街南洋雕花老店屋与娘惹美食老招牌！",
          "先至加东/如切下榻酒店寄存或办理入住，轻装暴走东区娘惹彩屋街区。",
          tg(
            "新加坡地铁汤申-东海岸线 (TEL)",
            "棕色线 Havelock/Outram Park → Marine Parade (TE26)",
            "直接刷非接Visa/Mastercard或Apple Pay嘀卡进闸",
            "05:45–23:45，每4–6分钟一班，车程约25分钟",
            "S$2.10",
            12,
            "中峇鲁旁Havelock地铁站或欧南园换乘棕色线往Bayshore方向",
            "新开通的棕色汤东线彻底打通了加东如切的地铁任督二脉，再也不用苦苦倒巴士！",
            "出Marine Parade站步行5分钟即达328加东叻沙与金珠肉粽！",
            "https://www.lta.gov.sg/"
          )
        ),
        blk("12:30–13:45", "meal", "加东双绝午宴：328加东正宗剪粉椰浆叻沙 + 金珠百年娘惹蓝花肉粽与二楼娘惹展馆", "328 Katong Laksa & Kim Choo Kueh Chang", 1.3052, 103.9022, 62, "328叻沙+烤乌达+金珠娘惹蓝花肉粽+娘惹糕约S$11.5", "在东海岸路一口气打卡两座新加坡非遗美食丰碑！用大瓷勺痛快喝完浓郁椰香剪粉叻沙配炭烤乌达，转身步入百年金珠老店品尝咸甜绝妙的蝶豆花娘惹肉粽，并免费上二楼欣赏华丽娘惹珠绣鞋与粉彩凤尾瓷器！", "顺便带两颗爆浆椰糖斑兰球Ondeh-Ondeh边走边吃！"),
        blk("14:15–16:15", "attraction", "如切路(Joo Chiat)坤成路马卡龙五彩百年娘惹排屋建筑深度扫街", "Koon Seng Road & Joo Chiat Peranakan Shophouses", 1.3118, 103.9024, 0, "百年彩屋历史保护街区全免费", "漫步坤成路(Koon Seng Road)全狮城最梦幻的一整排1920年代马卡龙粉、蒂芙尼蓝、嫩黄与薄荷绿百年娘惹排屋！细赏门扉精雕「福禄寿」木屏风(Pintu Pagar)、缤纷手工马约利卡花砖与精致灰泥凤凰花卉浮雕，随后在如切路本地独立甜品咖啡店吹冷气歇脚！", "切记这些绝美彩屋多为私人住宅，拍照时请站在街边礼貌保持安静勿踩踏住户台阶！"),
        blk("16:45–18:15", "walk", "东海岸海滨公园(East Coast Park)租单车吹马六甲海峡海风赏巨轮晚霞", "East Coast Park Coastal Cycling Path", 1.3012, 103.9165, 35, "公园免费，租单车1小时约S$6–8（或散步免费）", "沿地下通道跨入绵延15公里的新加坡最大滨海绿带！骑着单车在摇曳椰林与海风车道间滑行，看马六甲海峡上百艘巨型远洋货轮在金色夕阳中锚泊成震撼海上城邦，体验最真实松弛的新加坡市民生活！", "一路向东骑行约15分钟正好直抵全岛唯一海滨熟食中心！"),
        blk("18:30–20:30", "meal", "东海岸人工湖美食村海滨椰风晚宴：炭烤鸡翅、福建炒虾面与超大杯冰甘蔗水", "East Coast Lagoon Food Village", 1.3069, 103.9348, 65, "烤鸡翅+福建虾面+魔鬼鱼+冰甘蔗水均摊约S$12", "赤脚感受海风轻拂脸颊，在椰树下大快朵颐锅气翻腾的炒福建虾面与焦香烤鸡翅，完美结束充实到发光的建筑美学与娘惹美食日！", "晚间乘巴士或Grab仅8分钟即回加东如切酒店早休，明早挑战狮城绿肺天际线徒步！"),
      ]
    ),
    day(
      "狮城翡翠绿肺双绝：南部山脊波浪桥空中穿越→麦里芝原始雨林树梢吊桥→米其林一星肉脞面",
      "新加坡",
      "sg-chinatown-civic",
      35,
      0,
      "震撼见识新加坡为何被称为「建在热带雨林里的花园国家」！上午零门票徒步「南部山脊(Southern Ridges)」走过荣获国际建筑大奖的木质波浪悬桥「亨德森波浪桥」；下午深入中央原始保护林踏上高悬25米、全长250米的「麦里芝树梢吊桥(TreeTop Walk)」，傍晚狂炫米其林一星吊桥头大华肉脞面与百年瑞春点心！",
      "重要提示：麦里芝「树梢吊桥」每周一关闭维护且最后入桥时间为16:30（单向往返环线约7–8公里），请务必错开周一、穿抓地运动鞋并带足2L饮水与防蚊液！",
      "返回牛车水精品酒店（轻松连住3晚畅游南部外岛、乌敏岛与圣淘沙免天天搬箱！）。",
      [
        blk("07:45–08:30", "meal", "加东老街古早海南咖啡与手打鱼圆面早餐", "Katong Morning Kopitiam", 1.3052, 103.9038, 28, "鱼圆面+冰咖啡约S$5.2", "趁清晨气温尚温柔吃完早饭，先顺路把大包转存至牛车水下榻酒店，8:45乘紫线地铁抵港湾站(HarbourFront)开启「南部山脊」森林穿越！", "穿速干运动衫、轻便跑鞋，背1.5L冷饮水。"),
        blk("09:00–11:15", "walk", "「南部山脊(Southern Ridges)」4.5公里空中林海穿越：花柏山→亨德森波浪桥→空中森林栈道", "Southern Ridges: Mount Faber, Henderson Waves & Forest Walk", 1.2762, 103.8152, 0, "全线免费世界级城市生态栈道", "沿绿意浓荫的花柏山步道起步俯瞰圣淘沙跨海缆车与繁忙海港，走上离地36米、全由马来西亚巴劳硬木扭转构筑的雕塑奇观「亨德森波浪桥(Henderson Waves)」！再无缝走入高悬树冠之上的全金属架空森林步栈道(Forest Walk)直抵园艺园林(HortPark)，一路满耳热带鸟鸣宛如悬浮在雨林之上！", "上午十点前阳光柔和且全线大多有树荫遮蔽，走完毫无压力。"),
        blk("11:30–12:30", "meal", "亚历山大村熟食中心或返回市区厦门街品尝米其林必比登鲜鱼片汤", "Alexandra Village / Amoy Street Food Centre", 1.2862, 103.8045, 38, "鲜鱼片米粉汤/鳄梨冰沙+凉茶约S$7", "南部山脊终点紧邻同样口碑炸裂的亚历山大村熟食中心！来一杯招牌浓稠「Mr. Avocado牛油果冰沙」配鲜美嫩鱼汤或炖汤，补足电解质能量！", "午间乘舒适空调公车/棕色线地铁直抵中央自然保护区麦里芝入口。"),
        tblk(
          "13:00–13:40",
          "乘棕色线地铁(TEL)抵光明山/温莎公园入口步入中央原始雨林保护区",
          "MRT TEL: Upper Thomson / Bright Hill → Windsor Nature Park (MacRitchie)",
          1.3602,
          103.8285,
          12,
          "MRT单程约S$2.0",
          "强烈推荐从「温莎自然公园(Windsor Nature Park)」或Venus Drive入口进入麦里芝树梢吊桥，比从南部主水库走单程少走2公里且林荫溪流极美！",
          "入口处设有干净直饮水机可把水壶瞬间加满冰凉净水！",
          tg(
            "新加坡地铁汤东线 + 步入自然保护区",
            "棕色线至Upper Thomson (TE8) 步行12分钟至温莎自然公园入口",
            "直接刷非接信用卡/Apple Pay进出地铁",
            "每5分钟一班；树梢吊桥周二至周五09:00–17:00，周末08:30–17:00开放（周一休！）",
            "S$2.00",
            12,
            "Upper Thomson地铁站B口出站，沿指示牌步入Venus Drive温莎自然公园",
            "温莎入口线往返树梢吊桥总长仅约7公里，平缓野趣且常偶遇野生大松鼠、巨蜥与长尾猕猴！",
            "林内请将食物收进拉链背包内切勿手拎塑料袋防猕猴顺手抢夺！",
            "https://www.nparks.gov.sg/"
          )
        ),
        blk("13:45–16:15", "attraction", "挑战新加坡原始核心雨林高空「麦里芝树梢吊桥(TreeTop Walk)」250米凌空穿冠", "MacRitchie Reservoir TreeTop Walk (250m Suspension Bridge)", 1.3605, 103.8122, 0, "国家级原始雨林保护区全免费！", "穿行于寸土寸金的狮城正中心竟然完好封存的原始热带雨林！经过漫步苔藓林溪最终踏上横跨两座山脊、离地25米、长250米的无支架悬索高空吊桥！脚下无尽原始绿冠波涛起伏、远处碧绿麦里芝蓄水池闪闪发光，彻底刷新你对「亚洲摩天水泥城」的全部认知！", "吊桥单向通行，走过之后沿佩尔斯步道缓坡环回温莎公园出口，酣畅淋漓。"),
        blk("16:45–17:45", "meal", "错峰朝圣全球传奇「吊桥头大华米其林一星猪肉粿条面」！", "Hill Street Tai Hwa Pork Noodle (Crawford Lane)", 1.3052, 103.8626, 48, "米其林一星黑醋扁鱼干拌肉脞面+冰酸柑水约S$9", "从温莎公园乘巴士/地铁抵劳明达站，利用下午16:45绝佳错峰时段仅排十来分钟便吃上那碗名震全球的米其林一星浙江黑醋扁鱼肉脞面！酸香微辣、猪肝嫩滑绝顶！", "走完十公里绿道奖励自己一碗一星平民神面，爽到灵魂出窍！"),
        blk("18:30–20:30", "meal", "回牛车水冲凉整休→夜宵可选瑞春百年面线粿与流沙包或牛车水大厦消遣", "Swee Choon Tim Sum / Chinatown Complex Evening", 1.3082, 103.8568, 52, "瑞春煎面线粿+流沙奶黄包+虾肠粉约S$9.5", "彻底洗去一身汗水，若夜里还嘴馋不妨再来几笼瑞春现蒸热腾腾手工点心，养足精神迎接明早绝美南部外岛跳岛玻璃海！", "明早出发前在牛车水便利店买妥全天饮用水与饭团三明治（外岛无餐馆！）。"),
      ]
    ),
    day(
      "狮城隐藏蓝海奇迹：滨海南跳岛登圣约翰→拉扎鲁斯无人新月白滩→龟屿岛→滨海湾灯光秀",
      "新加坡",
      "sg-chinatown-civic",
      95,
      145,
      "90%来过新加坡的人竟都不知道，离金融区摩天大楼仅30分钟船程就藏着一片堪比泰国海岛的透明新月白沙滩！上午从滨海南码头(Marina South Pier)乘快艇跳岛登「圣约翰岛」与梦幻白滩「拉扎鲁斯岛(Lazarus Island)」，下午探百年香火「龟屿岛」，傍晚归岸沉醉滨海湾花园云雾林与免费超级树星光交响秀！",
      "南部群岛渡轮(Singapore Island Cruise / Marina South Ferries)往返三岛通票仅S$15–18（约85–95元人民币），每天定时往返衔接极顺畅，记住自带足量饮水、防晒衣与沙滩垫！",
      "续住牛车水精品酒店，晚餐于牛车水大厦大啖油鸡饭与炭炒鲜蛤粿条。",
      [
        blk("08:00–08:40", "meal", "牛车水古早早点 + 7-11备齐外岛野餐三明治、水果与2L饮水", "Chinatown Morning Kopitiam & Convenience Store", 1.2838, 103.8442, 32, "早点+外岛野餐三明治与2L水约S$6", "圣约翰岛与拉扎鲁斯岛几乎没有餐厅小卖部（仅有几台零星自动贩卖机），提前在牛车水买好冰镇饮品、烤法棍与饭团带去海滩野餐既省钱又无比浪漫！", "乘红线地铁(NSL)直达终点站滨海南码头站(Marina South Pier)出站步行2分钟即达售票大厅！"),
        tblk(
          "09:00–09:40",
          "滨海南码头乘官方快艇30分钟跃抵「圣约翰岛(St John's Island)」",
          "Marina South Pier → St John's Island & Lazarus Island Ferry",
          1.2215,
          103.8492,
          95,
          "三岛(圣约翰/拉扎鲁斯+龟屿)往返通票S$15–18（约85–95元）",
          "红线地铁终点出站即达现代海运大厅，乘冷气高速双体渡轮劈波斩浪离岸回望整片狮城金融区摩天楼群与滨海湾金沙全景，仅30分钟便驶入碧蓝清透的南部群岛！",
          "务必在登船处拍下当日从圣约翰赴龟屿(约13:45/14:45)及龟屿返滨海南码头(约15:30/16:30)的精准船班时刻表！",
          tg(
            "南部外岛官方客运渡轮",
            "Singapore Island Cruise / Marina South Ferries (滨海南→圣约翰→龟屿→滨海南)",
            "提前1天于islandcruise.com.sg或Klook网购电子票，亦可在滨海南码头售票柜台现场买S$15–18通票",
            "平日09:00/10:00/11:00/14:00发船，周末加密；单程约30分钟",
            "S$15–18（全天多岛往返通票）",
            95,
            "红线地铁NS28 Marina South Pier站B口出站步行2分钟即达渡轮大厅",
            "穿好泳衣在里面、带浴巾与阳伞（拉扎鲁斯白沙滩树荫在两侧，正午较晒）。",
            "所有垃圾务必随身带回新加坡本岛丢弃，守护无瑕无人海湾！",
            "https://islandcruise.com.sg/"
          )
        ),
        blk("09:45–13:15", "attraction", "步行跨海堤道直抵狮城秘境天花板「拉扎鲁斯岛(Lazarus Island)」新月玻璃白滩畅泳野餐！", "St John's Island Causeway & Lazarus Island Crescent Beach", 1.2235, 103.8548, 0, "完全免费无人白沙海湾", "在猫猫成群的圣约翰岛绿树下悠然走过15分钟跨海石堤，眼前豁然展开一片完美C形弯曲、沙白细软、海水碧蓝透明如马尔代夫的「拉扎鲁斯无人海湾」！远处竟然还能同时框见新加坡市区摩天大厦的魔幻同框！在洁白浅湾尽情游泳、听浪、吃自带野餐三明治，幸福感爆棚！", "（进阶彩蛋：喜欢轻奢野餐者亦可现场租借岛上迷你环保沙滩阳伞或沿着实林格岛生态小径散步。）"),
        blk("13:45–15:15", "attraction", "乘岛际衔接渡轮登「龟屿岛(Kusu Island)」拜百年大伯公古庙与乌龟池祈福", "Kusu Island Da Bo Gong Temple & Tortoise Sanctuary", 1.2225, 103.8602, 0, "含于往返通票，入庙免费", "乘15分钟岛际渡轮登上充满神话传说的小岛「龟屿」——相传巨龟化身岛屿救起遇难华族与马来水手！参观香火鼎盛的1923年福德祠大伯公庙、数百只悠闲晒太阳的许愿龟池，再爬152级石阶登顶马来拿督公圣祠俯瞰碧蓝海峡！", "15:30/16:00搭末班舒适渡轮30分钟准点返回滨海南码头，乘红线地铁1站即抵滨海湾花园！"),
        blk("16:30–18:45", "attraction", "科幻植物奇境「滨海湾花园(Gardens by the Bay)」云雾林室内瀑布与花穹冷室", "Gardens by the Bay: Cloud Forest & Flower Dome", 1.2838, 103.8655, 145, "云雾林+花穹双冷室联票约S$27（强烈建议提前于Klook/Trip订优惠二维码）", "从烈日海岛瞬间踏入23°C冷雾缭绕的阿凡达级玻璃穹顶「云雾林(Cloud Forest)」！迎面直击35米高垂直热带雨林瀑布，沿着凌空云端玻璃步栈道盘旋穿行于漫山稀有猪笼草、高山兰花与钟乳石雾之间，隔壁「花穹」更汇聚地中海千年橄榄树与南非猴面包树！", "傍晚18:30正好步出冷室至巨型阿凡达树林下抢占草坪C位！"),
        blk("19:45–20:15", "attraction", "擎天大树林(Supertree Grove)免费梦幻音乐灯光交响秀(Garden Rhapsody)", "Supertree Grove Garden Rhapsody Light Show", 1.2821, 103.8639, 0, "每晚19:45与20:45两场全免费！", "干脆躺在温暖干净的地面石台或草坪上仰头看18棵高达50米的科幻钢铁巨树随交响乐瞬间万紫千红同步闪烁跳动，背后金沙三塔灯火璀璨如未来星际世界！", "15分钟光影魔术免费却震撼人心，看完步行过螺旋桥或地铁直回牛车水！"),
        blk("20:45–21:45", "meal", "牛车水大厦小贩中心晚宴：招牌油鸡饭、鲜蛤炒粿条与石磨花生糊", "Chinatown Complex Market & Food Centre", 1.2824, 103.8431, 45, "油鸡饭+炒粿条+花生糊约S$8.5", "回到熟悉温暖的牛车水大厦熟食中心，用热气腾腾的锅气炒粿条与香浓花生糊完美结束海天科幻双绝日！", "明早前往东北离岛「乌敏岛」穿越回1960年代的新加坡最后甘榜村！"),
      ]
    ),
    day(
      "穿越1960年代新加坡最后甘榜：樟宜村椰浆饭→木驳船登乌敏岛骑行仄爪哇湿地→松发肉骨茶",
      "新加坡",
      "sg-kampongglam-bugis",
      45,
      45,
      "如果以为新加坡全是冰冷玻璃幕墙，今天定会彻底惊掉下巴！清晨先在樟宜村吃全岛第一传奇椰浆饭，花S$4坐上老式轰鸣木驳船10分钟穿越回1960年代原始离岛「乌敏岛(Pulau Ubin)」——租台单车穿行原始橡胶林与高脚木屋，徒步退潮海草湿地「仄爪哇(Chek Jawa)」看野猪犀鸟弹涂鱼！晚上喝一碗无限加汤的松发白胡椒肉骨茶！",
      "提醒：去乌敏岛的樟宜尾码头木驳船只收新币现金(S$4/单程，凑满9–12人即发船！)；午后若体力与时间充裕还可顺游北侧「双溪布洛湿地保护区」偶遇野生咸水鳄鱼与大水巨蜥！",
      "续住市区交通极佳的武吉士/牛车水酒店（明日畅游圣淘沙与最后狮城大吃特吃！）。",
      [
        blk("08:00–09:00", "meal", "乘绿线抵巴西立转2路双层巴士→樟宜村熟食中心吃「Mizzy传奇椰浆饭」", "Changi Village Hawker Centre (Mizzy Corner)", 1.3892, 103.9882, 34, "传奇炸鸡翅椰浆饭+热咖啡+冰水约S$6.3", "迎着海风抵达宁静悠闲的樟宜东端渔村，在全岛吃货专程驱车前来排队的樟宜村熟食中心大啖喷香香兰椰浆饭与脆炸鸡翅！", "步行2分钟即到樟宜尾渡轮码头(Changi Point Ferry Terminal)地下登船口！"),
        tblk(
          "09:15–09:35",
          "樟宜尾码头乘S$4传统老式木质机动驳船(Bumboat)10分钟登「乌敏岛(Pulau Ubin)」",
          "Changi Point Ferry Terminal → Pulau Ubin Bumboat",
          1.4042,
          103.9695,
          44,
          "木驳船现金S$4/单程（往返S$8 ≈ 44元；仅收现金！）",
          "走下阶梯踏进充满南洋怀旧韵味的12座彩绘老木驳船，老船长收齐S$4现金拉响柴油引擎，仅10分钟劈开柔佛海峡清风停靠在完全保留1960年代旧貌的「乌敏岛甘榜码头」！",
          "注意：船满12人立刻开船（通常周末3分钟、平日10分钟凑齐）；若想立刻发船也可1人包齐空位余额。",
          tg(
            "传统12座老式木质机动驳船 (Bumboat)",
            "樟宜尾码头(Changi Point) – 乌敏岛(Pulau Ubin) 往返摆渡",
            "无需提前购票！下到地下登船区排队，上船直接交船夫S$4新币现金（不设刷卡！）",
            "每日06:00–19:00凑满12人滚动开船，航程10分钟",
            "S$4.00（单程现金）",
            22,
            "樟宜尾渡轮码头(Changi Point Ferry Terminal，樟宜村熟食中心旁步行2分钟)",
            "上船即刻与现代摩天大楼告别，仿佛坐上时光机回到建国初期的新加坡农村！",
            "切记回程末班船约18:30–19:00，请16:30前从岛上返航！",
            "https://www.nparks.gov.sg/gardens-parks-and-nature/parks-and-nature-reserves/pulau-ubin-and-chek-jawa"
          )
        ),
        blk("09:40–13:00", "attraction", "乌敏岛单车环行：1960年木高脚甘榜、碧玉采石湖(Puaka Hill)与「仄爪哇生态湿地(Chek Jawa)」", "Pulau Ubin Cycling, Puaka Hill & Chek Jawa Wetlands", 1.4085, 103.9895, 45, "租变速山地单车全天约S$8–10（免费参观全岛湿地）", "在码头老阿伯车行花S$8挑辆刹车灵敏的山地单车，沿着林荫土坡骑行穿过满地落花的老橡胶林、传统佛寺戏台与古老木屋村！先登普阿卡山巅俯瞰如翡翠玉镜般的废弃花岗岩采石大湖，再一路骑抵东端「仄爪哇湿地」——沿1公里海上红树林与珊瑚礁木栈道观察野生冠斑犀鸟、大野猪一家、招潮蟹与奇幻潮间带海星，登20米高热拉威观鸟塔极目远眺柔佛海峡！", "岛上斜坡多，骑行下坡请稳捏双闸切勿高速飙车！备足饮水与驱蚊液。"),
        blk("13:15–14:15", "meal", "乌敏岛老甘榜村口冰甘蔗椰子消暑或乘船返樟宜村吃珍多冰午餐", "Pulau Ubin Village / Changi Village Cendol", 1.4045, 103.9698, 28, "冰椰青+南洋炒粉/珍多刨冰约S$5.2", "在原始木棚小店痛饮一颗冰透甘甜的新鲜椰青，还车搭S$4木驳船10分钟悠然重返樟宜本岛，顺路在樟宜海滨长廊(Changi Point Boardwalk)吹风漫步15分钟！", "（自然迷进阶选择：如对野生湿地意犹未尽，亦可打车赴西北隅「双溪布洛湿地保护区(Sungei Buloh)」追寻野生咸水湾鳄与漫步水巨蜥！）"),
        blk("15:30–17:15", "walk", "返回市区打卡新加坡国宝级当代建筑群「海军部村庄(Kampung Admiralty)」或「星宇/皮克林宾乐雅空中绿楼」", "PARKROYAL COLLECTION Pickering & Civic Modern Architecture", 1.2856, 103.8462, 0, "免费外观与公共绿廊参观", "重回现代狮城，近距离惊叹WOHA建筑事务所震撼全球的生态建筑神作「皮克林宾乐雅酒店(PARKROYAL Pickering)」——整栋高楼化作层层叠叠的巨型梯田热带空中花园、瀑布悬垂高空，让你一天之内同时领略新加坡的「1960原生昨日」与「2050生态明日」！", "紧邻芳林公园与牛车水，步行5分钟即达克拉码头！"),
        blk("18:00–19:30", "meal", "松发肉骨茶克拉码头老店：滚烫无限续汤潮州白胡椒排骨与卤扣肉！", "Song Fa Bak Kut Teh (11 New Bridge Rd)", 1.2889, 103.8468, 82, "白胡椒肉骨茶+卤扣肉+脆油条+薏米水约S$15", "骑完乌敏岛与逛完生态建筑饥肠辘辘之际，钻进冷气十足的松发总店一口气续了三碗滚烫辛香的白胡椒蒜头排骨汤，淋漓痛快到每一个毛孔都在欢呼！", "尽量18:00前抵达避开晚间超长队！"),
        blk("19:45–21:00", "walk", "克拉码头彩绘老仓库河畔晚风漫步与音乐夜景", "Clarke Quay & Singapore River Night Walk", 1.2902, 103.8465, 0, "免费江畔夜景漫步", "沿着五彩灯光倒映水面的新加坡河畔散步消食，看游船缓缓穿桥而过，准备明日畅游圣淘沙与旧机场路核心美食收官！", "早睡休整。"),
      ]
    ),
    day(
      "核心7日华丽压轴：跨海木栈道登圣淘沙→西乐索炮台天空桥→亚洲最南端吊桥→旧机场路大满贯",
      "新加坡",
      "sg-chinatown-civic",
      35,
      20,
      "第7天拒绝高价排长队游乐场，用最地道松弛的「免费徒步+白沙滩+历史炮台」方式玩透圣淘沙岛！上午在海皇熟食中心饱餐马来卤面，步行600米跨海木栈道免费登岛，走上11层楼高的西乐索炮台天空步道、赤脚跨过巴拉湾悬索吊桥站上「亚洲大陆最南端」！晚上奔赴全狮城公认第一的「旧机场路熟食中心」以美食大满贯为新加坡核心7日干杯收官！",
      "今晚把护照、印尼e-VOA电子签(或50万印尼盾/新币)、明早丹那美拉赴民丹岛渡轮电子票全部复核完毕，准备明早55分钟跨海解锁印尼民丹+巴淡双岛延长8日线！",
      "续住牛车水精品酒店（可将大件不常用行李免费寄存酒店，仅背轻便5晚跨海包去民丹与巴淡！）。",
      [
        blk("08:30–09:15", "meal", "港湾海皇熟食中心Inspirasi马来香料卤面与鸡丝米粉汤早餐", "Seah Im Food Centre (HarbourFront)", 1.2662, 103.8192, 28, "马来卤面/鸡汤粉+鲜榨果汁约S$5.2", "乘紫线地铁抵港湾站(HarbourFront)B口出来马路对面即达本地宝藏食阁，用只要20多块的浓香马来卤面完美垫肚，彻底省下圣淘沙岛上高价餐费！", "步行穿过怡丰城(VivoCity)1楼海滨长廊即接圣淘沙跨海步行道！"),
        blk("09:30–10:15", "walk", "步行600米「圣淘沙跨海景观木栈道(Sentosa Boardwalk)」免费登岛！", "Sentosa Boardwalk", 1.2602, 103.8225, 0, "步行登岛全免费（配遮阳棚与电动平梯！）", "避开拥挤的捷运人群，伴着清爽海风与邮轮港全景优雅走过600米带电动平梯的绿荫木栈道仅10分钟直抵圣淘沙岛！", "登岛后岛内全部海滩电车(Beach Shuttle)与巴士皆100%免费无限搭乘！"),
        blk("10:30–12:15", "attraction", "西乐索炮台天空步道(Fort Siloso Skywalk)与二战海防古炮台免费探秘", "Fort Siloso & Skywalk Sentosa", 1.2588, 103.8085, 0, "全区免费开放（含11层高悬空树冠玻璃步道！）", "乘免费海滩接驳车抵西端西乐索海滩，坐电梯直冲11层楼高、长181米的「天空树冠步栈道」俯瞰湛蓝海峡与白沙椰林，再深入新加坡唯一完整保存的19世纪末海防海岸巨炮阵地与地下弹药坑道，历史感与山海景双绝！", "树荫密布、人少清幽，比挤在环球影城门口更见圣淘沙灵魂！"),
        blk("12:30–14:45", "attraction", "巴拉湾海滩赤脚戏水→走过晃悠木索吊桥打卡「亚洲大陆最南端」双塔！", "Palawan Beach & Southernmost Point of Continental Asia", 1.2485, 103.8215, 15, "免费打卡，沙滩冰椰饮约S$3", "沿着洁白松软、椰树亭亭的巴拉湾与丹戎海滩慢步吹风，兴致高昂地走过标志性木质悬索吊桥登上一座玲珑海心小礁岛，爬上两座茅草观景木塔极目远眺辽阔新加坡海峡与无数远洋巨轮，打卡地理控挚爱的「亚洲大陆最南端」石碑！", "海滩配备免费淡水冲淋间与更衣室，戏完水清清爽爽返程！"),
        blk("15:15–16:45", "walk", "乘免费圣淘沙捷运返怡丰城(VivoCity)天台水景广场歇脚→逛牛车水珍珠坊最优汇率换印尼盾", "VivoCity Sky Park & People's Park Complex Money Changer", 1.2845, 103.8432, 0, "按实时汇率把新币/人民币换成印尼盾现金(IDR)", "乘圣淘沙免费返程小火车直回怡丰城吹冷气，随后搭紫线回牛车水珍珠坊(People's Park Complex 1楼Crante等口碑换汇店)一次性换好明天民丹+巴淡岛所需的印尼盾现金(IDR，建议至少备300–500万印尼盾/人备用！)，汇率吊打印尼码头！", "同时复核手机内已打印/存妥的印尼e-VOA电子签PDF与印尼电子海关二维码！"),
        blk("17:30–19:30", "meal", "核心7日封神压轴夜宴：全狮城吃货圣殿「旧机场路熟食中心」四摊连炫大满贯！", "Old Airport Road Food Centre", 1.3082, 103.8858, 72, "南星福建炒虾面+新美香卤面+炭烤沙爹+老伴豆花约S$13.5", "坐黄线至达科达站朝圣新加坡本地口碑绝对第一的美食宇宙！把吸满虾汤的南星福建炒虾面、浓郁五香卤面、炭香沙爹与嫩滑豆花一次吃齐，为惊艳爆表的新加坡核心7日画上圆满句点！", "回牛车水收拾5天4晚轻便跨海海岛包（把大行李箱免费寄存酒店以便D14返新领取），养精蓄锐明早55分钟跨海登印尼民丹岛！"),
        blk("20:00–21:00", "free", "核验明日丹那美拉渡轮电子票、护照与印尼e-VOA/海关码", "Pre-Ferry Cross-Border Check Singapore", 1.2862, 103.8482, 0, "核验全部跨国通关材料", "核心检查清单：① 护照有效期>6个月且有空白页；② 印尼e-VOA电子签PDF(或50万IDR/S$50现钞现场办VOA)；③ 丹那美拉码头(Tanah Merah Ferry Terminal)出发船票（务必提前75分钟到码头办登船牌与出境！）。", "早睡期待明日直奔狮城跨海后花园！"),
      ]
    ),
    day(
      "延长线跨海启程：丹那美拉55分钟快船抵印尼民丹岛→思梦河红树林→夜探千点奇幻萤火虫星海！",
      "民丹岛",
      "id-bintan-lagoi-trikora",
      245,
      165,
      "第8天正式跨国开启印尼廖内双岛延长线！一早乘新加坡丹那美拉快船仅55分钟劈浪跃入印尼「民丹岛(Bintan Island)」！顺利刷过e-VOA/VOA关口、拨慢手表1小时切入悠闲印尼海岛节奏，午后深入原始思梦河红树林，夜晚乘静音船滑入挂满千点闪烁蓝绿萤火虫的魔法「圣诞树星海河道」！",
      "渡轮攻略：从新加坡丹那美拉码头(TMFT)可乘Bintan Resort Ferries(55分钟直抵北部BBT码头，靠近红树林与蓝湖)或Sindo Ferry(约1小时50分直抵丹戎槟榔港)！首日由BBT登岛直接顺玩紧邻BBT码头的「思梦河红树林+夜探萤火虫」，零折返最丝滑！",
      "入住丹戎槟榔精品酒店或拉古洼/特里科拉海滨木屋，享平价印尼炒饭与清甜嫩青椰！",
      [
        blk("07:00–07:35", "meal", "牛车水简早与寄存大箱→乘绿线MRT/Grab直抵丹那美拉渡轮码头(TMFT)", "Chinatown Early Checkout → Tanah Merah Ferry Terminal", 1.3142, 103.9885, 38, "早点+地铁换35路公车(或Grab直达TMFT约S$22均摊)", "轻装背上5天海岛包，乘绿线至丹那美拉站转35路巴士(或直接Grab 25分钟)抵达丹那美拉跨国客运码头，提前至少75分钟至Bintan Resort Ferries柜台换登船牌并托运随身大包！", "刷中国电子护照走新加坡自助闸机丝滑办理离境，切记把印尼海关申报码截图存好！"),
        tblk(
          "09:10–09:05",
          "乘Bintan Resort Ferries高速客轮55分钟跨海峡抵印尼民丹岛BBT码头（因时差慢1小时神奇「倒流5分钟」抵达！）",
          "Bintan Resort Ferries: Tanah Merah (SG) → Bandar Bentan Telani (BBT, Bintan)",
          1.1718,
          104.3228,
          215,
          "单程高速快船约S$40–44（约215元）+ 印尼VOA/e-VOA落地签50万IDR(约230元)",
          "冷气舒适的双体高速客轮横穿繁忙壮阔的新加坡海峡，仅55分钟稳稳停靠在充满热带茅草亭风情的印尼民丹岛「班达本坦特拉尼国际码头(BBT)」！因印尼西部时间比新加坡慢1小时，新加坡09:10开船抵达民丹竟才当地时间09:05！",
          "提前办好印尼e-VOA者直接扫码秒走快速通道；现场办VOA则在入境大厅柜台刷Visa/Mastercard或付50万印尼盾(约230元/S$48)即刻贴纸出签！",
          tg(
            "新印跨海高速客轮",
            "Bintan Resort Ferries (BRF) 丹那美拉(TMFT) → 民丹BBT码头",
            "强烈建议提前3–7天于brf.com.sg官网实名选座购票（周一至周五票价更低，周末极易爆满！）",
            "新加坡时间09:10、11:10、14:00、17:00等多班，航程仅55–60分钟",
            "S$40（单程经济舱；印尼VOA另付50万IDR）",
            215,
            "新加坡丹那美拉渡轮码头(Tanah Merah Ferry Terminal, 50 Tanah Merah Ferry Rd)",
            "【特别提醒】提前75分钟到码头换牌办新加坡出境；注意出发与抵达存在1小时时差！",
            "抵BBT码头出关后即刻见预约好的本地包车司机举牌接驾（或度假村免费大巴）。",
            "https://www.brf.com.sg/"
          )
        ),
        blk("10:00–11:15", "checkin", "乘预约本地包车沿民丹绿荫大道前往拉古洼海湾轻逛与入住休整", "Lagoi Bay Beach & Bintan Check-in", 1.1862, 104.3545, 30, "民丹本地包车接驳均摊约12万IDR", "迎着毫无城市高楼遮挡的清爽热带椰风，先在洁白开阔的拉古洼海湾(Lagoi Bay)散步吹海风并办理入住，感受瞬间下降三分之二的惬意海岛慢节奏！", "若选择住丹戎槟榔或特里科拉，亦可先寄包在车上顺玩思梦河红树林，晚上直抵酒店更省路程！"),
        blk("11:45–13:00", "meal", "拉古洼Warung Yeah!平价印尼国民炒饭、沙爹鸡翅与原只嫩椰青首餐", "Warung Yeah! Lagoi Bay Bintan", 1.1862, 104.3545, 52, "印尼甘榜炒饭+烤鸡翅+嫩椰青约11万IDR", "在巴厘岛风情的海边凉棚痛快吃上热辣鲜香的正宗印尼甘榜炒饭(Nasi Goreng)配酥脆虾片与冰凉大青椰，正式切入印尼度假模式！", "午后气温高，在海风树荫或酒店泳池舒舒服服午休两小时。"),
        blk("15:30–17:15", "attraction", "乘敞篷生态游船深入「思梦河(Sebong River)」原始红树林追踪银叶猴与金色树蛇", "Bintan Mangrove Discovery Day Cruise (Sebong River)", 1.1518, 104.3315, 95, "正规生态红树林船票约20–25万IDR（约100元）", "由经验丰富的本地环保船长驾船缓速驶入盘根错节、水面平静如墨绿镜面的百年红树林水道！睁大双眼搜寻盘伏在枝头的亮黄黑环红树林蛇(安全远观)、成群跳跃的银叶猴与长尾猕猴、翠鸟与在泥滩横行的蓝色招潮蟹，一路听船长科普红树林如何守护海岛海岸线！", "下午阳光斜射进苍翠红树隧道光影极佳，拍水上绿廊大片绝美！"),
        blk("17:30–18:30", "meal", "思梦河口水上木屋奎笼现烤海鱼、炒空心菜与冰柠檬茶黄昏晚餐", "Sebong River Kelong Seaside Dinner", 1.1525, 104.3302, 58, "烤鲜鱼+炒空心菜+米饭饮品约12.5万IDR", "就在红树林码头旁的水上高脚木屋迎着凉爽晚风享用热腾腾的渔家烤鱼，耐心等待夜幕彻底降临迎接整日最高潮魔法时刻！", "涂好驱蚊液、关闭手机与相机闪光灯以保护娇嫩的萤火虫！"),
        blk("19:00–20:15", "attraction", "民丹岛灵魂奇遇：漆黑夜航滑入「千点蓝绿萤火虫圣诞树星海河道」！", "Bintan Night Firefly Mangrove Cruise", 1.1515, 104.3322, 95, "夜间萤火虫静音游船约20万IDR（日夜联游常有优惠价！）", "船夫彻底熄灭灯光，在漫天繁星之下悄无声息滑入漆黑红树林深处！刹那间，两岸密林枝叶上成百上千只野生萤火虫竟如同步呼吸的圣诞彩灯般闪烁跳动，船夫轻轻用掌心招来一两只落于你指尖微光轻闪再放飞夜空，浪漫到令全场旅人齐声惊叹！", "（温馨提示：月黑无满月且无暴雨之夜萤火虫最璀璨夺目，严禁开闪光灯或抓捕！）"),
      ]
    ),
    day(
      "民丹视觉震撼日：黄金沙丘与蒂芙尼蓝湖→特里科拉东岸原生态椰林白滩与渔民奎笼鲜鱼",
      "民丹岛",
      "id-bintan-lagoi-trikora",
      125,
      35,
      "全天包一辆实惠冷气当地7座车（全天8小时仅约320元人民币/车，2–4人平摊每人仅80–120元！）横扫民丹岛最炸裂的地理反差：上午奔赴原废弃铝土矿坑化腐朽为神奇的「民丹黄金沙丘与蒂芙尼蓝湖」，下午一路向东潜入毫无大型旅游团的「特里科拉原生态东海岸」，在碧蓝海面高脚渔村奎笼大啖现捞红鲷与贡贡海螺！",
      "民丹岛公共交通极少，但包一辆懂英文/中文的印尼本地口碑司机全天游览超级划算透明，绝不走马观花！",
      "宿丹戎槟榔精品酒店或特里科拉东岸椰林白滩木屋，听海风浪语一夜好眠。",
      [
        blk("08:00–08:45", "meal", "酒店印尼自助早餐或丹戎槟榔古早炭烤咖椰面包与浓咖啡", "Bintan Morning Coffee & Toast", 0.9185, 104.4512, 24, "古早面包+半熟蛋+印尼炼乳咖啡约5万IDR", "涂好高倍防晒、穿上鲜艳或纯白飘逸夏装（在白色沙丘与蒂芙尼蓝湖拍照简直封神！），09:00准时随包车司机出发！", "早9点半抵达黄金沙丘既顺光不暴晒又避开中午旅游大巴团！"),
        tblk(
          "09:00–09:45",
          "乘民丹本地冷气包车穿越内陆橡胶椰林抵「黄金沙丘与蒂芙尼蓝湖」",
          "Bintan Private Car → Gurun Pasir Busung & Danau Biru",
          1.0315,
          104.3542,
          125,
          "民丹全天8小时含油包车约70万IDR/车（3人平摊约110元/人）",
          "车行40分钟告别海湾驶入民丹岛中部起伏丘陵与原住民马来乡村，眼前一片雪白耀眼与暖金交错的绵延沙山赫然耸立于绿林之中——这就是闻名东南亚的「布松黄金沙丘(Gurun Pasir Busung)」！",
          "提前透过酒店或口碑包车社预约本地友善司机，明码全包油费与停车费。",
          tg(
            "民丹岛正规当地冷气包车",
            "民丹全天定制环游包车（黄金沙丘蓝湖 + 特里科拉东岸海岸线 + 奎笼）",
            "前一日通过入住酒店或Klook/本地包车行预约含油含司机8小时专车（约65–75万IDR/车，可坐4–6人）",
            "09:00酒店大堂出发，17:00送返酒店，行程完全按个人节奏停留",
            "700,000 IDR/车（3人平摊约23万IDR ≈ 110元）",
            110,
            "民丹岛入住酒店大堂准时接驾",
            "民丹全岛除丹戎槟榔外几乎无Grab响应，包一辆实惠当地车是探索全岛秘境的绝对性价比王道！",
            "车内备足冷矿泉水与防晒伞。",
            "https://www.google.com/maps/search/?api=1&query=Gurun+Pasir+Busung+Bintan"
          )
        ),
        blk("09:45–11:30", "attraction", "震撼打卡「民丹布松黄金沙丘」与魔幻「蒂芙尼蓝湖(Danau Biru)」", "Gurun Pasir Busung & Blue Lake Bintan", 1.0315, 104.3542, 25, "景区保护与入场费约5万IDR", "昔日露天铝土矿场经雨水沉淀矿物质后竟奇迹般化作一汪清澈如宝石绿松石般的「蒂芙尼蓝湖」，周遭堆叠着宛若摩洛哥撒哈拉般的雪白与赭黄沙丘！沿着沙脊木栈道360度拍出沙漠与冰川蓝湖奇幻同框大片，记得只远观绝不下湖游泳以护水质安全！", "景区入口还可以喝一颗冰镇嫩椰子消暑，记得穿亮色衣物超级出片！"),
        blk("12:15–13:30", "meal", "东岸特里科拉渔民海上奎笼小灶现捞烤红鲷、贡贡海螺与炒空心菜午宴", "Trikora Coast Traditional Kelong Warung", 1.0842, 104.6485, 68, "现烤南海红鲷鱼+贡贡螺+空心菜+椰青约14.5万IDR", "驱车东穿民丹岛直抵面向浩瀚南中国海的东海岸「特里科拉海滩(Trikora Beach)」！走进直接矗立于透明浅海上的质朴渔家木桩奎笼，听浪吹风大快朵颐刚离水的烤红鲷与弹牙白灼贡贡螺！", "这里价格只有北部高星度假村的一半，味道却鲜美十倍！"),
        blk("13:45–16:15", "attraction", "沿「特里科拉1–4号原生态椰林白沙滩」海岸线慢游、踏浪与奇石礁滩发呆", "Trikora Beach 1–4 & Giant Granite Boulders", 1.1245, 104.6512, 10, "原生态海滩几乎全免费（个别草亭小额停车约1万IDR）", "延绵十余公里的特里科拉东海岸被公认为民丹岛最具原始风情的海岸线！巨型圆润花岗岩海礁错落于银白细沙之上，倾斜的老椰树下挂着渔民彩色长舟与高脚海钓木屋(Kelong)，脱鞋沿着微温浅海漫步、找座茅草亭午睡吹海风，几乎包场整片南中国海！", "（4–10月风平浪静适合畅泳戏水；12–1月东北季风浪大则踏浪拍礁石大片为主！）"),
        blk("16:30–17:30", "walk", "途经民丹乡间马来传统高脚渔村与红树桥日落归途", "Bintan Coastal Kampong Sunset Drive", 1.0125, 104.5612, 0, "包车沿海岸乡道赏暮色", "夕阳斜照在一路挂满红白印尼国旗与三角梅的宁静马来渔村，孩童在沙滩踢球挥手欢呼，纯净淳朴得让人心醉。", "若明早计划逛丹戎槟榔旧城人文，今晚顺畅入住丹戎槟榔市区最便利！"),
        blk("18:45–20:30", "meal", "丹戎槟榔「阿考百年老街夜市广场」烟火狂欢：潮汕炒粿条、印尼沙爹与鳄梨巧克力冰！", "Akau Potong Lembu Night Food Court", 0.9228, 104.4472, 48, "海鲜炒粿条+10串沙爹+浓稠鳄梨巧克力冰约10万IDR", "一头扎进丹戎槟榔最热闹接地气的本地露天食阁！一口锅气腾腾的潮汕海鲜炒粿条配一杯浓滑醇厚的鲜打牛油果巧克力冰沙，人均不到50元吃到满脸笑意！", "明早开启民丹百年华人与廖内苏丹王朝历史人文震撼一日！"),
      ]
    ),
    day(
      "民丹百年人文奇观：500罗汉石雕巨阵→百年榕树缠绕奇庙→登苏丹古岛鹏延加→水六奎笼海鲜盛宴！",
      "民丹岛",
      "id-bintan-lagoi-trikora",
      85,
      45,
      "95%只呆在拉古洼酒店游泳池的游客根本想象不到民丹首府「丹戎槟榔(Tanjung Pinang)」藏着如此震撼的历史秘境！上午震撼直击露天山坡矗立的500尊真人大小神态各异石雕罗汉奇阵，再探300年古榕巨根吞噬包裹的仙山老庙；下午花5块钱坐本地木船登昔日廖内马来苏丹王朝圣岛「鹏延加岛」，晚上在水六海上奎笼实现贡贡螺与黑椒蟹自由！",
      "丹戎槟榔曾是百年华商帆船与廖内苏丹交汇的南洋古港，全天人文浓度极高、零商业团喧嚣，物价亲民到不可思议！",
      "续住丹戎槟榔精品酒店（或返回特里科拉海滨木屋迎接明日浮潜日！）。",
      [
        blk("08:00–08:45", "meal", "丹戎槟榔夏威夷老茶室：古早炭烤咖椰面包、鱼丸粿条汤与冰炼乳咖", "Kedai Kopi Hawaii Tanjung Pinang", 0.9185, 104.4512, 22, "炭烤面包+鱼丸粿条+冰咖啡约4.8万IDR", "与一口地道潮州话的本地华人老伯同桌喝早茶，感受活生生的南洋下南洋岁月切片！", "随后用Grab或包车15分钟前往令人惊叹的500罗汉寺！"),
        blk("09:00–10:30", "attraction", "震撼步入东南亚兵马俑级奇观：「500罗汉寺(Vihara Ksitigarbha Bodhisattva)」", "Vihara Ksitigarbha Bodhisattva (500 Lohan Temple)", 0.9152, 104.5138, 15, "外籍门票约3万IDR", "推开高大灰石古门刹那全场屏息——一座气势恢宏的露天山坡阶梯广场上，整齐矗立着整整500尊由福建惠安石匠耗十余年精雕而成的真人大小花岗岩罗汉像！每一尊面容、眉眼、衣褶、法器乃至喜怒哀乐皆独一无二、无一雷同，站在石阵之间仿若穿越千年古刹传奇！", "上午阳光柔和斜照石雕立体感极强，记得穿着端庄过膝以示礼敬。"),
        blk("10:45–12:15", "attraction", "探访新加朗(Senggarang)三百年华人老渔村与「百年巨榕完全吞噬包裹的奇幻古庙」", "Senggarang Banyan Tree Temple (Vihara Dharma Sasana)", 0.9412, 104.4488, 12, "自由随喜乐捐，木船/车行15分钟可达", "走进丹戎槟榔北岸百余年历史的木桩水上华人老渔村新加朗！亲眼目睹一棵树龄逾两百年的巨型榕树千百条粗壮气根如巨网般将18世纪潮汕妈祖与玄天上帝古庙的青砖屋顶、门柱紧紧缠绕融为一体，宛如缩小版柬埔寨塔布笼寺，苍老神秘至极！", "走在咯吱作响的百年盐木高脚村道上，仿佛时间退回了两百年前的南洋渔港！"),
        blk("12:30–13:30", "meal", "丹戎槟榔滨海传统老字号马来炒米暹与冰镇青柠甘蔗水午餐", "Tanjung Pinang Harbour Local Kitchen", 0.9242, 104.4425, 28, "炒米暹+沙爹鸡肉+冰甘蔗水约6万IDR", "回到丹戎槟榔老城海滨码头旁歇脚午饭，步行2分钟即至登「鹏延加古岛」的传统木船渡口！", "顺手买瓶冰水备好防晒帽。"),
        tblk(
          "13:45–16:15",
          "乘5分钟本地传统木船登昔日廖内苏丹圣岛「鹏延加岛(Penyengat Island)」探蛋清大清真寺",
          "Tanjung Pinang Jetty → Pulau Penyengat Royal Heritage Island",
          0.9288,
          104.4215,
          35,
          "传统木船往返仅约2万IDR（约10元）+ 岛上机动三轮环岛导览约6万IDR",
          "花5块钱跟当地居民挤一艘色彩缤纷的顶棚木舟10分钟滑过碧海，登上18世纪廖内-柔佛马来苏丹王朝皇室圣岛「鹏延加岛」！瞻仰1832年相传以数万枚鸡蛋清混合石灰黏合砌成、通体明黄翠绿耀眼的宏伟「苏丹大清真寺(Masjid Raya Sultan Riau)」，再乘岛上三轮逛昔日王宫红砖废墟与古炮台，现代标准马来语与印尼语正诞生于这座传奇小岛！",
          "入清真寺请遵循免费借用长袍礼仪，岛上居民温和斯文毫无过度商业化！",
          tg(
            "当地客运顶棚木舟 (Pompong)",
            "丹戎槟榔鹏延加专码头 – 鹏延加圣岛 往返航线",
            "码头现场交船夫现金约10,000 IDR/单程，无需预约",
            "06:00–18:00每10–15分钟人满发船，航程10分钟",
            "10,000 IDR（单程约5元）",
            10,
            "丹戎槟榔Pelabuhan Penyengat传统木船专码头（距市区主渡口步行5分钟）",
            "岛面积仅约2平方公里，花30元人民币坐岛上电动三轮车1.5小时就能优雅听完所有王室故事！",
            "返岸后休息片刻，准备迎接全民丹岛最豪横的一顿平价海上奎笼海鲜盛宴！",
            "https://www.google.com/maps/search/?api=1&query=Penyengat+Island+Bintan"
          )
        ),
        blk("16:45–17:45", "walk", "丹戎槟榔海滨广场(Tepi Laut)看海港夕阳与百年老城骑楼漫步", "Tepi Laut Waterfront Tanjung Pinang", 0.9205, 104.4422, 0, "免费海滨日落漫步", "迎着海峡夕阳在丹戎槟榔干净开阔的海滨公园吹风散步，看渡轮与彩色渔船来往于鹏延加古岛之间，烟火气息温柔动人。", "打车10分钟直奔全民丹老饕一致推崇的水六海上奎笼海鲜酒楼！"),
        blk("18:15–20:15", "meal", "水六海上奎笼海鲜盛宴：白灼国宝贡贡海螺、金丝麦片大虎虾与黑胡椒蟹！", "Sei Enam Seafood Restaurant Tanjung Pinang", 0.9098, 104.4622, 92, "白灼贡贡螺+麦片大虎虾+炒空心菜+鲜椰青人均约19.5万IDR", "面朝碧海灯光大快朵颐廖内群岛独一无二的脆弹白灼贡贡海螺(Gong Gong)配酸甜辣蒜汁、金黄酥香麦片大虎虾与鲜活蟹，不到百元吃出新加坡300元的顶级满足感！", "今晚提前打包轻便浮潜泳衣，明天畅游民丹东岸洁白无人浮潜秘境岛！"),
      ]
    ),
    day(
      "民丹蔚蓝慢海岛日：出海无人「白沙岛(White Sands)」珊瑚浮潜（或水晶湖水上漫游）与海滩SPA",
      "民丹岛",
      "id-bintan-lagoi-trikora",
      155,
      85,
      "来到印尼海岛当然要留一整天彻底泡在清凉碧海与慢度假里！4–10月风平浪静季乘15分钟快艇从特里科拉东岸跃登无人梦幻细滩「白沙岛(Pulau Beralas Pasir / White Sands Island)」浅海浮潜追小丑鱼、看海龟保育沙坑；如遇12–1月东北季风浪大，则丝滑切换为拉古洼亚洲最大6.3公顷人造海水水晶湖(Treasure Bay)划桨板戏水！",
      "下午不安排任何奔波赶场，在海风摇曳的印尼传统海滨SPA馆花百元享受90分钟巴厘/爪哇芳香精油全身按摩，彻底释放11天积累的全部疲惫！",
      "最后一晚宿民丹岛，准备明早从丹戎乌班码头乘45分钟跨海快船西抵廖内另一大美食天堂——巴淡岛！",
      [
        blk("08:15–09:00", "meal", "海风露台热带水果印尼早餐与备好泳衣防晒", "Bintan Morning Tropical Breakfast", 1.0785, 104.6458, 26, "酒店含早或海滨煎蛋炒面咖啡约5.5万IDR", "在温柔海浪声中慢悠悠吃完早餐，穿上长袖水母防晒服与速干沙滩裤，带上浮潜装备与防水手机袋出发！", "4–10月前往特里科拉东岸码头；12–1月冬季大浪则改赴北部拉古洼避风水晶湖Treasure Bay！"),
        tblk(
          "09:30–12:15",
          "乘快艇15分钟登民丹东岸秘境「白沙岛(White Sands Island)」浅礁浮潜与追彩鱼",
          "Trikora Pier → White Sands Island (Pulau Beralas Pasir) Snorkeling",
          1.1195,
          104.6968,
          195,
          "白沙岛往返快艇+登岛生态费+浮潜装备+岛上简餐合计约42万IDR（约195元）",
          "从特里科拉东岸码头仅劈浪15分钟便踏上一座周长不到一公里、洁白细沙360度环绕翡翠玻璃海的微型梦幻孤岛！沿着浅海清澈珊瑚礁轻松浮潜偶遇小丑鱼、蓝色海星与成群热带彩鱼！",
          "【11–1月季风贴心预案】：冬季东岸浪大不宜出海时，同预算前往拉古洼「Treasure Bay 宝藏湾水晶人工海水湖」玩透明皮划艇、水上滑梯与阳光沙滩同样100%尽兴零扫兴！",
          tg(
            "民丹东岸岛际快艇 / 宝藏湾入园",
            "特里科拉码头 – 白沙岛(White Sands Island) 往返跳岛半日线",
            "提前1天透过入住酒店或白沙岛官网/Klook预约含快艇+浮潜+海岛午饭套票",
            "每日09:30/10:00开船，14:00返航，单程快艇仅15分钟",
            "约420,000 IDR/人（全包套票）",
            195,
            "民丹东岸特里科拉White Sands专用快艇码头",
            "船程极短不晕船、沙质如面粉般细腻，且远比巴厘岛蓝梦岛清静十倍！",
            "请使用海洋友好型防晒霜，严禁捡拾贝壳珊瑚或惊扰孵化海龟蛋。",
            "https://www.google.com/maps/search/?api=1&query=White+Sands+Island+Bintan"
          )
        ),
        blk("12:15–14:00", "meal", "白沙岛椰荫海滨简餐、参观海龟孵化保育沙池与细白吊床放空", "White Sands Island Seaside Lunch & Turtle Sanctuary", 1.1202, 104.6974, 0, "岛上简餐含于套票", "浮潜上岸后在海风椰荫凉棚内享用印尼风味烧烤海鲜盒饭与清凉饮品，参观岛上温暖的海龟卵自然保育孵化池，在洁白吊床上听浪发呆至14:00乘快艇返航特里科拉！", "阳光正艳的午间正好在洁白凉棚吹着海风彻底放松。"),
        blk("14:30–16:15", "free", "90分钟正宗印尼传统爪哇/巴厘草本精油全身舒缓SPA", "Bintan Traditional Javanese Spa & Massage", 0.9162, 104.4552, 95, "90分钟芳香精油全身推拿约20万IDR（不到百元！）", "浮潜归来冲净海盐后钻进香气淡雅的本地高分印尼SPA馆！技师娴熟运用温热鸡蛋花/香茅精油深层推拿肩颈腰背，配一杯温热印尼传统姜汁红糖茶(Wedang Jahe)，价格不及新加坡三分之一！", "瞬间满血重启，整个人如脱胎换骨般轻盈！"),
        blk("16:45–18:00", "walk", "特里科拉海滩或丹戎槟榔西海堤岸赏民丹岛最后一场温柔夕阳", "Bintan Island Farewell Beach Sunset", 0.9212, 104.4418, 12, "沙滩鲜椰青约2.5万IDR", "捧着一颗冰镇清甜大椰青赤脚踏着温柔浪花，目送橙红斜阳沉入廖内海湾，细数民丹四天从萤火虫星海、蓝湖沙丘到500罗汉与白沙浮潜的缤纷魔力！", "顺手向酒店敲定明早赴「丹戎乌班(Tanjung Uban)」或丹戎槟榔码头乘跨岛快船去巴淡岛的送船车！"),
        blk("18:30–20:15", "meal", "民丹告别海鲜大餐：二刷水六海上奎笼或特里科拉炭烤红鲷鱼与炒空心菜", "Sei Enam / Trikora Seaside Farewell Dinner", 0.9098, 104.4622, 85, "烤红鲷+白灼贡贡螺+炒空心菜+鲜果汁约18万IDR", "临别前再痛快大吃一顿民丹岛最鲜甜的白灼贡贡海螺与炭烤海鱼，花光多余小额零钞留足去巴淡船票现金！", "回房收拾海岛行囊准备明早45分钟丝滑跨海至巴淡岛！"),
        blk("20:30–21:30", "free", "整理防晒泳衣与核对明日民丹→巴淡快船班次", "Evening Prep Bintan Island", 0.9162, 104.4552, 0, "核验证件与次日快船", "提示：从丹戎槟榔斯里民丹普拉港(Sri Bintan Pura)有高频冷气快船每30–45分钟直航巴淡蓬古码头(Telaga Punggur，航程约60分钟，仅约7万IDR≈33元！)，丝毫不需转折去北部！", "早睡休整。"),
      ]
    ),
    day(
      "快船西跃印尼巴淡岛：跨海六岛巴雷朗大桥→正宗百元印尼推拿→A2夜市与威威活海鲜盛宴！",
      "巴淡岛",
      "id-batam-nagoya-nongsa",
      115,
      15,
      "一早从民丹岛乘1小时平价高速快船轻盈跨海西抵廖内群岛最具活力的海港美食大岛——「巴淡岛(Batam Island)」！午后打卡宛如旧金山金门大桥般连接六座翠绿海岛的地标「巴雷朗斜拉大桥(Barelang Bridge)」与越南难民纪念营历史遗址，晚上冲进名古屋A2星光食阁与威威海滨活海鲜酒楼痛快吃到爽！",
      "巴淡岛全域**Grab与Gojek极其发达且便宜到惊人**（起步价不到10元人民币！），彻底告别交通焦虑！且巴淡岛免税经济特区地位让这里的美食、按摩与印尼千层糕价格低到令人尖叫！",
      "入住巴淡岛名古屋先锋设计酒店(ARTOTEL)或港湾码头旁酒店，吃喝按摩与后日返新加坡全线零折腾！",
      [
        blk("07:45–08:30", "meal", "民丹最后一口古早炭烤咖椰面包与咖啡→打车赴斯里民丹普拉渡轮港", "Sri Bintan Pura Port Morning Departure", 0.9308, 104.4402, 22, "早点+前往港口短驳约4.8万IDR", "退房告别民丹岛，提前30分钟抵达市中心斯里民丹普拉港(Sri Bintan Pura)国内码头窗口购买巴淡快船票（属印尼国内航线无需过国际海关，5分钟秒登船！）。", "带好护照备查即可，上船前买瓶冰镇印尼绿茶Teh Botol。"),
        tblk(
          "09:00–10:10",
          "乘Baruna / Oceanna高速空调快船1小时由民丹岛直抵巴淡蓬古码头(Telaga Punggur)",
          "Ferry Sri Bintan Pura (Bintan) → Telaga Punggur (Batam)",
          1.0378,
          104.1322,
          38,
          "印尼国内段高速快船票仅约75,000 IDR（约35元人民币！）+ 港务税1万IDR",
          "高速快船平稳穿行廖内海峡翠绿散落小岛群，仅1小时即抵达巴淡岛东岸蓬古客运港！完全无需办理出入境手续，提着包走出来立刻用手机Grab 30分钟(约40元)直驱名古屋核心区酒店！",
          "若前晚住在民丹北部拉古洼，亦可从丹戎乌班(Tanjung Uban)乘45分钟快艇抵同一巴淡蓬古码头，同样每小时滚动发船！",
          tg(
            "印尼廖内省际高速客轮",
            "Oceanna / Baruna / Marina 民丹(丹戎槟榔/丹戎乌班) → 巴淡(Telaga Punggur)",
            "码头官方窗口现场购票（每30–45分钟一班，无需提前多日抢票）",
            "07:30–17:30高频发船，航程约45–60分钟",
            "75,000–85,000 IDR",
            38,
            "丹戎槟榔斯里民丹普拉港(Pelabuhan Sri Bintan Pura)国内快船厅",
            "冷气充足船身平稳，记得留一件薄外套防客舱冷风。",
            "下船步行走出蓬古码头外大路用Grab/Gojek叫车直抵酒店明码无坑！",
            "https://www.google.com/maps/search/?api=1&query=Telaga+Punggur+Ferry+Terminal+Batam"
          )
        ),
        blk("10:45–11:30", "checkin", "巴淡名古屋/港湾设计酒店入住与换轻装出门", "ARTOTEL / Zest Harbour Bay Batam", 1.1398, 104.0068, 0, "入住感受满城平价美食与Grab自由", "入住现代清爽的巴淡设计酒店放下行李，马上用Grab开启「南下巴雷朗跨海六桥全景」半日轻游！", "巴淡与新加坡同处西侧仅隔20公里海面，空气充满惬意海港气息。"),
        blk("11:45–12:45", "meal", "巴淡中心品尝廖内非遗名吃「半湿金枪鱼淡美兰炒面(Mie Tarempa)」与脆炸鱼包", "Mie Tarempa Batam Centre", 1.1325, 104.0398, 28, "半湿海鲜金枪鱼炒面+鱼肉包Luti Gendang+拉茶约6万IDR", "巴淡岛绝对不容错过的第一灵魂名面！微辣鲜甜的半湿金枪鱼炒蛋面配现炸外酥内松鱼肉面包角，花28元吃得大呼过瘾！", "随后乘Grab/半日包车一路南行40分钟奔赴巴淡第一地标大桥！"),
        blk("13:15–15:45", "attraction", "打卡壮丽「巴雷朗跨海斜拉大桥(Barelang Bridge)」六岛海景与加朗岛历史人文园", "Barelang Bridge (Tengku Fisabilillah) & Galang Island Heritage", 0.9815, 104.0418, 48, "大桥免费，Grab/包车往返均摊约10万IDR", "站立于1998年落成、宛如金门大桥般凌空跨越碧绿海峡与星罗棋布海岛的巴淡岛第一地标「巴雷朗一号斜拉大桥」！买一根炭烤甜辣印尼玉米吹海风赏千帆海湾；兴致足可继续过桥探访加朗岛(Galang)1979–1996年曾收容逾二十万人的联合国难民历史纪念园，满林苍木静静诉说一段深沉东南亚现代史！", "大桥观景台拍海天钢索剪影极具磅礴大片感！"),
        blk("16:15–17:45", "free", "返名古屋体验巴淡岛名扬新加坡的「90分钟印尼皇家草本精油推拿」", "Nagoya Batam Authentic Balinese/Javanese Spa", 1.1412, 104.0095, 95, "90分钟全身草本精油推拿约20万IDR", "巴淡岛最让新加坡人周末疯狂跨海的秘诀之一：极其专业规范却只要人民币百元上下的高端SPA馆(如Martha Tilaar / Tempat Senang / Isabella Spa)！彻底推开肩背疲惫，舒服到差点睡着！", "做完SPA容光焕发直奔海滨迎接巴淡岛海鲜落日大餐！"),
        blk("18:30–20:45", "meal", "港湾威威活海鲜酒楼赏对岸狮城天际线夜景：金沙咸蛋黄鱿鱼 + 白灼贡贡螺！（或A2夜市脆鸭狂欢）", "Wey Wey Live Seafood Harbour Bay & A2 Food Court", 1.1538, 103.9972, 92, "咸蛋黄酥鱿鱼+贡贡螺+炒花甲+椰子布丁人均约19.5万IDR", "在巴淡港湾临海露台遥望一海之隔的新加坡摩天灯火，大口炫沙沙浓香的金沙咸蛋黄鲜鱿鱼与鲜甜贡贡海螺，晚上顺步逛逛烟火升腾的A2星光食阁喝杯鳄梨巧克力冰沙，痛快绝顶！", "切记今晚或明早：**登录MyICA提前填好后天重返新加坡的第2份全新免费SGAC电子入境卡**！"),
      ]
    ),
    day(
      "巴淡岛悠闲收官日：百年大伯公庙与弥勒佛院→农萨椰风海岸发呆→名古屋扫印尼千层糕手信",
      "巴淡岛",
      "id-batam-nagoya-nongsa",
      65,
      10,
      "在印尼海岛的最后完整一日彻底放慢节奏！上午探访巴淡规模宏伟的「天恩弥勒佛院(Maha Vihara Duta Maitreya)」与百年老埠大伯公庙，午后赴清幽的「农萨北岸(Nongsa Beach)」隔着新加坡海峡静望对岸樟宜起降的航班与湛蓝浪花，傍晚逛名古屋商圈把正宗纯蛋黄烤制的「印尼手工千层糕(Kue Lapis Legit)」与印尼虾片打包入箱！",
      "再次重点提醒：今天务必完成**第2次新加坡SGAC免费电子入境卡填报**，并在batamfast.com或sindoferry.com.sg订妥明早从「港湾码头(Harbour Bay) → 新加坡港湾中心(HarbourFront)」55分钟快船票！",
      "最后一晚宿巴淡名古屋/港湾码头酒店，晚餐在A2星光美食广场大啖巴东脆鸭饭与炭烤沙爹！",
      [
        blk("08:30–09:20", "meal", "巴淡老街古早南洋早茶与打包现烘咖啡", "Batam Nagoya Morning Kopitiam", 1.1425, 104.0102, 22, "炭烤咖椰面包+半熟蛋+印尼拉茶约4.8万IDR", "睡到自然醒舒舒服服享用南洋早茶，不赶任何早车早船！", "用Grab 15分钟前往东南亚最大弥勒佛道场。"),
        blk("09:45–11:15", "attraction", "参观东南亚最大弥勒道场「天恩弥勒佛院」与百年名古屋大伯公古庙(Tua Pek Kong)", "Maha Vihara Duta Maitreya & Vihara Budhi Bhakti Batam", 1.1242, 104.0418, 0, "全部免费参观（院内清净素食坊亦可平价尝鲜）", "步入气派宽敞、笑脸盈盈的巨型弥勒佛像云集的天恩弥勒佛院，感受浓厚华人文化在印尼廖内群岛的生机传承；返名古屋老区顺访香火袅绕的百年大伯公古庙，读懂海岛开埠岁月。", "佛院内自设极其洁净平价的印尼素食自选餐厅与烘焙坊，十几块钱吃得清雅舒心。"),
        blk("11:30–12:45", "meal", "巴淡名古屋A2美食广场或正宗巴东手抓饭(Nasi Padang Sederhana)体验满桌小碟盛宴", "Restoran Sederhana Nasi Padang / A2 Batam", 1.1432, 104.0108, 45, "仁当牛肉+香脆巴东烤鸡+绿椒酱茄子约9.5万IDR", "体验印尼最具仪式感的「巴东饭(Nasi Padang)」——服务员单臂叠起十几碟炖牛肉仁当(Rendang)、烤鸡、咖喱鱼头与脆牛肺瞬间铺满整桌，吃哪碟算哪碟绝不浪费，味道香辣浓郁下饭无敌！", "配一杯冰爽酸甜青柠水(Es Jeruk)解腻满分！"),
        blk("13:45–16:15", "attraction", "赴巴淡东北隅清幽「农萨海岸(Nongsa Beach)」隔海望新加坡天际线与椰林咖啡放空", "Nongsa Beach & Coastal Boardwalk Batam", 1.1965, 104.0882, 45, "Grab往返均摊约7万IDR + 海滨咖啡椰饮约3万IDR", "打Grab 25分钟前往远离闹市的东北角农萨海岸！海风清新、白滩幽静，找一家面向海峡的椰林露天咖啡座躺进懒人沙发，肉眼清晰望见海峡对岸新加坡樟宜机场一架架银翼缓缓起降的奇妙跨国视角，彻底放空思绪！", "顺手在手机上5分钟填好**明天二次入境新加坡的全新免费SGAC电子入境卡**并保存回执截图！"),
        blk("16:45–18:30", "walk", "巴淡名古屋山购物中心(Nagoya Hill)与百年老铺一站扫齐「印尼纯蛋黄千层糕(Kue Lapis)」", "Nagoya Hill Shopping Mall & Batam Layer Cake Bakery", 1.1422, 104.0112, 0, "按需选购印尼国民手信（明码实价刷卡/现钞皆可）", "走进巴淡最受欢迎的「Lamoist / Kek Pisang Villa / Diana Layer Cake」老牌烘焙铺免费试吃香气扑鼻的纯黄油千层糕(Kue Lapis Legit，原味、西梅与班兰口味！)与巴淡标志性香蕉夹心蛋糕，超市顺手买几袋印尼手工鲜虾片(Kerupuk)与猫头鹰/白咖啡，价格不到新加坡一半！", "千层糕紧实耐存放且免冷藏数日，极其适合打包托运回国送长辈亲友！"),
        blk("18:45–20:30", "meal", "印尼双岛告别晚宴：A2星光食阁脆皮香料炸鸭饭、巴东炭烤鸡与鳄梨巧克力冰大满贯", "A2 Food Court Nagoya Batam", 1.1432, 104.0108, 52, "脆皮炸鸭饭+10串沙爹+鳄梨巧克力冰约11万IDR", "在吉他轻唱与烟火香气中挥别快乐实惠的印尼民丹+巴淡双岛！把剩余印尼盾现金花光留几张精致纸币纪念。", "检查护照、明日巴淡→新加坡快船电子票与**第2份全新SGAC电子入境卡确认码**！"),
        blk("20:45–21:30", "free", "整理千层糕手信与确认明日1小时跨国时差（新加坡快1小时！）", "Final Check Batam Island", 1.1398, 104.0068, 0, "核验时差与次日港湾发船点", "切记明早按**巴淡当地时间**提前60分钟抵达港湾码头(Harbour Bay)，登船55分钟抵达新加坡后记得把手表拨快1小时回东八区！", "安心好眠！"),
      ]
    ),
    day(
      "快船重返狮城（第2次SGAC丝滑通关）：乌节路现代建筑美学→新加坡河与滨海湾压轴告别夜",
      "新加坡",
      "sg-chinatown-civic",
      195,
      0,
      "清晨从巴淡港湾码头乘55分钟舒适快船轻盈跨回新加坡港湾中心(HarbourFront)！凭提前填好的**第2份SGAC电子入境卡**15秒刷自助闸机丝滑二次入境狮城！下午逛爆美设计地标乌节图书馆(library@orchard)与南洋文创旗舰Design Orchard，傍晚在鱼尾狮公园与金沙水幕灯光秀前向璀璨狮城温柔道别！",
      "特意提前一天返抵新加坡住最后一晚，绝不冒险在飞回武汉当天坐跨国渡轮（彻底杜绝任何海况微调风险！），且轻松取回牛车水寄存的大行李箱从容装箱！",
      "最后一晚宿牛车水精品酒店，晚餐在纽顿熟食中心（《摘金奇缘》同款）或老巴刹畅快返场！",
      [
        blk("07:45–08:30", "meal", "巴淡最后一口印尼热咖啡与退房赴港湾渡轮码头(Harbour Bay)", "Harbour Bay Ferry Terminal Batam", 1.1528, 103.9985, 22, "早点+前往港湾码头Grab约4.5万IDR", "提前60分钟抵达现代敞亮的港湾客运码头(Harbour Bay)，凭护照与船票换登船牌、缴纳少量印尼离境港务税并丝滑办理印尼边检出境！", "确认所有液体手信密封打包妥当。"),
        tblk(
          "09:30–11:25",
          "乘Horizon Fast Ferry / Sindo快船55分钟重返新加坡港湾中心（因时差快1小时抵新为11:25！）",
          "Ferry Harbour Bay (Batam) → HarbourFront Centre (Singapore)",
          1.2642,
          103.8205,
          185,
          "单程高速快船含税约S$34–38（约185元）",
          "55分钟劈浪横跨世界最繁忙航道新加坡海峡，眼看新加坡圣淘沙缆车与标志性现代天际线越来越近，稳稳靠泊直连怡丰城与紫线地铁的「新加坡港湾中心(HarbourFront)」！",
          "**通关高光**：凭提前填妥的第2份全新SGAC电子入境卡，持中国护照走Autogate自动闸机15秒无障碍二次免签入境新加坡！把手表调快1小时回到东八区(UTC+8)！",
          tg(
            "新印跨海高速客轮",
            "Horizon Fast Ferry / BatamFast 巴淡港湾(Harbour Bay) → 新加坡港湾中心(HarbourFront)",
            "提前2–3天于horizonfastferry.com或sindoferry.com.sg官网实名购电子票",
            "巴淡时间07:15、08:30、09:30、10:30等高频发船，航程仅50–55分钟",
            "S$35（单程含港务税）",
            185,
            "巴淡岛港湾渡轮码头(Harbour Bay Ferry Terminal) 国际出发大厅",
            "【必看提醒】必须在登船前完成第2次免费SGAC新加坡电子入境卡在线填报！",
            "下船出关直通紫线地铁HarbourFront站，仅2站地铁5分钟即回牛车水取大行李！",
            "https://www.horizonfastferry.com.sg/"
          )
        ),
        blk("11:45–12:30", "checkin", "紫线地铁2站返牛车水取回寄存大行李办理最后一晚入住", "Chinatown Boutique Hotel Singapore", 1.2862, 103.8482, 10, "MRT 2站约S$1.2，取回大箱零负担", "把从印尼买回来的巴淡手工千层糕、白咖啡与前期狮城小物汇合整箱，换上亮眼摩登穿搭开启狮城最后半日设计购物游！", "一切从容稳妥无半点赶机焦虑！"),
        blk("12:45–13:45", "meal", "厦门街熟食中心(Amoy Street)压轴午餐：汉记米其林鱼片汤或超好面", "Amoy Street Food Centre", 1.2793, 103.8468, 42, "米其林必比登鱼片米粉汤/超好面+凉茶约S$7.8", "利用13:00后上班族退场间隙打卡狮城CBD最卷小贩中心！喝一口鲜甜清润的厚切潮州鲜鱼片汤，瞬间重温狮城美食极致水准！", "随后乘红线地铁抵索美塞站(Somerset)漫游乌节路当代美学。"),
        blk("14:15–16:45", "walk", "乌节路建筑与本土独立设计巡礼：波浪书架乌节图书馆、Design Orchard与ION观景台", "Orchard Road: library@orchard, Design Orchard & ION Sky", 1.3008, 103.8392, 0, "全线免费参观体验，独立设计师手信按需采买", "先打卡位于Orchard Gateway三四层、以惊艳纯白波浪弧形书架风靡全球的设计艺术公共图书馆(如遇商场翻新维护可转至国家图书馆大厦空中观景花园！)，再逛汇聚百余个新加坡本土新锐潮牌、狮城香氛与南洋茶礼的「Design Orchard」选物空间与露天梯田屋顶！", "顺手在ION地下层买几盒新加坡国民老字号「美珍香肉干(切记肉制品严禁带回中国海关！仅限狮城当场炫完！)」与可合规带回国的TWG茶礼或亚坤咖椰酱罐！"),
        blk("17:30–19:30", "attraction", "鱼尾狮公园黄昏黄金时刻→滨海艺术中心(大榴莲)→金沙Spectra免费水幕光影秀！", "Merlion Park, Esplanade & Marina Bay Sands Spectra Show", 1.2868, 103.8545, 0, "鱼尾狮与20:00水幕光影秀全免费", "把最经典的狮城明信片留作盛大压轴！沿新加坡河畔漫步至鱼尾狮喷水广场，与对岸金碧辉煌的滨海湾金沙酒店、莲花形艺术科学博物馆(ArtScience Museum)定格漫天晚霞倒影，再沿螺旋桥看一场20:00点亮夜空的免费音乐喷泉水幕光影秀！", "满城流光溢彩映照海湾，为15天跨国双境奇旅奏响华丽乐章！"),
        blk("20:15–21:45", "meal", "纽顿熟食中心（《摘金奇缘》同款）：兴记米其林脆蚝煎与参巴炭烤魔鬼鱼告别宵夜！", "Newton Food Centre", 1.3119, 103.8395, 78, "兴记蚝煎+炭烤参巴魔鬼鱼+烤鸡翅+甘蔗水均摊约S$14.5", "红线地铁轻松抵达纽顿熟食中心，在大排档烟火中用《摘金奇缘》同款酥脆蚝煎与滚烫烤魔鬼鱼为狮城之夜干杯！回房把行李称重打包、确保零违禁肉类水果入境中国海关！", "明天特意预留2.5小时提前抵达樟宜机场——把「全球最好逛机场」当成最后一个重量级免费景点痛快玩够！"),
      ]
    ),
    day(
      "狮城与跨海双境15日圆满收官：樟宜机场斑兰绿蛋糕扫货→二刷星耀空中步道→直飞平安归汉",
      "新加坡",
      "sg-chinatown-civic",
      25,
      0,
      "最后一天把世界上最好逛的「新加坡樟宜国际机场」玩到极致！清晨最后吃一次国民咖椰吐司与南洋咖啡，乘绿线MRT轻松提早3.5小时抵樟宜办理自助值机托运，冲向国民老字号Bengawan Solo扫齐新鲜现烤「斑兰绿戚风蛋糕」与咸蛋黄鱼皮，再在蝴蝶园、向日葵露台与星耀瀑布前从容候机，4小时50分直飞平安归抵武汉！",
      "提示：新加坡出境实行全自动无感刷护照秒通关，且安检设在每个「登机口内」(并非过关处！)，因此候机区内逛店买水丝毫不赶，但务必于起飞前45分钟抵达登机口过最终随身安检！",
      "行程圆满结束，顺利飞抵武汉天河国际机场(WUH)。",
      [
        blk("08:00–08:45", "meal", "牛车水告别早茶：亚坤炭烤咖椰吐司与最后一杯Kopi C Siew Dai", "Ya Kun / Chinatown Morning Farewell", 1.2832, 103.8482, 34, "咖椰吐司套餐约S$6.3", "用酥脆掉渣的炭烤牛油咖椰吐司与微甜丝滑的南洋热咖啡，温柔道别这座充满绿意、烟火与秩序的神奇赤道城邦！", "顺路把剩余零散新币小钞留到樟宜机场买斑兰绿蛋糕花光！"),
        blk("09:00–09:45", "checkin", "牛车水精品酒店退房核验行李与违禁品自查", "Chinatown Hotel Checkout", 1.2862, 103.8482, 0, "重要海关提示：严禁携带肉干、肉松蛋卷、新鲜水果入境中国！", "复核所有伴手礼：亚坤瓶装咖椰酱与新加坡辣蟹酱须放入托运箱；巴淡纯蛋黄千层糕、斑兰绿蛋糕、TWG茶叶与咸蛋鱼皮均可合规携带回国！", "步行至牛车水/欧南园地铁站搭绿线向东直奔樟宜机场。"),
        tblk(
          "09:50–10:40",
          "乘绿线MRT地铁45分钟直抵樟宜国际机场(T1/T2/T3)提前办理早值机",
          "MRT East-West Line: Outram Park → Tanah Merah → Changi Airport",
          1.3644,
          103.9915,
          13,
          "MRT单程约S$2.2（直接刷非接卡进出闸）",
          "避开早高峰舒舒服服一路向东，仅45分钟平稳抵达樟宜机场地下站！若乘酷航/南航支持星耀樟宜1楼提前值机(Early Check-in)或直接于对应航站楼办妥行李托运，立刻彻底解放双手！",
          "（注：酷航多用T1、南航多用T1/T3，出行前务必核实航司App准确航站楼！）",
          tg(
            "新加坡地铁 (MRT)",
            "东西绿线 市区 → 丹那美拉换乘 → 樟宜机场站(CG2)",
            "直接刷Visa/Mastercard实体卡或Apple Pay嘀卡进出闸",
            "每5–7分钟一班，车程约45分钟",
            "S$2.20",
            13,
            "牛车水(蓝线换绿线)或欧南园绿线站往Pasir Ris方向，丹那美拉同台换Changi Airport支线",
            "若行李超重沉重或3–4人同行，直接Grab送机仅约S$25–30(约150元/车，30分钟直达航站楼门前！)。",
            "保留好护照原件以备机场自助免税退税(eTRS)与自助出境！",
            "https://www.changiairport.com/"
          )
        ),
        blk("10:50–12:15", "walk", "樟宜机场终极扫货：国民老字号「Bengawan Solo斑兰绿蛋糕」、咸蛋鱼皮与T3蝴蝶园漫游", "Bengawan Solo Changi Airport & T3 Butterfly Garden", 1.3568, 103.9868, 0, "斑兰戚风绿蛋糕约S$20/整只，机场花园全免费", "绝不可空手离开樟宜！在航站楼内Bengawan Solo专柜买上一只软绵清香如云朵般的招牌「绿色斑兰戚风蛋糕(Pandan Chiffon Cake)」手提上机（堪称回国第一抢手零嘴！），并花15分钟免费漫步T3航站楼两层楼高的热带「蝴蝶园」看上千只彩蝶飞舞、T1「仙人掌露天花园」与T2「梦幻向日葵天台」！", "记住过境消费单张小票满S$100且具GST标可在出境前自助机刷护照办约7–8%消费税退税！"),
        blk("12:25–13:20", "meal", "樟宜机场24小时复古南洋食阁最后炫一碗地道肉脞面或海南鸡饭", "Changi Airport Airside / Basement Hawker Food Court", 1.3602, 103.9897, 45, "机场平价南洋粉面套餐约S$8.5", "樟宜机场不仅世界第一好玩，连B2层与禁区食阁都与市区同价亲民！临登机前趁热再来一碗鲜美鱼圆面或鸡饭，把最后几枚新币硬币花得干干净净！", "起飞前50分钟悠然前往登机口！"),
        blk("13:30–14:10", "free", "通过樟宜登机口专属安检，给手机充饱电候机回望双境旅程", "Changi Airport Boarding Gate Security", 1.3612, 103.9905, 0, "过口内安检后有免费冷热直饮水机", "樟宜独有的登机口内最终安检极速高效，过检后即可免费接满温水准备登机！翻看相册里星耀瀑布、娘惹彩屋、拉扎鲁斯玻璃海、乌敏野趣与民丹蓝湖萤火虫的绚丽回忆！", "确认登机口广播准时登机。"),
        tblk(
          "14:45–19:45",
          "新加坡樟宜(SIN)直飞4小时50分平安归抵武汉天河国际机场(WUH)",
          "Flight Singapore Changi (SIN) → Wuhan Tianhe (WUH)",
          30.7838,
          114.2081,
          0,
          "含于往返直飞大交通机票",
          "5小时直飞平稳跨越浩瀚南海北归，手提盒里还散发着新鲜斑兰戚风蛋糕的香兰清甜，傍晚舒舒服服降落武汉天河国际机场，搭地铁2号线畅快回家！",
          "完美结束集结花园城市建筑美学、赤道外岛秘境与印尼双岛慢度假的15日跨海传奇！",
          tg(
            "国际直飞航班",
            "南航(CZ) / 酷航(TR) 新加坡樟宜(SIN) → 武汉天河(WUH)",
            "提前24小时航司App线上值机，酷航留意随身行李总重限10kg含手提袋！",
            "直飞航程约4小时50分钟",
            "含于往返直飞大交通机票",
            0,
            "新加坡樟宜国际机场对应航站楼登机口",
            "机舱冷气偏足，穿上随身薄外套安睡小憩即抵大武汉！",
            "欢迎平安归家，快把新鲜斑兰绿蛋糕切开与家人共享吧！",
            "https://www.flyscoot.com/"
          )
        ),
      ]
    ),
  ],
  costSummary: {
    wuhanRoundTripRmb: 1680,
    visaRmb: 230,
    simRmb: 58,
    contingencyPerDayRmb: 110,
    note: "巧用「新加坡高分精品胶囊+35元米其林小贩中心+免门票绿道外岛」叠加「印尼民丹/巴淡超低消费海岛」组合拳！15日人均总控费约8,200–10,400元（含武汉直飞新加坡往返、印尼50万盾e-VOA落地签、新印往返跨海快船与民丹→巴淡快船、南部群岛与乌敏岛渡船、滨海湾双冷室、民丹红树林萤火虫+白沙岛浮潜、两次百元印尼精油SPA、高口碑住宿与全程爆表狮城+海鲜奎笼美食）；若升级新加坡全程独立标间酒店则需再增约2,800–3,800元/人；7日纯新加坡深度段控费约4,800–6,000元！",
  },
};
