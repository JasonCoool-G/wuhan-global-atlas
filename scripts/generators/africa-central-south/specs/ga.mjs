import { dep, sim, season, hotel, zone, rest, tg, blk, day, toMap } from "../helpers.mjs";

export const gaSpec = {
  slug: "ga-libreville-loango-lope-pongara",
  collection: "global_flagship",
  countryIso2: "GA",
  countryNameZh: "加蓬",
  regionLabel: "加蓬最后伊甸园·洛安戈冲浪河马与洛佩原始雨林",
  title: "加蓬15日最后伊甸园探秘：蓬加拉白滩海龟→跨加蓬铁路深入世遗洛佩追山魈林象→洛安戈白滩冲浪河马与低地大猩猩",
  segmentLabel: "7日利伯维尔-蓬加拉-跨加蓬铁路-世遗洛佩国家公园精华 / 15日含兰巴雷内史怀哲病院+让蒂尔港+洛安戈冲浪河马与大猩猩",
  intro: "88%国土被原始赤道热带雨林覆盖的“非洲最后伊甸园”！搭乘传奇跨加蓬铁路深入世界自然文化双遗产洛佩国家公园追踪上千只彩面山魈大军，再深入大西洋荒野白滩奇观——洛安戈国家公园亲眼见证森林象、非洲水牛与“冲浪河马”齐聚海滩的地球神迹！",
  details: "加蓬政局总体平稳且治安在中非国家中位居前列，更坐拥全球少有的零人工雕琢原始雨林生态！核心7日从几内亚湾优雅海滨首都利伯维尔乘船仅20分钟闯入蓬加拉国家公园红树林白滩，随后搭乘颇具探险浪漫色彩的跨加蓬铁路（Transgabonais）深入世界双遗产洛佩国家公园（Lopé NP）追寻千只彩面山魈、森林象与三千年新石器岩画；延长8日探访诺贝尔和平奖得主阿尔伯特·史怀哲百年奥果韦河畔医院旧址兰巴雷内，再短飞石油港让蒂尔港乘船挺进《国家地理》封神的洛安戈国家公园（Loango NP）追踪海滩冲浪河马、森林象与习惯化西部低地大猩猩！",
  score: {
    overall: 9.1,
    scenery: 9.6,
    culture: 8.2,
    value: 6.8,
    food: 8.1,
    transitEase: 6.4,
  },
  archetype: "风景与体验兼备",
  isSelfDriveRecommended: false,
  peakMonths: [6, 7, 8, 9],
  lowMonths: [3, 4, 10, 11],
  currency: { code: "XAF", symbol: "FCFA", rmbRate: 0.0119 },
  heroPhotos: [
    { title: "洛安戈国家公园大西洋白沙滩“冲浪河马”与森林象", searchQuery: "Loango National Park surfing hippos beach elephant Gabon" },
    { title: "世界双遗产洛佩国家公园赤道萨瓦纳与雨林山魈群", searchQuery: "Lope National Park savanna forest mandrills Gabon" },
    { title: "蓬加拉国家公园红树林细白沙滩与棱皮龟产卵湾", searchQuery: "Pongara National Park beach mangroves Libreville Gabon" },
    { title: "兰巴雷内奥果韦河畔阿尔伯特·史怀哲百年历史医院", searchQuery: "Albert Schweitzer Hospital Lambaréné Ogooué Gabon" },
  ],
  wuhanDeparture: {
    intro: "武汉无直飞，最免签丝滑首选经广州/成都转埃塞俄比亚航空经亚的斯亚贝巴（ADD）直抵利伯维尔国际机场（LBV），亦可经伊斯坦布尔（IST）或巴黎（CDG）联程直达！",
    details: "注意加蓬官方电子签（e-Visa）**仅限乘机抵达利伯维尔莱昂·姆巴国际机场（LBV）使用**！埃塞航空经亚的斯亚贝巴一程联运直飞LBV无需第三方过境签且行李直挂，淡季往返约6,800-9,500元；国内赴让蒂尔港（POG）可乘Afrijet/Fly Gabon 35分钟短飞轻松接驳洛安戈船运。",
    options: [
      dep(
        "埃塞航空亚的斯亚贝巴直抵利伯维尔（免过境签首选）",
        "武汉 WUH → 广州 CAN / 成都 TFU → 亚的斯亚贝巴 ADD → 利伯维尔 LBV",
        "埃塞俄比亚航空（ET）联程",
        "总耗时约19-25小时（含中转3-6小时）",
        7200,
        "中转免签、含两件23kg托运额度，落地LBV国际航站楼直接凭e-Visa授权书交费贴签入境最丝滑！"
      ),
      dep(
        "土耳其航空经伊斯坦布尔联程线",
        "武汉 WUH → 广州/上海/北京 → 伊斯坦布尔 IST → 利伯维尔 LBV",
        "土耳其航空（TK）联程",
        "总耗时约20-26小时",
        7800,
        "伊斯坦布尔免过境签且转机设施极佳，旺季常可补充舱位选择。"
      ),
      dep(
        "法航巴黎直飞利伯维尔（已有申根签备选）",
        "武汉 WUH → 北京/上海/香港 → 巴黎 CDG → 利伯维尔 LBV",
        "法国航空（AF）联程",
        "总耗时约20-26小时",
        8600,
        "航班班次极稳，出发前请核对巴黎戴高乐国际中转规定。"
      ),
    ],
  },
  foreignerRestrictions: {
    intro: "赴加蓬须提前在官方 **evisa.dgdi.ga** 平台申办电子旅游签（仅限乘机入境利伯维尔机场LBV，常规72小时-7天出批复，口岸缴费约70欧元现金或刷卡贴签），且**强制查验国际黄热病疫苗证书（小黄本）**！全境赤道雨林高发恶性疟疾，务必严格防蚊与遵医嘱服抗疟药！",
    details: "加蓬是中非人均GDP最高、政局相对平和且生态环境保存度堪称世界第一梯队的国家，但同时也是中非基础物价偏高的法语国家——利用本方案“首都平价民宿+跨加蓬国铁Setrag+洛佩村落客舍+洛安戈社区/门户拼船”组合策略，可将常规动辄五六万元的顶奢雨林行程大幅压至亲民可控档位！官方语言为法语，务必提前下载 **Google Translate 法语离线包**。",
    visaPolicy: "中国普通护照须提前通过加蓬移民局官方e-Visa平台（evisa.dgdi.ga）申请电子入境授权：常规单次30天旅游签费用约**70欧元 + 15欧元手续费（约680元，现场口岸付欧元现金或等值中非法郎贴签）**，需上传护照、照片、往返机票、首站酒店预订单及邀请/行程说明（常规3-7个工作日获批，务必提前2周申请并彩色打印批复函）。**硬性注意**：电子签仅适用于利伯维尔国际机场（LBV）空运入境！入境强制查验打满10天的**黄热病疫苗小黄本**！",
    drivingLicensePolicy: "本方案强烈不推荐自驾（`isSelfDriveRecommended: false`）：加蓬森林覆盖率高达88%，前往洛佩与洛安戈国家公园的陆路多为泥泞雨林伐木土路甚至完全无公路直通（洛安戈全靠让蒂尔港乘快艇/小飞机进出！）。搭乘传奇**Setrag跨加蓬铁路**、**Afrijet/Fly Gabon国内短飞**及公园官方持证四驱船艇才是唯一王道。",
    paymentAndCash: "中非法郎（XAF，与欧元固定绑定 1 EUR ≈ 655.96 XAF）为流通货币！利伯维尔大酒店、法资超市（Géant Casino / Prix Import）与Afrijet官网支持Visa卡，但小馆烤鱼、火车站购票、洛佩村落向导与兰巴雷内市场90%只收中非法郎现钞！强烈建议携带**足量欧元现钞**在利伯维尔机场/市区正规换汇或用BGFI Bank / Orabank / UBA银行ATM（优先Visa卡）取现。",
    localAppBarriers: "利伯维尔市区无Uber，主要依靠随处招手即停的红白正规本地出租车（市中心短途拼车仅500-1,000 XAF，包车约2,000-4,000 XAF，上车先法语谈价！）或客栈预约专车；跨加蓬铁路 **Setrag**（奥文多站Owendo出发）强烈建议提前1-2天到站凭护照买VIP/一等空调卧座票并留出铁路偶发晚点缓冲；离线地图用 **Maps.me / Organic Maps**。",
    permitsAndSafetyTips: [
      "【强制黄热病小黄本与重度防疟疾】无黄热病小黄本将被拒绝入境；加蓬为全境赤道雨林恶性疟疾高发区，出发前务必咨询旅行门诊规律服用抗疟预防药，穿浅色长袖长裤、随身喷30%+DEET驱蚊液并防洛佩/洛安戈雨林泥蚂蟥（备长筒袜与防蚂蟥绑腿）！",
      "【跨加蓬铁路时刻弹性提醒】Setrag跨加蓬客运列车（奥文多↔洛佩约6-8小时）因与重载锰矿货运共线常有1-3小时晚点，车厢空调极冷务必带厚卫衣、充电宝与干粮水，且返程国际航班前必须提前1整天回到利伯维尔缓冲！",
      "【洛安戈大猩猩追踪提前锁位与健康令】洛安戈国家公园习惯化西部低地大猩猩追踪（Atananga大猩猩家族）每天严格限极少数名额（常规仅4-6人/天！），务必提前1-3个月联系公园运营方预约并遵守佩戴N95医用口罩、感冒发烧禁止靠近的严格生物防疫铁律！",
      "【拍照禁令与首都治安】利伯维尔总体在中非治安温和，但夜晚避免步行偏暗海堤与老市场，打整包红白出租回客栈；严禁拍摄总统府、海滨军营、火车站军警与检查哨卡！",
      "【气候与干季观兽差异】干季6-9月是洛佩追踪千只山魈群与洛安戈看座头鲸跃水最佳期；11-2月则是蓬加拉与洛安戈海滩看地球最大棱皮龟夜间上岸产卵及海滩“冲浪河马”最活跃季！",
    ],
  },
  simOptions: [
    sim(
      "利伯维尔机场到达厅/市区门店（综合覆盖与网速第一）",
      "Airtel Gabon",
      62,
      "30天 / 10GB-15GB 4G高速流量 + 本地通话（支持Airtel Money）",
      30,
      2,
      true,
      "加蓬覆盖最广的头部运营商，利伯维尔、兰巴雷内、让蒂尔港及洛佩镇中心均有可靠信号！",
      "落地LBV机场出口或市区醒目红色Airtel营业厅持护照原件拍照实名开卡（约10分钟），花5,000 XAF（约60元）开10GB+月度流量包流畅耐用。",
      "https://www.airtel.ga/"
    ),
    sim(
      "本国老牌电信并列霸主（蓬加拉与洛佩沿线表现优）",
      "Moov Africa Gabon Telecom (Libertis)",
      58,
      "30天 / 12GB 4G流量套餐",
      30,
      2,
      true,
      "加蓬国有老牌电信旗下品牌Libertis（现Moov Africa），铁路沿线乡镇与让蒂尔港覆盖极佳，资费略低。",
      "持护照实名登记现场激活；结伴出行强烈建议一人买Airtel、一人买Moov Africa双网护航！",
      "https://www.moov-africa.ga/"
    ),
    sim(
      "国际数字eSIM（落地即刻联络接机不断联）",
      "Airalo / Nomad 加蓬eSIM（接入Airtel/Moov基站）",
      178,
      "15天 / 3GB-5GB 流量",
      15,
      1,
      false,
      "适合晚班抵达LBV机场担心营业厅关门的旅人，滑行落地即刻连网联络客栈接机。",
      "深入洛佩原始雨林与洛安戈国家公园核心泻湖区后所有运营商均无信号，出行前必下离线地图。",
      "https://www.airalo.com/gabon-esim"
    ),
    sim(
      "国内运营商国际漫游备份（保号接收银行验证码）",
      "中国移动无忧行 / 联通非洲漫游包",
      188,
      "14天境外漫游流量（主卡收国内短信）",
      14,
      1,
      false,
      "确保不拔国内主卡即可免费接收银行刷卡3DS与机票变更短信，数据走本地60元Airtel卡最划算。",
      "平时关闭国内卡数据漫游防止高额扣费。",
      "https://www.10086.cn/"
    ),
  ],
  seasons: {
    bestSeason: "6-9月（大旱季：洛佩千只山魈大聚会 + 洛安戈外海座头鲸跃水 + 零泥泞雨林徒步！）",
    intro: "加蓬横跨赤道，全年温暖多雨，仅有两个清晰干爽窗：**6-9月大旱季**（气温凉爽23-27°C、林间泥土干硬、洛佩山魈成千集结且海岸迎来座头鲸跃水！）与**12月底-2月小旱季**（热润晴朗，恰逢全球最大棱皮龟登陆蓬加拉/洛安戈白滩产卵与海滩冲浪河马高发奇观！）。",
    spring: season(
      "（3-5月大雨季）暴雨倾盆、雨林土路泥泞，但林木苍翠欲滴且游客极少。",
      "4-5月是一年降雨峰值，洛安戈部分陆路泥泞难以通行、河道涨水；适合错峰以利伯维尔、蓬加拉与兰巴雷内奥果韦河游船人文为主。",
      "24-31°C（极湿润）",
      "低（全年最淡季）",
      "全年较低（0.80x-0.90x）",
      "奔腾丰沛的奥果韦大河、生机勃勃的雨林兰花、低价错峰房源。"
    ),
    summer: season(
      "（6-8月大旱季巅峰）全加蓬全年颜值与体验天花板！干凉少雨、蚊虫最少、山魈千只齐出！",
      "受本格拉冷洋流北上润泽，赤道加蓬竟然在7-8月凉爽到仅22-26°C且几乎不降雨！此时是深入洛佩国家公园看上千只山魈大军过草甸、在洛安戈看座头鲸飞跃大西洋海面的绝对巅峰季！",
      "20-26°C（凉爽舒坦）",
      "高（欧美自然纪录片与观兽旺季）",
      "全年最高（1.18x-1.32x）",
      "洛佩千只山魈奇观、大西洋座头鲸跃水、凉爽少泥雨林追踪大猩猩！"
    ),
    autumn: season(
      "（9-11月旱转雨季）9月尚承旱季尾巴极佳；10-11月阵雨回归且首批巨型棱皮龟抵滩产卵！",
      "9月兼得干爽路况与鲸群尾声；11月起洛安戈与蓬加拉海滩夜间陆续迎来重达半吨的濒危棱皮龟（Leatherback Turtle）上岸筑巢奇观！",
      "23-30°C",
      "9月中高 / 10-11月低",
      "过渡平稳（0.92x-1.08x）",
      "9月最后旱季追踪窗口、11月首批巨型棱皮龟夜产奇景、林象觅食海滩果树。"
    ),
    winter: season(
      "（12-2月小旱季巅峰）海滩“冲浪河马”+ 森林象逛海滩 + 棱皮龟产卵三重海滨神迹！",
      "12月中至2月中雨水暂歇、温暖晴朗！由于此时海岸沙丘野生果树成熟，野生森林象、非洲红水牛与河马频繁走出密林踏浪沙滩（正是《国家地理》封神的“冲浪河马”高发季！），且夜间极易目击棱皮龟产卵！",
      "24-31°C",
      "中高（欧美圣诞寒假生态客）",
      "高位旺季（1.12x-1.28x）",
      "洛安戈海滩冲浪河马与海滩象群、蓬加拉棱皮龟夜产、小旱季明媚海景！"
    ),
  },
  stayZones: toMap([
    zone(
      "ga-libreville-pongara",
      "利伯维尔·蓬加拉",
      "Libreville / Pongara",
      "大西洋滨海大道树荫区、萨布利耶尔海角与对岸蓬加拉白滩（Sablière / Louis / Pointe Denis）",
      "沿着棕榈成行的滨海大道吹大西洋微风，乘20分钟快艇即可跨海登陆被红树林与细白沙滩环抱的蓬加拉国家公园！",
      "利伯维尔高星商务酒店动辄千元以上，但住在路易区（Quartier Louis）与玻璃区（Glass）口碑极佳的法式花园小客栈或蓬加拉平价海滩木屋仅需220-298元，安全舒爽且出门即美食街！",
      [
        hotel("ga-h-lbv-1", "利伯维尔丽笙滨海海景酒店", "Radisson Blu Okoumé Palace Libreville", "独立双人间", 1380, 2180, 4.4, 1680, 0.4485, 9.4185, "紧邻利伯维尔国际机场与大西洋海滩的老牌五星海滨地标，泳池与花园配套完善。", "国际商务与高品质中转备选。", { fallback: true, fallbackNote: "首都顶级五星海滨酒店远高于300元档，列为高品质备选；控费请优先选以下高口碑本地法式花园客栈！" }),
        hotel("ga-h-lbv-2", "海风阁萨布利耶尔法式客栈", "Hôtel Hibiscus Louis / Résidence Kenza Libreville", "独立双人间", 245, 360, 4.4, 520, 0.4225, 9.4365, "坐落利伯维尔最热闹安全的路易区（Louis）！步行即达全城最火海鲜烤鱼街、法式面包房与大超市，空调强劲不断电。", "老板热情提供最新Setrag火车票代购咨询与靠谱红白出租司机联络。"),
        hotel("ga-h-lbv-3", "玻璃区热带花园平价民宿", "Chez Pépé / Maison d'Hôtes Glass Libreville", "特色民宿", 215, 315, 4.5, 340, 0.3715, 9.4595, "紧邻奥文多火车站（Owendo）与米歇尔港码头方向的幽静热带花院独立双人间，极方便次日一早搭跨加蓬铁路或蓬加拉快艇！", "含现烤法棍与热带果酱早茶，性价比在物价偏高的首都堪称清流。"),
        hotel("ga-h-lbv-4", "蓬加拉丹尼斯海角白滩茅屋(经济翼)", "La Baie des Tortues / Pongara Beach Bungalows (Budget)", "特色民宿", 275, 410, 4.6, 580, 0.3265, 9.3545, "从利伯维尔米歇尔港乘25分钟快艇即达的绝美无车半岛白沙滩！出门直面清澈海浪与红树林，产卵季夜晚跟随向导守望巨型棱皮龟！", "非周末选平价树荫茅屋两百余元即可避世听涛！"),
        hotel("ga-h-lbv-5", "利伯维尔市中心简洁商务客栈", "Hôtel Fly Gabon / Hôtel Tropicana Libreville", "独立双人间", 255, 365, 4.3, 460, 0.4365, 9.4245, "距机场仅8分钟车程且紧靠萨布利耶尔白沙滩的实用干净海滨客栈，落地首晚与离境前夜过渡极省时间！", "餐厅直面海滩夕阳，吃顿烤大鱼配冰啤无比惬意。"),
      ]
    ),
    zone(
      "ga-lope",
      "洛佩国家公园",
      "Lopé National Park",
      "世界自然文化双遗产赤道萨瓦纳门户与奥果韦河岸（Lopé Village / Ogooué）",
      "跨加蓬铁路直通的世界双遗产秘境！在罕见的赤道原始稀树草原与葱郁雨林交界带，同时追踪森林象、林水牛、上千只彩面山魈与三千年古老岩刻！",
      "洛佩（Lopé）是全加蓬最适合自由行背包客深度体验原始雨林的绝佳基地：乘火车直抵洛佩小站下车即到，选择村落平价生态客舍与公园官营简屋（155-295元）再拼向导四驱，省下万元顶奢差价！",
      [
        hotel("ga-h-lop-1", "洛佩山顶悬崖全景酒店", "Lopé Hotel Gabon", "独立双人间", 780, 1250, 4.5, 680, -0.0985, 11.5925, "建于俯瞰奔涌奥果韦大河与连绵赤道草原山坡之巅的传奇老牌公园酒店，露台常直接远眺野生森林象渡河！", "哪怕控费不住，也能来大泳池露台吃顿午饭或喝冰啤看草原夕阳！", { fallback: true, fallbackNote: "洛佩标志性山顶景观酒店高于300元档，列为升级备选；洛佩村与铁路站旁有多家两百元高分生态客舍！" }),
        hotel("ga-h-lop-2", "洛佩奥果韦河岸生态村客舍", "Chez Tante Alice / Lopé Eco Guesthouse", "特色民宿", 155, 255, 4.6, 320, -0.1025, 11.6012, "洛佩村国际自然学者与自助背包客口耳相传的温暖家庭生态客舍！洁净带蚊帐双人间，房东直连公园官方持证山魈追踪员！", "阿姨亲手炖出的加蓬棕榈果鸡（Poulet Nyembwe）堪称全洛佩第一美味！"),
        hotel("ga-h-lop-3", "洛佩生态科研中心客栈(CEDAMM周边)", "Lopé Village Auberge de la Gare", "独立双人间", 175, 280, 4.4, 240, -0.1045, 11.6045, "紧邻跨加蓬铁路洛佩车站的整洁实用旅社，深夜列车晚点抵达时步行3分钟即入房安睡，安全省心到感动！", "提供免费接站与安排次日蒙巴西山（Mont Brazza）徒步向导。"),
        hotel("ga-h-lop-4", "米孔戈雨林边缘营地简屋", "Mikongo Conservation Community Camp", "特色民宿", 195, 298, 4.6, 280, -0.2965, 11.7012, "位于洛佩国家公园东缘的社区生态雨林大本营，由本地护林员管理，专为深入密林听猿鸣、寻森林象与黑猩猩打造！", "原生态简朴却充满极致野性魅力，住宿费直接惠及雨林反盗猎社区。"),
        hotel("ga-h-lop-5", "奥果韦河畔营地帐篷与简屋", "Campement de l'Ogooué Lopé", "特色民宿", 145, 245, 4.5, 210, -0.1005, 11.5965, "掩映于奥果韦大河巨树荫下的高性价比河岸木棚与露营地，听着大河奔流声醒来、步行5分钟即抵国家公园生态信息亭！", "预算探险家最爱，省出预算全数投入官方四驱车追踪千只山魈大军！"),
      ]
    ),
    zone(
      "ga-lambarene",
      "兰巴雷内·奥果韦河湖区",
      "Lambaréné / Moyen-Ogooué",
      "诺贝尔和平奖得主阿尔伯特·史怀哲百年医院与湖网秘境（Lambaréné / Lake Zilé）",
      "跨越赤道线上的绿洲水城！拜访1913年阿尔伯特·史怀哲在奥果韦河畔亲手创立的百年木屋丛林医院博物馆，再乘独木舟穿梭翠绿如仙境的齐莱湖与河马湿地！",
      "兰巴雷内坐落于洛佩与利伯维尔/让蒂尔港之间，不仅完美打破长途车舟奔波，更以超值平价的湖畔客舍（155-275元）和浓厚人文情怀令人流连忘返！",
      [
        hotel("ga-h-lam-1", "兰巴雷内史怀哲百年医院历史客舍", "Hôpital Albert Schweitzer Guest House (Historic Wing)", "特色民宿", 195, 295, 4.7, 460, -0.6915, 10.2335, "全非洲最具人文光辉的传奇宿处！直接住进阿尔伯特·史怀哲百年医院绿树山坡上的整洁历史客舍，清晨漫步1913年木屋病房听鸟鸣！", "所有房费直接支持现今仍在造福当地百姓的史怀哲热带医学研究与医院运行！"),
        hotel("ga-h-lam-2", "齐莱翡翠湖畔生态木屋(经济房)", "Tsam-Tsam Eco Village / Lake Zilé Camp", "特色民宿", 235, 360, 4.7, 380, -0.6845, 10.3125, "乘独木舟30分钟穿越镜面红树林水道才能抵达的隐世湖岛社区木屋！水岸遍布白鹭与非洲鱼鹰，仿佛闯入原始水上伊甸园！", "社区自营生态体验极纯正，夜间乘舟探照灯寻湿地矮鳄刺激又安全。"),
        hotel("ga-h-lam-3", "奥果韦大河景平价旅舍", "Hôtel Ogooué Palace Lambaréné", "独立双人间", 225, 330, 4.3, 390, -0.7015, 10.2285, "坐落兰巴雷内河心岛主桥旁的整洁空调酒店，俯瞰宽阔雄壮的奥果韦大河舟楫往来，逛鱼市与乘河船极方便。", "含简早、热水空调稳定，适合中转休整。"),
        hotel("ga-h-lam-4", "赤道线绿荫花园客栈", "Auberge de l'Équateur Lambaréné", "独立双人间", 165, 265, 4.4, 260, -0.6985, 10.2245, "距非洲著名赤道标志牌仅20分钟车程的干净家庭小院，性价比极佳，老板熟知奥果韦河顺流乘快船赴让蒂尔港的可靠班次！", "步行5分钟即达大河岸边热闹的烤鲜鱼排档街。"),
        hotel("ga-h-lam-5", "阿邦加河口生态农庄屋", "Residence du Lac Lambaréné", "独立双人间", 245, 355, 4.4, 290, -0.7055, 10.2315, "幽静河岸院落独立双人间，带清凉庭院与发电机备用，极适合参观完医院博物馆后安静写作休整。", "周边水果摊堆满甜到发腻的兰巴雷内红毛丹与巨型木瓜。"),
      ]
    ),
    zone(
      "ga-loango-portgentil",
      "让蒂尔港·洛安戈国家公园",
      "Port-Gentil / Loango NP / Omboué",
      "“非洲最后伊甸园”洛安戈海滩冲浪河马泻湖与让蒂尔港门户（Omboué / Loango / Port-Gentil）",
      "地球上极罕见能看到大象、非洲水牛、河马与大猩猩自由漫步于百公里无人大西洋白沙滩的野生天堂！从让蒂尔港乘船过平静费尔南瓦兹泻湖直抵门户翁布埃（Omboué）与洛安戈核心！",
      "洛安戈公园内顶奢营地动辄数千美元，但聪明探险客采用【让蒂尔港舒适落脚 + 翁布埃门户生态客舍/公园社区营地 + 拼船进洛安戈泻湖与阿卡卡】双轨策略，既能体验世界顶级的海滩野生动物奇观，又把整体费用压在合理预算之内！",
      [
        hotel("ga-h-loa-1", "洛安戈伊瓜拉泻湖野奢生态营", "Loango Lodge (Omboué / Iguéla Lagoon)", "独立双人间", 1850, 2950, 4.8, 410, -1.9365, 9.3185, "全加蓬最富盛名的“最后伊甸园”核心水岸度假营，直接组织出海追座头鲸、白滩寻冲浪河马与阿塔南加大猩猩追踪！", "预算充裕者直接在此住2-3晚堪称毕生顶级自然纪录片体验。", { fallback: true, fallbackNote: "洛安戈国家公园腹地全包生态度假营远高于300元档，列为顶奢圆梦备选；预算旅人选以下翁布埃门户与让蒂尔港高分客舍拼船入园！" }),
        hotel("ga-h-loa-2", "圣安妮百年铁教堂泻湖生态营", "Campement Lagune Fernan Vaz (Omboué)", "特色民宿", 215, 298, 4.6, 290, -1.5765, 9.2565, "紧靠平静如画的费尔南瓦兹（Fernan Vaz）大泻湖与翁布埃门户镇！乘船即抵1889年古斯塔夫·埃菲尔设计的传奇全铸铁圣安妮教堂与洛安戈北门！", "老板对接公园官方持证船夫与四驱车，让你用不到顶奢营四分之一的预算打卡洛安戈白滩象群与河马！"),
        hotel("ga-h-loa-3", "翁布埃泻湖绿荫平价客舍", "Auberge d'Omboué Lagoon", "独立双人间", 175, 275, 4.5, 240, -1.5742, 9.2595, "洛安戈国家公园唯一陆水门户小镇翁布埃的干净平价小旅馆！门口就是宁静碧绿的大泻湖，鱼市现烤鲜鱼只要45元！", "极方便衔接从让蒂尔港每日开来的快艇并拼车进洛安戈保护区！"),
        hotel("ga-h-loa-4", "让蒂尔港海湾花园客栈", "Hôtel du Parc / Résidence Port-Gentil", "独立双人间", 265, 385, 4.4, 520, -0.7185, 8.7815, "坐落无公路连通、宛如海岛般的加蓬石油海滨城让蒂尔港！步行即至大西洋白沙滩与洛佩兹角方向，方便次日一早乘快艇南下洛安戈或短飞回利伯维尔！", "干净安全、空调Wi-Fi稳健，满城海鲜餐馆选择丰富。"),
        hotel("ga-h-loa-5", "洛佩兹角海风平价公寓", "Auberge du Cap Lopez Port-Gentil", "独立双人间", 235, 345, 4.4, 310, -0.6925, 8.7685, "靠近洁白辽阔洛佩兹角（Cap Lopez）无人大西洋长滩的清爽小院双人间，6-9月坐海滩上常肉眼远望座头鲸喷水跃浪！", "远离市中心车声，性价比冠绝让蒂尔港。"),
      ]
    ),
  ]),
  restaurants: toMap([
    // Libreville & Pongara (8)
    rest("ga-r-lbv-1", "Chez Tantine Louis 利伯维尔路易区国民棕榈鸡名店", "Chez Tantine / Maquis du Louis Libreville", "利伯维尔·蓬加拉", ["lunch", "dinner"], "正宗加蓬国菜与明火烤鱼排档", 4.6, 1180, 0.4228, 9.4358, "利伯维尔路易区傍晚香气四溢的口碑老牌Maquis！必尝加蓬第一国菜Poulet Nyembwe（红棕榈果浓酱慢炖走地鸡配甜芭蕉与木薯叶），65元吃出中非顶流风味！", "本地市民与驻外专家全员力荐，配一瓶加蓬国民Régab冰镇啤酒绝妙无比！", "Authentic Gabonese maquis in Louis—unbeatable rich palm-nut poulet nyembwe and sizzling grilled capitaine.", [["加蓬第一国菜棕榈果酱炖鸡(Poulet Nyembwe)", "Poulet Nyembwe & Banane Plantain", "1份", 68], ["炭烤大西洋鲜嫩石首鱼(Capitaine Braisé)", "Capitaine Braisé aux Épices", "1条", 66], ["花生酱慢炖木薯叶配熏鱼(Feuilles de Manioc)", "Feuilles de Manioc au Poisson Fumé", "1份", 42], ["加蓬国民雷加布冰啤", "Régab Beer 650ml", "1大瓶", 16]]),
    rest("ga-r-lbv-2", "Bord de Mer Grillades 利伯维尔海滨大道黄昏炭烤鱼吧", "Les Grillades du Bord de Mer Libreville", "利伯维尔·蓬加拉", ["lunch", "dinner"], "海滨棕榈道炭火海鲜与烤肉串", 4.5, 1340, 0.4145, 9.4325, "沿着大西洋海滨大道吹海风撸串啃烤鱼的欢乐去处！现烤牛肉串、大西洋蒜蓉海虾与金黄油炸芭蕉份量厚道、人均仅55-80元！", "看着大西洋夕阳洒在海滨雕塑与渔船上，松弛感满满。", "Breezy Atlantic waterfront grills—smoky brochettes, garlic prawns, and crispy plantains at sunset.", [["明火蒜蓉炭烤加蓬大虾", "Crevettes Grillées de Libreville", "1份", 82], ["炭烤香辣牛肉串配烤甜芭蕉", "Brochettes de Boeuf & Plantain", "1份", 48], ["香煎蒜香鲜鱿鱼圈", "Calamars Sautés à l'Ail", "1份", 64], ["加蓬卡斯特尔冰啤", "Castel Beer Cold", "1瓶", 16]]),
    rest("ga-r-lbv-3", "Paul / Pâtisserie de la Sablière 萨布利耶尔法式烘焙咖啡", "Boulangerie Patisserie Louis / Sablière", "利伯维尔·蓬加拉", ["breakfast", "lunch"], "正宗法式可颂三明治早午餐", 4.5, 1120, 0.4325, 9.4285, "深厚法语文化底蕴让利伯维尔拥有极其惊艳的现烤可颂、金枪鱼法棍与咸派！早晨打包两份热法棍带上跨加蓬火车或蓬加拉快艇绝佳！", "冷气十足、干净明亮支持刷Visa卡。", "Crisp Parisian croissants, tuna baguettes, and strong espresso right in Libreville.", [["法式现烤牛油可颂与巧克力卷", "Croissant & Pain au Chocolat", "2个", 22], ["金枪鱼鸡蛋法棍热三明治", "Baguette Thon Oeuf", "1份", 42], ["培根洋葱法式咸派", "Quiche Lorraine Fraîche", "1块", 36], ["现磨双份热拿铁", "Café Crème Double", "1杯", 20]]),
    rest("ga-r-lbv-4", "Le Phare du Cap 萨布利耶尔海角沙滩鲜鱼简餐", "Le Beach Club / Sablière Grill Libreville", "利伯维尔·蓬加拉", ["lunch", "dinner"], "白沙滩日落海鲜烧烤", 4.5, 940, 0.4565, 9.4125, "利伯维尔北郊最干净细软的萨布利耶尔白沙滩海风木台！单点炭烤当日整条红鲷、烤鸡腿配香米与鲜榨百香果汁，人均约75元坐拥一线大西洋夕阳！", "环境整洁安全，远离市区主干道喧嚣。", "Relaxed beachfront deck on La Sablière—chargrilled snapper and icy tropical juices over the waves.", [["萨布利耶尔炭烤整条鲜红鲷", "Carpe Rouge Braisée", "1条", 72], ["明火香草烤半鸡配薯条", "Demi-Poulet Braisé & Frites", "半只", 58], ["新鲜牛油果大虾沙拉", "Salade Avocat Crevettes", "1份", 64], ["鲜榨百香果冰汁", "Jus de Fruit de la Passion", "1杯", 18]]),
    rest("ga-r-lbv-5", "Pongara Beach Grill 蓬加拉丹尼斯海角红树林烤鱼吧", "Restaurant Pointe Denis Pongara", "利伯维尔·蓬加拉", ["breakfast", "lunch", "dinner"], "无人半岛白滩渔民炭烤", 4.6, 680, 0.3265, 9.3545, "乘快艇跨过利伯维尔湾踏上蓬加拉细白长滩！在摇曳椰林木棚里享刚捕捞的大西洋鲜鱼、蒜蓉烤鱿鱼与现剖冰椰青，彻底放空一整天！", "价格比高端度假村实惠许多，单点鲜鱼主菜约75元内。", "Barefoot beachfront dining on Pointe Denis—freshly grilled ocean fish and chilled coconuts steps from the surf.", [["蓬加拉炭火烤当日大海鱼", "Poisson Frais Grillé de Pongara", "1条", 76], ["蒜蓉辣椒煎鲜鱿鱼配米饭", "Calamars Persillade & Riz", "1份", 68], ["热带鲜果可颂清晨早茶", "Petit-Déjeuner Pointe Denis", "1份", 44], ["冰凉鲜剖大椰青", "Noix de Coco Fraîche", "1只", 14]]),
    rest("ga-r-lbv-6", "Marché Mont-Bouët Local Kitchen 蒙布埃大集市35元烟火热饭", "Maquis Mont-Bouët Libreville", "利伯维尔·蓬加拉", ["breakfast", "lunch"], "加蓬最大集市超平价市井菜", 4.3, 420, 0.4025, 9.4545, "在全加蓬最繁华热闹的蒙布埃市集边缘体验最接地气的加蓬本地饮食！不到35元吃上热腾腾烤鱼块、酸甜木薯叶、蒸木薯棒与现炸热面球！", "白昼前往结伴逛市集收好财物，顺买几元一斤的爆甜非洲蓝果（Atanga，烤熟涂盐似奶油牛油果超奇特！）。", "Bustling local market flavours—try creamy roasted atanga (safou) fruit, cassava leaves, and hot beignets.", [["加蓬特色烤非洲蓝果配木薯(Atanga)", "Atanga Grillé & Manioc", "1份", 22], ["家常番茄炖鲜海鱼配米饭", "Poisson en Sauce Tomate & Riz", "1份", 40], ["现炸热蓬松甜面球配豆子", "Beignets Chauds & Haricots", "1份", 18], ["自制冰镇姜汁饮(Gnamakoudji)", "Jus de Gingembre Frais", "1杯", 12]]),
    rest("ga-r-lbv-7", "Chez Paul Glass 玻璃区法式烤鸡与火车补给轻食屋", "Rôtisserie & Café Glass Libreville", "利伯维尔·蓬加拉", ["breakfast", "lunch", "dinner"], "奥文多火车站沿线实惠烤鸡馆", 4.4, 510, 0.3715, 9.4595, "去奥文多火车站（Owendo）搭跨加蓬铁路赴洛佩前最顺路的补给神店！买半只滚烫焦脆的法式香草旋转烤鸡配法棍与饮水带上火车，秒杀车厢简餐！", "价格实惠公道、打包利落干净。", "Ideal stop before boarding the Transgabonais train at Owendo—juicy rotisserie chicken and warm baguettes to go.", [["香草明火旋转烤鸡半只", "Demi-Poulet Rôti aux Herbes", "半只", 52], ["烤鸡奶酪热三明治路餐包", "Sandwich Poulet Voyage", "1份", 36], ["金黄烤土豆角配蒜蓉酱", "Pommes de Terre Rôties", "1份", 22], ["冰镇雷加布啤酒或果汁", "Régab / Jus Local", "1瓶", 16]]),
    rest("ga-r-lbv-8", "Le Lokossou / Odika Bistro 利伯维尔野生芒果核酱特色馆", "Odika Kitchen Louis Libreville", "利伯维尔·蓬加拉", ["lunch", "dinner"], "加蓬雨林野生香料Odika私房菜", 4.6, 560, 0.4245, 9.4375, "深度吃货必探！用加蓬原始雨林野生芒果核研磨发酵成的神秘黑巧克力酱“奥迪卡（Odika）”慢炖烟熏大鱼或鲜鸡，带着奇异烟熏坚果浓香，独步全球！", "绝对是只有深入赤道加蓬才能品尝到的隐世美食灵魂！", "Discover rare Gabonese rainforest gastronomy—smoky wild bush-mango odika sauce stewed with tender fish or chicken.", [["加蓬雨林秘制野生芒果核酱炖鱼(Odika)", "Poisson Fumé Sauce Odika", "1份", 72], ["红棕榈果酱炖嫩牛肉(Nyembwe)", "Boeuf Sauce Nyembwe & Plantain", "1份", 68], ["清炒雨林鲜蔬配木薯糕", "Légumes Sautés & Manioc", "1份", 24], ["冰镇洛神花薄荷饮", "Jus de Bissap Menthe", "1杯", 14]]),

    // Lopé National Park (5)
    rest("ga-r-lop-1", "Chez Tante Alice 洛佩村爱丽丝阿姨国菜棕榈鸡厨房", "Chez Tante Alice Lopé Village", "洛佩国家公园", ["breakfast", "lunch", "dinner"], "洛佩口碑第一家常加蓬雨林菜", 4.7, 380, -0.1025, 11.6012, "洛佩国家公园所有生态研究员与背包客心中的第一神级厨房！提前两小时跟爱丽丝阿姨点单，她用新鲜红棕榈果现榨熬出的Poulet Nyembwe与烤奥果韦河鱼香到让人舔盘！", "价格只要山顶酒店一半不到，人均55-75元吃出最温暖纯正的加蓬家常味！", "Beloved by researchers and travellers alike—Tante Alice's fresh palm-nut chicken and river fish are legendary in Lopé.", [["爱丽丝阿姨招牌红棕榈炖鸡(Nyembwe)", "Poulet Nyembwe de Tante Alice", "1份", 62], ["炭火现烤奥果韦大河鲜鱼", "Poisson de l'Ogooué Braisé", "1条", 58], ["现炸金黄甜芭蕉配辣洋葱酱", "Plantain Frit & Sauce Piment", "1份", 16], ["冰镇雷加布大瓶啤酒", "Régab 650ml", "1大瓶", 16]]),
    rest("ga-r-lop-2", "Lopé Hotel Panoramic Deck 洛佩山顶悬崖观大河象群露台", "Lopé Hotel Terrace Restaurant", "洛佩国家公园", ["breakfast", "lunch", "dinner"], "俯瞰世界双遗产草原河景餐台", 4.5, 620, -0.0985, 11.5925, "全加蓬视野最霸气的观景木台！单点一盘炭烤牛排三明治、法式烤鸡或冰啤酒坐在无边泳池旁，眼皮底下奥果韦河波光粼粼、远方草原不时走过野生森林象与林水牛！", "即便不住高价套房，中午追完山魈来露台吃顿75元简餐享受百万全景简直太值！", "Sweeping panoramic views over the Ogooué River and savannas—great spot for lunch and cold drinks after tracking mandrills.", [["草原悬崖炭烤鸡肉法棍配薯条", "Poulet Grillé & Frites Lopé", "1份", 72], ["香煎蒜蓉奥果韦鱼柳", "Filet de Capitaine de Rivière", "1份", 78], ["法式芝士火腿大蛋卷配沙拉", "Omelette Complète & Salade", "1份", 54], ["冰镇雷加布啤酒或姜汁饮", "Régab / Jus de Gingembre", "1份", 18]]),
    rest("ga-r-lop-3", "Maquis de la Gare Lopé 洛佩火车站烟火烤肉串夜排档", "Maquis de la Gare Lopé", "洛佩国家公园", ["breakfast", "lunch", "dinner"], "跨加蓬铁路小站平价炭烤与热早", 4.4, 240, -0.1045, 11.6045, "跨加蓬火车进站前后全村最热闹欢快的露天灯火摊！现烤热腾腾牛肉串、烤鲜鱼、煮木薯与滚烫加蓬浓咖啡，哪怕深夜火车晚点都能吃上热乎饭！", "35元就能吃得热汗淋漓、充满真实非洲小站江湖气。", "Lively little grill right by Lopé train station—hot brochettes, fried plantains, and morning coffee even for late trains.", [["小站炭火烤牛肉串配烤木薯", "Brochettes de Boeuf & Manioc", "1份", 36], ["热油炸金黄芭蕉与嫩煎蛋", "Omelette & Plantains Frits", "1份", 30], ["洛佩村香辣炖鱼配米饭", "Riz Sauce Poisson Local", "1份", 42], ["清晨热咖啡配现炸面球", "Café Chaud & Beignets", "1套", 16]]),
    rest("ga-r-lop-4", "Mikongo Forest Kitchen 米孔戈雨林社区生态厨房", "Mikongo Camp Forest Kitchen", "洛佩国家公园", ["breakfast", "lunch", "dinner"], "原始雨林腹地社区有机简餐", 4.6, 190, -0.2965, 11.7012, "深入洛佩东缘雨林听猿啼时最质朴温暖的生态厨房，由护林员家属用村里自种木薯、香蕉与鲜鱼烹制热乎三餐，顺手还能尝一口野生雨林蜂蜜！", "支持环保社区、食材100%零化肥纯天然。", "Wholesome forest-edge home cooking prepared by community families—steamed fish, cassava leaves, and forest honey.", [["芭蕉叶炭火焖鲜河鱼(Paquet)", "Poisson en Paquet de Feuilles", "1份", 56], ["雨林现炒嫩木薯叶配花生碎", "Feuilles de Manioc aux Arachides", "1份", 28], ["清晨雨林煎蛋甜芭蕉早餐", "Petit-Déjeuner de la Forêt", "1份", 36], ["天然雨林野蜂蜜柠檬热饮", "Infusion Miel de Forêt", "1杯", 14]]),
    rest("ga-r-lop-5", "Ogooué River Bush Picnic 洛佩草原四驱追山魈荒野野餐", "Lopé Safari Packed Picnic", "洛佩国家公园", ["lunch"], "赤道萨瓦纳古岩画高地野餐盒", 4.7, 210, -0.1425, 11.6185, "清晨深入洛佩广袤草原与密林寻找千只山魈大军后，在俯瞰亿年石英岩画山坡的荫凉树下打开阿姨现做打包的烤鸡法棍、熟木瓜与冰果汁，惬意非凡！", "切记严守国家公园零垃圾准则，果皮纸屑全部带回村里处理。", "Shady savanna picnic after tracking mandrills and forest elephants—fresh baguettes, roast chicken, and sweet papaya.", [["打包法式香草烤鸡法棍", "Baguette Poulet Rôti Safari", "1份", 44], ["现切甜木瓜与高原小香蕉", "Papaye & Bananes Douces", "1份", 16], ["煮鸡蛋与烤脆花生能量袋", "Oeufs Durs & Arachides Grillées", "1套", 16], ["冰镇百香果汁与矿泉水", "Jus de Passion & Eau", "1套", 16]]),

    // Lambaréné & Ogooué Lakes (6)
    rest("ga-r-lam-1", "Hôpital Schweitzer Canteen 史怀哲百年医院绿荫简餐食堂", "Cafétéria Hôpital Albert Schweitzer", "兰巴雷内·奥果韦河湖区", ["breakfast", "lunch", "dinner"], "百年历史医院山坡质朴法非餐", 4.6, 390, -0.6915, 10.2335, "在1913年诺贝尔和平奖得主阿尔伯特·史怀哲亲手建立的医院树荫庭院里享干净实惠的每日主厨热餐！现烤河鱼、炖牛肉与法式鲜果沙拉仅45-65元，极富历史感！", "常与来自世界各地的医学志愿者同桌交流，意义超凡。", "Simple, spotless meals in the leafy grounds of the historic 1913 Schweitzer Hospital—warm hospitality and fair prices.", [["奥果韦河香煎无刺鲜鱼配米饭", "Poisson de l'Ogooué & Riz", "1份", 56], ["法非融合红酒炖牛肉配时蔬", "Boeuf Braisé aux Légumes", "1份", 62], ["医院清晨现烤法棍水果早餐", "Petit-Déjeuner Schweitzer", "1份", 38], ["新鲜冰甜木瓜凤梨汁", "Jus de Fruits Frais", "1杯", 14]]),
    rest("ga-r-lam-2", "Maquis du Pont Lambaréné 兰巴雷内奥果韦大桥烟火烤鱼排档", "Grillades du Bord de l'Ogooué Lambaréné", "兰巴雷内·奥果韦河湖区", ["lunch", "dinner"], "奥果韦河畔第一鲜嫩烤鲶鱼与鲤鱼", 4.6, 540, -0.7012, 10.2275, "奥果韦河盛产全加蓬最肥美鲜甜的淡水大鲤鱼与烤鲶鱼！傍晚坐在河心岛堤岸吹风，点一条明火葱姜炭烤大河鱼配芭蕉叶蒸木薯只要45元，香到停不下来！", "看着满河独木舟剪影划过赤道落日，满满热带大河风情！", "Riverfront grills by the Ogooué Bridge—fat, smoky charcoal river carp with fiery piment and fried plantains.", [["奥果韦大河炭火整烤鲜鲤鱼", "Carpe de l'Ogooué Braisée", "1条", 48], ["芭蕉叶炭火焖无刺嫩鲶鱼(Paquet)", "Silure en Paquet de Feuilles", "1份", 56], ["金黄焦香炸甜芭蕉拼木薯条", "Plantains Frits & Bâton Manioc", "1份", 16], ["加蓬国民雷加布大瓶啤", "Régab 650ml", "1大瓶", 16]]),
    rest("ga-r-lam-3", "Tsam-Tsam Lake Zilé Kitchen 齐莱翡翠湖岛社区生态餐桌", "Tsam-Tsam Eco Village Kitchen", "兰巴雷内·奥果韦河湖区", ["breakfast", "lunch", "dinner"], "隐世湖岛原生态独木舟河鲜料理", 4.8, 320, -0.6845, 10.3125, "建在齐莱静谧湖岛水岸大木屋上的社区厨房！村里渔夫刚划独木舟捞起的新鲜湖鱼用野生柠檬草与棕榈酱慢焖，边听非洲鱼鹰长鸣边干饭简直仙境！", "每一笔餐费直接惠及湖区原住民自然保育协会。", "Magical lakeside eco-village table on Lake Zilé—freshly caught fish braised with lemongrass and local greens.", [["齐莱湖柠檬草焖鲜湖鱼配米饭", "Poisson du Lac Zilé Citronnelle", "1份", 62], ["农家棕榈果酱炖嫩鸡", "Poulet Nyembwe du Village", "1份", 64], ["湖畔清晨焦糖煎香蕉热松饼", "Crêpes Banane du Lac", "1份", 38], ["冰镇鲜榨甘蔗百香果饮", "Jus Tropical Maison", "1杯", 14]]),
    rest("ga-r-lam-4", "Lambaréné Fish Market Café 河心岛百年老鱼市早午餐摊", "Café du Marché Isaac Lambaréné", "兰巴雷内·奥果韦河湖区", ["breakfast", "lunch"], "赤道河港热闹市井早茶与鲜果", 4.4, 280, -0.6995, 10.2265, "清晨逛完热闹非凡的兰巴雷内河滨大鱼市，在街角整洁咖啡馆来一份现煎洋葱火腿蛋卷夹法棍、再买一大把5块钱的鲜红毛丹与巨型芒果，爽口至极！", "能直观看到加蓬中游最鲜活的河运物产大观。", "Lively morning market stop on Isaac Island—hot omelette baguettes and heaps of sweet equatorial rambutans.", [["现煎洋葱火腿热法棍三明治", "Baguette Omelette Jambon", "1份", 30], ["现炸金黄甜面球与热米糊", "Beignets & Bouillie Chaude", "1套", 16], ["一篮现剥热带红毛丹与甜芒", "Panier de Ramboutans & Mangues", "1篮", 16], ["浓香现煮热咖啡", "Café Chaud Local", "1杯", 12]]),
    rest("ga-r-lam-5", "Restaurant Ogooué Palace 大河景空调经典法非餐馆", "Restaurant Hôtel Ogooué Lambaréné", "兰巴雷内·奥果韦河湖区", ["lunch", "dinner"], "河景空调简餐与炭烤牛排", 4.3, 360, -0.7015, 10.2285, "午后赤道太阳毒辣时最舒适的吹冷气大河景餐馆！招牌香煎蒜蓉大河鱼柳、黑椒牛肉串与冰镇鲜榨橙汁稳定可靠。", "从史怀哲医院坐船或过桥5分钟即达。", "Air-conditioned terrace over the mighty Ogooué—reliable grilled river fillets, brochettes, and cold drinks.", [["香煎大蒜黄油河鱼柳配薯条", "Filet de Poisson Beurre Ail", "1份", 68], ["黑椒炭烤牛肉串配香米", "Brochettes au Poivre & Riz", "1份", 58], ["清爽牛油果西红柿沙拉", "Salade Avocat Tomate", "1份", 26], ["加蓬雷加布冰啤", "Régab Beer", "1瓶", 16]]),
    rest("ga-r-lam-6", "Bifoun Equator Stop 比丰赤道石碑公路烤肉驿站", "Relais de l'Équateur Bifoun", "兰巴雷内·奥果韦河湖区", ["breakfast", "lunch"], "0°赤道线公路自驾/包车热食驿站", 4.4, 310, -0.3325, 10.3825, "利伯维尔、洛佩与兰巴雷内三线交汇的著名“赤道零度线”路口绿洲驿站！一脚踏南北半球打卡拍照后，来份香喷喷炭烤鸡腿与冰镇椰青最解乏！", "路过往返几乎必停的清爽休息点。", "Classic roadhouse stop right near the Equator monument at Bifoun—grilled chicken quarters and fresh cold coconuts.", [["赤道驿站炭烤香草鸡腿配芭蕉", "Quart de Poulet Braisé Équateur", "1份", 44], ["热压奶酪火腿三明治", "Croque-Monsieur Chaud", "1份", 36], ["现切冰甜大木瓜", "Papaye Fraîche Tranchée", "1份", 14], ["新鲜冰椰青", "Eau de Coco Glacée", "1只", 14]]),

    // Port-Gentil, Omboué & Loango (7)
    rest("ga-r-loa-1", "Chez Jojo Port-Gentil 让蒂尔港海湾第一炭烤龙虾海鲜吧", "Maquis du Bord de Mer Port-Gentil", "让蒂尔港·洛安戈国家公园", ["lunch", "dinner"], "海岛石油港大西洋现烤海鲜", 4.6, 860, -0.7165, 8.7825, "三面环海的让蒂尔港坐拥全加蓬最丰饶便宜的大西洋渔获！傍晚在海风排档大啖刚出海炭烤红鲷、蒜蓉海虾与木薯棒人均仅65-85元，鲜甜得眉毛掉下来！", "从利伯维尔飞抵准备明早乘船进洛安戈前最嗨的海鲜接风晚宴！", "Port-Gentil's freshest ocean catch—succulent grilled snapper and garlic shrimp right off the fishing boats.", [["让蒂尔港蒜蓉炭烤大西洋海虾", "Gambas Grillées de Port-Gentil", "1份", 82], ["明火整烤鲜嫩大西洋红鲷", "Rouge Braisé au Citron Vert", "1条", 64], ["芭蕉叶焖香料海鱼配木薯", "Paquet de Poisson aux Épices", "1份", 58], ["加蓬雷加布冰啤", "Régab Beer 650ml", "1大瓶", 16]]),
    rest("ga-r-loa-2", "Le Corsaire Cap Lopez 洛佩兹角白滩海盗船海景餐馆", "Le Corsaire / Cap Lopez Beach Bistro", "让蒂尔港·洛安戈国家公园", ["breakfast", "lunch", "dinner"], "洛佩兹角白滩法式海鲜小馆", 4.5, 620, -0.6925, 8.7685, "坐落洁白绵长、几乎无高楼遮挡的洛佩兹角大西洋海滨！招牌香煎大西洋金枪鱼排、海鲜细意面与冰镇薄荷柠饮水准在线，6-9月边吃边遥望海面座头鲸喷雾！", "环境悠然雅致，单点午间海鱼意面或牛排卷约70-88元。", "Breezy Cap Lopez beach bistro—pan-seared tuna steaks, seafood pasta, and whale-spotting horizon views.", [["微煎黑椒大西洋金枪鱼排", "Steak de Thon Mi-Cuit au Poivre", "1份", 78], ["鲜虾鱿鱼番茄海鲜意面", "Pâtes aux Fruits de Mer", "1份", 72], ["法式海滨早午餐蛋卷可颂", "Petit-Déjeuner Cap Lopez", "1份", 46], ["冰镇鲜榨青柠薄荷特饮", "Citronnade Menthe Fraîche", "1杯", 18]]),
    rest("ga-r-loa-3", "Boulangerie du Port 让蒂尔港码头晨光法式烘焙", "Pâtisserie du Port Port-Gentil", "让蒂尔港·洛安戈国家公园", ["breakfast", "lunch"], "乘船进洛安戈前码头热早茶", 4.5, 480, -0.7195, 8.7855, "清晨6:30飘满黄油可颂与热咖啡香气的港城饼屋！登船穿越费尔南瓦兹泻湖赴翁布埃与洛安戈国家公园前，打包两只热鸡肉法棍与水果挞上船最舒服！", "距离快艇码头仅5分钟车程。", "Essential morning stop before boarding the Omboué boat—flaky pastries, filled baguettes, and strong coffee.", [["热烤法式黄油可颂与苹果派", "Croissant & Chausson aux Pommes", "2个", 22], ["炭烤鸡肉生菜法棍船餐", "Baguette Poulet Crudités", "1份", 38], ["现烤法式蘑菇鸡肉咸派", "Quiche Poulet Champignons", "1块", 34], ["热拿铁咖啡", "Café au Lait Chaud", "1杯", 16]]),
    rest("ga-r-loa-4", "Omboué Lagoon Grill 翁布埃费尔南瓦兹泻湖烤鱼食堂", "Chez Maman Rose Omboué", "让蒂尔港·洛安戈国家公园", ["breakfast", "lunch", "dinner"], "洛安戈门户静谧泻湖家常鲜鱼", 4.6, 310, -1.5742, 9.2595, "紧靠平静如镜的费尔南瓦兹大泻湖岸！花45-60元就能大快朵颐刚从泻湖现钓的巨型鲜鱼（大西洋大海鲢与红鲷）、棕榈炖鸡与香软木薯叶，热情质朴得像回外婆家！", "预算玩转洛安戈国家公园的秘密幸福食堂！", "Warm lagoon-side kitchen in sleepy Omboué—freshly hooked lagoon fish and rich palm-oil chicken for fair local prices.", [["费尔南瓦兹泻湖炭烤整条鲜鱼", "Poisson Frais de la Lagune Braisé", "1条", 56], ["加蓬棕榈果酱炖走地鸡", "Poulet Nyembwe d'Omboué", "1份", 62], ["现炸焦糖甜芭蕉配木薯条", "Plantains Frits & Manioc", "1份", 16], ["冰镇雷加布大瓶啤酒", "Régab 650ml", "1大瓶", 16]]),
    rest("ga-r-loa-5", "Fernan Vaz Mission Terrace 圣安妮百年铁教堂水岸野餐简餐", "Lagune Fernan Vaz Camp Kitchen", "让蒂尔港·洛安戈国家公园", ["breakfast", "lunch", "dinner"], "百年埃菲尔铁教堂泻湖生态餐桌", 4.7, 260, -1.5765, 9.2565, "面向平静翡翠泻湖与1889年埃菲尔设计圣安妮全铁老教堂方向的水岸草亭！供应新鲜炭烤泻湖海鲈、热带芒果沙拉与现煮早茶，夕阳映照满湖白鹭绝美至极！", "去完洛安戈追完冲浪河马与海滩象群回来在此喝杯冰啤酒看星河，千金不换。", "Tranquil timber-deck dining by the Fernan Vaz lagoon near Eiffel's 1889 iron church—grilled fish and crisp salads.", [["香草柠檬炭烤泻湖海鲈柳", "Bar de Lagune Grillé aux Herbes", "1份", 72], ["蒜香鲜虾蔬菜炒饭", "Riz Sauté aux Crevettes", "1份", 68], ["水岸清晨双蛋法棍鲜果早饭", "Petit-Déjeuner de la Lagune", "1份", 44], ["冰镇百香果洛神花冷饮", "Jus Tropical Glacé", "1杯", 16]]),
    rest("ga-r-loa-6", "Loango Beach Safari Picnic 洛安戈无人白沙滩荒野冷餐篮", "Loango National Park Beach Picnic", "让蒂尔港·洛安戈国家公园", ["lunch"], "大西洋野象白沙滩极境野餐", 4.9, 280, -2.0625, 9.4025, "全非洲最霸气的一顿荒野简餐！由向导团队在洛安戈百公里无人白沙滩大树荫下支起简易折叠桌，一边大口啃热三明治与冰甜凤梨，一边远眺两百米外野生非洲水牛与森林象漫步碧浪边！", "所有餐盒严格回收带离公园，零痕迹守护非洲最后伊甸园。", "Surreal wilderness picnic on Loango's deserted Atlantic sands with wild forest buffalo and elephants along the surf.", [["荒野现制烤鸡牛油果法棍", "Baguette Safari Poulet Avocat", "1份", 46], ["煮蛋、奶酪与烤腰果能量盒", "Boîte Énergie Safari", "1份", 34], ["现切冰镇热带凤梨木瓜", "Ananas & Papaye Glacés", "1份", 18], ["足量冰矿泉水与姜汁饮", "Eau Fraîche & Jus Gingembre", "1套", 16]]),
    rest("ga-r-loa-7", "Omboué Bakery & Café 翁布埃泻湖清晨热面包早茶摊", "Café du Quai Omboué", "让蒂尔港·洛安戈国家公园", ["breakfast"], "泻湖码头清晨简早与咖啡", 4.4, 180, -1.5750, 9.2588, "清晨06:30乘快艇闯入洛安戈国家公园或阿卡卡河道追象追河马前，在翁布埃码头买两只刚烤好的热法棍鸡蛋三明治配浓黑咖啡，仅28元活力拉满！", "码头水雾升腾，当地渔民正摇着独木舟悄然出港。", "Simple waterfront morning stop at Omboué quay—warm egg baguettes and strong coffee before your Loango boat leaves.", [["热煎蛋洋葱法棍早安包", "Baguette Omelette du Quai", "1份", 26], ["现炸热甜面球", "Beignets Chauds", "4个", 10], ["现煮浓黑咖啡或热茶", "Café Noir / Thé", "1杯", 12], ["新鲜小甜香蕉一串", "Bananes Douces Locales", "1串", 10]]),
  ]),
  days: [
    // Day 1
    day(
      "武汉飞抵绿肺之都利伯维尔：e-Visa与小黄本通关、办Airtel卡与首尝加蓬国菜棕榈鸡",
      "利伯维尔·蓬加拉",
      "ga-libreville-pongara",
      95,
      0,
      "经亚的斯亚贝巴顺利降落赤道大西洋畔的优雅海滨首都——利伯维尔（LBV）！出示e-Visa授权书与强制黄热病小黄本完成落地贴签，办60元15GB Airtel卡、换妥中非法郎，傍晚冲向路易区人气Maquis大啖加蓬国菜棕榈果酱炖鸡！",
      "利伯维尔机场紧贴海滨市区（车程仅15分钟！）。首日先轻松休整倒时差、漫步棕榈婆娑的大西洋滨海雕塑大道并预约明日蓬加拉国家公园白滩快艇与后日跨加蓬铁路头等座！",
      "连住利伯维尔路易区法式客栈或玻璃区花园民宿。",
      [
        blk("13:00-14:45", "transit", "LBV机场核验小黄本与e-Visa贴签入境、办Airtel卡赴路易区", "Libreville Léon-Mba Airport (LBV) to Quartier Louis", 0.4586, 9.4123, 95, "机场正规出租约8,000 XAF(约95元)", "排队向移民官递交彩色打印e-Visa批复、返程机票与**黄热病疫苗小黄本**，缴纳70欧元+手续费贴签丝滑入境！到达厅办Airtel实名卡、欧元换中非法郎后15分钟进路易区。", "记得检查贴签有效期与清晰入境日期章。", tg("机场正规红白出租 / 客栈接机", "利伯维尔机场 LBV → 路易区/玻璃区(7-12km)", "到达厅出口与正规红白牌出租谈一口价(约6,000-8,000 XAF)或提前请客栈接机", "车程仅15-25分钟沿着优美大西洋海滨直入城", "6,000-8,000 XAF", 95, "LBV机场出关右手边即见Airtel/Moov柜台与整齐的出租车停靠通道", "高效平稳从机场切入利伯维尔最便利安全的餐饮街区。", "再次提醒：利伯维尔全程使用法语，提前打开手机离线翻译沟通地址与车费。")),
        blk("15:00-16:00", "checkin", "利伯维尔路易区法式客栈入住安顿并换夏装防蚊", "Quartier Louis Guesthouse Check-in", 0.4225, 9.4365, 0, "住宿已计入酒店预算", "安顿行李，锁好护照原件与备用欧元于保险柜（带护照复印件随身），涂好防蚊液并请前台协助预订后天发往洛佩国家公园的Setrag跨加蓬火车票！", "顺手在街角超市买大瓶矿泉水Andza与热带小零食。"),
        blk("16:15-17:45", "walk", "大西洋滨海大道（Bord de Mer）自由雕塑长廊与日落海风漫步", "Boulevard du Bord de Mer Libreville Sunset Walk", 0.4145, 9.4325, 0, "免费海滨长廊", "迎着温暖湿润的大西洋晚风漫步于棕榈成行的利伯维尔海堤，欣赏象征解放与和平的巨型现代铜像与彩绘渔船归港！", "注意避开总统府沿线区域切勿举相机对准军警哨岗。"),
        blk("18:00-19:45", "meal", "Chez Tantine路易区国民Maquis首尝加蓬国菜棕榈果酱炖鸡(Poulet Nyembwe)", "Chez Tantine Louis Libreville", 0.4228, 9.4358, 86, "棕榈果酱炖鸡+木薯叶+大瓶雷加布冰啤约86元", "浓醇金红的野生棕榈果酱紧紧裹住软烂走地鸡块，配香甜油炸芭蕉与冰爽大瓶Régab国民拉格，瞬间爱上加蓬灵魂味道！", "氛围热烈接地气，餐毕步行5分钟即回安全客栈。"),
        blk("20:00-21:00", "free", "核实明日渡海蓬加拉国家公园白沙滩快艇码头时刻", "Pongara Boat Prep", 0.4225, 9.4365, 0, "免费", "准备泳衣、防晒、驱蚊液与轻便涉水凉鞋，明天仅25分钟航程就能逃离首都登陆无车野生红树林白沙滩！", "服好今日防疟药早早安眠倒时差。"),
        blk("21:00-21:30", "free", "调试Maps.me加蓬全境离线地图与备用电源", "Offline Map Check", 0.4225, 9.4365, 0, "免费", "记住洛佩与洛安戈国家公园深处无基站覆盖，离线轨迹必不可少。", "早睡养神。"),
        blk("21:30-22:00", "walk", "赤道海滨微风休整入梦", "Libreville Night Rest", 0.4225, 9.4365, 0, "免费", "拉严蚊帐安稳睡足一觉！", "定好07:30闹钟。"),
      ]
    ),
    // Day 2
    day(
      "逃离首都25分钟闯入荒野海岸：快艇跨海登陆蓬加拉国家公园白沙滩、红树林独木舟与海龟湾",
      "利伯维尔·蓬加拉",
      "ga-libreville-pongara",
      155,
      125,
      "世界首都绝无仅有的奢华馈赠！从利伯维尔米歇尔港仅乘25分钟快艇跨过宽阔河口湾，一脚踩进完全无公路、无汽车的原始生态仙境——蓬加拉国家公园（Pongara NP）丹尼斯海角！漫步绵延细白沙滩、乘舟钻进静谧红树林寻猴与森林象踪迹！",
      "如果恰逢11月至次年2月产卵季，留宿蓬加拉白滩茅屋夜晚即可随生态向导在月光下见证重达500公斤的地球最大海龟——濒危棱皮龟爬上沙滩挖穴产卵的史诗画面！非产卵季同样享红树林划舟、稀树草甸观红水牛与绝美无人白滩！",
      "夜宿蓬加拉丹尼斯海角白滩茅屋（或傍晚乘快艇返利伯维尔，宿岛享绝美晨海更治愈！）。",
      [
        blk("07:45-08:30", "meal", "利伯维尔路易区法式现烤牛油可颂与浓咖啡早茶", "Boulangerie Patisserie Louis", 0.4325, 9.4285, 46, "双可颂+金枪鱼法棍+热拿铁约46元", "打包好轻装过夜小包（大行李暂存利伯维尔客栈），08:45打车抵达米歇尔港（Port Michel）游艇码头！", "带足防晒霜、遮阳帽、防蚊液与防水袋。"),
        blk("09:00-09:35", "transit", "快艇25分钟飞跃加蓬河口湾直抵无车秘境蓬加拉丹尼斯海角", "Port Michel Libreville to Pointe Denis Pongara Speedboat", 0.3265, 9.3545, 155, "快艇往返船票拼摊约13,000 XAF(约155元)", "快艇掠过蔚蓝河口海面，回望利伯维尔摩天楼天际线渐行渐远，眼前骤然浮现绵延数十公里无人洁白沙滩与遮天红树林！", "直接涉水登滩入住椰林环抱的丹尼斯海角平价白滩茅屋！", tg("海口快艇渡轮", "利伯维尔米歇尔港(Port Michel) → 蓬加拉丹尼斯海角(Pointe Denis)", "提前1天通过客栈或La Baie des Tortues预订往返快艇席位，早09:00发船极稳", "单程仅25-30分钟，全天多班往返", "12,000-15,000 XAF往返", 155, "利伯维尔南端Port Michel快艇码头登船，全程穿戴救生衣", "不到半小时即从首都无缝穿越进原始国家公园荒野海岸！", "记得准备轻便凉鞋应对无码头直接涉水下船踏上细软白沙滩！")),
        blk("09:45-10:45", "checkin", "蓬加拉白滩椰林茅屋安顿与碧海第一泳", "Pointe Denis Beach Bungalow Check-in", 0.3265, 9.3545, 0, "住宿已计入酒店预算", "一头扎进温暖洁净的大西洋绿波畅游，整片连绵数公里的洁白细沙滩常常只有寥寥几组旅人，仿佛承包了整座国家公园私家海岛！", "向本地自然向导预约下午红树林水道木船与草甸生态徒步！"),
        blk("11:00-12:30", "walk", "丹尼斯海角洁白长滩赤脚漫步与观大西洋浪涌彩贝", "Pointe Denis Deserted White Sand Beach Walk", 0.3185, 9.3495, 0, "免费海滩", "漫步在赤道晴空下耀眼的洁白弧形海滩，沙丘后方便是蓬加拉茂密原始热带雨林与大象不时漫步而出的海滨灌木带！", "12:45回到椰荫木棚大啖刚上岸的大西洋鲜鱼！"),
        blk("12:45-14:00", "meal", "Pongara海滩草棚炭烤当日鲜海鱼与鲜剖冰椰青午宴", "Pongara Beach Grill Pointe Denis", 0.3265, 9.3545, 86, "炭烤大西洋海鱼+鲜椰青约86元", "一口脆皮嫩肉的炭火鲜海鱼配冰凉清甜绿椰青，伴着海风听涛午休片刻避开正午炽阳！", "15:00穿上长袖防蚊装开启蓬加拉生态灵魂之旅！"),
        blk("15:00-17:45", "attraction", "蓬加拉国家公园红树林水道木艇巡游 + 滨海大草原徒步寻猴与林水牛踪迹", "Pongara NP Mangrove Boat & Coastal Savanna Walk", 0.2855, 9.3685, 125, "国家公园生态门票+本地船夫向导拼摊约125元", "乘小艇悄无声息滑入如绿色大教堂般高耸参天的原始红树林迷宫，看白鹭翩飞、猴子在枝头跳跃；登岸漫步公园内海滨稀树草甸追踪野生非洲红水牛、林羚甚至森林象留下的巨大足印！", "如逢11-2月产卵季，晚20:30还可再跟护龟志愿者静默夜巡白滩守望半吨重巨型棱皮龟筑巢产卵！"),
        blk("18:30-20:30", "meal", "丹尼斯海角星光白滩蒜蓉鲜鱿鱼与米饭静谧晚宴", "Pointe Denis Sunset Supper", 0.3265, 9.3545, 82, "蒜蓉鲜鱿鱼饭+雷加布冰啤约82元", "彻底远离城市灯火与汽车鸣笛，枕着大西洋温柔涛声与浩瀚星海入眠！", "明早乘船轻松返利伯维尔逛国家博物馆，傍晚登上传奇跨加蓬铁路夜行/午后赴世界双遗产洛佩！"),
      ]
    ),
    // Day 3
    day(
      "重返首都探秘赤道古雕、乘传奇跨加蓬铁路（Transgabonais）夜穿原始雨林直抵洛佩！",
      "洛佩国家公园",
      "ga-lope",
      245,
      35,
      "上午乘快艇轻松回归利伯维尔，探访珍藏震撼全世界的芳族（Fang）与普努族（Punu）白色神秘面具的加蓬国家艺术传统博物馆与1943年全木雕圣迈克尔教堂！午后奔赴奥文多车站，登上横贯赤道原始雨林的传奇“跨加蓬铁路”空调列车直插世界双遗产——洛佩国家公园！",
      "跨加蓬铁路（Setrag）是深入加蓬腹地最浪漫、最地道且避开泥泞土路的传奇方式！奥文多站至洛佩站约320公里（行车约6-7小时），列车沿浩瀚奥果韦大河与参天密林穿行，深夜/晚间稳抵洛佩车站步行3分钟即入生态客舍！",
      "夜宿洛佩村生态客舍或火车站旁旅舍（步行3分钟极省心）。",
      [
        blk("07:45-08:30", "meal", "蓬加拉白滩晨海早茶与乘快艇25分钟返回利伯维尔", "Pointe Denis Return Boat to Libreville", 0.3265, 9.3545, 44, "早饭约44元(返程船已含)", "迎着晨光最后踏浪白沙，08:45乘快艇仅25分钟回到利伯维尔米歇尔港取回寄存主箱。", "上午用2.5小时打卡利伯维尔最不容错过的两大文化瑰宝！"),
        blk("09:30-11:45", "attraction", "加蓬国家艺术传统博物馆（芳族/普努神秘面具）+ 1943年全木雕圣迈克尔教堂！", "National Museum of Arts & Traditions + St Michel Wood-Carved Church", 0.3915, 9.4525, 35, "博物馆门票约3,000 XAF(约35元)", "步入焕然一新的加蓬国家博物馆，震撼于曾启迪毕加索立体主义的芳族极简黑木面具与普努族洁白高发髻面具！再访圣迈克尔教堂——31根高达数米的巨型红色奥库梅木柱竟全部由当地盲人大师手工雕满圣经浮雕，全非洲独此一家！", "逛完立刻奔赴玻璃区买齐火车热烤鸡法棍补给！"),
        blk("12:00-13:00", "meal", "Chez Paul玻璃区热烤半只法式香草鸡与法棍并打包火车路粮", "Rôtisserie Glass Libreville", 0.3715, 9.4595, 76, "半只香草烤鸡+法棍路餐包+矿泉水约76元", "火车餐车供应极其简单，强烈建议在玻璃区买好香喷喷旋转烤鸡、法棍、水果与两瓶大水装进随身登车袋！", "13:15打车15分钟前往利伯维尔南郊奥文多（Owendo）跨加蓬铁路始发总站！"),
        blk("13:30-15:00", "checkin", "奥文多跨加蓬火车站候车检票与办理行李查验", "Owendo Setrag Railway Station Boarding", 0.2895, 9.5035, 35, "市区至奥文多打车约35元", "提前抵达宽敞有序的奥文多火车站，听法语广播检票登上涂装鲜明的Setrag跨加蓬空调列车（推荐选一等座/VIP车厢宽大舒适且可充电！）。", "注意跨加蓬列车常有发车微调，备好厚卫衣对抗车厢强劲冷气！"),
        blk("15:00-21:30", "transit", "搭乘传奇Setrag跨加蓬铁路穿越320公里无边赤道原始雨林直抵洛佩车站！", "Transgabonais Railway: Owendo (Libreville) to Lopé Station (320km)", -0.1045, 11.6045, 210, "Setrag一等/VIP空调座票约17,500 XAF(约210元)", "伴随着汽笛长鸣驶入占国土88%的浩瀚绿色海洋！沿途穿越奔涌的奥果韦大河铁桥、云雾缠绕的原始热带红木林海与原住民红土小站，黄昏窗外落霞如血，极富非洲探险史诗感！", "晚间平稳停靠洛佩国家公园门户车站，客舍主人手提电筒接站仅步行3分钟即入暖床！", tg("跨加蓬国家铁路(Setrag)", "奥文多总站(Owendo) → 恩乔莱(Ndjolé) → 洛佩站(Lopé，约320km)", "提前1-2天在奥文多Setrag售票大厅或经客栈代购一等/VIP空调对号票（切勿买无座票！）", "每周固定多班（主流周二/四/六/日午后或晚间发车，行车约6-7小时，行前必核Setrag当月时刻表！）", "15,000-22,000 XAF(一等/VIP)", 210, "奥文多火车总站统一安检上车；洛佩站就紧贴村落与国家公园大门", "深入世界双遗产洛佩最安全、浪漫且免受泥泞伐木土路颠簸的经典交通线！", "务必带厚外套防冷气、带足饮水干粮，如遇晚点以从容探险心态对待。")),
        blk("21:45-22:15", "checkin", "洛佩车站生态客舍快速安顿与确认明晨06:30追千只山魈车队", "Lopé Eco Guesthouse Check-in", -0.1025, 11.6012, 0, "住宿已计入酒店预算", "安顿妥当、拉严蚊帐、给长焦相机满充电池，空气里满是清甜湿润的原始热带雨林气息！", "明天全天献给全地球最奇异的赤道生态大剧场——洛佩国家公园！"),
        blk("22:15-22:45", "free", "小站热茶安神并准备长筒防蚂蟥徒步袜", "Lopé Gear Check", -0.1025, 11.6012, 0, "免费", "把速干长裤、耐磨登山鞋与防晒帽放床头，明晨06:30向世界双遗产草原进发！", "枕奥果韦河声入眠。"),
      ]
    ),
    // Day 4
    day(
      "世界双遗产生态炸裂日：洛佩国家公园追寻千只彩面山魈大军、森林象与三千年新石器岩画！",
      "洛佩国家公园",
      "ga-lope",
      0,
      460,
      "今天迎来地球上最令人震撼的野生灵长类奇迹！清晨跟随洛佩专业持证生态向导与追踪员深入罕见的赤道稀树草原与原始雨林交界走廊，搜寻全球最大野生灵长类族群——成百上千只色彩绚丽的野生山魈（Mandrills，6-9月大旱季最易遇超大群！），并同场邂逅森林象、红林水牛与三千年古人类石英岩刻！",
      "洛佩（Lopé）是加蓬首个联合国世界自然与文化双遗产：冰河时代遗留的翠绿草原岛屿镶嵌在亿年原始雨林中，让你可以开敞篷车轻松在开阔草原远眺原本极难看见的羞涩森林象（Forest Elephant）与森林红水牛！",
      "连住洛佩村爱丽丝阿姨生态客舍（或洛佩山顶酒店）。",
      [
        blk("06:00-06:30", "meal", "洛佩小站热咖啡现炸面球与打包野餐盒抢早出发", "Lopé Dawn Coffee & Safari Pack", -0.1045, 11.6045, 32, "热咖啡与点心约32元", "迎着漂浮在奥果韦河谷上的层层乳白晨雾，登上洛佩认证生态向导的四驱越野车正式驶入世界双遗产保护区！", "穿高帮徒步鞋并将长裤塞进长袜内防雨林草丛小虫，喷足DEET防蚊液。"),
        blk("06:30-11:30", "attraction", "洛佩国家公园核心区四驱+短途雨林追踪：寻千只彩面山魈大军、森林象与红林水牛！", "Lopé UNESCO National Park Mandrill, Forest Elephant & Buffalo Safari", -0.1485, 11.6125, 420, "国家公园门票+拼持证四驱车与山魈无线电追踪向导合计约420元", "穿行于苍茫绵延的翠绿赤道萨瓦纳草丘！追踪员凭借无线电遥测信号（针对科研佩戴项圈的山魈领头群）引领小队悄声潜入林缘：骤然间树冠剧烈摇晃、满地数百只蓝红彩面巨型山魈拖家带口浩荡奔过草坡！更有高概率邂逅小巧机警的直牙野生森林象与通体赤红的森林水牛！", "6-9月旱季为山魈繁殖集结超级大群（多达800-1300只！）的绝佳封神季！"),
        blk("11:45-13:00", "meal", "奥果韦草原高地野餐亭法棍烤鸡与冰镇百香果汁野餐", "Lopé Savanna Bush Picnic", -0.1425, 11.6185, 48, "打包烤鸡法棍+木瓜+百香果汁约48元", "站在视野无垠的赤道草原高坡树荫下回味刚才震撼心跳的山魈森林象奇遇，清风拂面心旷神怡。", "稍作休整前往见证四万年人类迁徙史的洛佩文化遗迹！"),
        blk("13:30-16:00", "attraction", "埃拉尔姆（Elarmekora）三千年新石器古人类石英岩刻群与40万年石器遗址", "Lopé UNESCO Prehistoric Rock Petroglyphs (Elarmekora)", -0.1285, 11.5845, 40, "文化向导附加费约40元", "跟随考古向导走上裸露在翠绿草甸上的洁白平滑岩石丘，辨认三千年前班图先民沿奥果韦河迁徙留下的千余幅神秘同心圆、飞刀与爬虫岩刻——正是它们与原始雨林共同铸就了洛佩“世界自然与文化双遗产”桂冠！", "随后顺访著名的洛佩ECOFAC生态博物馆看灵长类骨骼与科研影像。"),
        blk("16:15-17:45", "walk", "洛佩山顶全景酒店无边泳池大露台喝冰啤守望奥果韦大河落日", "Lopé Hotel Panoramic Sunset Terrace", -0.0985, 11.5925, 22, "冰镇雷加布啤酒约22元", "坐在俯瞰宽阔奥果韦河与远方层叠墨绿雨林山脊的绝版木露台上吹风发呆，常能用望远镜直接发现对岸浅滩喝水的森林象群！", "夕阳将赤道云海染成瑰丽金紫，美到窒息！"),
        blk("18:30-20:30", "meal", "Chez Tante Alice爱丽丝阿姨红棕榈炖鸡与炭烤奥果韦河鱼庆功晚宴", "Chez Tante Alice Lopé Village", -0.1025, 11.6012, 78, "招牌红棕榈鸡+烤大河鱼+雷加布冰啤约78元", "在温暖简朴的洛佩村小院大啖全村公认第一美味红棕榈果鸡，与刚同车的全球野生动物摄影师兴奋复盘今日大片！", "明天上午挑战登顶蒙巴西山（Mont Brazza）俯瞰整片世界双遗产壮阔全景！"),
        blk("20:45-21:30", "free", "备份珍贵山魈与森林象长焦原片并早睡养足明晨登山体力", "Mont Brazza Prep", -0.1025, 11.6012, 0, "免费", "准备两升饮水、帽子与防晒，蒙巴西山往返轻徒步约3小时风景无敌！", "早睡好眠。"),
      ]
    ),
    // Day 5
    day(
      "云端俯瞰原始雨林海：登顶洛佩蒙巴西山全景 + 下午生态林观鸟寻黑猩猩啼鸣",
      "洛佩国家公园",
      "ga-lope",
      0,
      260,
      "趁凉爽清晨攀登洛佩草原制高点——海拔650米蒙巴西山（Mont Brazza），立于山巅360度俯瞰世界双遗产赤道草原、奔腾如银带般的奥果韦大河与绵延至天际的无边原始雨林海洋！下午深入米孔戈生态林缘追踪黑猩猩与彩羽犀鸟！",
      "留出整整第二天给洛佩极为明智：野生动物偶遇看机缘，如果昨天尚未圆满拍到山魈或森林象，今天上下午都有二次黄金补考窗口；若已大丰收，则尽情沉醉于蒙巴西山全景与奥果韦河畔慢村落！",
      "续住洛佩村生态客舍，明晨启程西赴诺贝尔和平奖圣地兰巴雷内！",
      [
        blk("06:45-07:30", "meal", "洛佩村热早饭咖啡并汇合向导启程登蒙巴西山", "Lopé Morning Trek Start", -0.1025, 11.6012, 36, "热早餐+咖啡约36元", "迎着最凉快无烈日的晨光踏上蒙巴西山草坡步径，沿途草甸露珠闪烁、林缘常现野生森林象晨间新鲜足印！", "匀速缓攀约1.5小时即可登顶俯瞰整个中加蓬！"),
        blk("07:45-11:00", "attraction", "登顶蒙巴西山（Mont Brazza）360度全景俯瞰奥果韦河曲与无边赤道草原雨林海", "Mont Brazza Summit Scenic Hike Lopé", -0.1185, 11.5785, 120, "公园向导登山服务费约120元", "站在开阔风爽的蒙巴西山巅瞬间失语——脚下是翠绿稀树草丘与深墨绿原始雨林如拼图般奇幻嵌合的地质奇景，壮阔的奥果韦大河劈开群山滚滚西流，远方甚至可见跨加蓬火车宛如玩具穿行林海！", "在山巅迎风拍下此生最宏阔的赤道绿肺全景大片！"),
        blk("11:30-13:00", "meal", "Lopé Hotel山顶露台香煎奥果韦河鱼柳与芝士蛋卷庆功午饭", "Lopé Hotel Panoramic Deck", -0.0985, 11.5925, 86, "香煎河鱼柳+冰姜饮约86元", "下山大汗淋漓直奔山顶大泳池畔露台喝冰镇姜汁饮吃嫩滑无刺河鱼排，惬意舒缓双腿！", "午间避开赤道正午暴晒在凉荫小睡1小时。"),
        blk("14:30-17:45", "attraction", "洛佩二次雨林生态探索（米孔戈密林听黑猩猩长啸、寻黑白疣猴与巨型黄盔犀鸟）", "Lopé Forest Edge Chimpanzee & Hornbill Walk", -0.1650, 11.6280, 140, "下午向导森林生态徒步拼摊约140元", "随经验丰富的生态护林员步入幽暗清凉的高大奥库梅原始密林：仰望树冠间灵动飞跃的白鼻长尾猴、色彩斑斓的非洲巨犀鸟与响彻密林的野生黑猩猩族群欢呼，偶遇害羞林象静立溪边！", "体验纯粹如BBC《地球脉动》般的赤道雨林听觉盛宴！"),
        blk("18:00-18:45", "walk", "洛佩村落夕阳慢步告别奥果韦大河与预约明早拼车赴兰巴雷内", "Lopé Village Dusk Walk", -0.1025, 11.6012, 0, "免费", "确认明早沿赤道林道西赴历史水城兰巴雷内（或乘早班返程火车至恩乔莱再转1小时包车直抵兰巴雷内！）的无缝衔接交通。", "给向导与爱丽丝阿姨诚挚道谢。"),
        blk("19:00-20:45", "meal", "洛佩火车站烟火烤肉串与炸芭蕉告别世界双遗产之夜", "Maquis de la Gare Lopé", -0.1045, 11.6045, 62, "炭烤牛肉串+香辣炖鱼+大瓶雷加布约62元", "在星光璀璨的赤道雨林小站举杯告别奇幻的洛佩山魈与草原！", "早睡整理雨林湿靴与全部随身行李。"),
        blk("21:00-21:30", "free", "清理镜头潮气并核对明日前往诺贝尔和平奖水城兰巴雷内行程", "Lambaréné Transfer Prep", -0.1025, 11.6012, 0, "免费", "把防晒帽与水上独木舟防水袋放上层，明天深入赤道湖网与百年史怀哲丛林医院！", "安稳好眠。"),
      ]
    ),
    // Day 6
    day(
      "跨越赤道赴人道圣地：洛佩西抵历史水城兰巴雷内、赤道石碑打卡与史怀哲百年医院初见",
      "兰巴雷内·奥果韦河湖区",
      "ga-lambarene",
      185,
      35,
      "告别洛佩国家公园一路西行跨越赤道零度线！途经比丰赤道纪念碑一脚踏南北两半球，午后抵达宽阔奥果韦河环抱的传奇水城——兰巴雷内（Lambaréné），入住诺贝尔和平奖得主阿尔伯特·史怀哲百年历史医院绿荫山坡客舍！",
      "洛佩经恩乔莱（Ndjolé）与比丰（Bifoun）赴兰巴雷内约240公里（后半程为平坦柏油N1大道，乘包拼车或火车至恩乔莱再转1.5小时车共约4.5-5小时），完美串联起雨林国家公园与人文水城。",
      "连住兰巴雷内史怀哲百年医院历史客舍或齐莱翡翠湖生态木屋。",
      [
        blk("07:15-08:00", "meal", "洛佩清晨热咖啡与油炸面球告别早餐出发", "Lopé Farewell Morning", -0.1045, 11.6045, 32, "热早茶约32元", "退房告别爱丽丝阿姨，登上预约四驱拼车沿奥果韦河岸林道一路向西奔赴恩乔莱与兰巴雷内！", "亦可根据当周Setrag列车时刻乘火车抵恩乔莱（Ndjolé）再转1.5小时柏油顺风车直达兰巴雷内！"),
        blk("08:15-13:00", "transit", "沿奥果韦河谷西行经恩乔莱与比丰赤道零度石碑直抵兰巴雷内（240km）", "Lopé via Ndjolé & Bifoun Equator to Lambaréné (240km)", -0.6915, 10.2335, 185, "四驱拼车直抵兰巴雷内约15,500 XAF(约185元)", "窗外连绵翠绿原始雨林伴着壮丽奥果韦河一路西流，中午经停比丰（Bifoun）打卡极具仪式感的赤道0°00'标志石碑并啃一只香烤鸡腿配冰椰青！", "13:00跨过雄伟奥果韦河大桥驶入绿色水城兰巴雷内！", tg("区域四驱拼车 / 火车至恩乔莱转中巴", "洛佩村 → 恩乔莱(Ndjolé) → 比丰赤道石碑(Bifoun) → 兰巴雷内(240km)", "提前请爱丽丝阿姨联系直通兰巴雷内四驱拼车（比返利伯维尔再折返省整整1天！）", "08:15发车，约13:00抵达兰巴雷内史怀哲医院大门", "14,000-17,000 XAF/人拼车", 185, "洛佩村口直接出发，在比丰赤道碑停靠拍照休整后直抵医院山坡客舍", "中线顺畅衔接世界双遗产洛佩与奥果韦河湖人文圣地。", "后半段恩乔莱→兰巴雷内均为全柏油N1高速，平稳舒适！")),
        blk("11:45-12:30", "meal", "比丰赤道零度石碑驿站炭烤鸡腿、热三明治与冰椰青午茶", "Relais de l'Équateur Bifoun", -0.3325, 10.3825, 58, "烤鸡腿+冰甜木瓜+绿椰青约58元", "一脚踩北半球、一脚踩南半球在赤道碑拍酷炫创意照，喝完冰椰青最后1小时疾驰即入兰巴雷内！", "顺手买把5元路边红毛丹车上剥着吃极甜！"),
        blk("13:15-14:15", "checkin", "阿尔伯特·史怀哲百年医院历史客舍安顿与洗去风尘", "Albert Schweitzer Hospital Guest House Check-in", -0.6915, 10.2335, 0, "住宿已计入酒店预算", "安顿在满山参天芒果树与百年白墙绿窗历史老楼环抱的宁静山坡客舍，感受跨越一个多世纪的“敬畏生命（Reverence for Life）”人道光辉！", "14:30步行2分钟步入传奇百年丛林医院博物馆！"),
        blk("14:30-16:45", "attraction", "1913年阿尔伯特·史怀哲百年丛林医院原址博物馆、历史手术室与钢琴书房", "Albert Schweitzer Historic Hospital Museum (1913) Lambaréné", -0.6908, 10.2332, 35, "博物馆门票与法英双语导览约3,000 XAF(约35元)", "亲眼走进1952年诺贝尔和平奖得主、哲学家、管风琴演奏家兼丛林医生史怀哲博士度过半生的真实老木屋！书桌上仍摆放着他手写的处方手稿、防热带蚁蛀特制钢琴、1920年代药房与河岸宁静简朴的史怀哲夫妇墓园，震撼心灵的纯粹伟大令人热泪盈眶！", "旁边新建的现代史怀哲热带病研究所如今仍是全球抗击疟疾的顶尖医学灯塔！"),
        blk("17:00-18:15", "walk", "兰巴雷内奥果韦河岸百年鱼市漫步与赤道大桥夕阳独木舟剪影", "Lambaréné Riverfront & Isaac Island Sunset Walk", -0.7012, 10.2275, 0, "免费漫步", "站在横跨宽阔奥果韦河的大桥与河滨堤岸上，看满江细长彩绘木独木舟迎着燃烧般的火红夕阳缓缓靠岸卸下鲜活大河鲤鱼！", "空气里满是烤鱼香气与温情笑语。"),
        blk("18:30-20:30", "meal", "奥果韦大桥烟火排档48元炭烤大河鲤鱼与芭蕉叶焖鲶鱼晚宴", "Maquis du Pont Lambaréné", -0.7012, 10.2275, 78, "炭烤大河鲤鱼+芭蕉叶焖鲶鱼分享+雷加布冰啤约78元", "大口品尝全加蓬最肥嫩清甜的奥果韦大河现捞烤鱼，鲜美多汁到令人赞叹！", "确认明早乘独木舟深入绝美镜面湿地——齐莱湖（Lake Zilé）与沙姆沙姆（Tsam-Tsam）隐世湖岛社区！"),
      ]
    ),
    // Day 7
    day(
      "赤道翡翠镜湖慢漂流：独木舟深入兰巴雷内齐莱湖湿地、河马鹤影与沙姆沙姆原生态湖岛",
      "兰巴雷内·奥果韦河湖区",
      "ga-lambarene",
      0,
      240,
      "核心7日极致诗意收官！上午从兰巴雷内码头登手凿独木舟或生态小艇穿行绿波如镜的奥果韦支流迷宫，深入鲜少外人涉足的齐莱翡翠湖（Lake Zilé）与沙姆沙姆湖岛生态村（Tsam-Tsam）！看成群非洲鱼鹰掠水、湿地河马戏浪，更在林间偶遇稀有白眉长尾猴与大群水鸟！",
      "奥果韦河中游环绕着数十座彼此相连的神秘赤道雨林淡水湖泊，水面平静倒映参天古树，完全是中非版亚马逊秘境！今晚可宿湖岛生态木屋听夜蛙星河，或傍晚悠闲归返兰巴雷内备战延长8日终极狂欢——飞赴“非洲最后伊甸园”洛安戈！",
      "夜宿齐莱湖沙姆沙姆生态木屋（Tsam-Tsam）或回宿兰巴雷内医院客舍。",
      [
        blk("07:30-08:15", "meal", "史怀哲医院食堂热法棍鲜果早餐与轻装登湖舟", "Schweitzer Canteen Morning Breakfast", -0.6915, 10.2335, 42, "早饭咖啡约42元", "迎着赤道江面轻纱般的晨雾步行至码头，穿好救生衣、涂满防晒与防蚊液登上当地向导的稳健机动独木舟！", "备好长焦镜头与防水袋捕捉绝美飞鸟倒影。"),
        blk("08:30-12:15", "attraction", "奥果韦湖网与齐莱翡翠湖（Lake Zilé）半日独木舟生态探索：鱼鹰、水鸟、河马与红树林秘道", "Lake Zilé & Ogooué Wetlands Guided Pirogue Safari", -0.6845, 10.3125, 240, "半日/全日湖岛独木舟含船夫、向导与社区保育费约20,000 XAF(约240元)", "小艇划开如绿色镜面般纹丝不动的湖水钻进繁花藤蔓垂水的雨林水道！成群洁白鹭鸶、艳丽翡翠翠鸟与威风非洲鱼鹰盘旋头顶，僻静水湾常浮出成群野生河马与伏木晒阳的小鳄鱼！", "约午间登陆清幽世外般的沙姆沙姆（Tsam-Tsam）社区生态湖岛！"),
        blk("12:30-13:45", "meal", "Tsam-Tsam湖岛社区木屋柠檬草焖鲜湖鱼与自制热带冰汁午宴", "Tsam-Tsam Lake Zilé Kitchen", -0.6845, 10.3125, 76, "柠檬草焖鲜湖鱼+热带果饮约76元", "在绿荫拂水的湖岛开放大木亭享渔夫刚捕的清甜鲜鱼，四下寂静得只闻鸟语风声，幸福感满溢！", "午后随社区长者漫步岛上原始雨林小径辨认药用植物与野生黑猩猩巢穴遗迹！"),
        blk("14:15-16:45", "attraction", "沙姆沙姆湖岛雨林生态步径、手编渔网民俗与西湖夕阳独木舟归航", "Tsam-Tsam Forest Nature Walk & Sunset Lagoon Glide", -0.6785, 10.3210, 0, "含于社区湖岛生态行程", "穿行高大古木参天的原始雨林岛屿，认识加蓬标志性奥库梅树（Okoumé）与原住民传统捕鱼编笼手艺；黄昏乘舟沐浴满湖紫金碎浪悠然泛舟或留宿岛上木屋！", "核心7日完美落幕！已将蓬加拉白滩、跨加蓬铁路、世界双遗产洛佩山魈林象与诺贝尔水城齐莱湖全部收入囊中！"),
        blk("17:15-18:15", "walk", "河岸/湖畔落日放空与备妥明日转场让蒂尔港冲刺洛安戈大计", "Ogooué Sunset Rest", -0.6845, 10.3125, 0, "免费", "核对明天由兰巴雷内顺流乘高速河轮直抵让蒂尔港（Port-Gentil，仅4-5小时奇幻大河航程！）或先返利伯维尔飞让蒂尔港的无缝衔接！", "早早充电备战延长8日全非洲终极海滨荒野高潮——洛安戈国家公园！"),
        blk("18:30-20:15", "meal", "湖岛棕榈果酱炖鸡或兰巴雷内大河餐馆蒜蓉鱼柳晚宴", "Lake Zilé / Lambaréné Evening Supper", -0.6845, 10.3125, 78, "棕榈炖鸡/烤河鱼+雷加布啤酒约78元", "举杯向温暖的人道水城与静谧赤道湖网道别！", "若宿湖岛，夜晚还可随向导拿手电在岸边偶遇亮晶晶眼睛的湿地小矮鳄！"),
        blk("20:30-21:15", "free", "整理防水干包准备明日奥果韦大河快艇奔海赴让蒂尔港", "Ogooué Boat to Port-Gentil Prep", -0.6845, 10.3125, 0, "免费", "记住给行李罩好防溅防水罩，体验一段酷炫的非洲大河通大洋航行！", "安心甜睡。"),
      ]
    ),
    // Day 8
    day(
      "顺流奥果韦大河奔向大西洋：兰巴雷内乘河海快船直抵海岛石油港让蒂尔港与洛佩兹白滩",
      "让蒂尔港·洛安戈国家公园",
      "ga-loango-portgentil",
      310,
      0,
      "开启延长8日大洋伊甸园传奇！告别内陆，从兰巴雷内搭乘顺流直下奥果韦宽阔三角洲的客运快船（或经利伯维尔转35分钟短飞）直抵无公路直连的“海上孤城”让蒂尔港（Port-Gentil）！傍晚赤脚踏上绵长洁白的洛佩兹角白滩遥望大西洋鲸群！",
      "让蒂尔港坐落曼吉岛上，陆路不通汽车、全部依靠航班与水运进出！由兰巴雷内乘顺江快船一路直穿浩瀚红树林三角洲抵让蒂尔港约4-5小时（或返利伯维尔乘Afrijet 35分钟短飞同样便捷），一抵港城便开启海鲜大自由！",
      "夜宿让蒂尔港海湾花园客栈或洛佩兹角海风平价公寓。",
      [
        blk("07:15-08:00", "meal", "兰巴雷内鱼市热煎蛋法棍与冰红毛丹启程码头", "Lambaréné Quay Breakfast", -0.6995, 10.2265, 42, "煎蛋法棍+红毛丹+咖啡约42元", "提前30分钟抵达兰巴雷内主航运码头办妥顺江快船登船手续（如遇当日河船无班期，则乘车3小时返利伯维尔搭Afrijet午后35分钟短飞直抵POG机场！）。", "备好防晒衣、帽子、晕船贴与两升饮水。"),
        blk("08:30-13:30", "transit", "乘高速客运河海快船顺奥果韦大三角洲直下大西洋海港让蒂尔港（210km水路）", "Lambaréné to Port-Gentil Fast Ogooué Delta Boat (or via LBV Flight)", -0.7185, 8.7815, 310, "客运快船约26,000 XAF(约310元；选经LBV短飞POG约950元)", "快船破开宽达数公里的壮阔奥果韦主航道一路向西奔涌入海！两岸百公里原始红树林与隐世木桩渔村飞速掠过，宛如航行在未开发的中非亚马逊河口！午后13:30平稳靠岸繁荣明媚的大西洋港城让蒂尔港！", "抵码头后乘正规出租10分钟直抵海湾客栈入住！", tg("奥果韦三角洲客运快船 / Afrijet短飞备选", "兰巴雷内码头 → 奥果韦三角洲 → 让蒂尔港码头(210km，约4.5-5小时)", "前一日通过医院客舍/本地船务确认次日往返让蒂尔港的合规客运快艇（穿救生衣），若停航即无缝切LBV-POG 35分钟短飞", "早08:30发船，午后13:30前后抵达让蒂尔港", "25,000-30,000 XAF", 310, "兰巴雷内河心岛主航运码头统一登船，终点靠泊让蒂尔港中心客运码头", "免去绕回首都折返的奇幻大河入海探险航线，直插洛安戈门户！", "抵达让蒂尔港后立即确认明晨南下费尔南瓦兹泻湖与翁布埃的客船/拼艇时刻！")),
        blk("13:45-14:45", "checkin", "让蒂尔港海湾花园客栈安顿并敲定明晨赴翁布埃—洛安戈快艇", "Port-Gentil Guesthouse Check-in & Omboué Boat Prep", -0.7185, 8.7815, 0, "住宿已计入酒店预算", "洗去江风盐汽，在前台敲定明晨07:30出发穿行费尔南瓦兹泻湖直抵洛安戈北门翁布埃（Omboué）的拼船席位！", "顺道在港城超市备好未来四天洛安戈国家公园所需的防晒、高倍防蚊液与干粮能量棒！"),
        blk("15:00-16:00", "meal", "Le Corsaire洛佩兹角海滨微煎黑椒金枪鱼排迟午宴", "Le Corsaire Cap Lopez Port-Gentil", -0.6925, 8.7685, 88, "微煎大西洋金枪鱼排+青柠薄荷饮约88元", "面朝辽阔蔚蓝大西洋大口咬下鲜甜半熟黑椒金枪鱼，幸福感爆棚！", "饭后赤脚漫步全加蓬最绵长洁白的洛佩兹角无人海滩！"),
        blk("16:15-18:15", "walk", "洛佩兹角（Cap Lopez）无人大西洋白沙长滩日落漫步与远眺座头鲸跃水", "Cap Lopez White Beach & Whale Horizon Watch", -0.6525, 8.7245, 0, "免费无边海滩", "漫步在非洲大陆最西缘凸入大西洋的洁白半岛尖端，6-9月极易用肉眼看到大西洋外海座头鲸喷起冲天水柱与巨尾拍浪！", "夕阳把无尽细沙与碧浪染作浪漫蜜桃金！"),
        blk("18:45-20:30", "meal", "Chez Jojo让蒂尔港海湾炭烤大西洋海虾与整条红鲷狂欢夜！", "Maquis du Bord de Mer Port-Gentil", -0.7165, 8.7825, 92, "蒜蓉大西洋海虾+炭烤鲜红鲷分享+大瓶雷加布约92元", "在海岛石油港用不到百元实现顶级新鲜大西洋海鲜大自由，为明天正式闯入地球最后伊甸园——洛安戈国家公园干杯壮行！", "早睡备战明晨07:30起航南下费尔南瓦兹大泻湖！"),
        blk("20:45-21:30", "free", "打包四日荒野轻装防水包（大件可寄让蒂尔港客栈）与备妥N95口罩", "Loango Expedition Light Pack", -0.7185, 8.7815, 0, "免费", "重要提醒：若预约参加后天洛安戈低地大猩猩追踪，务必带上全新医用N95口罩（严防人类飞沫传染大猩猩！）以及高帮防水靴或绑腿！", "定好06:30闹钟安然入眠。"),
      ]
    ),
    // Day 9
    day(
      "驶入“非洲最后伊甸园”门户：穿越费尔南瓦兹翡翠大泻湖、1889年埃菲尔百年铁教堂与翁布埃日落",
      "让蒂尔港·洛安戈国家公园",
      "ga-loango-portgentil",
      260,
      45,
      "迎着朝阳从让蒂尔港乘快艇一路向南穿越宛如仙境的费尔南瓦兹（Fernan Vaz）翡翠大泻湖直抵洛安戈国家公园门户——静谧如画的翁布埃（Omboué）！下午乘小艇探秘隐身荒野泻湖孤岸、由巴黎铁塔之父古斯塔夫·埃菲尔于1889年亲手设计铸造的传奇全铁建筑——圣安妮铁教堂（Mission Sainte-Anne）！",
      "费尔南瓦兹大泻湖风平浪静、水鸟如云，一座全部由红色铆钉熟铁板拼接而成、历百余年依然矗立于加蓬原始泻湖边的埃菲尔圣安妮教堂堪称全非洲最魔幻隐世建筑奇观！",
      "连住翁布埃费尔南瓦兹泻湖生态营或绿荫平价客舍。",
      [
        blk("06:45-07:20", "meal", "让蒂尔港码头饼屋热牛角包咖啡与打包船餐登艇", "Pâtisserie du Port Morning", -0.7195, 8.7855, 48, "热可颂+鸡肉法棍+热拿铁约48元", "提着轻装防水包抵达快艇码头，穿妥救生衣开启向南深入加蓬最狂野原始海岸线的梦幻水路！", "备好轻便雨衣防海湾浪花微溅。"),
        blk("07:30-11:00", "transit", "快艇穿行大西洋近岸水道与费尔南瓦兹大泻湖3.5小时直抵翁布埃门户", "Port-Gentil to Omboué Fernan Vaz Lagoon Speedboat", -1.5742, 9.2595, 260, "拼船快艇单程约22,000 XAF(约260元)", "一驶入宁静如镜、绵延数十公里的费尔南瓦兹（Fernan Vaz）内陆大泻湖，翠绿原始密林直接垂入碧波，非洲鱼鹰与粉红鹈鹕列队迎航！上午11:00稳稳靠岸清幽如世外桃源的翁布埃小码头！", "即刻步行入住泻湖边生态客舍并汇合洛安戈官方持证生态向导团队！", tg("泻湖客运拼艇 / 营地接驳快艇", "让蒂尔港码头 → 费尔南瓦兹大泻湖水道 → 翁布埃门户码头(约125km水路)", "提前2天经翁布埃营地或本地船务预订合规双引擎快艇拼船（无直通柏油公路，水路是常规主通道！）", "07:30发船，航程约3-3.5小时抵翁布埃", "20,000-25,000 XAF单程拼艇", 260, "让蒂尔港中心码头登船，直抵翁布埃泻湖主栈桥", "省下高昂包小飞机费用，用最浪漫水路切入“非洲最后伊甸园”北大门！", "切记全程给相机与护照套双层防水密封袋！")),
        blk("11:15-12:15", "checkin", "翁布埃费尔南瓦兹泻湖客舍安顿并敲定明后两日洛安戈公园水陆档期", "Omboué Lagoon Camp Check-in", -1.5765, 9.2565, 0, "住宿已计入酒店预算", "彻底远离都市喧嚣！在绿树倒映碧湖的木亭里与国家公园官方持证向导敲定明日“洛安戈无人白沙滩追冲浪河马+森林象水牛”与后日“阿塔南加大猩猩或阿卡卡红树林河道”全行程！", "吃一顿新鲜现钓泻湖鱼午饭补充元气。"),
        blk("12:30-13:45", "meal", "Chez Maman Rose翁布埃泻湖家常炭烤鲜大鱼与炸芭蕉午宴", "Chez Maman Rose Omboué", -1.5742, 9.2595, 68, "泻湖炭烤整鱼+甜芭蕉+雷加布冰啤约68元", "翁布埃阿姨现烤的肥美泻湖鱼外焦里嫩、毫无土腥味，价格更是不到顶奢营地餐的五分之一！", "14:15乘独木舟小艇横渡平静碧湾仅25分钟去朝圣一座震撼建筑史的孤湖奇迹！"),
        blk("14:30-17:15", "attraction", "费尔南瓦兹圣安妮百年埃菲尔铁教堂（1889年）+ 埃沃佐大猩猩孤儿岛保育观览", "Mission Sainte-Anne (1889 Eiffel Iron Church) & Evosso Gorilla Island", -1.5285, 9.2485, 45, "拼船与古教堂/保育小额门票约45元", "当一座全部由巴黎埃菲尔铁塔同款预制铸铁桁架在1889年远渡重洋运抵荒野拼装而成的朱红哥特大教堂赫然矗立在无人热带泻湖红树林边时，超现实美感直接击穿大脑！顺舟远观岛上康复大猩猩孤儿保护计划！", "傍晚返航沐浴在镜面泻湖粉紫霞光中，宛如梦游幻境！"),
        blk("17:30-18:45", "walk", "翁布埃宁静泻湖栈桥黄昏散步看当地渔民收网与成群白鹭归巢", "Omboué Lagoon Pier Sunset Walk", -1.5750, 9.2588, 0, "免费", "时间仿佛在翁布埃彻底停摆，晚风清甜、治安祥和如桃花源。", "准备迎接明天全非洲最独一无二、让国家地理摄影师疯狂的“冲浪河马与海滩象群”大探险！"),
        blk("19:00-20:45", "meal", "费尔南瓦兹水岸草亭香草柠檬海鲈柳与热带果汁晚宴", "Fernan Vaz Mission Terrace", -1.5765, 9.2565, 86, "香草柠檬海鲈柳+鲜虾炒饭分享+百香果汁约86元", "枕着温柔平静的泻湖水声早睡，明晨06:30乘四驱+快艇挺进世界顶级生态圣殿——洛安戈国家公园！", "装满相机电池与长焦存储卡！"),
      ]
    ),
    // Day 10
    day(
      "非洲最后伊甸园大高潮：挺进洛安戈国家公园！百公里无人白沙滩追寻森林象、红水牛与“冲浪河马”！",
      "让蒂尔港·洛安戈国家公园",
      "ga-loango-portgentil",
      0,
      680,
      "毕生难忘的自然史诗高光日！清晨跨过费尔南瓦兹泻湖乘持证四驱车冲入被《国家地理》誉为“非洲最后伊甸园”的洛安戈国家公园（Loango National Park）！在百公里杳无人烟的雪白大西洋海滩与翡翠滨海草原上，近距离追拍野生森林象、赤红森林水牛与举世罕见跃入大西洋海浪戏水的传奇“冲浪河马（Surfing Hippos）”！",
      "洛安戈是整个地球上极少数能让你在同一取景框里拍到【原始雨林 + 稀树草原 + 大象水牛河马 + 澎湃蔚蓝大西洋海浪】的奇绝之地！拼公园门户社区四驱向导车一日深入核心海岸带，极致震撼又避免数万元全包奢营天价！",
      "续住翁布埃泻湖生态营（或按预算升级入住洛安戈核心水岸营地一晚）。",
      [
        blk("06:15-06:50", "meal", "翁布埃码头清晨热煎蛋法棍与浓黑咖啡能量补给", "Café du Quai Omboué", -1.5750, 9.2588, 36, "热法棍+咖啡+小香蕉约36元", "迎着第一道紫红曙光在码头吃热早茶，07:00登上公园官方持证生态向导的四驱越野车与驳艇正式挺进洛安戈国家公园腹地！", "防晒衣、宽帽、驱蚊液、长焦+广角双机位全数上阵！"),
        blk("07:00-12:15", "attraction", "洛安戈国家公园海岸白沙滩与滨海草甸四驱大搜寻：森林象、非洲红水牛与海滩冲浪河马！", "Loango National Park Coastal Beach & Savanna 4x4 Wildlife Expedition", -2.0625, 9.4025, 680, "国家公园保育许可+拼持证四驱向导与过湖驳船全日分摊合计约680元", "穿出幽暗苍翠的原始滨海雨林，百公里洁白绵延、布满巨大象蹄印的荒野大西洋海滩骤然铺开在眼前！沿着退潮硬沙道潜行：近距离屏息凝望成群赤红森林水牛、羞涩森林象在翻滚海浪前漫步觅食，以及在海湾浅浪里惬意戏水的传奇“冲浪河马”群！", "若逢6-9月旱季，一抬头还能惊喜看见几百米外大西洋深水里巨型座头鲸腾空跃起砸出百米水花！"),
        blk("12:30-13:45", "meal", "洛安戈无人白沙滩大树荫荒野冷餐野餐", "Loango Deserted Beach Safari Picnic", -2.0625, 9.4025, 52, "荒野打包法棍+烤腰果+冰凤梨约52元", "面朝狂野蔚蓝的大西洋浪涛与空无一人的洁白海岸线啃法棍吃甜凤梨，天地间只剩海浪、森林与野兽，简直封神！", "严格收回每一片包装纸，零污染守护伊甸园！"),
        blk("14:00-17:15", "attraction", "洛安戈伊瓜拉泻湖（Iguéla Lagoon）红树林水道观兽舟：水岸象群、河马与非洲彩鸟天堂", "Iguéla Lagoon & Loango Mangroves Afternoon Boat Safari", -1.9365, 9.3185, 0, "含于全日水陆探险拼团", "下午从陆地切换至镜面般的伊瓜拉大泻湖机动小舟！静静滑过水草丰茂的野生河湾，近距平视大群野生河马喷水嬉戏、高大森林象走入浅水洗澡以及鲜艳的玫瑰蜂虎成群飞掠！", "日落金晖洒在无边红树林与白滩沙嘴之上，每一秒都是BBC顶级画面！"),
        blk("17:30-18:45", "drive", "迎着漫天紫霞乘船/四驱平稳返回翁布埃生态营地洗尘", "Return to Omboué Lagoon Camp", -1.5765, 9.2565, 0, "含于向导行程", "带着滚烫的心跳与千张神级荒野海滩大片回到温柔泻湖营地冲凉换衣！", "向导同步确认明天最珍贵的压轴项目——阿塔南加原始雨林追踪西部低地大猩猩或阿卡卡河道野兽船游！"),
        blk("19:00-20:45", "meal", "翁布埃Maman Rose棕榈炖鸡与炭烤鲜鱼庆功晚宴", "Omboué Lagoon Celebration Dinner", -1.5742, 9.2595, 84, "加蓬棕榈鸡+烤泻湖鱼+冰镇雷加布约84元", "为亲眼踏上地球最后一片野生动物大西洋白滩大声喝彩！", "早睡备战明晨深入洛安戈核心原始雨林！"),
        blk("21:00-21:30", "free", "备好全新N95口罩、长袖长裤、高帮徒步靴与防蚂蟥袜", "Gorilla / Akaka Forest Prep", -1.5765, 9.2565, 0, "免费", "牢记低地大猩猩追踪铁律：感冒发烧绝对禁入、全程戴口罩保持7米以上距离绝不惊扰！", "早睡满电。"),
      ]
    ),
    // Day 11
    day(
      "深入原始雨林秘境：洛安戈阿卡卡（Akaka）魔幻水道观森林象与低地大猩猩生态探访",
      "让蒂尔港·洛安戈国家公园",
      "ga-loango-portgentil",
      0,
      620,
      "第二天继续深化“最后伊甸园”体验！乘轻舟顺洛安戈最原始幽邃的南端内陆河道直闯宛如奇幻异星的阿卡卡（Akaka）树冠隧道水道，在水岸草甸守望森林象、矮鳄与非洲斑颈水獭（提前预约到珍稀名额的旅人，今日可无缝执行阿塔南加原始雨林徒步追踪习惯化西部低地大猩猩！）。",
      "阿卡卡与阿塔南加（Atananga）展示了洛安戈完全不同于沙滩的另一面——亿年原始赤道低地雨林与迷宫湿地！全天沉浸在原始森林呼吸声中，成为少数真正读懂加蓬雨林心跳的地球旅人。",
      "续住翁布埃泻湖生态营，明晨告别伊甸园乘快艇优雅返回让蒂尔港。",
      [
        blk("06:15-06:50", "meal", "翁布埃泻湖水岸早饭与备妥防蚊雨林全装出发", "Omboué Dawn Breakfast", -1.5765, 9.2565, 42, "早饭热茶约42元", "穿浅绿/卡其耐磨长袖长裤、塞紧裤脚于厚袜中，携带防水袋与充足饮水奔赴洛安戈内陆原始雨林河道！", "静下心倾听赤道雨林清晨苏醒的百鸟合唱。"),
        blk("07:00-12:30", "attraction", "洛安戈阿卡卡原始河网乘舟寻森林象、大水牛与低地雨林灵长类追踪（可选阿塔南加大猩猩名额）", "Loango Akaka River Tunnel & Lowland Rainforest Primate Tracking", -2.2125, 9.5285, 620, "次日入园费+拼舟/雨林向导分摊约620元(如另购稀缺大猩猩追踪许可另约€350-450)", "小舟缓缓驶入巨木盘错倒映水面的神秘“黑水河”通道！沿岸嫩草沼泽常出现成对羞涩的直牙森林象优雅踏水觅食、红河猪奔跑林缘、白领白眉猴与黑猩猩在高大树梢跃动；已提前锁位阿塔南加大猩猩项目的旅人则随科研追踪员深入密林与银背低地大猩猩家族屏息对望一小时！", "每一帧都是人类少有踏足的地球创世纪原始画面！"),
        blk("12:45-14:00", "meal", "阿卡卡河畔生态营地荫棚打包热餐与冰甜水果午休", "Akaka Rainforest River Picnic", -2.2125, 9.5285, 50, "打包烤鸡法棍+热带果蔬约50元", "在绿意遮天蔽日的河弯木台歇脚喝水，向导细细讲解这片雨林如何封存海量碳排放并庇护全球一半以上的森林象种群！", "午后顺风缓缓沿伊瓜拉泻湖东岸返航观巨型鱼鹰与翠鸟。"),
        blk("14:15-17:30", "attraction", "伊瓜拉泻湖夕阳水鸟走廊与洛安戈沙嘴最后告别巡礼", "Iguéla Lagoon Evening Birding & Sandspit Return", -1.9485, 9.3315, 0, "含于全日生态舟车行程", "迎着柔美斜阳在如镜湖面慢巡，满天洁白鸥鹭与粉红火烈鸟状水禽掠过金波，给两天震撼灵魂的洛安戈探险画下温柔尾音！", "日落前顺利返回翁布埃码头。"),
        blk("17:45-18:45", "walk", "翁布埃村落告别漫步与向可靠船夫向导结清小费致谢", "Omboué Village Farewell Stroll", -1.5742, 9.2595, 0, "免费", "在平静如画的泻湖小镇最后看一眼满湖星空晚霞，打包晒干的雨林装备准备明晨返航让蒂尔港！", "核实明早08:00返回让蒂尔港的拼艇席位。"),
        blk("19:00-20:45", "meal", "费尔南瓦兹水岸露台蒜香鲜虾炒饭与炭烤海鲈告别晚宴", "Fernan Vaz Farewell Dinner", -1.5765, 9.2565, 86, "蒜香海虾炒饭+烤海鲈+冰啤约86元", "为两天零瑕疵收割海滩冲浪河马、森林象、水牛与百年埃菲尔铁教堂举杯喝彩！", "安心睡个好觉。"),
        blk("21:00-21:30", "free", "清理摄影镜头防潮并核实后日让蒂尔港飞利伯维尔航班", "Port-Gentil Return Flight Check", -1.5765, 9.2565, 0, "免费", "记住给Afrijet/Fly Gabon（POG→LBV）航班提前做好线上核对。", "早睡养神。"),
      ]
    ),
    // Day 12
    day(
      "碧湖扬帆归港城：翁布埃乘快艇重返让蒂尔港、石油港历史慢逛与大西洋海鲜二刷",
      "让蒂尔港·洛安戈国家公园",
      "ga-loango-portgentil",
      260,
      0,
      "上午告别温柔宁静的费尔南瓦兹大泻湖与翁布埃，乘快艇顺风3小时重返明媚舒适的海岛城市让蒂尔港！下午彻底放慢节奏洗尘休整、漫游圣路易老教堂与大西洋渔港集市，晚上二刷大西洋鲜嫩海鲜犒劳十天雨林征程！",
      "把返航水路与次日35分钟飞返首都错开一天，彻底免除湖风大浪延误导致误机的紧张感，又能从容享受让蒂尔港清凉海风与高性价比海鲜美食！",
      "夜宿让蒂尔港海湾花园客栈或洛佩兹角海风公寓。",
      [
        blk("07:15-07:50", "meal", "翁布埃水岸最后一份热法棍咖啡挥别最后伊甸园", "Omboué Farewell Breakfast", -1.5750, 9.2588, 38, "法棍咖啡约38元", "背上轻装防水包挥别热情淳朴的翁布埃向导与船夫，08:00登艇北返让蒂尔港！", "穿救生衣、吹着清爽湖风再回味一眼广袤无际的原始绿湖！"),
        blk("08:00-11:30", "transit", "快艇穿越费尔南瓦兹大泻湖与近岸水道北返让蒂尔港（125km水路）", "Omboué to Port-Gentil Return Speedboat", -0.7185, 8.7815, 260, "返程拼艇单程约22,000 XAF(约260元)", "平稳顺风掠过翠绿红树林与蔚蓝海湾，上午11:30顺利回到现代化港城让蒂尔港码头！", "乘短途出租10分钟返回熟悉的客栈取回大件行李彻底洗尘换装！", tg("泻湖客运返程拼艇", "翁布埃码头 → 费尔南瓦兹大泻湖 → 让蒂尔港主码头(125km)", "与去程船务同步订妥往返席位最划算且准点", "08:00开船约11:30抵让蒂尔港，避开午后海湾起风浪", "20,000-25,000 XAF", 260, "翁布埃泻湖栈桥准点开航，直抵让蒂尔港客运码头", "水路稳妥归港，留足充裕整日休整再轻松飞回利伯维尔。", "上岸后立即确认明日POG飞LBV 35分钟航班起降时刻！")),
        blk("11:45-12:45", "checkin", "让蒂尔港海湾客栈入住痛快热水澡并烘干整理全部雨林衣物", "Port-Gentil Return Check-in & Laundry", -0.7185, 8.7815, 0, "住宿已计入酒店预算", "洗净连续几天雨林与白滩带来的细沙汗渍，换上清爽干爽都市夏装瞬间满血重启！", "步行或打车5分钟直奔海湾鲜鱼街吃顿丰盛午饭。"),
        blk("13:00-14:15", "meal", "Le Corsaire洛佩兹海滨鲜虾海鲜意面与冰柠饮慢午餐", "Le Corsaire Port-Gentil Lunch", -0.6925, 8.7685, 86, "鲜虾鱿鱼意面+青柠薄荷特饮约86元", "在海风吹拂的干净法式餐馆悠闲享用鲜美海鲜意面，连上4G网给武汉家人发洛安戈大象踏浪大片！", "午后惬意慢游这座无公路连通的独特非洲海岛城。"),
        blk("14:30-16:30", "walk", "让蒂尔港大集市、圣路易百年老教堂与滨海椰林广场慢步", "Port-Gentil Grand Marché & Saint-Louis Church Walk", -0.7195, 8.7825, 0, "免费漫步", "漫步于热闹有序的让蒂尔港老城街道，打卡精致法式殖民圣路易教堂与五彩缤纷的热带水果手工集市，买一包香甜本地烤腰果与野生雨林蜂蜜！", "顺道给后天国际回程做好纪念品初步筛选。"),
        blk("16:45-18:15", "walk", "海湾防波堤看巨轮远影与大西洋紫红晚霞", "Port-Gentil Waterfront Sunset", -0.7165, 8.7835, 0, "免费", "欣赏加蓬石油经济心脏繁忙却优雅的日落海景，海鸥成群翻飞。", "18:45直奔港城口碑烤海鲜排档做海滨收官大餐！"),
        blk("19:00-20:45", "meal", "让蒂尔港海滨烤排档芭蕉叶焖海鱼与大西洋烤海虾告别晚宴", "Port-Gentil Farewell Seafood Grill", -0.7165, 8.7825, 88, "蒜蓉海虾+芭蕉叶焖海鱼+冰啤约88元", "大口享尽大西洋寒暖流交汇处的极鲜海味，明早仅需35分钟轻松短飞返回首都利伯维尔！", "早睡备战轻松短飞日。"),
      ]
    ),
    // Day 13
    day(
      "35分钟飞越绿海归首都：让蒂尔港短飞利伯维尔、萨布利耶尔海滩放空与雨林Odika黑酱秘味",
      "利伯维尔·蓬加拉",
      "ga-libreville-pongara",
      960,
      0,
      "清晨从让蒂尔港机场（POG）乘Afrijet/Fly Gabon螺旋桨航班仅35分钟掠过蔚蓝几内亚湾与苍翠红树林空降首都利伯维尔（LBV）！午后在洁白清静的萨布利耶尔海角悠然看海，晚上探秘全加蓬最稀罕的雨林野生芒果核黑酱“奥迪卡（Odika）”私房大餐！",
      "POG至LBV航线是加蓬最频密成熟的空中巴士（每天5-8班，仅35分钟，提前买单程约850-960元！）。提前两天稳抵首都彻底锁死国际大飞机零风险，更留出绝佳时间把利伯维尔美食与工艺一网打尽！",
      "连住利伯维尔萨布利耶尔/路易区安全客栈。",
      [
        blk("07:45-08:30", "meal", "让蒂尔港码头饼屋法式可颂热拿铁与10分钟抵POG机场", "Port-Gentil Airport (POG) Departure", -0.7119, 8.7544, 75, "早餐40元+出租抵机场约35元", "轻松吃过早茶10分钟即抵袖珍整洁的让蒂尔港机场办国内登机，提前75分钟到场绰绰有余！", "记住选靠右舷窗可高空鸟瞰绝美蓬加拉沙嘴与绿海！"),
        blk("09:45-10:25", "transit", "Afrijet/Fly Gabon仅35分钟低空飞越红树林碧海直降利伯维尔机场", "Flight Port-Gentil (POG) to Libreville (LBV)", 0.4586, 9.4123, 885, "Afrijet/Fly Gabon单程早鸟机票约885元", "刚刚系好安全带欣赏完脚下翡翠河口与白沙滩奇景，35分钟便已平稳降落利伯维尔机场（LBV）！", "取完行李10分钟出租直抵熟悉的萨布利耶尔/路易区客栈安顿。", tg("加蓬国内空中快线(Afrijet / Fly Gabon)", "让蒂尔港机场 POG → 利伯维尔机场 LBV (飞行仅35分钟)", "提前3-6周于flyafrijet.com官网预订早鸟特价票，含23kg托运行李", "每日早中晚5-8班高密度执飞，准点率全加蓬最高", "约74,000 XAF(约885元)", 885, "POG单层小机场极其丝滑，落地LBV国内厅直接对接正规红白出租", "无公路连通的曼吉岛返首都最快最稳方式，省去海上摇晃5小时渡轮。", "下机顺道在机场航站楼核对好后天国际出发值机柜台方位。")),
        blk("11:00-12:00", "checkin", "利伯维尔萨布利耶尔海风客栈入住与舒展休整", "Libreville Sablière / Louis Return Check-in", 0.4365, 9.4245, 0, "住宿已计入酒店预算", "安顿行李、畅快洗漱，把全套雨林相机器材与长焦镜头彻底擦净保养！", "中午步行直抵萨布利耶尔细白沙滩吃鲜美炭烤红鲷鱼！"),
        blk("12:15-13:30", "meal", "Le Phare萨布利耶尔白沙滩炭烤鲜红鲷与牛油果大虾沙拉午宴", "Sablière Beach Grill Libreville", 0.4565, 9.4125, 86, "炭烤整红鲷+新鲜百香果汁约86元", "面对湛蓝几内亚湾细沙海浪享悠闲午餐，彻底进入度假尾声的温柔模式。", "午后避开烈日稍作午睡，傍晚逛逛加蓬最高颜值当代艺术与生态园！"),
        blk("15:00-17:30", "walk", "阿坎达红树林生态角远眺与萨布利耶尔夕阳白沙滩慢跑发呆", "La Sablière Beach & Cap Estérias Edge Sunset", 0.4625, 9.4095, 0, "免费海滩散步", "沿着首都最干净清雅的北郊细沙长滩漫步吹风，看本地家庭放风筝踢沙滩足球，感受中非最宜居海滨首都的惬意烟火！", "日落晚霞漫天紫红，拍一组大气极简的海边剪影大片。"),
        blk("18:30-20:30", "meal", "Odika私房馆品尝地球罕见雨林野生芒果核黑酱炖鱼(Sauce Odika)晚宴！", "Odika Kitchen Louis Libreville", 0.4245, 9.4375, 86, "野生芒果核黑酱Odika炖鱼+清炒木薯叶+冰洛神饮约86元", "绝不可错过的加蓬雨林终极风味秘籍——宛如带烟熏黑巧与烤杏仁香气的野生奥迪卡酱汁慢炖大河鱼，配热木薯糊令人拍案叫绝！", "餐毕乘出租回安全客栈歇息。"),
        blk("20:45-21:30", "free", "整理手信采购清单准备明日利伯维尔人文淘宝收官日", "Souvenir Shopping Prep", 0.4365, 9.4245, 0, "免费", "列出明日要淘的芳族/普努仿古木雕面具、姆比古石雕、野生蜂蜜与法式黑巧！", "安心好眠。"),
      ]
    ),
    // Day 14
    day(
      "利伯维尔工艺人文终章：姆比古手雕石艺村、植物园绿肺、大超市手信采购与海滨告别宴",
      "利伯维尔·蓬加拉",
      "ga-libreville-pongara",
      85,
      20,
      "最后整日在利伯维尔轻松收尾！上午拜访闻名中非的手工工匠村（Village Artisanal）欣赏精美温润的加蓬国宝“姆比古石雕（Pierre de Mbigou）”与普努白色传统面具，午后漫步城市绿肺植物园并在法资超市购齐红棕榈酱、可可黑巧等轻便手信，晚间海滨大道举杯告别！",
      "切记加蓬海关对野生动物制品、原木雕件（严禁象牙与任何穿山甲/兽骨制品！）查验严格，在正规工匠村选购温润小巧的姆比古皂石雕与超市密封食品最安全且过关零烦恼！",
      "续住利伯维尔近机场/萨布利耶尔安全客栈，明早10分钟直抵机场轻松归汉。",
      [
        blk("08:30-09:30", "meal", "路易区法式烘焙馆热咸派、牛油果吐司与双份拿铁慢早餐", "Boulangerie Patisserie Louis", 0.4325, 9.4285, 62, "法式咸派+可颂+双份热拿铁约62元", "悠闲享用法式早茶，整理完所有电子照片云端备份后出发淘宝！", "打正规红白出租10分钟抵市中心手工艺村。"),
        blk("09:45-11:45", "attraction", "利伯维尔手工艺村（Village Artisanal）赏姆比古温润石雕与普努白色面具", "Village Artisanal de Libreville (Mbigou Soapstone & Punu Masks)", 0.3985, 9.4485, 0, "免费逛览(友好讲价自选)", "全加蓬最具代表性的匠人聚落！细赏用加蓬南部独有青灰色软石雕琢打磨、手感如玉的“姆比古石雕（Pierre de Mbigou）”与表情安详神秘的普努族白面具工艺品！", "礼貌笑谈价格（常规可从报价六折起温和议价），绝对拒买任何疑似象牙兽皮违禁品！"),
        blk("12:00-13:30", "meal", "蒙布埃市集周边或路易区二刷烤非洲蓝果Atanga与鲜烤鱼午宴", "Libreville Local Lunch", 0.4228, 9.4358, 66, "炭烤整鱼+烤非洲蓝果Atanga+姜汁饮约66元", "最后尝一口如牛油果般绵密醇香的烤非洲蓝果（Atanga）配现烤鲜海鱼，地道风味满格！", "午后逛逛城市原始林绿肺植物园消食。"),
        blk("13:45-15:30", "attraction", "斯邦热带森林公园（Arboretum Raponda Walker）或城市植物园巨木漫步", "Arboretum Raponda Walker Forest Trail (North Libreville)", 0.5685, 9.3385, 105, "往返包车约85元+林区保护小票约20元", "就在首都北郊仅25分钟车程竟藏着一片67平方公里的原生赤道巨树植物保护林！沿着标牌清晰的林荫步径仰望高达五十米的参天奥库梅巨树与森林彩蝶，给“绿色加蓬”之行画下最点题的自然句号！", "随后顺路拐进法资大超市Géant Casino采购手信。"),
        blk("16:00-17:30", "walk", "Géant Casino超市采购密封加蓬可可黑巧、红棕榈调味罐与整理行李称重", "Géant Casino Supermarket & Final Packing", 0.4195, 9.4355, 0, "超市手信自选", "明码标价支持Visa卡，把口袋里多余中非法郎花光换几块醇厚中非黑巧克力与香料包，液态酱料妥帖包紧装入托运箱中心！", "确保全部锂电池与充电宝入随身登机包。"),
        blk("18:30-20:30", "meal", "Bord de Mer海滨炭烤大虾与牛肉串盛大告别晚宴", "Les Grillades du Bord de Mer Farewell", 0.4145, 9.4325, 90, "蒜蓉烤大虾+炭烤牛肉串+大瓶雷加布冰啤约90元", "迎着最后一片温柔的大西洋晚风，向15天惊艳灵魂的蓬加拉海龟白滩、跨加蓬铁路、世界双遗产洛佩千只山魈、史怀哲百年医院与洛安戈冲浪河马深深举杯告别！", "早睡备战明晨机场出境飞返武汉！"),
        blk("20:45-21:30", "free", "核对国际联程电子票、护照、黄热病小黄本与明早送机时间", "LBV Departure Prep", 0.4365, 9.4245, 0, "免费", "确认提前24小时在线值机锁定理想座位。", "安然甜睡。"),
      ]
    ),
    // Day 15
    day(
      "利伯维尔国际机场轻松值机经亚的斯亚贝巴/伊斯坦布尔联程飞返武汉",
      "利伯维尔·蓬加拉",
      "ga-libreville-pongara",
      75,
      0,
      "在萨布利耶尔海风客栈悠闲享用最后一杯法式咖啡与热可颂，10分钟即抵利伯维尔莱昂·姆巴国际机场（LBV）！从容办妥行李直挂武汉天河机场，带着地球最后一片原始赤道伊甸园的野性震撼凯旋归汉！",
      "利伯维尔国际机场紧邻市区交通便捷，建议起飞前3小时抵达办理国际值机出境，花光口袋最后几十元中非法郎零钞。",
      "搭乘国际联程航班平安返抵武汉，圆满收官15日加蓬“非洲最后伊甸园”探秘之旅。",
      [
        blk("08:00-09:00", "meal", "萨布利耶尔海风客栈最后一份法式可颂水果告别早餐", "Libreville Farewell Breakfast", 0.4365, 9.4245, 46, "早饭咖啡约46元", "最后品尝一口赤道大西洋清风配浓咖啡，复核护照、小黄本与全程联程行程单全数在手。", "确保绝无任何野生动物角骨与未检疫种子在行李内。"),
        blk("09:15-09:45", "walk", "客栈退房最后称重并与友善加蓬主人道别", "Libreville Check-out", 0.4365, 9.4245, 0, "免费", "微笑告别“Merci infiniment, au revoir Gabon!”，登上预约好的送机红白出租。", "仅8-12分钟即可直抵航站楼出发层！"),
        blk("09:50-10:15", "transit", "正规出租10分钟平稳直抵利伯维尔国际机场出发厅", "Sablière / Louis to Libreville International Airport (LBV)", 0.4586, 9.4123, 75, "送机出租约6,000 XAF(约75元)", "沿着大西洋海滨椰林大道仅10分钟轻松抵达LBV国际出发大门，零堵车风险！", "严禁在机场停机坪与边检柜台区域举手机拍照！", tg("客栈预约红白出租", "萨布利耶尔/路易区 → 利伯维尔国际机场(LBV，约5-8km)", "前晚向客栈前台敲定一口价送机出租约5,000-7,000 XAF", "车程仅10-15分钟，国际航班起飞前3小时抵达最从容", "5,000-7,000 XAF", 75, "LBV国际出发层落客平台宽敞清晰，推车充足", "距市区极近的机场区位令离境无比优雅从容。", "值机时核实行李标签直挂最终目的地武汉（WUH）。")),
        blk("10:25-11:50", "checkin", "LBV国际值机托运直挂武汉与顺畅出境边检安检", "LBV International Check-in & Immigration", 0.4586, 9.4123, 0, "含于国际联程票", "在埃塞航空/土航柜台办妥全程联程登机牌与两件23kg托运直挂，轻松通过出境边检。", "在候机区免税小店用最后剩余中非法郎买几枚冰箱贴、明信片或一盒加蓬黑巧花光零钞。"),
        blk("12:00-12:50", "meal", "LBV国际出发区法棍简餐与告别热带饮品", "LBV Departure Gate Café", 0.4586, 9.4123, 56, "法棍三明治+冷饮约56元", "吹着凉爽冷气享用登机前最后轻食，给国内亲友播报起飞航班动态。", "确认全部相机存储卡双份安全备份完毕。"),
        blk("13:05-13:45", "walk", "登机口回味15天洛佩千只山魈、百年史怀哲医院与洛安戈海滩象群大片", "LBV Gate Photo Review", 0.4586, 9.4123, 0, "免费", "短短半个月深入极少数中国人涉足的88%森林覆盖赤道净土，每一帧回忆皆珍贵无双！", "穿好长途舒适袜与眼罩静候登机。"),
        blk("14:00-19:30", "transit", "登机经亚的斯亚贝巴/伊斯坦布尔联程飞返武汉天河国际机场", "LBV International Flight Home to WUH", 0.4586, 9.4123, 0, "国际回程已计入大交通", "客机告别郁郁葱葱的几内亚湾赤道绿海腾空北飞，次日顺利降落武汉天河国际机场，15日加蓬最后伊甸园传奇圆满落幕！", "切记返汉后遵医嘱按疗程服完剩余防疟尾程药，守护长久健康！", tg("国际远程联程航班", "利伯维尔 LBV → 亚的斯亚贝巴 ADD / 伊斯坦布尔 IST → 武汉 WUH", "LBV值机柜台领取全程联程登机牌，行李一票直挂武汉天河机场", "主流午后至傍晚起飞，次日晚抵汉，总耗时约19-25小时", "含于往返联程票", 0, "LBV国际指廊紧凑整洁，登机有序", "圆满完成中非最高生态颜值国家全景深度环线。", "长途机舱多补温水、按时舒展双腿，祝一路顺风！")),
      ]
    ),
  ],
  costSummary: {
    wuhanRoundTripRmb: 7200,
    visaRmb: 680,
    simRmb: 62,
    contingencyPerDayRmb: 165,
    note: "加蓬常规高端飞营游常破4-5万元，本方案借【路易区/村落高分生态客舍 + 跨加蓬铁路Setrag + 奥果韦河船 + 翁布埃门户拼船入洛安戈】硬核控费策略，15日全程含武汉往返、e-Visa、让蒂尔港飞利伯维尔短飞、蓬加拉、洛佩追踪山魈、齐莱湖独木舟、洛安戈两日水陆荒野及全段餐宿，总预算可稳控在21,800-26,500元/人（若另加购稀缺洛安戈大猩猩追踪许可另增约3,000元）；7日利伯维尔-蓬加拉-洛佩-兰巴雷内核心段约13,200-15,800元/人！",
  },
};
