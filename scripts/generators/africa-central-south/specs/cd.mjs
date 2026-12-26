import { dep, sim, season, hotel, zone, rest, tg, blk, day, toMap } from "../helpers.mjs";

export const cdSpec = {
  slug: "cd-kinshasa-virunga-nyiragongo-reference",
  collection: "global_flagship",
  countryIso2: "CD",
  countryNameZh: "刚果民主共和国",
  regionLabel: "刚果（金）刚果河奔流·维龙加熔岩湖与倭黑猩猩文化志（高安全风险预警）",
  title: "刚果（金）15日刚果河文化生态志与安全替代线：金沙萨洛拉亚倭黑猩猩→基桑图宗戈瀑布→马塔迪大峡谷→东部世界遗产档案与卢旺达安全替代",
  segmentLabel: "7日金沙萨(严安保)-洛拉亚全球唯一倭黑猩猩-宗戈瀑布-马塔迪精华 / 15日含东部维龙加/卡胡兹生态档案与卢旺达/乌干达安全替代实操线",
  intro: "【极高安全风险前置预警】中国外交部对刚果（金）东部北基伍、南基伍、伊图里等省（含戈马、维龙加国家公园、尼拉贡戈火山与卡胡兹-比埃加）长期维持极高武装冲突安全预警，严禁普通游客擅闯东部战乱带！本指南严格区分“西部可核实文化生态线（金沙萨洛拉亚全球唯一倭黑猩猩保护区+宗戈瀑布+基桑图+马塔迪）”与“东部世界遗产档案+卢旺达安全替代闭环”！",
  details: "刚果民主共和国（简称刚果金）拥有全人类最震撼的生态奇观——全球唯一野生倭黑猩猩（Bonobo）、世界最沸腾活火山熔岩湖尼拉贡戈、非洲最古老的维龙加国家公园与雄浑奔腾的刚果河！**但安全永远高于一切**：核心7日聚焦安全形势相对可控（仍须严格遵循专车点对点、绝不夜行、严控摄影）的西部刚果河下游走廊：全球唯一孤儿倭黑猩猩保护圣地“洛拉亚倭黑猩猩园（Lola ya Bonobo）”、奔腾的利文斯通瀑布急流、百年基桑图热带植物园、65米彩虹宗戈瀑布与马塔迪宏伟大峡谷；延长8日客观忠实梳理东部维龙加熔岩湖与卡胡兹-比埃加东部低地大猩猩生态档案，并在**实操行程中无缝转场零冲突、极度安全的邻国卢旺达基加利与火山国家公园**，既不拿生命冒险，又圆满圆梦大裂谷火山与山地大猩猩！",
  score: {
    overall: 7.4,
    scenery: 9.5,
    culture: 8.6,
    value: 6.5,
    food: 8.0,
    transitEase: 4.5,
  },
  archetype: "人文与体验兼备",
  isSelfDriveRecommended: false,
  peakMonths: [6, 7, 8, 9],
  lowMonths: [3, 4, 10, 11],
  currency: { code: "CDF", symbol: "FC", rmbRate: 0.0025 },
  heroPhotos: [
    { title: "金沙萨洛拉亚全球唯一倭黑猩猩保护区", searchQuery: "Lola ya Bonobo Sanctuary Kinshasa DRC bonobo" },
    { title: "刚果中央省65米宗戈飞瀑雨林峡谷与彩虹", searchQuery: "Chutes de Zongo Waterfall Kongo Central DRC" },
    { title: "东部维龙加生态档案：尼拉贡戈活火山炽热熔岩湖(高危区严禁擅入)", searchQuery: "Mount Nyiragongo lava lake Virunga DRC" },
    { title: "安全替代实操线：卢旺达维龙加火山山脉与云雾大猩猩森林", searchQuery: "Volcanoes National Park Rwanda misty mountains" },
  ],
  wuhanDeparture: {
    intro: "武汉无直飞，最免签稳妥的是经亚的斯亚贝巴（ADD）转埃塞俄比亚航空或经伊斯坦布尔（IST）/迪拜转机飞抵金沙萨恩吉利国际机场（FIH），延长段安全替代线则可直接买【金沙萨FIH进、卢旺达基加利KGL出】开口票！",
    details: "埃塞航空同时直飞金沙萨（FIH）与卢旺达基加利（KGL），买FIH进、KGL出单向开口票（两城之间更有卢旺达航空RwandAir或埃航便捷衔接！）完美支持“西部刚果金文化生态 + 卢旺达安全替代圆梦维龙加火山链”的最科学、最安全动线，淡季往返约6,800-9,800元。",
    options: [
      dep(
        "埃塞航空亚的斯亚贝巴单向开口（金沙萨进、基加利出安全闭环首选）",
        "武汉 WUH → 广州 CAN / 成都 TFU → 亚的斯亚贝巴 ADD → 金沙萨 FIH（回程经安全替代线基加利 KGL 出）",
        "埃塞俄比亚航空（ET）联程",
        "总耗时约19-25小时（含中转3-6小时）",
        7200,
        "中转亚的斯亚贝巴免过境签，FIH进KGL出天然规避刚果金东部冲突高危区，直接从安全平稳的卢旺达归国！"
      ),
      dep(
        "土耳其航空经伊斯坦布尔联程线",
        "武汉 WUH → 广州/上海/北京 → 伊斯坦布尔 IST → 金沙萨 FIH（或基加利 KGL 出）",
        "土耳其航空（TK）联程",
        "总耗时约19-26小时",
        7800,
        "伊斯坦布尔免过境签且同时覆盖金沙萨与基加利双口岸，开口出票极便捷。"
      ),
      dep(
        "迪拜/内罗毕联程衔接线",
        "武汉 WUH → 广州/上海 → 迪拜 DXB / 内罗毕 NBO → 金沙萨 FIH",
        "阿联酋航空+肯尼亚航空 / 卢旺达航空联程",
        "总耗时约20-26小时",
        7600,
        "注意金沙萨机场落地必须提前安排极度可靠的酒店举牌专车接机，绝不独闯混乱拉客区！"
      ),
    ],
  },
  foreignerRestrictions: {
    intro: "【最高等级严肃安全预警】出发前务必逐字查阅中国外交部“领事直通车”对刚果（金）最新风险通告：**严禁任何普通游客前往北基伍、南基伍、伊图里、上韦莱、坦噶尼喀及马涅马等东部冲突高危省份（含戈马、布卡武、维龙加国家公园、尼拉贡戈火山与卡胡兹-比埃加公园——当地长期存在M23等武装交火、绑架及园区旅游关停风险！）**。入境西部金沙萨须提前办妥签证、**强制查验国际黄热病疫苗证书（小黄本）**并雇佣正规持证安保向导专车！",
    details: "刚果（金）西部金沙萨及刚果中央省（基桑图、宗戈瀑布、马塔迪）虽不在东部战火区，但金沙萨作为人口近两千万的超大型城市存在严重拥堵、街头抢夺（称Kuluna帮派）与执法人员繁杂盘查——**绝对不要单独自由行逛贫民区或夜间外出！** 必须选择贡贝区（Gombe，使馆与联合国机构密集区）高安保酒店/修道院客栈，全程使用酒店认证司机点对点往返！官方语言为法语与林加拉语，必备 **Google Translate 法语离线包**。",
    visaPolicy: "中国普通护照赴刚果（金）无免签或常规落地签（e-Visa系统实操变动大且偶发口岸不认，务必行前核实刚果（金）驻华使馆最新规程并优先**提前申办贴纸签证或官方认可电子签证授权**！）：常规需有效期6个月以上护照、照片、在职/资金证明、往返机票、**由刚果（金）正规机构/酒店出具并经刚果移民局DGM核准的官方邀请函（Prise en Charge）**以及**国际黄热病疫苗证书原件**！另提醒：延长段安全替代进入卢旺达基加利，中国护照可享便捷**30天落地签/电子签（50美元）**丝滑入境！",
    drivingLicensePolicy: "绝对禁止外国游客在刚果（金）自行驾车（`isSelfDriveRecommended: false`）：金沙萨交通极度混沌、无红绿灯路况频发且路警交警索贿盘查极度频繁。全程必须委托贡贝区正规酒店或国际机构合作的持证包车司机与双语向导陪同出行！",
    paymentAndCash: "刚果（金）实行**美元（USD）+ 刚果法郎（CDF）双币并行体系**！酒店、门票、正规包车与中高档餐厅全部直接收**2013年后全新大头版美元现钞（极其挑剔！哪怕一毫米撕口、印章、墨点或旧版美元都会被直接拒收！）**；街头小食、瓶装水与零钱找零则用刚果法郎（1 USD ≈ 2,850 CDF）。贡贝区Rawbank、Equity BCDC、Trust Merchant Bank ATM支持Visa取美元或刚果法郎，但切勿过度依赖ATM，务必携带足额全新无折痕美元新钞（含大量$5/$10/$20小额钞）！",
    localAppBarriers: "金沙萨无可靠Uber！绝对不可在街头随便拦破旧黄色黑车（存在抢劫风险！），市内一切位移仅通过**酒店合作固定司机、正规车队或本地合规预约平台 Yango / Wewa 贡贝白昼专车**；离境机场恩吉利（FIH）距市中心贡贝区25公里，遇高峰期可能堵车2-3小时，去机场必须提前4.5小时从贡贝出发！离线地图用 **Maps.me / Organic Maps**。",
    permitsAndSafetyTips: [
      "【最高安全红线·绝对禁入东部战乱带】北基伍省（戈马、维龙加国家公园、尼拉贡戈火山熔岩湖）与南基伍省（布卡武、卡胡兹-比埃加公园）近年来武装冲突激烈、多国及中国外交部发布红色高危提醒！本方案严正声明：绝不将旅客引入战乱区，延长段仅以地理生态档案介绍上述世界遗产，实操路线则飞往零冲突、非洲最安全洁净的邻国**卢旺达基加利与火山国家公园**安全欣赏同一条维龙加火山山脉与山地大猩猩！",
      "【金沙萨贡贝区铁律与防抢】仅住使馆与联合国总部所在的贡贝区（Gombe）；绝不夜间步行外出、手机相机不拿在路边低头刷屏防摩托飞车抢夺、坐车永远锁死中控门摇严车窗！",
      "【严苛拍照禁令与机场秩序】刚果（金）严禁拍摄任何机场区域、警察、士兵、总统府、港口、跨河渡口与政府机构，否则极易遭没收设备或勒索罚金！抵离恩吉利机场（FIH）提前预约酒店专人入内接应VIP/协助搬运，避免在混乱通道陷入纠缠。",
      "【黄热病小黄本与重度防疟】强制查验打满10天的国际黄热病疫苗证书（缺本拒入）；全境属恶性疟疾高危区，务必遵医嘱规律服抗疟药、挂严蚊帐并喷足30%+DEET驱蚊液；严禁喝自来水与路边加冰饮品！",
      "【离境税（Go-Pass）提前备现金】乘机离开刚果（金）国际机场（FIH）常规须在航站楼专门窗口现场缴纳约**55美元现金（或部分航司已含入机票税费，务必出发前核对机票明细！）**的机场基建离境费Go-Pass，务必单独预留一张全新50美元+5美元现金备查！",
    ],
  },
  simOptions: [
    sim(
      "金沙萨贡贝区官方旗舰营业厅（全境覆盖最稳龙头）",
      "Vodacom RDC",
      72,
      "30天 / 10GB-15GB 4G高速流量 + M-Pesa 本地通话",
      30,
      2,
      true,
      "刚果（金）网络覆盖最广、信号最稳的第一通信巨头，金沙萨、基桑图、宗戈瀑布与马塔迪均稳健通网！",
      "建议出关由接机专车安全送抵贡贝区后，直接去6月30日大道（Boulevard du 30 Juin）明亮安全的Vodacom旗舰营业厅持护照拍照实名开卡（约$10即72元买10GB+流量包），比混乱机场门口安全舒心十倍！",
      "https://www.vodacom.cd/"
    ),
    sim(
      "并列法语区高速巨头备选（城区4G速度快）",
      "Orange RDC",
      68,
      "30天 / 12GB 4G数据套餐",
      30,
      2,
      true,
      "橙色Orange在金沙萨贡贝区、刚果中央省与主要枢纽网速极佳，Orange Money在当地极普及。",
      "在贡贝区官方门店内持护照原件实名激活；结伴出行建议一人Vodacom、一人Orange双网护航！",
      "https://www.orange.cd/"
    ),
    sim(
      "泛非主流通信商经济大流量卡",
      "Airtel RDC / Africell RDC",
      58,
      "30天 / 12GB-15GB 预付流量包",
      30,
      3,
      true,
      "Airtel覆盖范围广、Africell在金沙萨城区以超低流量单价深受当地青年欢迎。",
      "须持护照实名登记；Africell适合仅在金沙萨城内使用，出城赴马塔迪与宗戈优选Vodacom或Airtel。",
      "https://www.airtel.cd/"
    ),
    sim(
      "国际数字eSIM与卢旺达跨境漫游衔接（强烈推荐落地第一秒用！）",
      "Airalo / Nomad 刚果（金）eSIM（+ 延长段卢旺达MTN卡/东非eSIM）",
      185,
      "15天 / 3GB-5GB 漫游流量（接Vodacom/Orange网络）",
      15,
      1,
      false,
      "在恩吉利机场（FIH）刚落地最需要第一时间精准联系接机司机的时刻，免排队即刻有网是最高性价比的安全保险！",
      "强烈建议国内买好小额刚果金eSIM确保落地无缝接机，进贡贝后再补办Vodacom本地大流量卡；后半程飞卢旺达基加利机场可直接买MTN Rwanda仅35元超大流量卡！",
      "https://www.airalo.com/democratic-republic-of-the-congo-esim"
    ),
  ],
  seasons: {
    bestSeason: "6-9月（南半球干凉季：金沙萨清凉少雨24-28°C、道路干硬、卢旺达火山链清晰无雾！）",
    intro: "金沙萨与刚果中央省位于南半球低纬，**6-9月大旱季**奇迹般凉爽干爽（几乎滴雨不落、白昼25-28°C舒适无闷热），此时往返洛拉亚倭黑猩猩森林、宗戈瀑布与马塔迪泥路畅通无阻；且延长段安全替代国**卢旺达恰逢同一时期6-9月全年最佳登山追大猩猩大旱季**，完美无缝共振！",
    spring: season(
      "（9月下旬-11月小雨季）阵雨回归草木葱翠，宗戈瀑布水量大增、但郊区土路渐湿。",
      "金沙萨白天仍多晴朗间短骤雨，刚果河水位渐涨，赴宗戈瀑布最后红土支道务必确认四驱车况。",
      "23-31°C",
      "中（常规商务与保育客）",
      "中等平稳（0.95x-1.08x）",
      "奔腾绿谷宗戈大瀑布、基桑图百年植物园繁花、卢旺达苍翠千丘。"
    ),
    summer: season(
      "（12-2月小旱季窗口）温暖多晴、1-2月雨水暂歇，圣诞新年金沙萨音乐氛围极炽热！",
      "金沙萨作为非洲流行音乐之都，年末满城欢腾的刚果伦巴与恩多姆博洛（Ndombolo）乐声不断；同时卢旺达迎12-2月第二旱季，极适合双线联动。",
      "24-32°C",
      "中高（年末探亲与音乐季）",
      "偏高（1.08x-1.20x）",
      "小旱季晴朗看倭黑猩猩、金沙萨年末音乐盛景、卢旺达第二旱季穿林。"
    ),
    autumn: season(
      "（3-5月大雨季）金沙萨常遇强热带暴雨与街道积水，不推荐长途泥路行军。",
      "强降雨叠加排水压力易致金沙萨与马塔迪道路大拥堵，疟蚊高度活跃，若此时出行务必精简车程并留出超长机场提前量。",
      "24-32°C（湿热）",
      "低（雨季淡季）",
      "全年较低（0.82x-0.92x）",
      "万马奔腾的丰水期利文斯通瀑布、葱翠如绿宝石的刚果盆地林海。"
    ),
    winter: season(
      "（6-8月大旱季巅峰）全线最佳黄金窗口！金沙萨凉爽少蚊、卢旺达火山云开见日！",
      "受大西洋寒流影响，金沙萨6-8月竟完全不闷热（早晚19-21°C、白昼26°C微风），几乎滴雨不落，宗戈瀑布、洛拉亚倭黑猩猩与卢旺达安全替代火山线体验双双封神！",
      "19-27°C（干爽舒适）",
      "高（最佳生态考察窗）",
      "高位旺季（1.12x-1.26x）",
      "零闷热畅游金沙萨与马塔迪、干硬林道探倭黑猩猩、卢旺达火山国家公园清晰绝景！"
    ),
  },
  stayZones: toMap([
    zone(
      "cd-kinshasa-gombe",
      "金沙萨·贡贝安全区",
      "Kinshasa (Gombe)",
      "使馆与联合国总部严密安保绿区（Commune de la Gombe）",
      "两千万人口巨城金沙萨唯一推荐外国自由行旅客入住的绝对核心安全区！24小时武装安保院落、步行/短车程即抵刚果国家博物馆、艺术院与靠谱高分餐馆。",
      "金沙萨高星五星酒店普遍昂贵，但贡贝区深藏着几家口碑爆棚、被全球记者与联合国驻员奉为瑰宝的天主教修道院旅舍（Centre d'Accueil Protestant / Procure Sainte-Anne）与平价安全精品酒店（195-298元），既安全无忧又把宿费稳控在300元内！",
      [
        hotel("cd-h-kin-1", "金沙萨普尔曼大酒店(贡贝顶级安保地标)", "Pullman Kinshasa Grand Hôtel", "独立双人间", 1680, 2580, 4.4, 2480, -4.3045, 15.2865, "坐落贡贝使馆区核心的百年传奇顶级安保大酒店，配泳池、医疗服务与各国使团会议中心。", "极高安保等级的顶级商务备选。", { fallback: true, fallbackNote: "金沙萨顶级国际五星酒店远高于300元档，列为最高安保奢享备选；贡贝区修道院客舍与精品旅舍同样严密安全且仅两百余元！" }),
        hotel("cd-h-kin-2", "圣安妮天主教修道院贡贝安全客舍", "Procure Sainte-Anne / Centre Béthanie Gombe", "独立双人间", 195, 290, 4.6, 480, -4.3025, 15.3085, "国际学者、记者与背包客在金沙萨口耳相传的第一安全平价避风港！坐落严密围墙门禁的贡贝区大绿荫院落，房间洁净安静配空调不断电！", "24小时保安值守，员工极其友善靠谱，可协助对接前往洛拉亚倭黑猩猩与宗戈瀑布的持证向导专车！"),
        hotel("cd-h-kin-3", "新教宣教中心贡贝绿荫旅舍", "Centre d'Accueil Protestant (CAP) Gombe", "独立双人间", 215, 298, 4.5, 520, -4.3065, 15.3025, "位于6月30日大道旁核心使馆绿区的百年传奇安全大院！绿树成荫、洁净卫生且自带实惠简餐食堂，深受非政府组织与资深非洲旅人信赖。", "距刚果国家博物馆与刚果河观景餐馆仅10分钟安全车程。"),
        hotel("cd-h-kin-4", "贡贝莱昂花园精品经济酒店", "Hôtel Léon / Hôtel Selton Budget Wing Gombe", "独立双人间", 265, 390, 4.3, 610, -4.3015, 15.2995, "贡贝核心商业街24小时门禁现代平价酒店，热水空调稳定、靠近银行ATM与Vodacom官方旗舰厅。", "方便办理当地流量卡与预约正规接送机专车。"),
        hotel("cd-h-kin-5", "金沙萨艺术交响区静谧客栈", "Maison d'Hôtes Gombe / Kintambo Edge", "特色民宿", 235, 345, 4.5, 290, -4.3125, 15.2765, "紧靠刚果河高坡艺术院落（Symphonie des Arts）的私密门禁花园客栈，推窗见满院三角梅与宁静树影。", "极适合钟爱刚果当代雕塑与音乐的文艺深度行者。"),
      ]
    ),
    zone(
      "cd-kisantu-zongo-matadi",
      "基桑图·宗戈瀑布与马塔迪",
      "Kisantu / Zongo / Matadi (Kongo Central)",
      "刚果中央省百年热带植物园、65米宗戈飞瀑雨林与刚果河大峡谷海港（Kongo Central）",
      "逃离金沙萨两千万人口喧嚣仅2.5小时车程！住进绿树流泉的百年基桑图修道院花园、听65米宗戈瀑布轰鸣入眠，并一路南探雄伟刚果河穿过群山奔海的峡谷港城马塔迪！",
      "刚果中央省（Kongo Central）是全刚果（金）治安最平稳、公路条件最优良（N1全柏油！）的西部绿廊，生态客舍与教堂花园旅馆消费亲民（155-295元）且风景惊艳！",
      [
        hotel("cd-h-kc-1", "宗戈瀑布塞尔瓦蒂卡生态峡谷酒店", "Seli Safari Lodge (Chutes de Zongo)", "独立双人间", 680, 1080, 4.6, 860, -4.7785, 14.9065, "直面65米雷鸣宗戈大瀑布原始雨林深谷的顶级树荫木屋度假村，配无边悬崖泳池与彩虹观瀑平台！", "金沙萨驻外人士周末逃离都市的第一圣地。", { fallback: true, fallbackNote: "宗戈瀑布正对面顶配生态度假木屋高于300元档，列为周末升级备选；瀑布门外与基桑图有众多超高性价比花园客舍。" }),
        hotel("cd-h-kc-2", "基桑图百年植物园耶稣会花园客舍", "Maison d'Hôtes Jardin Botanique / Cathédrale de Kisantu", "特色民宿", 155, 265, 4.6, 340, -5.1285, 15.0685, "紧邻1900年创立的非洲传奇“基桑图百年热带植物园”与1926年宏伟红砖大教堂！院内百年芒果树遮天、宁静神圣宛如世外修院！", "清晨步行5分钟独享无游人的植物园百亩棕榈巨树与兰花谷，性价比天花板！"),
        hotel("cd-h-kc-3", "宗戈河谷雨林平价木屋与营地", "Campement des Chutes de Zongo (Budget Bungalows)", "特色民宿", 195, 298, 4.5, 290, -4.7825, 14.9095, "紧贴英基西河清凉碧水与宗戈大瀑布步径起点的质朴热带木屋，伴着隆隆水声与漫天萤火虫安眠！", "省去高昂度假村溢价即可全天畅走瀑布上下谷底双视角与原始雨林栈道！"),
        hotel("cd-h-kc-4", "马塔迪刚果河大峡谷观桥酒店", "Hôtel Métropole / Ledya Budget Matadi", "独立双人间", 235, 355, 4.3, 520, -5.8185, 13.4625, "建于陡峭马塔迪花岗岩山坡上、俯瞰宏伟马塔迪悬索大桥（1983年跨刚果河钢铁巨龙！）与远洋货轮进港的百年历史老旅馆！", "交通极便利，感受刚果河穿越最后一道狂暴峡谷冲向大西洋的磅礴气势！"),
        hotel("cd-h-kc-5", "姆班扎恩古古山谷避暑石屋客栈", "Hôtel Cosmo / Auberge de Mbanza-Ngungu", "独立双人间", 175, 280, 4.4, 280, -5.2585, 14.8585, "坐落海拔750米清凉铁路古镇姆班扎恩古古的整洁平价石砌客栈，距神秘的盲鱼钟乳石洞（Grottes de Mbanza-Ngungu）仅15分钟车程！", "气候清爽无酷暑，极适合串联基桑图与马塔迪的中途休整！"),
      ]
    ),
    zone(
      "cd-rwanda-kigali-volcanoes",
      "安全替代实操线：卢旺达基加利与维龙加火山链",
      "Kigali / Musanze (Safe Alternative to Eastern DRC)",
      "零战乱安全圆梦维龙加火山山脉与山地大猩猩（Kigali / Musanze / Lake Kivu）",
      "【高安全责任替代枢纽】鉴于刚果（金）东部戈马、维龙加与卡胡兹-比埃加正处极高武装冲突预警区，延长段第10-14天实操线由金沙萨直飞仅2.5小时无缝切入非洲治安与洁净度第一的邻国卢旺达！在同属一条地质脉络的卢旺达侧维龙加火山国家公园（穆桑泽）与基伍湖畔零风险圆梦火山云海、金丝猴与大猩猩！",
      "基加利与穆桑泽被公认为整个非洲最整洁、治安最好、对中国护照实施便捷落地签的黄金旅行地！高分花园旅舍与基伍湖畔木屋仅需145-295元，彻底兼顾安全与顶级东非大裂谷史诗体验！",
      [
        hotel("cd-h-rw-1", "穆桑泽维龙加火山景观生态木屋", "Five Volcanoes Boutique / Mountain Gorilla View (Budget Ref)", "独立双人间", 780, 1280, 4.7, 740, -1.4945, 29.6085, "正对巍峨维龙加五座四千米死火山群（萨比尼奥、卡里辛比、比索凯）脚下的花园石屋，清晨推窗直望云雾火山峰！", "火山国家公园追金丝猴与山地大猩猩顶级基地。", { fallback: true, fallbackNote: "火山国家公园门前精品生态木屋高于300元档，列为升级备选；穆桑泽镇与基加利有大量高分两百元花园客栈！" }),
        hotel("cd-h-rw-2", "基加利发现者高分花园青旅与民宿", "Discover Rwanda Youth Hostel / Yambi Guesthouse Kigali", "特色民宿", 155, 280, 4.7, 940, -1.9685, 30.0885, "基加利安全绿丘上口碑封神的精品社区客栈！洁净如瑞士山屋、宽阔阳台俯瞰“千丘之国”万家灯火，含现煮卢旺达顶级单品咖啡早餐！", "距基加利机场仅15分钟，员工热情帮忙预约穆桑泽火山巴士与金丝猴许可！"),
        hotel("cd-h-rw-3", "穆桑泽火山红土花园背包客栈", "Amahoro Guest House / Red Rocks Rwanda Musanze", "高分青旅床位", 125, 255, 4.7, 1180, -1.4985, 29.6345, "维龙加火山山脉脚下最受环球背包客热捧的文化生态营地！花百余元即可仰望与刚果（金）共享的壮丽维龙加火山峰链、体验社区香蕉酿酒与传统鼓舞！", "距离火山国家公园总部基尼吉（Kinigi）仅15分钟车程，性价比爆棚！"),
        hotel("cd-h-rw-4", "基伍湖吉塞尼（鲁巴武）热带湖滨客栈", "Discover Rwanda Gisenyi / Inzu Lodge Lake Kivu", "特色民宿", 185, 298, 4.7, 860, -1.7065, 29.2615, "直接俯瞰绝美基伍大湖（Lake Kivu）的生态露台木屋！隔湖清清楚楚遥望正北方不远处云雾缭绕、夜间偶映红光的刚果（金）尼拉贡戈活火山锥——在100%安全的卢旺达岸边零风险凝望地球最狂暴熔岩火山！", "傍晚坐在湖畔品卢旺达咖啡看湖面渔舟唱晚，无比安全治愈！"),
        hotel("cd-h-rw-5", "基加利奇米胡拉树荫精品客栈", "Quiet Haven Hotel / Mamba Club Kigali", "独立双人间", 235, 345, 4.6, 620, -1.9545, 30.0845, "坐落基加利最繁华安全使馆餐饮街区Kimihurura的清爽独立双人间，步行遍尝卢旺达烤鱼、精品烘焙与当代艺术馆！", "适合最后两晚优雅休整并轻松直抵基加利机场飞返武汉！"),
      ]
    ),
  ]),
  restaurants: toMap([
    // Kinshasa Gombe & Congo River (10)
    rest("cd-r-kin-1", "Chez Flore / Limoncello 贡贝树荫经典法非烤肉馆", "Chez Flore Gombe Kinshasa", "金沙萨·贡贝安全区", ["lunch", "dinner"], "贡贝安全区老牌刚果国菜与烧烤", 4.5, 1340, -4.3035, 15.2985, "金沙萨使馆绿区最受驻外人士与旅人信赖的安全口碑老馆！招牌刚果国菜棕榈酱炖鸡（Poulet Moambe）、芭蕉叶焖刚果河鲜鱼（Liboke ya Mbisi）与鲜嫩炭烤山羊排（Ntaba）卫生又惊艳！", "24小时安保停妥专车，人均65-90元安心吃透刚果（金）灵魂国菜！", "Trusted Gombe classic—rich palm-nut poulet moambe, fragrant banana-leaf liboke fish, and crisp cold Primus.", [["刚果（金）第一国菜棕榈酱炖鸡(Moambe)", "Poulet à la Moambe & Fufu", "1份", 76], ["芭蕉叶炭火焖刚果河鲜鱼(Liboke)", "Liboke ya Mbisi (Capitaine)", "1大包", 78], ["炭烤林加拉嫩山羊排(Ntaba)配甜芭蕉", "Ntaba Grillé & Makemba", "1份", 68], ["金沙萨国民普里姆斯冰啤", "Primus / Tembo Dark Beer", "1大瓶", 16]]),
    rest("cd-r-kin-2", "Nganda Malebo 刚果河畔贡贝观河伦巴烤鱼亭", "Nganda du Fleuve Gombe Kinshasa", "金沙萨·贡贝安全区", ["lunch", "dinner"], "刚果河岸安全露天烟火Nganda", 4.5, 980, -4.2965, 15.2885, "在林加拉语中，“Nganda”是金沙萨最灵魂的河风露天烤鱼大排档！选在严密安保的贡贝河畔庭院大啖现烤整条刚果河鲜鱼、花生木薯叶Pondu与冰镇黑啤Tembo，耳畔飘满世界非遗刚果伦巴！", "隔江望见对岸灯光柔和的布拉柴维尔，安全且风情万种！", "Safe, breezy Gombe riverbank nganda—chargrilled Congo River fish, peanut pondu greens, and classic rumba tunes.", [["刚果河现烤整条石首鱼(Mbisi ya Kotumba)", "Capitaine du Congo Braisé", "1条", 72], ["刚果国民花生木薯叶炖菜(Pondu)", "Pondu / Saka-Saka au Poisson Fumé", "1份", 38], ["金黄油炸甜芭蕉配辣洋葱(Makemba)", "Makemba Frits & Pili-Pili", "1份", 18], ["刚果国民大象黑啤(Tembo)", "Tembo Dark Beer 650ml", "1大瓶", 18]]),
    rest("cd-r-kin-3", "Éric Kayser / Pain Victoire 贡贝6月30日大道法式早午餐", "Boulangerie Patisserie Gombe (Blvd du 30 Juin)", "金沙萨·贡贝安全区", ["breakfast", "lunch"], "贡贝安全主街法式可颂三明治", 4.6, 1520, -4.3025, 15.3015, "金沙萨使馆大道上洁净明亮、空调强劲的顶级法式烘焙坊！现烤牛油可颂、金枪鱼牛油果法棍与刚果基伍单品手冲咖啡（全非洲顶尖咖啡产区！）瞬间驱散大城喧嚣！", "出发去洛拉亚倭黑猩猩园或基桑图前买妥路餐法棍最安全省心。", "Spotless Boulevard du 30 Juin bakery serving flaky croissants, crisp salads, and rich Congolese Kivu espresso.", [["现烤酥脆法式黄油可颂与巧克力卷", "Croissant & Pain au Chocolat", "2个", 24], ["炭烤鸡肉牛油果法式长棍", "Baguette Poulet Avocat", "1份", 46], ["法式蘑菇培根现烤咸派", "Quiche aux Champignons", "1块", 38], ["刚果东部基伍高地单品热拿铁", "Kivu Single-Origin Latte", "1杯", 22]]),
    rest("cd-r-kin-4", "Symphonie des Arts Café 金沙萨艺术交响雕塑花园茶座", "Café Symphonie des Arts Kinshasa", "金沙萨·贡贝安全区", ["breakfast", "lunch"], "刚果当代艺术雕塑庭院轻食", 4.7, 680, -4.3125, 15.2765, "藏在金沙萨最负盛名、绿荫掩映的当代非洲雕塑画廊院落里！一边欣赏满园震撼的刚果当代铜雕油画，一边享清爽烤鸡卷饼、芒果冰沙与精品咖啡，静谧得像另一个星球！", "白昼参观画廊免费，治安极佳，是金沙萨最宝藏的文艺歇脚点！", "Tranquil oasis inside Kinshasa's premier contemporary art gallery—fresh smoothies, wraps, and inspiring local art.", [["艺廊现烤香草鸡肉卷饼", "Wrap Poulet aux Herbes", "1份", 54], ["牛油果鲜虾热带沙拉", "Salade Avocat Crevettes", "1份", 64], ["手工热带芒果百香果奶昔", "Smoothie Mangue Passion", "1杯", 24], ["手工现烤焦糖香蕉蛋糕", "Gâteau Banane Maison", "1块", 24]]),
    rest("cd-r-kin-5", "Procure Sainte-Anne Garden Table 贡贝修道院树荫实惠食堂", "Table d'Hôtes Procure Sainte-Anne Gombe", "金沙萨·贡贝安全区", ["breakfast", "lunch", "dinner"], "修道院安全大院干净家常法非餐", 4.6, 420, -4.3025, 15.3085, "金沙萨物价极高，但贡贝修道院客舍内附设的简朴洁净餐厅每顿热菜仅40-60元！严苛把关食材饮水卫生，红酒炖牛肉、鲜煎河鱼配清炒时蔬极度令人安心！", "对于担心肠胃安全与夜间出行的旅人，住客舍吃院内热饭简直安全感爆棚！", "Spotless, budget-saving home-cooked meals inside the secure Gombe guesthouse compound—hygienic and comforting.", [["修道院红酒慢炖嫩牛肉配米饭", "Boeuf Braisé Maison & Riz", "1份", 58], ["清蒸蒜香刚果鲜鱼配土豆", "Poisson Vapeur aux Herbes", "1份", 56], ["清晨现烤法棍果酱双蛋早饭", "Petit-Déjeuner Complet", "1份", 38], ["煮沸过滤热红茶或柠檬茶", "Thé Chaud Citron", "1杯", 12]]),
    rest("cd-r-kin-6", "Lola ya Bonobo Forest Café 倭黑猩猩保护区湖畔轻食亭", "Lola ya Bonobo Sanctuary Café (Petites Chutes de la Lukaya)", "金沙萨·贡贝安全区", ["breakfast", "lunch"], "全球唯一倭黑猩猩森林树荫简餐", 4.7, 790, -4.4815, 15.2745, "就建在洛拉亚倭黑猩猩保护区葱翠的卢卡亚河畔与小瀑布旁！看完智商极高、充满温情的和平使者倭黑猩猩，在清凉大树下吃炭烤鸡肉串、热炸芭蕉与冰果汁，每一分利润都资助倭黑猩猩口粮！", "顺道听保育员畅聊倭黑猩猩母系和平社会的神奇科学故事。", "Shady lakeside café right inside the world's only bonobo sanctuary—grilled brochettes and cold drinks supporting conservation.", [["卢卡亚瀑布炭烤香草鸡肉串", "Brochettes de Poulet Lukaya", "1份", 54], ["现炸金黄刚果甜芭蕉配烤鱼块", "Makemba & Poisson Frit", "1份", 58], ["现煎芝士蔬菜热三明治", "Sandwich Omelette Fromage", "1份", 38], ["冰镇百香果热带果汁", "Jus de Passion Glacé", "1杯", 16]]),
    rest("cd-r-kin-7", "Chez Bibiche Gombe 金沙萨国民炭烤山羊与辣酱老铺", "Chez Bibiche / Maquis Gombe Kinshasa", "金沙萨·贡贝安全区", ["lunch", "dinner"], "高人气炭烤山羊排与刚果烤鸡", 4.5, 860, -4.3085, 15.2945, "金沙萨老饕心中第一炭烤山羊排（Ntaba）与烤鸡去处！带皮嫩山羊块在木炭上烤至焦脆弹牙、撒上刚果秘制辣椒洋葱碎，配软糯芭蕉叶蒸木薯条Chikwangue越嚼越香！", "白昼或由专车接送晚间前往，感受两千万人口非洲巨都炽热美食心跳！", "Kinshasa's beloved spot for smoky charcoal goat (ntaba) piled with spicy onions and warm chikwangue.", [["炭火秘制焦香烤山羊排(Ntaba)", "Ntaba Spécial Kinshasa", "1份", 64], ["明火半只香辣刚果烤鸡", "Demi-Poulet Mayo / Braisé", "半只", 58], ["芭蕉叶蒸传统木薯条(Chikwangue)", "Chikwangue Frais", "2条", 14], ["国民斯柯尔冰镇拉格", "Skol Beer 650ml", "1大瓶", 16]]),
    rest("cd-r-kin-8", "Le Cercle Gourmand 贡贝外交官绿茵午间法餐小馆", "Le Cercle / Chez Gaby Gombe", "金沙萨·贡贝安全区", ["lunch", "dinner"], "贡贝安全院落精致法式简餐", 4.5, 740, -4.3042, 15.2925, "隐藏在贡贝使馆高墙静街里的典雅法式庭院，午间套餐主打蒜蓉烤大虾沙拉、黑椒牛排与手工焦糖布丁，单点人均80-95元享绝对安全舒适环境！", "非常适合刚从基桑图长途返回金沙萨时痛快回血一顿。", "Refined, secure Gombe courtyard serving crisp salads, tender pepper steaks, and classic crème caramel.", [["法式黑椒炭烤嫩牛排配薯条", "Entrecôte au Poivre Vert", "1份", 86], ["大蒜香草煎刚果河鲜鱼柳", "Filet de Capitaine Meunière", "1份", 80], ["经典焦糖布丁配咖啡", "Crème Caramel Maison", "1份", 28], ["冰镇鲜榨柠檬薄荷饮", "Citronnade Menthe Fraîche", "1杯", 18]]),
    rest("cd-r-kin-9", "Poulet Mayo Kinshasa 金沙萨街头传奇蛋黄酱烤鸡名店", "Poulet Mayo Gombe / Kintambo", "金沙萨·贡贝安全区", ["lunch", "dinner"], "金沙萨独创国民必吃“蛋黄酱炭烤鸡”", 4.6, 1120, -4.3095, 15.2825, "全刚果（金）最具代表性的现代街头爆款发明——**Poulet Mayo（先木炭明火烤香嫩鸡，再拌入特调蒜香美乃滋、红洋葱与青椒包进锡纸或蕉叶二次炭烤出浓郁爆汁奶香！）**", "听起来猎奇、吃一口直接封神！不到60元半只配炸甜芭蕉，来金沙萨不吃Poulet Mayo等于白来！", "Kinshasa's iconic culinary invention: charcoal-grilled chicken braised in savoury spiced mayo, onions, and peppers!", [["金沙萨传奇炭火蛋黄酱焖烤鸡(Poulet Mayo)", "Poulet Mayo Traditionnel de Kinshasa", "半只", 62], ["金黄油炸甜芭蕉拼烤玉米", "Makemba Frits", "1份", 16], ["花生酱慢炖木薯叶", "Pondu Frais", "1份", 26], ["普里姆斯大瓶冰啤", "Primus Beer", "1大瓶", 16]]),
    rest("cd-r-kin-10", "Kintambo River View Café 刚果河畔美术学院旁艺文咖啡", "Café Académie des Beaux-Arts Kinshasa", "金沙萨·贡贝安全区", ["breakfast", "lunch"], "百年美术学院绿荫咖啡简餐", 4.6, 510, -4.3075, 15.2895, "紧邻中非最高艺术学府——金沙萨国立美术学院（Académie des Beaux-Arts）！满院巨型雕塑与学生画架间喝一杯刚果基伍手冲配热压三明治，彻底刷新你对金沙萨的印象！", "治安安全清爽、满溢蓬勃艺术生命力。", "Inspiring shaded café beside Kinshasa's renowned Fine Arts Academy—strong Kivu coffee and fresh toasties.", [["美术学院火腿芝士热压三明治", "Panini Jambon Fromage", "1份", 44], ["烤鸡蔬菜健康沙拉碗", "Salade Poulet des Arts", "1份", 48], ["刚果基伍单品手冲咖啡", "Café Filtre du Kivu", "1杯", 20], ["热带鲜榨芒果汁", "Jus de Mangue Frais", "1杯", 16]]),

    // Kisantu, Zongo Falls & Matadi (6)
    rest("cd-r-kc-1", "Jardin Botanique Kisantu Pavilion 百年植物园绿荫餐亭", "Pavillon du Jardin Botanique de Kisantu", "基桑图·宗戈瀑布与马塔迪", ["breakfast", "lunch"], "1900年百年热带植物园巨树茶室", 4.6, 540, -5.1285, 15.0685, "坐落占地225公顷、始建于1900年的传奇基桑图百年植物园巨型棕榈树荫下！品尝刚果中央省地道芭蕉叶焖鸡、红豆米饭与现采热带鲜果，静谧清凉如皇家御花园！", "仅50元吃撑一顿极度舒适安全的农家大餐！", "Lush pavilion inside the historic 1900 Kisantu Botanical Garden—steaming banana-leaf chicken and chilled local juices.", [["基桑图芭蕉叶焖香草土鸡(Liboke)", "Liboke de Poulet Fermier", "1份", 58], ["传统五香红豆番茄炖米饭", "Riz aux Haricots Rouges", "1份", 34], ["现切百年植物园甜芒果木瓜", "Assiette de Fruits de Kisantu", "1盘", 16], ["冰镇刚果姜汁饮(Tangawisi)", "Jus de Tangawisi (Ginger)", "1杯", 12]]),
    rest("cd-r-kc-2", "Zongo Falls Cliff View Terrace 65米宗戈飞瀑彩虹悬崖餐厅", "Terrasse des Chutes de Zongo", "基桑图·宗戈瀑布与马塔迪", ["breakfast", "lunch", "dinner"], "直面65米原始雨林大瀑布观景菜", 4.6, 780, -4.7785, 14.9065, "面向轰鸣砸落65米翠绿雨林深渊的宗戈大瀑布水雾与七色彩虹！单点炭烤英基西河鲜鱼、蛋黄酱焖烤鸡Poulet Mayo与冰镇大瓶啤酒人均70-88元享顶级自然剧场！", "走完雨林瀑布谷底步道上来吹着清凉瀑布风大快朵颐超爽快！", "Stunning dining terrace facing thundering 65m Zongo Falls—crispy poulet mayo and grilled Inkisi river fish.", [["宗戈雨林炭火蛋黄酱烤鸡(Poulet Mayo)", "Poulet Mayo de Zongo", "半只", 66], ["炭烤英基西河鲜鱼配炸芭蕉", "Poisson de l'Inkisi Braisé", "1条", 68], ["清晨瀑布雨林蛋卷法棍早饭", "Petit-Déjeuner des Chutes", "1份", 46], ["冰镇普里姆斯或大象黑啤", "Primus / Tembo Cold", "1瓶", 16]]),
    rest("cd-r-kc-3", "Matadi Bridge View Grill 马塔迪悬索大桥刚果河烤鱼馆", "Restaurant du Pont / Ledya Matadi", "基桑图·宗戈瀑布与马塔迪", ["breakfast", "lunch", "dinner"], "刚果河峡谷巨桥俯瞰鲜海河鱼", 4.4, 620, -5.8185, 13.4625, "马塔迪是刚果（金）唯一远洋深水河海良港！站在花岗岩陡崖露台仰望飞跨天堑的1983年马塔迪钢铁悬索大桥，吃一盘融合大西洋与刚果河双鲜的炭烤大鱼与盐渍咸鱼Makayabu！", "价格比首都金沙萨便宜近三成，爽快地道！", "Dramatic canyon views over the giant Matadi Suspension Bridge paired with smoky river fish and spiced makayabu.", [["马塔迪刚果河炭烤大石首鱼", "Capitaine de Matadi Braisé", "1条", 64], ["巴孔戈传统盐渍咸鱼烩茄子", "Makayabu Kongo Central", "1份", 56], ["炭烤嫩牛肉串配烤木薯", "Brochettes de Boeuf & Manioc", "1份", 48], ["冰镇斯柯尔拉格啤酒", "Skol Lager", "1瓶", 14]]),
    rest("cd-r-kc-4", "Kisantu Mission Bakery 基桑图红砖教堂旁农家早茶铺", "Boulangerie de la Mission Kisantu", "基桑图·宗戈瀑布与马塔迪", ["breakfast", "lunch"], "百年修院手工面包与花生玉米粥", 4.5, 290, -5.1295, 15.0705, "清晨6:30飘香红砖大教堂广场的手工窑炉面包房！现烤微甜刚果手工硬面包、涂满自磨浓香刚果花生酱配热咖啡与鲜香蕉只要25元，温暖朴实！", "买两条刚出炉热面包带上前往马塔迪或宗戈瀑布的公路之旅！", "Warm wood-fired mission bread, freshly ground local peanut butter, and hot coffee beside Kisantu's red-brick cathedral.", [["手工窑炉面包配现磨浓花生酱", "Pain Frais & Pâte d'Arachide", "1份", 20], ["热煎蛋西红柿三明治", "Omelette Tomate Pain", "1份", 28], ["新鲜基桑图甜菠萝小香蕉", "Fruits Frais du Matin", "1份", 12], ["热刚果黑咖啡或姜茶", "Café / Thé Tangawisi", "1杯", 12]]),
    rest("cd-r-kc-5", "Mbanza-Ngungu Hilltop Café 姆班扎恩古古凉爽山镇烤肉屋", "Auberge Cosmo Grill Mbanza-Ngungu", "基桑图·宗戈瀑布与马塔迪", ["breakfast", "lunch", "dinner"], "750米清凉古铁路镇炖羊排简餐", 4.4, 340, -5.2585, 14.8585, "海拔750米的昔日比利时殖民避暑铁路古镇！探秘罕见的地下白化盲鱼钟乳石洞前后，在山镇清凉露台享用炭烤山羊排配鲜木薯叶与冰饮，舒爽无比！", "小镇治安温和、节奏慢悠悠，极适合中转喘气。", "Cool hilltop railway town stop near the famous blind-fish caves—grilled goat chops and cold drinks.", [["山镇炭火香烤嫩山羊排", "Ntaba de Mbanza-Ngungu", "1份", 58], ["农家花生酱炖木薯叶配米饭", "Pondu & Riz Maison", "1份", 36], ["热压火腿奶酪烤吐司", "Croque-Monsieur Chaud", "1份", 38], ["冰镇刚果姜汁饮", "Jus de Tangawisi", "1杯", 12]]),
    rest("cd-r-kc-6", "Matadi Port Maquis 港口烟火烤鱼与油炸芭蕉大排档", "Maquis du Port Matadi", "基桑图·宗戈瀑布与马塔迪", ["lunch", "dinner"], "海港码头45元热辣本土烤鱼", 4.3, 380, -5.8165, 13.4585, "感受刚果（金）连接世界大洋唯一窗口的炽热码头烟火！不到45元吃上一整条刚离网的大西洋—河口鲜鱼配现炸黄金甜芭蕉与辣椒洋葱！", "白昼前往热闹欢快，体验最质朴的刚果中央省巴孔戈民俗。", "Bustling portside grill in Matadi serving sizzling river-mouth fish and crispy plantains for under $6.", [["码头现烤大河海口鲜鱼", "Poisson Frais du Port Braisé", "1条", 48], ["传统棕榈油炖花豆配木薯", "Madesu (Beans) & Chikwangue", "1份", 26], ["现炸黄金甜芭蕉一份", "Makemba Frits", "1份", 14], ["冰镇普里姆斯啤酒", "Primus Beer", "1瓶", 14]]),

    // Safe Alternative Extension: Kigali, Musanze (Volcanoes NP) & Lake Kivu (10)
    rest("cd-r-rw-1", "Repub Lounge 基加利千丘高坡全景第一卢旺达传统餐厅", "Repub Lounge Kimihurura Kigali", "安全替代实操线：卢旺达基加利与维龙加火山链", ["lunch", "dinner"], "卢旺达第一现代东非炭烤观景馆", 4.7, 2980, -1.9535, 30.0855, "从金沙萨飞抵非洲最洁净安全的花园之都基加利的第一顿接风盛宴！俯瞰万家灯火千丘夜景，必尝卢旺达国菜炭烤基伍湖罗非鱼（Whole Grilled Tilapia）、焦香山羊串Brochettes配烤甜芭蕉与冰镇Virunga火山精酿！", "环境极度安全优雅、服务世界级，人均仅65-88元体验安全与品质双巅峰！", "Kigali's iconic hillside terrace—whole grilled Lake Kivu tilapia, smoky goat brochettes, and stunning thousand-hill views.", [["卢旺达招牌炭烤整条基伍湖罗非鱼", "Whole Grilled Lake Kivu Tilapia", "1条", 76], ["千丘经典炭烤嫩山羊串(Brochettes)", "Rwandan Goat Brochettes & Agatogo", "1份", 58], ["东非香蕉花生炖牛肉(Agatogo)", "Traditional Plantain & Peanut Stew", "1份", 52], ["维龙加火山手工精酿拉格", "Virunga Mist / Mützig Beer", "1瓶", 18]]),
    rest("cd-r-rw-2", "Question Coffee Kigali 卢旺达女性合作社顶级单品咖啡旗舰", "Question Coffee Café Gishushu Kigali", "安全替代实操线：卢旺达基加利与维龙加火山链", ["breakfast", "lunch"], "世界金奖卢旺达波旁单品烘焙馆", 4.8, 2140, -1.9515, 30.1045, "咖啡控必朝圣的全球顶级公益精品烘豆殿堂！由全卢旺达女性咖农合作社直供水洗红波旁单品手冲，配牛油果水波蛋酸种吐司与焦糖肉桂卷，香甜果酸惊艳味蕾！", "顺手买两袋原产烘焙波旁咖啡豆，轻便高逼格完胜免税店！", "World-class Rwandan specialty coffee supporting female farmers—silky pour-overs and superb sourdough brunches.", [["卢旺达红波旁单品手冲咖啡", "Rwandan Red Bourbon Pour Over", "1杯", 22], ["牛油果水波蛋酸种开放吐司", "Smashed Avo & Poached Eggs", "1份", 56], ["现烤百香果肉桂酥卷", "Warm Cinnamon Passion Roll", "1个", 22], ["冷萃冰拿铁咖啡", "Iced Cold Brew Latte", "1杯", 22]]),
    rest("cd-r-rw-3", "Heaven Restaurant 基加利树荫花园现代非欧创意餐馆", "Heaven Restaurant Kiyovu Kigali", "安全替代实操线：卢旺达基加利与维龙加火山链", ["breakfast", "lunch", "dinner"], "使馆区文艺树屋花园早午餐与烤肉", 4.6, 1890, -1.9545, 30.0625, "建在绿荫山坡大露台上的基加利传奇人文花园餐厅，培训了数百名卢旺达青年大厨！招牌百香果烤鸡、木薯叶椰奶咖喱与现烤全麦香蕉松饼颜值味道双绝！", "安静整洁、治安100%放心，午后微风吹拂极度舒心。", "Lush treetop terrace in Kiyovu—passionfruit glazed chicken, warm banana pancakes, and empowering social enterprise.", [["百香果香草炭烤鸡排配烤红薯", "Passionfruit Glazed Chicken", "1份", 72], ["卢旺达传统椰浆木薯叶焖菜(Isombe)", "Modern Isombe & Rice", "1份", 54], ["现烤香蕉坚果蜂蜜早午餐松饼", "Heaven Banana Pecan Pancakes", "1份", 44], ["鲜榨树番茄(伊比尼约玛)冰汁", "Fresh Tree Tomato (Maracuja/Tamarillo) Juice", "1杯", 18]]),
    rest("cd-r-rw-4", "Inzora Rooftop Café 书店屋顶千丘日落早午餐", "Inzora Rooftop Café Kigali", "安全替代实操线：卢旺达基加利与维龙加火山链", ["breakfast", "lunch"], "独立书店屋顶千丘全景咖啡", 4.8, 1240, -1.9465, 30.0885, "藏在基加利独立非洲书店Ikirezi屋顶的绝美宝藏露台！喝着香醇卢旺达拿铁吃胡萝卜蛋糕与热烤蔬菜帕尼尼，脚下层层叠叠的翠绿山丘洁净如瑞士！", "买几本讲述卢旺达大屠杀后奇迹和解与山地大猩猩保护的佳作，极具思想厚度。", "Hidden rooftop gem above Kigali's best bookshop—freshly baked treats, crisp paninis, and sweeping city hills.", [["烤时蔬羊乳酪法棍帕尼尼", "Roast Veg & Feta Panini", "1份", 48], ["卢旺达树番茄酸奶水果麦片碗", "Tree Tomato Granola Bowl", "1份", 44], ["手工核桃胡萝卜蛋糕", "Spiced Carrot Cake", "1块", 24], ["基加利双份澳白咖啡", "Double Flat White", "1杯", 20]]),
    rest("cd-r-rw-5", "Migano Café Musanze 穆桑泽维龙加火山脚第一口碑早午餐", "Migano Café Musanze", "安全替代实操线：卢旺达基加利与维龙加火山链", ["breakfast", "lunch", "dinner"], "火山国家公园门户精品咖啡简餐", 4.7, 1180, -1.4975, 29.6335, "坐落雄伟维龙加五座四千米火山群脚下的穆桑泽口碑第一小馆！追完竹林金丝猴或爬完比索凯火山口湖回来，大口吃热腾腾牛肉卷、窑烤披萨与手冲咖啡简直天堂！", "空调暖气俱全，早上06:30就开门方便进火山公园前打包路餐！", "Musanze's #1 stop before or after Volcanoes National Park—hearty breakfast wraps, crisp pizzas, and hot espresso.", [["火山徒步元气鸡肉牛油果卷", "Volcano Hiker Chicken Avo Wrap", "1份", 56], ["柴火窑烤火腿蘑菇薄披萨", "Migano Wood-fired Pizza", "1张", 68], ["清晨双蛋培根热早饭", "Musanze Early Trekker Breakfast", "1份", 50], ["穆桑泽高山手冲拿铁", "Volcano Highland Latte", "1杯", 20]]),
    rest("cd-r-rw-6", "La Paillotte Musanze 火山镇传奇炭烤罗非鱼与山羊串庭院", "La Paillotte Restaurant Musanze", "安全替代实操线：卢旺达基加利与维龙加火山链", ["lunch", "dinner"], "穆桑泽国民炭火烤肉与湖鱼", 4.5, 960, -1.4995, 29.6355, "穆桑泽老字号绿树茅草凉亭餐馆！55元吃上一整条滋滋冒油的炭烤基伍湖鲜罗非鱼配脆薯条与秘制烤山羊串，本地向导与欧美登山客齐聚碰杯！", "价格公道实在、份量感人。", "Beloved thatched courtyard in Musanze—whole charcoal tilapia, smoky goat skewers, and cold Virunga beer.", [["炭烤整条基伍湖大罗非鱼配薯条", "La Paillotte Grilled Tilapia & Chips", "1条", 68], ["火山镇秘制香辣山羊串配洋葱", "Musanze Goat Brochettes", "3串", 48], ["东非传统香煎甜芭蕉与红豆", "Fried Plantains & Red Beans", "1份", 20], ["冰镇穆齐格或维龙加啤酒", "Mützig / Virunga Beer", "1瓶", 18]]),
    rest("cd-r-rw-7", "Red Rocks Community Kitchen 红岩生态村传统香蕉酿与炖肉", "Red Rocks Cultural Kitchen Musanze", "安全替代实操线：卢旺达基加利与维龙加火山链", ["breakfast", "lunch", "dinner"], "火山脚社区文化村农家料理", 4.7, 840, -1.4985, 29.6345, "背靠雄伟火山锥的获奖社区环保中心！花45元品尝村落妈妈现炖的香蕉花生牛肉锅Agatogo与玉米糊，还能现场体验卢旺达非遗传统手工香蕉酒酿造！", "安全热情、氛围燃爆，100%反哺大猩猩周边社区脱贫护林！", "Vibrant community dining at the foot of the Virungas—traditional agatogo stew and fun banana-beer brewing demos.", [["农家香蕉花生慢炖牛肉(Agatogo)", "Village Agatogo Beef & Plantain", "1份", 54], ["烤走地鸡配红薯蔬菜沙拉", "Farmhouse Roast Chicken & Sweet Potato", "1份", 58], ["传统手工蜂蜜香蕉酒试饮(Urwagwa)", "Artisan Banana Beer Tasting", "1杯", 16], ["鲜榨百香果树番茄汁", "Fresh Highland Fruit Juice", "1杯", 16]]),
    rest("cd-r-rw-8", "Inzu Lodge Terrace 基伍湖崖遥望尼拉贡戈火山落日餐厅", "Inzu Lodge Restaurant Gisenyi (Rubavu)", "安全替代实操线：卢旺达基加利与维龙加火山链", ["breakfast", "lunch", "dinner"], "基伍碧湖一线安全远眺火山餐台", 4.7, 920, -1.7065, 29.2615, "站在100%安全的卢旺达基伍湖高坡露台，一边喝着醇香基伍咖啡吃现烤鲜鱼与牛油果沙拉，一边越过无垠碧水清晰遥望对岸刚果（金）3470米尼拉贡戈活火山锥轮廓——绝对零战乱风险却坐拥东非大裂谷史诗视野！", "傍晚湖风温柔如画，简直是最聪明又安全的地理替代奇观！", "Breezy terrace above turquoise Lake Kivu safely gazing north toward Nyiragongo's smoky cone—fresh fish and crisp salads.", [["基伍湖炭烤香草鲜鱼柳配米饭", "Lake Kivu Herb-grilled Fish Fillet", "1份", 72], ["湖滨牛油果鸡肉清爽沙拉", "Rubavu Chicken Avo Salad", "1份", 56], ["清晨湖景现烙焦糖香蕉煎饼", "Lakefront Banana Pancakes", "1份", 42], ["基伍湖岸原产现磨黑咖啡", "Lake Kivu Estate Coffee", "1杯", 18]]),
    rest("cd-r-rw-9", "Tam Tam Beach Bar 吉塞尼基伍湖棕榈白滩烤鱼吧", "Tam Tam Beach Bar Rubavu Lake Kivu", "安全替代实操线：卢旺达基加利与维龙加火山链", ["lunch", "dinner"], "基伍湖沙滩现捞小银鱼与烤罗非", 4.5, 1140, -1.7015, 29.2545, "基伍湖是东非罕见无鳄鱼、无河马、无血吸虫可放心畅泳的安全大湖！游完泳上岸赤脚坐棕榈伞下吃一盘酥脆基伍炸小银鱼（Sambaza）配烤罗非鱼只要60元！", "傍晚看渔民敲着节奏齐唱古调划三体木舟驶入基伍湖夜捕银鱼，绝美非遗画卷！", "Barefoot lakeside classic on safe Lake Kivu—crispy fried sambaza lake sardines and grilled tilapia at sunset.", [["基伍湖香酥油炸特色小银鱼(Sambaza)", "Crispy Fried Lake Kivu Sambaza", "1大盘", 46], ["炭火烤整条罗非鱼配辣青柠", "Beachfront Grilled Tilapia", "1条", 68], ["炭烤牛肉串配烤土豆角", "Lakeside Beef Brochettes", "1份", 48], ["冰镇卢旺达维龙加冰啤", "Chilled Virunga Lager", "1瓶", 18]]),
    rest("cd-r-rw-10", "Nyabugogo / Kimironko Melange 基加利国民自助热饭食堂", "Melange Local Buffet Kimihurura Kigali", "安全替代实操线：卢旺达基加利与维龙加火山链", ["lunch"], "卢旺达招牌30元洁净国民热菜自助", 4.5, 680, -1.9565, 30.0895, "全卢旺达最具性价比的城市美味仪式！花不到35元自选满满一大盘炖红豆、香甜蒸红薯、烤绿芭蕉、牛油果、花生菠菜与香浓炖牛肉，洁净卫生且蔬菜丰沛到感动！", "逛完基加利大屠杀纪念馆或手工艺市场顺路吃一顿国民Melange能量爆棚！", "Rwanda's beloved daytime buffet tradition—pile your plate with stewed beans, sweet potato, plantains, avocado, and beef for $4.", [["卢旺达国民丰盛热菜自选大盘(Melange)", "Traditional Rwandan Melange Plate + Beef", "1大盘", 38], ["现切冰甜树番茄牛油果沙拉", "Fresh Avocado & Fruit Side", "1份", 14], ["卢旺达传统热姜茶(African Tea)", "Spiced Rwandan Milk Ginger Tea", "1大杯", 14], ["现烤甜木薯玉米饼", "Warm Local Cassava Cake", "1块", 10]]),
  ]),
  days: [
    // Day 1
    day(
      "高安保标准落地金沙萨：小黄本核验通关、酒店专车直抵贡贝使馆区与首尝蛋黄酱烤鸡",
      "金沙萨·贡贝安全区",
      "cd-kinshasa-gombe",
      210,
      0,
      "【严格安全首日】经亚的斯亚贝巴顺利降落金沙萨恩吉利国际机场（FIH）！提前由贡贝区高安保修道院客舍/酒店安排认证举牌专车接机，出示有效签证与强制黄热病小黄本迅速出关，1小时直抵严密门禁的贡贝绿区安顿休整！",
      "切记金沙萨机场（FIH）外人员极其混杂，**绝不可自行打街边黑车或露财**！提前装好国内买妥的刚果金eSIM确保落地第一时间联系上接机专车，严禁在机场及沿途举手机拍摄任何军警哨卡！",
      "连住金沙萨贡贝安全绿区天主教圣安妮客舍或新教宣教中心（24小时武装门禁安保）。",
      [
        blk("13:00-15:00", "transit", "FIH机场凭小黄本通关由酒店认证专车直抵贡贝使馆安保区", "N'Djili International Airport (FIH) to Gombe Security District", -4.3858, 15.4446, 210, "酒店提前预约正规专车接机约$28-$30(约210元)", "凭提前办妥的签证、官方邀请单与**打满10天的黄热病小黄本**礼貌配合过关，直接与酒店派出的认证举牌司机汇合上车锁门直奔25公里外的贡贝区（视堵车约50-90分钟）。", "切记全程锁好车门车窗、绝不在路边摇窗掏手机拍照！", tg("酒店官方预约接机专车(强制推荐)", "金沙萨恩吉利机场 FIH → 卢蒙巴大道 → 贡贝使馆区(25km)", "订房时必须提前邮件锁定酒店官方认证司机举牌接机，拒绝航站楼外一切无牌拉客人员！", "车程约50-100分钟（视金沙萨交通拥堵极大波动）", "$25-$35/车一口价", 210, "走出FIH国际到达口认准提前核对过姓名照片的酒店官方司机，立即登车离场", "规避机场外围混乱与黑车安全隐患的最高准则。", "如尚未换刚果法郎，抵贡贝后再赴正规银行或营业厅处理，绝不在机场黑市换钞！")),
        blk("15:15-16:15", "checkin", "贡贝门禁绿荫客舍入住并听安保主管城市安全简报", "Procure Sainte-Anne / CAP Gombe Check-in", -4.3025, 15.3085, 0, "住宿已计入酒店预算", "安顿在绿树围墙严密守护的贡贝清静院落里瞬间心安！将护照原件与备用全新美元锁进保险柜，仅带清晰复印件与小额现金出门，并确认明天赴洛拉亚倭黑猩猩保护区的认证专车！", "涂好30%+DEET驱蚊液并按医嘱定时服防疟药。"),
        blk("16:30-17:30", "walk", "6月30日大道Vodacom旗舰厅办实名卡与Rawbank安全取现", "Vodacom Flagship Blvd du 30 Juin Gombe", -4.3025, 15.3015, 0, "SIM已单列，安全专车短驳", "在宽敞明亮、保安驻守的贡贝大道Vodacom官方旗舰厅持护照办妥72元15GB实名高速流量卡，顺手在超市买足几天密封瓶装水（Eau Vive）。", "日落前回到安全院落或直接乘专车前往高安保口碑餐厅！"),
        blk("18:00-19:45", "meal", "贡贝安全口碑馆首尝金沙萨传奇发明“蛋黄酱炭烤鸡(Poulet Mayo)”", "Poulet Mayo / Chez Flore Gombe", -4.3035, 15.2985, 86, "金沙萨蛋黄酱烤鸡+甜芭蕉+普里姆斯大瓶冰啤约86元", "第一次大快朵颐风靡全刚果的灵魂美味Poulet Mayo——炭火香鸡裹满洋葱椒香美乃滋二次封叶慢烤，汁水丰盈到让人忘记旅途劳顿！", "餐毕由酒店固定司机点对点送回贡贝安全院门内，绝不夜行街头！"),
        blk("20:00-21:00", "free", "整理全新美元小钞与检查明日洛拉亚倭黑猩猩防疫口罩", "Bonobo Sanctuary Prep", -4.3025, 15.3085, 0, "免费", "确认携带数张品相完美、无一丝污渍折痕的2013年后新版美元（$20/$10/$5）用于明日保护区门票！", "早早安眠倒清时差，明天将拜会地球上与人类基因相似度高达98.7%、最温柔和平的近亲——倭黑猩猩！"),
        blk("21:00-21:30", "free", "检查法语离线翻译与向家人报平安落地", "Family Check-in", -4.3025, 15.3085, 0, "免费", "报平安并告知接下来一周西部行程均为远离东部战火带的常规文化生态点。", "安眠。"),
        blk("21:30-22:00", "free", "拉严蚊帐休息恢复体力", "Gombe Rest", -4.3025, 15.3085, 0, "免费", "定好明早07:30起床闹钟。", "好梦。"),
      ]
    ),
    // Day 2
    day(
      "人类和平近亲圣地：金沙萨南赴全球唯一洛拉亚倭黑猩猩保护区 + 卢卡亚瀑布雨林",
      "金沙萨·贡贝安全区",
      "cd-kinshasa-gombe",
      180,
      255,
      "刚果（金）最具世界唯一性的生命奇迹！全球野生倭黑猩猩（Bonobo）**100%仅栖息于刚果（金）境内**！上午乘酒店认证专车出城仅1小时直抵世界唯一的孤儿倭黑猩猩康复圣地——洛拉亚倭黑猩猩保护区（Lola ya Bonobo），近距离凝望这群由母系领导、用拥抱化解冲突的和平精灵！",
      "洛拉亚（林加拉语意为“倭黑猩猩的天堂”）占地30公顷葱郁原始森林，园区安全有序、双语保育员专业动人，门票100%直接资助刚果盆地反盗猎与孤儿养育！下午顺览邻近清凉卢卡亚小瀑布返回贡贝享艺术花园茶歇。",
      "连住金沙萨贡贝安全客舍。",
      [
        blk("07:30-08:15", "meal", "贡贝修道院/法式饼屋牛油可颂与基伍单品热拿铁启程", "Gombe Morning Bakery", -4.3025, 15.3015, 52, "可颂+咸派+基伍热拿铁约52元", "吃饱热早茶，08:30登上酒店认证专车避开高峰向西南出城约30公里直赴绿荫静谧的卢卡亚河谷！", "随身备妥全新美元现金（门票约$35）、防蚊液与长焦镜头。"),
        blk("08:30-09:45", "drive", "酒店认证专车安全穿出西南郊抵卢卡亚河谷洛拉亚保护区大门", "Private Secured Car Gombe to Lola ya Bonobo (30km)", -4.4815, 15.2745, 180, "往返可靠专车包车拼摊约180元", "刚离开拥堵杂乱的郊区大道拐入清幽林荫山谷，骤然间满目翠绿湖泊与蝉鸣鸟唱令人心头一亮！", "大门办理登记（注意保护区周一闭馆，务必避开周一前往！）。"),
        blk("09:45-13:00", "attraction", "全球唯一洛拉亚倭黑猩猩保护区（Lola ya Bonobo）：近距守望和平使者倭黑猩猩家族！", "Lola ya Bonobo Sanctuary Guided Forest Walk", -4.4825, 15.2755, 255, "外籍保育门票与认证向导约$35(约255元)", "漫步绿意遮天蔽日的原始次生林步道，近距离观摩几十只灵动纤巧、额头中分长发般的倭黑猩猩在树梢欢跃荡秋千、分享水果甚至温柔互理毛发！保育员详述它们为何被称为“大自然的和平使者”（极少发生黑猩猩式的暴力厮杀）以及孤儿如何重返艾克洛保护区！", "这是一趟地球上任何其他国家都无法复制的顶级生命科学课！"),
        blk("13:15-14:30", "meal", "洛拉亚湖畔轻食亭炭烤鸡肉串、热炸芭蕉与百香果汁午饭", "Lola ya Bonobo Forest Café", -4.4815, 15.2745, 72, "烤鸡肉串+炸甜芭蕉+百香果汁约72元", "在绿荫湖水微风中享用简单干净热午餐，顺道步行5分钟赏清凉潺潺的卢卡亚小瀑布（Petites Chutes de la Lukaya）！", "餐毕乘认证专车平稳返回安全的贡贝使馆区。"),
        blk("15:30-17:30", "attraction", "金沙萨艺术交响雕塑公园（Symphonie des Arts）与国立美术学院当代巨雕漫游", "Symphonie des Arts Gallery & Académie des Beaux-Arts", -4.3125, 15.2765, 0, "画廊参观免费(可点杯冰饮支持)", "步入绿树红花环绕的金沙萨当代艺术绿洲，震撼于刚果雕塑家以废铁、铜片与乌木锻造出的雄浑当代非洲神像与油画，彻底打破外界对金沙萨的单一偏见！", "安全舒适、拍照极富审美张力！"),
        blk("18:30-20:30", "meal", "贡贝Nganda Malebo安保河畔露台炭烤刚果大河鱼与伦巴乐韵晚宴", "Nganda du Fleuve Gombe Kinshasa", -4.2965, 15.2885, 88, "炭烤石首鱼+花生木薯叶+大象黑啤Tembo约88元", "在严密守护的河岸木亭听着荡气回肠的世界非遗刚果伦巴吉他声，大啖焦香刚果大河鱼与浓郁木薯叶Pondu！", "专车接送直返客舍大门，安全又浪漫！"),
        blk("20:45-21:30", "free", "备份珍贵倭黑猩猩生态大片与核查明日博物馆与大河急流日程", "Kinshasa Day 3 Prep", -4.3025, 15.3085, 0, "免费", "明天全天在贡贝安全核心圈深读刚果中非千年文明与远观雷鸣刚果河利文斯通大急流！", "早睡休息。"),
      ]
    ),
    // Day 3
    day(
      "巨城文明与大河咆哮：金沙萨新国家博物馆、刚果河利文斯通急流与音乐非遗深度日",
      "金沙萨·贡贝安全区",
      "cd-kinshasa-gombe",
      145,
      85,
      "在认证向导与专车严密护航下立体解码中非文化巨人！上午探访宏伟现代的刚果国家博物馆（珍藏四万余件库巴王国织毯与卢巴神秘面具），午后直面刚果河咆哮轰鸣的利文斯通大急流，体验全非洲最具创造力的刚果音乐与手工艺脉动！",
      "今天全线停留于金沙萨白昼成熟安全点位，全程由靠谱司机点对点接送，既彻底杜绝街头扒抢风险，又把刚果（金）举世无双的传统美学与现代生命力尽收眼底。",
      "续住金沙萨贡贝安全客舍，明早告别大城喧嚣南下清静秀美的刚果中央省百岁植物园与65米宗戈大瀑布！",
      [
        blk("08:15-09:00", "meal", "贡贝修道院树荫早餐或美术学院咖啡馆手冲简早", "Gombe Morning Coffee", -4.3075, 15.2895, 48, "早饭与基伍手冲约48元", "09:15乘认证专车仅10分钟直抵金沙萨最新落成的地标级文化殿堂——刚果国家博物馆！", "记住馆外人民宫附近军警严禁拍照，进入博物馆大门后再依馆规拍摄。"),
        blk("09:30-12:00", "attraction", "刚果民主共和国国家博物馆（Musée National de la RDC）：库巴王室几何草绒毯与卢巴神面具！", "National Museum of the Democratic Republic of the Congo", -4.3275, 15.3025, 75, "外籍门票与法语官方向导约$10(约75元)", "中非硬件最恢弘现代的国家级展馆！亲眼惊叹于中世纪库巴王国（Kuba Kingdom）手工编织、直接启发了马蒂斯与克利现代几何美学的“拉菲亚草天鹅绒绣毯”、巴卡/卢巴族神秘象牙面具与刚果河百种古老乐器！", "馆内冷气舒爽、保安林立，安全与学术含金量双满分！"),
        blk("12:15-13:30", "meal", "Chez Flore贡贝老牌馆正宗刚果国菜棕榈酱炖鸡Moambe与芭蕉叶焖鱼午宴", "Chez Flore Gombe Kinshasa", -4.3035, 15.2985, 88, "国菜Moambe炖鸡+Liboke焖鱼分享+普里姆斯冰啤约88元", "在绿荫安全庭院细细品味金沙萨最讲究的传统两大国菜，彻底回血蓄力！", "午后乘专车前往西郊俯瞰刚果河惊世白浪急流！"),
        blk("14:00-16:00", "attraction", "金沙萨西岸刚果河利文斯通急流观景点（Les Rapides de Kinsuka）与大河奔腾奇观", "Kinsuka Congo River Livingstone Rapids Overlook", -4.3285, 15.2245, 145, "全天贡贝及西郊认证专车摊销约145元(观景小额社区费10元)", "与北岸布拉柴维尔遥相对望！立于巨岩高台感受世界水力流量第二大河（仅次于亚马逊！）在狭窄玄武岩峡道中掀起的惊涛白浪与轰鸣雷声——当年正是这串不可通航的急流，阻隔了大西洋航海家四百年未能深入刚果腹地！", "全程在正规向导看护的合法观景石台活动，切勿踏入湿滑激流边或乱拍周边桥哨！"),
        blk("16:15-17:45", "walk", "比科洛（Marché des Valeurs / 贡贝合规画廊）淘库巴复古草绒布与刚果伦巴黑胶", "Gombe Art & Craft Galleries (Kuba Cloth & Rumba)", -4.3055, 15.2965, 0, "免费逛安全画廊", "避开混乱露天大市场，在贡贝安全合规艺术商行细赏正宗手工拉菲亚草刺绣“库巴布（Kuba Cloth）”与传奇歌王Papa Wemba/Franco的刚果伦巴经典画册！", "切记绝不碰任何象牙雕与野生兽皮制品！"),
        blk("18:30-20:30", "meal", "贡贝Le Cercle法式安全庭院黑椒牛排或香煎河鱼晚宴", "Le Cercle Gourmand Gombe", -4.3042, 15.2925, 92, "黑椒嫩牛排+焦糖布丁+薄荷柠饮约92元", "提前整理三日轻装行李（大箱免费暂存贡贝修道院客舍），明晨逃离两千万人口大城奔赴宁静苍翠的刚果中央省百年植物园与65米宗戈飞瀑！", "早睡养精蓄锐。"),
        blk("20:45-21:30", "free", "核查明早N1南线四驱专车司机信息与防蚊速干徒步鞋", "Kongo Central 3-Day Pack", -4.3025, 15.3085, 0, "免费", "确认带足护照原件（出金沙萨省界必查！）与小黄本复印件。", "安心好梦。"),
      ]
    ),
    // Day 4
    day(
      "逃离喧嚣绿野重生：南驰刚果中央省抵1900年基桑图百年植物园与红砖古教堂",
      "基桑图·宗戈瀑布与马塔迪",
      "cd-kisantu-zongo-matadi",
      220,
      75,
      "清晨沿着全柏油N1公路一路向西南驶出金沙萨，瞬间告别大城拥堵噪杂，两个多小时后闯入绿荫如海、宁静祥和的刚果中央省（Kongo Central）！全下午沉醉于1900年创立的非洲传奇“基桑图百年热带植物园”与1926年宏伟红砖大教堂！",
      "刚果中央省治安温和安宁、气候清爽且公路良好！基桑图植物园（Jardin Botanique de Kisantu）由比利时修士于百余年前亲手栽下逾3000种世界珍稀棕榈、百年巨木与兰花，是中非最具历史韵味的皇家级隐世花园！",
      "夜宿基桑图百年植物园耶稣会静谧花园客舍。",
      [
        blk("07:00-07:40", "meal", "贡贝法式烘焙早茶与07:45认证四驱专车出发南下N1", "Gombe Dawn Departure to N1 South", -4.3025, 15.3015, 48, "法棍咖啡约48元", "赶在金沙萨上午极度拥堵前出城！沿着崭新平整的N1大动脉穿过起伏翠绿的因基西河丘陵带向西南驰骋125公里。", "车窗外逐渐满眼翠绿芭蕉园、洁净红土村落与微笑挥手的巴孔戈农人，心态瞬间豁然开朗！"),
        blk("07:45-10:45", "transit", "认证四驱专车沿N1柏油大道南下125公里抵静谧绿洲基桑图", "Secured 4x4 Drive Kinshasa to Kisantu (125km N1)", -5.1285, 15.0685, 220, "4日西部绿廊拼四驱包车日均摊销约220元", "平稳穿越刚果中央省肥沃绿谷（中途省界卡点由靠谱向导礼貌协助查验护照复印件），约3小时轻松抵达百年绿树古镇基桑图（Kisantu）！", "先办理耶稣会百年绿荫花园客舍入住，瞬间远离大都市紧绷神经！", tg("认证向导四驱专车拼车", "金沙萨贡贝区 → N1西南全柏油大道 → 卡桑古卢 → 基桑图(125km)", "通过贡贝修道院/正规旅行社预订熟悉刚果中央省的靠谱持证司机四驱车（连玩基桑图+宗戈瀑布+马塔迪！）", "07:45早出城避堵，约10:45稳抵基桑图植物园", "4日分摊交通约220元/人/天", 220, "贡贝安全院门内上车，点对点直入基桑图百年教堂与植物园门内", "N1是刚果（金）全国路况最佳、治安最稳定的西部黄金干线。", "严禁给途中路检站拍照，保持微笑由向导用林加拉/法语流畅沟通！")),
        blk("11:00-12:00", "checkin", "基桑图百年耶稣会花园客舍安顿与院落漫步", "Kisantu Mission Guesthouse Check-in", -5.1285, 15.0685, 0, "住宿已计入酒店预算", "安顿在清静安全、满院百年巨型芒果树与鸟鸣的修院花园客舍，感受久违的宁静与慢时光！", "步行5分钟直抵植物园大门吃农家热饭！"),
        blk("12:15-13:30", "meal", "基桑图植物园绿荫亭芭蕉叶焖香草土鸡与刚果姜汁饮午宴", "Pavillon du Jardin Botanique Kisantu", -5.1285, 15.0685, 70, "芭蕉叶焖土鸡+甜芒果+姜汁饮Tangawisi约70元", "大口喝下辛甜爽冽的刚果手工冰姜汁（Tangawisi）配嫩滑蕉叶焖鸡，神清气爽！", "餐毕跟随植物园资深植物学家漫游225公顷百年活体树木博物馆！"),
        blk("13:45-16:30", "attraction", "基桑图1900年百年热带植物园（Jardin Botanique de Kisantu）：3000种巨棕榈、兰花谷与百年林荫大道", "Kisantu Historic Botanical Gardens (Est. 1900) Guided Walk", -5.1255, 15.0655, 75, "外籍保育门票与植物向导约$10(约75元)", "漫步高达四十米整齐排开的百年皇家大王椰林大道、亚洲竹海、珍稀非洲药用植物区与繁花盛开的兰花温室，英基西清澈河水静静流经草坪，堪称全中非最浪漫治愈的隐世仙境！", "顺道在植物园苗圃感受比利时与刚果植物学家历经战火仍顽强守望的百年绿化传奇！"),
        blk("16:45-18:00", "attraction", "1926年基桑图红砖诺特尔丹大教堂（Cathédrale Notre-Dame des Sept Douleurs）夕照打卡", "Kisantu 1926 Red-Brick Cathedral", -5.1295, 15.0705, 0, "教堂外览与庄严入内参观免费", "夕阳将这座采用当地红土手工烧砖筑成、融合罗马复兴与非洲庄严美学的百年巨型红砖大教堂染成温暖瑰丽赤金色，宁静震撼！", "傍晚在镇上安全广场散步看柔和炊烟与放学孩童笑脸。"),
        blk("18:30-20:15", "meal", "基桑图修院或镇上家常红豆饭与炭烤鸡肉晚餐", "Kisantu Mission Evening Supper", -5.1285, 15.0685, 62, "农家烤鸡+红豆米饭+热姜茶约62元", "彻底告别金沙萨的引擎喧嚣，伴着蛙鸣虫唱在百年花园安稳入眠，明天全天献给65米原始雨林大瀑布——宗戈飞瀑！", "早睡备妥防水袋与防滑徒步鞋。"),
      ]
    ),
    // Day 5
    day(
      "雨林彩虹65米巨瀑：基桑图直奔宗戈大瀑布（Chutes de Zongo）悬崖观瀑 + 谷底雨林湿身徒步",
      "基桑图·宗戈瀑布与马塔迪",
      "cd-kisantu-zongo-matadi",
      180,
      145,
      "刚果中央省最惊艳的自然王炸！清晨驱车翻越葱郁丘陵与红土林道抵65米高的宗戈大瀑布（Chutes de Zongo）——奔腾汹涌的英基西河骤然跃下原始热带雨林深谷，激起终年不散的巨型七色彩虹雾幕！上午占悬崖高台拍大片，下午沿湿润雨林木梯一路下切谷底仰望飞瀑雷鸣！",
      "宗戈瀑布雨林生态保存极其完好、空气清新负氧离子爆棚且园区安保规范舒适，住进瀑布河畔木屋伴着哗哗水声听星夜，瞬间洗净大城焦虑！",
      "夜宿宗戈河谷雨林平价木屋（或塞尔瓦蒂卡生态悬崖酒店）。",
      [
        blk("07:30-08:15", "meal", "基桑图百年红砖教堂旁手工窑炉面包配现磨浓花生酱早茶", "Boulangerie de la Mission Kisantu", -5.1295, 15.0705, 36, "窑炉热面包花生酱+煎蛋+黑咖啡约36元", "香喷喷热面包涂满刚果本地现磨无添加花生酱配浓郁黑咖啡，08:30坐四驱出发往西北方60公里直抵宗戈大瀑布！", "最后25公里为壮美红土森林山道，四驱车平稳惬意约1.5小时抵达。"),
        blk("08:30-10:15", "drive", "四驱车穿越翠绿热带红土丘陵抵宗戈大瀑布生态谷地（60km）", "4x4 Drive Kisantu to Chutes de Zongo (60km)", -4.7785, 14.9065, 180, "四驱包车日均摊销约180元", "还未下车便远远听见深谷传来的轰隆雷鸣！步入绿荫蔽日的宗戈雨林保护园办理入园并安放轻装行李。", "穿速干短裤、抓地防滑徒步鞋并套好手机相机防水袋！"),
        blk("10:30-12:30", "attraction", "宗戈大瀑布（Chutes de Zongo, 65m）悬崖彩虹观景台 + 陡峭原始雨林深谷谷底仰瀑徒步！", "Chutes de Zongo Upper Rim & Rainforest Gorge Base Hike", -4.7765, 14.9045, 145, "宗戈大瀑布自然保护区外籍门票与雨林向导约$20(约145元)", "先从上悬崖震撼俯瞰65米银白水龙狂坠翠绿深渊，再随向导沿参天巨树与苔藓盘结的雨林木石栈道一路下抵奔涌雾气缭绕的谷底乱石潭！逆风扑面的冰凉水雾与横跨全谷的绚丽双彩虹让人大呼值回票价！", "谷底水花四溅如细雨，浑身微湿无比解暑畅快！"),
        blk("12:45-14:00", "meal", "宗戈瀑布彩虹悬崖露台炭烤英基西河鱼与蛋黄酱烤鸡午宴", "Terrasse des Chutes de Zongo", -4.7785, 14.9065, 86, "炭烤河鱼/蛋黄酱烤鸡+冰镇大象黑啤约86元", "一边凝望脚下奔腾咆哮的65米白瀑与热带彩虹，一边大啖刚果最香浓热烤鱼与冰啤，极致舒畅！", "饭后办理河畔木屋入住，趁午后暖阳在清静树荫稍作歇脚。"),
        blk("14:30-17:15", "walk", "英基西河（Inkisi River）上游翡翠平缓河滩原始林轻步与珍鸟猴群守望", "Upper Inkisi River Forest Trail & Birding", -4.7845, 14.9125, 0, "含于保护区门票", "漫步瀑布上游完全平静碧绿的英基西大河岸边，树梢常跳出可爱机警的森林猴群与绚丽蓝羽翠鸟，在指定安全浅沙区泡泡脚听林涛极为治愈！", "夕阳斜照雨林树梢金绿斑驳，彻底放空身心。"),
        blk("18:00-19:00", "checkin", "宗戈雨林平价木屋冲凉休整与聆听大瀑布夜幕轰鸣", "Zongo Forest Bungalow Evening", -4.7825, 14.9095, 0, "住宿已计入酒店预算", "洗净湿润雨林泥渍、穿长袖喷足防蚊液，在木屋廊台静看林间萤火虫点点飞舞！", "明天继续沿N1西南纵贯探秘白化盲鱼溶洞与刚果河奔海终极峡谷港城马塔迪！"),
        blk("19:15-20:45", "meal", "瀑布谷底微风下享烤肉炖菜与热姜茶晚宴", "Zongo Valley Evening Supper", -4.7785, 14.9065, 76, "烤鸡/炖牛肉米饭+热姜茶约76元", "枕着65米大瀑布宛如天然白噪音的柔和轰鸣沉沉安眠。", "定好明早07:30启程马塔迪大峡谷的闹钟！"),
      ]
    ),
    // Day 6
    day(
      "刚果河冲海天堑大峡谷：姆班扎恩古古盲鱼钟乳洞直抵海港马塔迪与钢铁悬索巨桥",
      "基桑图·宗戈瀑布与马塔迪",
      "cd-kisantu-zongo-matadi",
      220,
      75,
      "沿着平稳宽阔的N1公路继续西南纵贯240公里！上午先探海拔750米凉爽铁路古镇姆班扎恩古古（Mbanza-Ngungu）栖息着地球罕见无眼白化鱼的神秘地下溶洞，下午震撼驶入建于陡峭花岗岩峭壁之上、刚果河冲破最后大峡谷奔向大西洋的传奇深水海港——马塔迪（Matadi）！",
      "马塔迪城名在基孔戈语中意为“巨石”，全城房屋如重庆山城般错落攀附在刚果河畔垂直花岗岩崖坡上，1983年飞跨滚滚大河的宏伟悬索大桥更是刚果西部视觉奇观！",
      "夜宿马塔迪刚果河大峡谷观桥百年老旅馆。",
      [
        blk("07:15-07:55", "meal", "宗戈瀑布晨雾热早饭挥别65米彩虹雨林", "Zongo Dawn Breakfast", -4.7785, 14.9065, 46, "早饭热茶约46元", "迎着晨光最后看一眼蒸腾如玉带的瀑布水雾，08:00乘四驱驶回N1大动脉一路向西南进发！", "仅约1.5小时即抵海拔750米清凉如春的百年殖民铁路山镇姆班扎恩古古。"),
        blk("09:30-11:30", "attraction", "姆班扎恩古古神秘地下钟乳石洞（Grottes de Mbanza-Ngungu）：探寻珍稀无眼白化盲鱼！", "Mbanza-Ngungu Limestone Caves & Endemic Blind Fish", -5.2525, 14.8465, 55, "社区溶洞门票与向导手电筒服务约55元", "带头灯跟随当地地质向导步入清凉幽深的万年喀斯特溶洞水池，借手电光束亲眼目睹因亿万年栖息绝对黑暗而彻底退化双眼的全球极罕见濒危透明粉白盲鱼（Caecobarbus geertsii）悠然游弋！", "洞外百年殖民老蒸汽机车头旧站同样极具复古电影感！"),
        blk("11:45-12:45", "meal", "姆班扎恩古古山镇清凉露台炭烤山羊排与花生木薯叶午饭", "Auberge Cosmo Grill Mbanza-Ngungu", -5.2585, 14.8585, 70, "炭烤山羊排+木薯叶+姜汁饮约70元", "吹着海拔750米山镇凉风大啖喷香烤山羊，13:00继续沿风光壮丽的N1高原峡谷大道西南驰骋190公里直抵马塔迪！", "车窗外山势越来越陡峭雄峻，刚果河咆哮谷地近在眼前！"),
        blk("13:00-16:00", "drive", "穿越巴孔戈峻峭石山大道抵“非洲山城河港”马塔迪（190km N1）", "Drive Mbanza-Ngungu to Matadi Canyon Port (190km)", -5.8185, 13.4625, 220, "四驱包车南段摊销约220元", "刚果河在此切穿水晶山脉形成惊世骇俗的深邃花岗岩峡谷！高达百米的钢铁悬索巨桥马塔迪大桥（Pont Maréchal）横锁惊涛，万吨远洋货轮奇迹般逆流百余公里驶入峡谷港口，视觉震撼无双！", "牢记禁拍大桥军事哨卡与港口警戒区，仅在合法山顶观景台与酒店露台留影！"),
        blk("16:15-17:30", "attraction", "马塔迪贝维代尔山顶观景台（Belvédère）全景俯瞰刚果河大峡谷与1898年老铁路纪念碑", "Matadi Belvédère Canyon Overlook & 1898 Railway Monument", -5.8225, 13.4665, 20, "山顶向导小费约20元", "立于山城最高花岗岩瞭望台，俯瞰脚下宛如重庆混搭三峡的陡峭阶梯彩房、深褐奔涌的刚果大河与远方隐约可见的安哥拉对岸青峰！", "读懂百年前开凿马塔迪—金沙萨铁路打通中非内陆血脉的悲壮血泪史。"),
        blk("17:45-18:45", "checkin", "马塔迪百年悬崖观桥旅馆入住并吹河谷晚风休整", "Hôtel Métropole / Ledya Matadi Check-in", -5.8185, 13.4625, 0, "住宿已计入酒店预算", "洗去一天奔波，看点点航标灯与港城山坡万家灯火倒映在深邃滚滚的刚果河面上！", "备好充足睡眠，明天北返金沙萨途中顺访壮观的刚果英加水电站外围峡谷或一路轻松回归首都准备延长8日安全替代奇迹！"),
        blk("19:00-20:45", "meal", "马塔迪悬崖观桥餐厅炭烤刚果大石首鱼与咸鱼烩茄子晚宴", "Matadi Bridge View Grill", -5.8185, 13.4625, 84, "炭烤石首鱼+咸鱼Makayabu+斯柯尔冰啤约84元", "品尝刚果中央省地道河海交汇极鲜大鱼，为西部刚果河下游全景圆满高歌！", "早睡备战明早沿N1一路平稳北返金沙萨。"),
      ]
    ),
    // Day 7
    day(
      "西部刚果河走廊圆满收官：马塔迪北返金沙萨贡贝安全区、理箱与转场筹备",
      "金沙萨·贡贝安全区",
      "cd-kinshasa-gombe",
      220,
      0,
      "核心7日圆满闭环收官！上午沿全柏油N1大动脉从容北返350公里重回金沙萨贡贝安全绿区（约5.5小时平稳公路），洗尘换装二刷最爱的贡贝安全餐厅，并提前核对好延长8日由金沙萨直飞零战乱安全替代国——“千丘之国”卢旺达基加利的精彩衔接！",
      "至此，你在严密安保下已将刚果（金）西部最核心、最不可替代的文化生态明珠（全球唯一洛拉亚倭黑猩猩、利文斯通急流、刚果国家博物馆、1900基桑图百年植物园、65米宗戈飞瀑、盲鱼溶洞与马塔迪大峡谷）全部稳稳收入囊中！",
      "夜宿金沙萨贡贝安全客舍。",
      [
        blk("07:30-08:15", "meal", "马塔迪悬崖早晨热咖啡与法棍简早告别山城大河港", "Matadi Morning Departure", -5.8185, 13.4625, 42, "早饭咖啡约42元", "告别陡峭壮观的马塔迪花岗岩峡谷与悬索大桥，08:15登上认证四驱专车沿N1平坦大道一路北归金沙萨！", "车上备齐矿泉水、甜芒果与烤花生路粮。"),
        blk("08:30-14:00", "transit", "沿着全柏油N1刚果西部黄金动脉350公里平稳北返金沙萨贡贝区", "Secured 4x4 Return Drive Matadi to Kinshasa Gombe (350km N1)", -4.3025, 15.3085, 220, "4日西部包车返程摊销约220元", "穿行翠绿巴孔戈丘陵与整洁红土城镇，中午在姆班扎恩古古或基桑图短停喝杯姜汁热餐拉伸，午后14:00趁金沙萨晚高峰前稳稳回到严密门禁的贡贝修道院安全客舍！", "取回此前寄存的主箱行李，洗去西部山河尘土！", tg("认证四驱专车返程", "马塔迪 → 姆班扎恩古古 → 基桑图 → 金沙萨贡贝安全区(350km N1)", "与去程同认证司机包干四日闭环往返，全程走全柏油N1大动脉", "08:30准点发车，约14:00-14:30晚高峰前抵贡贝最顺畅", "含于4日包车日均摊销约220元", 220, "直接送入贡贝修道院/酒店保安大院内，安全零接驳漏洞", "精准避开金沙萨傍晚极度拥堵的进城长龙！", "再次提醒：给明后天赴FIH机场离境单独留好一张全新55美元现钞（核查是否需现场缴Go-Pass离境费）！")),
        blk("12:00-12:45", "meal", "基桑图/沿途驿站热牛肉串与现切甜菠萝快捷午休", "Kisantu Highway Lunch Stop", -5.1285, 15.0685, 52, "烤肉串+甜菠萝+姜汁饮约52元", "快速吃顿地道热串解解乏，再奔最后两小时返都路段！", "顺手买一大袋刚果中央省现烤脆花生带在路上吃。"),
        blk("14:30-15:45", "checkin", "重返金沙萨贡贝安全客舍痛快洗浴与重整全部行装", "Gombe Kinshasa Return Check-in", -4.3025, 15.3085, 0, "住宿已计入酒店预算", "洗净泥泞换上清爽城装，把刚果（金）西部一周的珍贵照片全部云端双备份！", "顺道确认明天金沙萨文化深度档案日与后天飞赴安全替代国卢旺达基加利的RwandAir/埃航电子机票！"),
        blk("16:00-17:30", "walk", "贡贝安全院落庭院整理“刚果（金）东部世界遗产安全档案”行前功课", "Eastern DRC UNESCO Heritage & Safe Alternative Briefing", -4.3025, 15.3085, 0, "免费行前功课", "仔细阅读外交部对北基伍/南基伍高危预警与维龙加、卡胡兹-比埃加两座世界自然遗产的完整地理资料，明确为何必须绕开战火带、经由安全的卢旺达侧安全仰望同一条维龙加火山山脉！", "珍爱生命、科学规划才是现代硬核探险家的真正智慧！"),
        blk("18:30-20:30", "meal", "贡贝Chez Bibiche或Chez Flore炭烤山羊排与刚果烤鸡核心收官晚宴", "Kinshasa Gombe Core-7 Celebration Supper", -4.3085, 15.2945, 88, "焦香炭烤山羊排+香蕉叶焖鱼+大象黑啤约88元", "举杯欢庆核心7日平安零失误拿下全球唯一倭黑猩猩、利文斯通急流与65米宗戈飞瀑！", "早睡养神，明天在金沙萨做最后一场人文探索并备战飞往洁净千丘国度卢旺达！"),
        blk("20:45-21:30", "free", "清点刚果法郎余款与准备55美元Go-Pass现金预备", "Go-Pass & Currency Check", -4.3025, 15.3085, 0, "免费", "确认全部新美元纸币平整无撕口破损，留妥明天餐费与送机车资。", "安稳好眠。"),
      ]
    ),
    // Day 8
    day(
      "金沙萨文化档案终章：刚果音乐与手工艺深读 + 东部世界遗产安全评估（为转场卢旺达蓄势）",
      "金沙萨·贡贝安全区",
      "cd-kinshasa-gombe",
      115,
      45,
      "延长8日严谨起笔！上午在贡贝安全绿区深入参观法国文化中心（Halle de la Gombe）专题展与金沙萨老城大教堂，系统整理刚果（金）东部两大世界遗产（维龙加尼拉贡戈熔岩湖 & 卡胡兹-比埃加东部低地大猩猩）的珍贵生态人文档案，留足充裕精力准备明早乘航班东飞安全洁净的卢旺达基加利！",
      "由于刚果（金）东部武装冲突严峻且恩吉利机场出关流程复杂耗时，在金沙萨预留从容收官日与线上值机缓冲极其稳妥，确保安全优雅告别刚果盆地心脏。",
      "续住金沙萨贡贝安全客舍，明早提前4.5小时赴FIH机场飞抵卢旺达基加利！",
      [
        blk("08:30-09:30", "meal", "贡贝法式烘焙馆牛油可颂、咸派与基伍单品热拿铁慢早餐", "Boulangerie Patisserie Gombe", -4.3025, 15.3015, 58, "可颂+咸派+基伍热拿铁约58元", "在明亮空调咖啡座品着出自刚果东部基伍高地的顶尖咖啡豆，感叹这片丰饶而多灾土地的无尽魅力与韧性。", "09:45由可靠专车送赴贡贝核心艺文场馆。"),
        blk("10:00-12:00", "attraction", "金沙萨法国文化中心（Institut Français / Halle de la Gombe）刚果当代生态与音乐档案展", "Institut Français de Kinshasa (Halle de la Gombe)", -4.3035, 15.3055, 25, "展馆免费/专题影展约25元", "中非最富活力的开放文化地标！在此常可观摩关于刚果盆地雨林保护、维龙加生态危机影像纪录以及刚果伦巴大师百年风云特展，绿荫书店更是深度读懂刚果（金）全景的窗口！", "院内安保极其严密，点杯冰咖啡翻阅珍稀东非大裂谷摄影画册极有收获。"),
        blk("12:15-13:30", "meal", "贡贝修道院树荫食堂红酒炖牛肉与清蒸刚果河鱼干净午宴", "Procure Sainte-Anne Garden Table", -4.3025, 15.3085, 68, "红酒炖牛肉+清蒸河鱼+热柠檬茶约68元", "享受离境前最令人放心的洁净卫生热餐，彻底养护好肠胃迎接明日跨国飞行！", "午后拜访1947年刚果（金）圣母大教堂并完成安全手信采买。"),
        blk("13:45-15:45", "attraction", "圣母大教堂（Cathédrale Notre-Dame du Congo）外览与贡贝合规咖啡可可手信采买", "Cathédrale Notre-Dame & Gombe Approved Shops", -4.3245, 15.2985, 115, "全天安全专车摊销约115元，参观免费", "瞻仰承载金沙萨厚重现代史的红砖圣母大教堂（牢记严禁拍周边路检士兵！），随后于贡贝大型安全超市（Kin Marché / Hasson）购入真空密封的刚果基伍单品咖啡豆与黑胡椒，把口袋剩余刚果法郎花光！", "16:00前早早回到贡贝安全大院彻底封箱！"),
        blk("16:15-17:45", "walk", "彻底打包封箱、核对55美元Go-Pass现金与卢旺达50美元落地签预备", "Kinshasa Final Pack & Kigali Visa Prep", -4.3025, 15.3085, 20, "杂项耗材约20元", "复核三证一钞：①护照+黄热病小黄本原件；②明天FIH飞KGL电子联程机票；③全新55美元现金备付刚果金Go-Pass离境费；④全新50美元现金办卢旺达基加利30天落地签！", "预约明早提前4.5小时从贡贝发车的酒店可靠送机专车！"),
        blk("18:30-20:30", "meal", "贡贝二刷传奇蛋黄酱烤鸡Poulet Mayo与普里姆斯冰啤告别刚果（金）晚宴", "Kinshasa Farewell Poulet Mayo Supper", -4.3095, 15.2825, 86, "蛋黄酱烤鸡+甜芭蕉+普里姆斯大瓶啤约86元", "为平安顺利走完刚果（金）西部传奇文化与全球唯一倭黑猩猩之旅干杯，明天腾空飞越两千公里战乱带直抵“非洲新加坡”安全天堂卢旺达！", "早睡备战明晨提前出发恩吉利机场！"),
        blk("20:45-21:30", "free", "给家人发送明日飞抵卢旺达基加利精确航班号", "Flight Notice", -4.3025, 15.3085, 0, "免费", "确认所有充电宝与相机电池全入随身背包。", "定好早起闹钟安心入睡。"),
      ]
    ),
    // Day 9
    day(
      "高空跨越战乱带直抵“非洲新加坡”：金沙萨飞抵零风险安全替代国卢旺达基加利！",
      "安全替代实操线：卢旺达基加利与维龙加火山链",
      "cd-rwanda-kigali-volcanoes",
      1880,
      365,
      "【高安全实操转场日】彻底绕开刚果（金）东部高危武装冲突带！从金沙萨恩吉利机场（FIH）搭乘卢旺达航空（RwandAir）或埃航跨非洲航班仅约2.5小时平稳东飞直降全非洲最安全、最洁净的花园首都——卢旺达基加利（KGL）！落地50美元办妥卢旺达落地签，瞬间切入无尘零塑料袋的千丘绿城！",
      "这一步是整趟延长8日最明智也最负责任的规划决策：拒绝把生命暴露于北基伍战火，通过2.5小时安全直飞无缝衔接同一条壮丽的东非大裂谷维龙加火山山脉与大猩猩生态圈！",
      "夜宿基加利安全绿丘花园民宿（Yambi / Quiet Haven）。",
      [
        blk("06:30-07:10", "meal", "贡贝客舍清晨简早并提前4.5小时启程恩吉利机场避堵", "Gombe Early Airport Departure", -4.3025, 15.3085, 42, "早饭约42元", "宁可早到候机厅发呆，绝不赌金沙萨卢蒙巴大道早高峰堵车！核对护照、黄热病小黄本与55美元Go-Pass现金登车！", "全程酒店认证专车点对点送至航站楼出发层。"),
        blk("07:15-08:45", "transit", "认证专车穿越城郊直抵金沙萨恩吉利机场办Go-Pass与出境值机", "Gombe to N'Djili Airport (FIH) + Go-Pass Check", -4.3858, 15.4446, 210, "送机专车210元(另按需现场缴$55 Go-Pass若机票未含)", "在出发厅先核实机票是否已含Go-Pass税费（未含则于指定柜台付$55新钞领收据贴登机牌），礼貌配合出境查验，切勿在航站楼内拍照！", "安稳步入候机大厅告别庞大喧闹的金沙萨。", tg("酒店送机专车 + 区域国际直飞(RwandAir)", "金沙萨 FIH → 卢旺达基加利 KGL (飞行约2小时30分)", "提前3-6周官网购RwandAir金沙萨直飞基加利航班（亦可选埃航/肯航当日转机）", "午间起飞约2.5小时直降基加利国际机场", "机票约1,600元 + 送机210元 + 基加利接机70元", 1880, "FIH出境专柜先核验Go-Pass与小黄本；KGL落地整洁如欧洲机场，5分钟办妥落地签！", "彻底高空跨越刚果（金）东部战乱区，零风险衔接同一条维龙加火山生态带！", "重要提醒：卢旺达全国**严格禁用一次性塑料袋**，入境前务必把行李中所有塑料购物袋清理干净改为布袋/收纳袋！")),
        blk("11:30-15:00", "transit", "搭乘卢旺达航空仅2.5小时平稳降落基加利（KGL）并50美元办妥落地签", "Flight Kinshasa (FIH) to Kigali (KGL) & Rwanda VOA", -1.9686, 30.1395, 365, "卢旺达30天旅游落地签$50(约365元，支持刷Visa或美元现金)", "走出机舱瞬间会被基加利一尘不染的柏油大道、繁花绿树与井然有序的交通震撼——难怪获称“非洲新加坡”！落地办35元MTN Rwanda大流量卡、刷卡办妥落地签，15分钟打车直抵绿丘花园民宿！", "治安安全到半夜独自在街上散步都毫无心理压力！", tg("基加利机场正规出租 / Yego网约车", "基加利国际机场 KGL → 基米胡拉/雅姆比绿丘客栈(8km)", "到达厅办MTN Rwanda卡后使用官方正规打表出租或本地Yego App仅约$8-$10进城", "车程仅15分钟，道路洁净平坦如花园", "RWF 10,000-12,000(约70元)", 70, "KGL小巧极洁净航站楼出关即见官方换汇、MTN与正规打表计程车队", "从高度警觉的金沙萨瞬间切换进全球最安全洁净的非洲花园首都！", "切记配合海关塑料袋环保抽查，使用布袋收纳。")),
        blk("15:30-16:30", "checkin", "基加利绿丘高分花园民宿入住与阳台俯瞰千丘夕阳", "Yambi / Quiet Haven Kigali Check-in", -1.9685, 30.0885, 0, "住宿已计入酒店预算", "洗个痛快热水澡，站在山丘大阳台喝一杯清香卢旺达红茶，紧绷一周的神经彻底释放！", "请热情无比的卢旺达房东协助预订后天穆桑泽火山国家公园追竹林金丝猴或登山许可！"),
        blk("16:45-18:00", "walk", "基米胡拉（Kimihurura）鲜花洁净绿荫大道自由步行漫游与Inema当代艺廊", "Kimihurura Flower Boulevards & Inema Arts Center", -1.9525, 30.0895, 0, "免费自由漫步与参观艺廊", "自由自在把相机挂在胸前安心扫街！打卡充满蓬勃生机的Inema当代非洲艺术中心，看年轻卢旺达画师用鲜亮笔触描绘新生与希望！", "这一刻你会无比庆幸选择了安全替代路线！"),
        blk("18:30-20:30", "meal", "Repub Lounge千丘山坡全景餐厅炭烤基伍湖罗非鱼与维龙加精酿接风大餐！", "Repub Lounge Kimihurura Kigali", -1.9535, 30.0855, 88, "整条炭烤罗非鱼+山羊串分享+维龙加精酿约88元", "对着星光满坡的千丘绝美夜景大啖焦嫩湖鱼与香烤山羊串，彻底沉浸在东非最安全优雅的夜色中！", "明天深入了解卢旺达浴火重生的动人现代史，随即北上2小时直抵雄伟的维龙加火山山脉！"),
        blk("20:45-21:30", "free", "整理基加利次日人文路线与购买火山国家公园行程确认", "Kigali & Virunga Prep", -1.9685, 30.0885, 0, "免费", "核对卢旺达发展局（Visit Rwanda）官网关于金丝猴追踪（仅$100超高性价比！）与比索凯火山口湖徒步（仅$75！）的官方许可！", "彻底放松甜睡。"),
      ]
    ),
    // Day 10
    day(
      "历史反思与维龙加火山脉序曲：基加利纪念馆、卢旺达红波旁咖啡与北抵穆桑泽五火山脚",
      "安全替代实操线：卢旺达基加利与维龙加火山链",
      "cd-rwanda-kigali-volcanoes",
      75,
      0,
      "上午参观全球极具和平教育意义的基加利大屠杀纪念馆（深刻对照中东非大湖区历史创伤与当代和解奇迹），打卡女性合作社顶级咖啡殿堂，午后乘丝滑准点空调班车仅2.5小时沿绝美千丘梯田盘山直抵海拔1850米——与刚果（金）维龙加一脉相承的卢旺达火山国家公园门户穆桑泽（Musanze）！",
      "维龙加火山群（Virunga Mountains）横跨刚果（金）、卢旺达与乌干达三国！站在完全和平安全的卢旺达穆桑泽镇抬头仰望高达4507米的卡里辛比与五座连绵火山锥，既满足了对维龙加世界遗产地质带的所有向往，又拥有100%安全保障！",
      "连住穆桑泽火山脚高分花园客栈或红岩社区文化营（Red Rocks）。",
      [
        blk("08:00-08:50", "meal", "Question Coffee世界金奖女性合作社红波旁手冲与牛油果酸种早午餐", "Question Coffee Café Kigali", -1.9515, 30.1045, 76, "红波旁单品手冲+牛油果水波蛋吐司约76元", "品尝一杯让全球咖啡冠军盛赞的卢旺达水洗红波旁单品，果香明亮清澈如花茶！", "09:00叫摩托车/正规车10分钟前往吉索齐山丘纪念馆。"),
        blk("09:15-11:30", "attraction", "基加利大屠杀纪念馆（Kigali Genocide Memorial）和平与和解历史深度参访", "Kigali Genocide Memorial (Gisozi)", -1.9308, 30.0608, 0, "免费入馆(强烈推荐租中文/英文语音导览约$15自愿支持)", "庄严肃穆的玫瑰纪念花园与发人深省的历史展厅，深沉还原1994年悲剧如何影响整个中东非大湖区（包括此后数十年刚果金东部动荡的历史根源！），更见证卢旺达如何以惊人魄力实现种族和解跃升非洲模范国度！", "请保持庄重着装与绝对安静，切勿在室内展厅拍照。"),
        blk("11:45-12:45", "meal", "基加利国民Melange热菜自助38元能量午餐", "Melange Local Buffet Kimihurura", -1.9565, 30.0895, 52, "丰盛国民自助大盘+树番茄+热姜茶约52元", "一盘塞满牛油果、蒸红薯、烤绿芭蕉与香浓牛肉的洁净热饭仅50元！饭后赴尼亚布戈戈现代客运站登车北上火山山脉！", "卢旺达大巴准点整洁如欧洲！"),
        blk("13:15-16:00", "transit", "Virunga Express空调快车盘绕绝美千丘梯田2.5小时直抵火山门户穆桑泽", "Kigali to Musanze (Ruhengeri) Virunga Express Coach (95km)", -1.4985, 29.6345, 45, "空调直达快车仅RWF 2,500(约15元)+打车30元合计45元", "行驶在全非洲路况最优良洁净的盘山景观柏油道上！连绵万顷的翠绿梯田山丘如翡翠波浪起伏翻涌，骤然间五座高耸入云的维龙加四千米巨型火山锥刺破蓝天矗立眼前！", "16:00平稳抵达清凉如春的海拔1850米火山门户穆桑泽！", tg("空调城际高速中巴(Virunga Express / Volcano Express)", "基加利Nyabugogo总站 → 绝美千丘山路 → 穆桑泽(Musanze，95km)", "直接赴车站Virunga Express正规窗口刷现金/卡买对号票，每15-20分钟一班！", "车程约2.5小时，全线丝滑柏油无坑洼", "RWF 2,500(约15元！)", 45, "穆桑泽中心干净巴士站下车，5分钟出租或摩的即抵Red Rocks/Amahoro客栈", "仅花15元即可从基加利无缝抵达与刚果（金）共享的雄伟维龙加火山山脉脚下！", "山脚夜晚海拔高仅12-15°C极其凉爽零蚊虫，记得取出抓绒外套！")),
        blk("16:15-17:15", "checkin", "穆桑泽红岩生态文化营地入住并仰望夕阳五座火山锥", "Red Rocks / Amahoro Musanze Check-in", -1.4985, 29.6345, 0, "住宿已计入酒店预算", "安顿好干净文艺的山脚花园小屋，在屋顶观景台对着萨比尼奥（Sabyinyo）与比索凯（Bisoke）火山云海深吸凛冽山风！", "确认明晨06:30赴火山国家公园总部基尼吉（Kinigi）开启维龙加竹林珍稀金丝猴追踪或比索凯火山湖攀登！"),
        blk("17:30-18:45", "walk", "穆桑泽红岩社区传统香蕉酿酒体验与传统鼓舞互动", "Red Rocks Banana Beer Brewing & Community Walk", -1.4985, 29.6345, 30, "社区文化体验小费约30元", "看热情开朗的卢旺达村落大妈用传统木槽踩榨高山小甜蕉与高粱发酵手工香蕉酒（Urwagwa），欢歌笑语暖彻火山脚！", "所有消费直接资助当地前盗猎者转型的环保家庭！"),
        blk("19:00-20:45", "meal", "La Paillotte穆桑泽老牌庭院炭烤整条基伍湖罗非鱼与山羊串晚宴", "La Paillotte Musanze", -1.4995, 29.6355, 86, "炭烤整条罗非鱼+山羊串+维龙加啤酒约86元", "在海拔近两千米的凉爽火山夜大快朵颐鲜烤湖鱼，明晨正式踏入与刚果（金）维龙加一脉相连的神秘云雾竹林！", "早睡备妥登山鞋与抓绒防水衣！"),
      ]
    ),
    // Day 11
    day(
      "零风险圆梦维龙加火山链：卢旺达火山国家公园竹林追濒危金丝猴 + 戴安·弗西大猩猩科研殿堂！",
      "安全替代实操线：卢旺达基加利与维龙加火山链",
      "cd-rwanda-kigali-volcanoes",
      115,
      795,
      "完美安全替代刚果（金）战乱区维龙加的灵魂高光日！清晨踏入与刚果（金）一墙之隔、同属维龙加火山生态带的卢旺达火山国家公园（Volcanoes NP）高海拔竹海云林，花仅$100许可近距离屏息追踪全球极度濒危、仅存维龙加一地的灵动“金丝猴（Golden Monkeys）”家族！下午参观震撼世界的艾伦·德杰尼勒斯戴安·弗西大猩猩科研校园！",
      "（预算充裕达万元级的大猩猩铁粉亦可将今日无缝升级为卢旺达侧官方山地大猩猩追踪$1,500或北跨仅1.5小时入乌干达布温迪$800安全追踪山地大猩猩！而100美元的金丝猴竹林追踪+戴安弗西大猩猩科技馆则将性价比与生态深度做到极致！）",
      "续住穆桑泽火山脚花园客栈。",
      [
        blk("06:00-06:40", "meal", "Migano Café火山脚热早饭与驱车15分钟抵基尼吉公园总部", "Migano Café Early Breakfast to Kinigi HQ", -1.4975, 29.6335, 58, "火山早饭+拿铁约58元", "穿戴高帮防泥徒步鞋、耐磨长裤、防水冲锋衣与园艺手套（防竹林荨麻），06:45准点抵基尼吉（Kinigi）火山公园总部欣赏迎宾传统Intore战舞、核验许可分队！", "高海拔竹林空气清冽香甜、零一丝战乱隐患、满山微笑的卢旺达公园向导！"),
        blk("07:15-11:45", "attraction", "卢旺达火山国家公园（维龙加火山链）云雾翠竹林近距追踪全球极罕见濒危金丝猴家族！", "Volcanoes National Park Golden Monkey Tracking (Virunga Massif)", -1.4225, 29.5585, 725, "官方Visit Rwanda金丝猴追踪许可$100(约725元；可自愿升级山地大猩猩$1500)", "穿行于海拔2600米仙气缭绕的翠绿巨竹海洋与古老火成岩火山坡！骤然间数十只披着耀眼金橙皮毛、活泼好动如林间闪电的濒危维龙加金丝猴（Cercopithecus kandti）从漫天竹梢飞跃而下，在离你不到三米处啃嫩竹笋翻跟头，萌化人心！", "抬头便是同脉连绵进入刚果（金）的云雾四千米火山峭壁，震撼又100%安心！"),
        blk("12:00-13:15", "meal", "Migano Café穆桑泽柴火披萨与高山手冲庆功午宴", "Migano Café Musanze Lunch", -1.4975, 29.6335, 84, "柴火窑烤薄披萨+手冲咖啡约84元", "带着满满金丝猴飞跃神照回到火山小镇大口吃热披萨，洗净鞋边肥沃火山泥稍歇片刻！", "13:45驱车10分钟步入世界最美野生动物科研地标——戴安·弗西大猩猩园区！"),
        blk("14:00-16:30", "attraction", "戴安·弗西大猩猩基金艾伦校园（Ellen DeGeneres Campus）：沉浸式大猩猩全景科研馆与生态步道！", "Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund", -1.4565, 29.5915, 70, "外籍科研馆建议捐助参观约$10(约70元)", "耗资千万美元以火山玄武岩与原木打造的建筑神迹！360度球幕全景剧场让你仿佛置身大猩猩群落、亲看传奇科学家戴安·弗西当年在卡里索克营地留下的手写笔记与真实银背骨骼标本，深度了解横跨刚果（金）/卢旺达/乌干达三国的维龙加生态保育全史！", "建筑窗框直接把巍峨萨比尼奥火山当成活体挂画，审美与深度双天花板！"),
        blk("16:45-18:00", "walk", "布哈拉/鲁洪多双子碧绿高山湖边缘远眺夕阳火山群（或穆桑泽熔岩隧道轻探）", "Musanze Volcanoes Foothills & Twin Lakes Sunset Glimpse", -1.4825, 29.6850, 115, "全天穆桑泽周边包车拼摊约115元", "驱车东拐25分钟抵翠绿梯田环抱的布雷拉与鲁洪多双子高山湖（Twin Lakes Burera & Ruhondo）高坡，夕阳将五座四千米维龙加火山完美倒映于如玉碧水之上！", "美如云南泸沽湖混搭富士山五湖！"),
        blk("18:30-20:30", "meal", "Red Rocks社区厨房东非传统香蕉花生炖牛肉Agatogo与篝火晚宴", "Red Rocks Community Kitchen Musanze", -1.4985, 29.6345, 72, "传统Agatogo炖肉+本地香蕉酿试饮约72元", "在星光火山脚享温暖农家料理，明早继续沿火山脉西行1.5小时直奔绝美基伍大湖畔，从100%安全的卢旺达岸隔水遥望刚果（金）尼拉贡戈活火山雄姿！", "早睡休养。"),
        blk("20:45-21:30", "free", "整理今日竹林金丝猴与双子湖绝景照片", "Photo Backup", -1.4985, 29.6345, 0, "免费", "确认明早带泳衣——基伍湖是东非罕见无鳄鱼无河马无血吸虫可放心畅泳的翡翠大湖！", "好梦。"),
      ]
    ),
    // Day 12
    day(
      "安全岸遥望尼拉贡戈活火山：西抵基伍大湖吉塞尼（鲁巴武）碧水白滩、咖啡独木舟与夜捕渔歌",
      "安全替代实操线：卢旺达基加利与维龙加火山链",
      "cd-rwanda-kigali-volcanoes",
      65,
      145,
      "【地理奇观安全观测最高智慧】从穆桑泽西驰1.5小时直抵东非大裂谷最深邃迷人的宝石大湖——基伍湖（Lake Kivu）北岸明珠吉塞尼（Rubavu）！在100%和平安全的卢旺达洁净湖滨白滩畅泳喝手冲，抬头向正北清晰凝望仅20公里外耸立于刚果（金）境内的传奇尼拉贡戈活火山（3470米）喷烟锥影！",
      "切记仅在卢旺达鲁巴武安全境内赏湖观火山，**绝不越过吉塞尼-戈马陆路口岸踏入刚果（金）北基伍冲突区**！傍晚欣赏基伍湖独一无二的“夜捕银鱼三体独木舟大合唱”非遗奇观！",
      "夜宿基伍湖崖景生态木屋（Inzu Lodge / Discover Rwanda Gisenyi）。",
      [
        blk("08:00-08:45", "meal", "穆桑泽清晨咖啡早点并乘直达快车1.5小时西抵基伍湖畔", "Musanze to Rubavu (Gisenyi) Departure", -1.4985, 29.6345, 44, "早饭咖啡约44元", "搭乘准点洁净空调班车沿着连绵翠绿火山灰土豆田与松林坡一路西驰62公里直抵湛蓝无际的基伍大湖！", "一路下坡空气渐暖，充满地中海湖畔度假气息！"),
        blk("09:00-10:45", "transit", "Virunga空调班车沿维龙加火山南麓62公里丝滑西抵吉塞尼基伍湖岸", "Musanze to Gisenyi / Rubavu Lake Kivu Coach (62km)", -1.7065, 29.2615, 35, "空调巴士约RWF 2,000(约12元)+湖畔出租23元", "当辽阔如海洋般的翡翠基伍大湖与正北方高耸云霄的刚果（金）尼拉贡戈巨型火山轮廓同时闯入眼帘时，整车惊呼连连！", "安全入驻居高临下俯瞰大湖与远方火山的网红Inzu生态木屋！", tg("空调城际巴士(Virunga / Ritco)", "穆桑泽总站 → 维龙加火山南麓大道 → 吉塞尼(Rubavu，62km)", "车站窗口直接购票，每20分钟一班干净准点", "约1小时30分平稳柏油直达", "RWF 2,000(约12元)", 35, "鲁巴武汽车站下车5分钟正规打表摩的/出租直达湖岸Inzu生态木屋", "极低成本无缝衔接维龙加火山与安全基伍大湖全景。", "安全重申：鲁巴武是卢旺达最受喜爱的休闲湖滨城，游玩范围严守卢旺达境内湖岸，绝不越界进入对岸戈马！")),
        blk("11:00-12:00", "checkin", "基伍湖崖Inzu生态木屋入住并凝望远方尼拉贡戈活火山锥影", "Inzu Lodge Lake Kivu Check-in", -1.7065, 29.2615, 0, "住宿已计入酒店预算", "安顿在绝美绿树斜坡帆布生态木屋，站在木露台透过望远镜清晰细赏刚果（金）尼拉贡戈活火山高耸平顶锥与缕缕白烟（晴朗暗夜偶尔可见山顶熔岩湖映红云底的微弱赤辉！），安全与震撼完美兼得！", "换好泳装漫步下山跳进全东非最安全的纯净大湖畅泳！"),
        blk("12:15-13:30", "meal", "Tam Tam基伍湖棕榈白沙滩现炸小银鱼Sambaza与炭烤罗非鱼午宴", "Tam Tam Beach Bar Rubavu Lake Kivu", -1.7015, 29.2545, 78, "酥炸基伍小银鱼+烤罗非鱼分享+冰啤约78元", "脚踩暖沙大嚼香酥满口鲜的基伍特产小银鱼Sambaza，随后放心跳入24°C无鳄鱼、无河马、无血吸虫的清澈湖水畅泳降温！", "湖岸绵长洁净如地中海度假小镇，彻底融化身心！"),
        blk("14:30-17:30", "attraction", "基伍湖翡翠水湾双人皮划艇与岸边火山温泉泡脚 + 刚果—尼罗河分水岭咖啡豆庄园探访", "Lake Kivu Kayaking, Nyamyumba Hot Springs & Coffee Trail", -1.7385, 29.2725, 145, "皮划艇向导+温泉及咖啡小体验合计约145元", "划轻巧皮划艇滑过倒映连绵青山的清澈碧湾，登岸去著名的尼亚姆巴天然火山地热泉（Nyamyumba Hot Springs，冒着70°C滚烫火山硫磺热气，见证地底活跃的维龙加岩浆脉动！）泡脚舒筋！", "傍晚17:30回到湖湾静候基伍湖最具感染力的非遗奇景——夜捕渔歌！"),
        blk("17:45-18:45", "walk", "基伍湖日落“三体独木舟渔民大合唱”奇观与远望火山暮色剪影", "Lake Kivu Singing Night Fishermen Sunset Departure", -1.7035, 29.2565, 30, "观赏免费(若登舟近距跟拍渔民小费约30元)", "夕阳沉湖瞬间，数十组由三艘长独木舟绑成巨翼的传统捕银鱼船队拉响马灯，百名渔夫齐声高唱宏亮雄浑、如浪涌般回荡湖面的古老基尼亚卢旺达号子鱼贯驶入紫金暮色，令人热泪盈眶！", "无愧东非大裂谷最浪漫动人的非物质文化奇观！"),
        blk("19:00-20:45", "meal", "Inzu崖景木台香草基伍鱼柳与现磨基伍湖庄园咖啡晚宴", "Inzu Lodge Terrace Dinner", -1.7065, 29.2615, 86, "炭烤湖鱼柳+鲜果沙拉+基伍单品咖啡约86元", "迎着柔风看着远方云端尼拉贡戈火山夜影与湖面点点渔火星海，品味无价的和平安宁！", "明天沿着绝美“刚果—尼罗河分水岭”千丘湖岸返归基加利，从容准备凯旋！"),
      ]
    ),
    // Day 13
    day(
      "绝美千丘归首都：基伍湖晨雾慢咖啡、穿行茶园云山返基加利与尼亚米兰博人文徒步",
      "安全替代实操线：卢旺达基加利与维龙加火山链",
      "cd-rwanda-kigali-volcanoes",
      85,
      55,
      "上午在基伍湖畔慢饮最后一杯基伍庄园现磨手冲、凝望绝美山湖告别，搭乘空调快车沿绵延翠绿高山茶园穿越“千丘之国”3.5小时丝滑返抵花园首都基加利！下午随卢旺达妇女中心向导漫步活力四射的尼亚米兰博（Nyamirambo）老街区感受真切温情！",
      "回程提前两天稳抵基加利不仅100%锁死国际回程航班零失误，更能深度逛透基加利极具温度的女性公益中心、手工艺大市集与现代美术馆！",
      "连住基加利奇米胡拉安全树荫客栈（Quiet Haven / Yambi）。",
      [
        blk("08:00-09:00", "meal", "Inzu湖崖木台现烙焦糖香蕉松饼与基伍湖单品黑咖啡告别早饭", "Inzu Lodge Lakeside Morning", -1.7065, 29.2615, 58, "焦糖香蕉松饼+庄园黑咖啡约58元", "趁清晨微风最后用长焦定格云开雾散的尼拉贡戈活火山全锥与澄澈基伍碧湖！", "09:15乘短驳赴鲁巴武现代总站搭乘直返基加利的空调大巴！"),
        blk("09:30-13:00", "transit", "Ritco/Virunga空调大巴穿越千丘茶园云山155公里丝滑返抵基加利", "Rubavu (Lake Kivu) to Kigali Highland Coach (155km)", -1.9441, 30.0619, 55, "空调巴士约25元+出租进奇米胡拉约30元", "穿行漫山起伏如翡翠地毯的高山茶园、翠绿香蕉林与云海峡谷，全柏油路面洁净平坦如欧陆阿尔卑斯，午后13:00准点回到花园首都基加利！", "入住安全繁华的奇米胡拉餐饮使馆区精品客栈！", tg("空调城际高速大巴(Virunga / Ritco)", "鲁巴武总站 → 穆桑泽/卡罗基茶山大道 → 基加利总站(155km)", "车站窗口即买即走，每20-30分钟发车准点可靠", "约3.5小时全线绝美千丘茶山风景", "RWF 4,500(约25元)", 55, "基加利总站出口乘正规打表车15分钟直抵奇米胡拉安全客栈", "仅花二十几元享全非洲最顶级的公路景观与准点交通！", "注意下车后同样严守无塑料袋环保习惯。")),
        blk("13:15-14:15", "checkin", "基加利奇米胡拉花园客栈入住换装并步行赴午饭", "Kimihurura Kigali Check-in", -1.9545, 30.0845, 0, "住宿已计入酒店预算", "洗去湖风，在整洁安全的林荫街区轻松漫步觅食，幸福感无敌！", "步行5分钟即达基加利口碑第一创意花园餐厅！"),
        blk("14:20-15:30", "meal", "Heaven树屋花园百香果烤鸡与椰奶木薯叶Isombe迟午宴", "Heaven Restaurant Kigali", -1.9545, 30.0625, 84, "百香果炭烤鸡+树番茄鲜果汁约84元", "尝鲜东非招牌清爽酸甜的鲜榨树番茄汁（Tree Tomato Juice），瞬间开胃回血！", "15:45前往基加利最具烟火与女性力量的老街区开展社区深度人文导览！"),
        blk("15:45-18:00", "attraction", "尼亚米兰博妇女中心（Nyamirambo Women's Center）百年老街人文步导与手工彩布工坊", "Nyamirambo Women's Center Guided Cultural Walking Tour", -1.9765, 30.0465, 85, "打车30元+公益人文步行导览约55元", "由当地充满自信的卢旺达女性志愿者带队穿梭色彩鲜亮、充满理发铺、裁缝街、清真寺与咖啡香的基加利最古老街区！参观用非遗手工编织Kitenge花布助数百名女性经济独立的公益工坊！", "所有导览收入100%资助当地免费图书馆与女性技能培训，温暖动人！"),
        blk("18:30-20:30", "meal", "Repub Lounge二刷烤罗非鱼或奇米胡拉现代东非烧烤晚宴", "Kimihurura Evening Grill Kigali", -1.9535, 30.0855, 86, "烤山羊串+罗非鱼分享+维龙加精酿约86元", "在晚风柔和的千丘灯火下与旅伴畅谈十五天从金沙萨刚果河到大湖维龙加火山链的壮阔对比思考！", "明天在基加利享受从容手信淘宝与咖啡收官日！"),
        blk("20:45-21:30", "free", "整理手信清单准备明日基米龙科手工艺与红波旁咖啡采购", "Kigali Souvenir Plan", -1.9545, 30.0845, 0, "免费", "准备囤齐卢旺达和平编织篮（Agaseke）、顶级波旁咖啡豆、高地白茶与基伍辣椒油Akabanga！", "安心甜睡。"),
      ]
    ),
    // Day 14
    day(
      "千丘之都艺术手信收官日：基米龙科彩虹大集市、和平编织篮、书店屋顶咖啡与告别宴",
      "安全替代实操线：卢旺达基加利与维龙加火山链",
      "cd-rwanda-kigali-volcanoes",
      65,
      30,
      "国际返程前的最后整日，彻底沉醉在基加利安全明媚的艺术、手作与世界顶流咖啡香气里！上午逛色彩炸裂的基米龙科超级市场淘卢旺达和平篮与超辣网红辣椒油Akabanga，午后在Inzora书店屋顶俯瞰千丘写完游记，把所有刚果（金）与卢旺达双境记忆温柔封箱！",
      "卢旺达的手工和平篮（Agaseke，象征原谅与和解的尖顶剑麻细编篮）、世界金奖红波旁咖啡豆与神级黄瓶“阿卡班加（Akabanga）”辣椒油是全非洲回头客最多的伴手礼！",
      "续住基加利奇米胡拉安全树荫客栈，明早仅15分钟直达机场轻松归汉！",
      [
        blk("08:30-09:30", "meal", "Inzora书店屋顶露台俯瞰千丘享胡萝卜蛋糕与双份澳白慢早餐", "Inzora Rooftop Café Kigali", -1.9465, 30.0885, 68, "烤蔬帕尼尼+胡萝卜蛋糕+澳白约68元", "在绿荫书香屋顶享受全非洲最文艺松弛的早晨，挑选两本非洲生态摄影佳作装进书包。", "09:45叫车赴基加利最生机勃勃的彩色大市场！"),
        blk("10:00-12:00", "walk", "基米龙科（Kimironko）超级彩色集市与Caplaki工艺村淘和平编织篮与Kitenge花布", "Kimironko Market & Caplaki Craft Village Kigali", -1.9485, 30.1125, 0, "免费逛市集(友好谈价自选)", "整洁有序到不像传统菜场的基米龙科市场堆满百种热带鲜果、手工编织几何和平篮（Agaseke）与色彩绚烂的非洲蜡染布，花几十元就能请场内裁缝现场1小时缝成电脑包或手提袋！", "顺道在Simba大超市囤满世界金奖卢旺达波旁咖啡豆、高山红茶与几小瓶火爆全球吃货圈的黄瓶Akabanga辣椒油（严密装袋放托运箱！）。"),
        blk("12:15-13:30", "meal", "基米胡拉国民Melange热菜自助或Question Coffee轻食午宴", "Kimihurura Lunch & Coffee", -1.9515, 30.1045, 64, "国民热菜大盘/烤鸡吐司+冷萃约64元", "最后美美地吃上一顿新鲜牛油果与浓香手冲，午后参观基加利现代艺术馆给整趟中东非人文画卷添最后一笔！", "顺路在干净街巷自由漫拍鲜花与蓝天。"),
        blk("13:45-15:45", "attraction", "坎特博物馆/卢旺达艺术博物馆（原总统行宫遗址）历史与当代雕塑展", "Rwanda Art Museum (Kanombe) / Kandt House Museum", -1.9475, 30.0525, 30, "博物馆外籍门票约30元", "走进优雅的德国探险家坎特百年故居自然历史馆（或机场旁现代艺术馆），串联起自尼罗河源头、刚果盆地至东非大裂谷的宏大人类探索地理脉络！", "16:00回到奇米胡拉客栈彻底理箱称重！"),
        blk("16:15-17:45", "walk", "客栈最终封箱称重、清零塑料袋检查与线上办理明日国际值机", "Kigali Final Packing & Check-in", -1.9545, 30.0845, 65, "全天打车摊销约65元", "仔细包裹库巴布、和平编织篮、咖啡豆与液态辣椒油放进托运行李中心；把剩余卢旺达法郎算好明日早餐与送机费，其余全数买成高地好茶！", "确认所有充电宝与相机锂电池全放随身背包。"),
        blk("18:30-20:30", "meal", "基加利Repub Lounge或Heaven花园盛大双境收官晚宴", "Kigali Grand Farewell Dinner", -1.9535, 30.0855, 90, "炭烤罗非鱼+山羊串+维龙加精酿约90元", "举杯向这趟兼具深邃勇气与最高安全智慧的15日史诗致敬——在刚果（金）西部凝望了全球唯一倭黑猩猩与65米宗戈飞瀑，又绕开东部战火在安全洁净的卢旺达圆梦维龙加火山竹林金丝猴与基伍大湖远眺尼拉贡戈！", "早睡备战明晨15分钟直达机场轻松飞返武汉！"),
        blk("20:45-21:30", "free", "三检护照、黄热病小黄本、电子行程单与明早送机车", "KGL Departure Document Check", -1.9545, 30.0845, 0, "免费", "确认提前24小时已锁定舒适长途靠窗/过道座。", "安稳好梦。"),
      ]
    ),
    // Day 15
    day(
      "基加利国际机场丝滑离境经亚的斯亚贝巴/伊斯坦布尔联程飞返武汉",
      "安全替代实操线：卢旺达基加利与维龙加火山链",
      "cd-rwanda-kigali-volcanoes",
      75,
      0,
      "在绿荫繁花的奇米胡拉慢享最后一杯卢旺达顶级红波旁手冲咖啡，仅15分钟车程抵达洁净高效的基加利国际机场（KGL），办理行李直挂武汉天河国际机场，满载刚果盆地与维龙加千丘火山的珍贵和平与生态档案平安凯旋！",
      "基加利国际机场全非洲效率与洁净度名列前茅，提前2.5-3小时抵达办妥值机出境轻松零烦恼；免税区更有优质波旁咖啡与精美和平编织篮最后补货。",
      "搭乘国际联程航班平安返抵武汉，圆满收官15日刚果（金）西部文化生态+卢旺达维龙加安全替代全览。",
      [
        blk("08:00-09:00", "meal", "基加利客栈或Question Coffee最后一杯红波旁单品咖啡告别早餐", "Kigali Farewell Morning Coffee", -1.9515, 30.1045, 52, "早饭+单品手冲约52元", "带着满满平安感恩心情细品最后一口非洲高地好咖啡，复核随身证件包与电子登机牌。", "礼貌向热情细致的卢旺达房东致谢“Murakoze cyane（非常感谢）!”。"),
        blk("09:15-09:45", "walk", "客栈退房最后确认托运箱锁妥与乘正规出租赴机场", "Kigali Check-out", -1.9545, 30.0845, 0, "免费", "确认全部瓶装Akabanga辣椒油均放在托运行李中以防随身安检受限。", "09:50出发仅15分钟即可抵航站楼！"),
        blk("09:50-10:15", "transit", "正规出租15分钟沿鲜花林荫道平稳直抵基加利国际机场（KGL）", "Kimihurura to Kigali International Airport (KGL)", -1.9686, 30.1395, 75, "送机正规出租约RWF 11,000(约75元)", "一路洁净整齐、零拥堵压力，15分钟轻松抵达KGL国际航站楼出发层！", "配合简洁有序的机场入口安检步入明亮值机大厅。", tg("正规机场出租 / 客栈送机", "奇米胡拉使馆区 → 基加利国际机场(KGL，约8km)", "前晚请客栈预订固定一口价送机车或使用Yego打表专车", "车程仅12-18分钟，起飞前2.5-3小时抵达极其充裕", "RWF 10,000-12,000", 75, "KGL国际出发层标识极清晰、工作人员礼貌高效", "全中东非最从容舒心、体验最佳的国际离境机场！", "值机时核实托运行李牌直挂最终目的地武汉（WUH）。")),
        blk("10:25-11:50", "checkin", "KGL国际联程值机行李直挂武汉与高效出境边检", "KGL International Check-in & Immigration", -1.9686, 30.1395, 0, "含于国际开口联程票", "在埃塞航空或土航柜台丝滑办妥全程登机牌与两件23kg行李直挂，高效出境通过安检。", "用口袋最后零碎卢旺达法郎在出发区买包高地红茶或咖啡糖果花光！"),
        blk("12:00-12:50", "meal", "基加利机场国际出发区热三明治与告别树番茄冰饮", "KGL Departure Lounge Café", -1.9686, 30.1395, 56, "热三明治+树番茄果汁约56元", "在干净明亮的候机咖啡厅惬意候机，给武汉家人播报登机与明日到达时间。", "最后核查相机与手机珍贵生态人文照片双备份完好。"),
        blk("13:05-13:45", "walk", "候机区回味15天全球唯一倭黑猩猩、65米宗戈飞瀑与维龙加竹林金丝猴档案", "KGL Gate Photo Review", -1.9686, 30.1395, 0, "免费", "一次把严谨风险规避、深度人文关怀与顶级生态奇观完美融为一体的非凡旅程！", "备好颈枕眼罩有序登机。"),
        blk("14:00-19:30", "transit", "登机经亚的斯亚贝巴/伊斯坦布尔联程飞返武汉天河国际机场", "KGL International Flight Home to WUH", -1.9686, 30.1395, 0, "国际回程已计入大交通", "宽体客机离开碧绿千丘的卢旺达腾空北归，次日平安降落武汉天河国际机场！", "返汉后务必按旅行门诊医嘱按时服完回程抗疟预防尾程药，并珍藏终身有效的黄热病小黄本！", tg("国际远程联程航班", "基加利 KGL → 亚的斯亚贝巴 ADD / 伊斯坦布尔 IST → 武汉 WUH", "KGL值机领取全程联程登机牌，托运行李直挂武汉天河机场", "主流午后至傍晚起飞，次日晚抵汉，总耗时约17-22小时", "含于金沙萨进基加利出开口联程票", 0, "KGL国际指廊洁净现代，登机体验一流", "安全闭环收官，零踏入冲突区却饱览中东非大裂谷精华。", "长途机舱多补温水、规律舒展双腿，祝归途顺风平安！")),
      ]
    ),
  ],
  costSummary: {
    wuhanRoundTripRmb: 7200,
    visaRmb: 1450,
    simRmb: 107,
    contingencyPerDayRmb: 175,
    note: "签证预算含刚果（金）行前贴纸签/官方邀请(~1,085元)+延长安全替代国卢旺达落地签($50≈365元)；SIM含金沙萨Vodacom(72元)+基加利MTN(35元)。按2-4人分摊西部认证安全专车估算（含武汉FIH进KGL出开口票、金沙萨→基加利直飞、洛拉亚倭黑猩猩、基桑图+宗戈瀑布+马塔迪、卢旺达火山国家公园金丝猴$100及全程高安保客栈食宿）：15日总预算约21,500-25,800元/人（若自愿升级卢旺达山地大猩猩$1,500另加约10,800元）。严正重申：绝不因低价诱惑擅闯东部冲突红区！",
  },
};
