/**
 * Plan 3/6 (americas-south-2): BR - br-rio-iguazu-salvador-lencois
 * Brazil: Rio de Janeiro, Paraty, Foz do Iguaçu, Salvador da Bahia,
 * São Luís & Lençóis Maranhenses (Barreirinhas / Atins).
 */
import { h, r, b, t, runPlan } from "./_helpers.mjs";

const planBR = {
  slug: "br-rio-iguazu-salvador-lencois",
  collection: "budget_paradise",
  countryIso2: "BR",
  countryNameZh: "巴西",
  regionLabel: "巴西里约耶稣山·伊瓜苏全景·萨尔瓦多与千湖沙漠",
  title: "巴西15日桑巴山海与千湖奇境：里约耶稣山、帕拉蒂古港、伊瓜苏全景、萨尔瓦多非裔彩城与伦索伊斯千湖沙漠",
  segmentLabel: "7日里约山海双峰、帕拉蒂古港与伊瓜苏巴西侧全景核心 + 8日萨尔瓦多巴伊亚彩城与伦索伊斯千湖沙漠延长",
  intro: "一半是热情奔放的桑巴与山海奇迹，一半是上帝失手打翻的纯白沙丘与千座翡翠淡水湖！从里约基督山与面包山绝世海湾、帕拉蒂潮汐古港、伊瓜苏270°全景水幕，一路北飞非裔巴西灵魂古城萨尔瓦多，最后赤脚踏进世界独一无二的伦索伊斯千湖沙漠碧池畅游！",
  details: "巴西（Brazil）国土面积南美第一，各地风情宛如几个截然不同的国度：里约拥有地球最绝美的山海都市轮廓，帕拉蒂保存着葡萄牙黄金时代的潮汐鹅卵石老港，伊瓜苏巴西侧独享最震撼的瀑布全景机位，萨尔瓦多满城巴洛克糖果墙与战舞鼓声，而马拉尼昂州的伦索伊斯千湖沙漠（Lençóis Maranhenses）更是5–9月旱季雨后才现世的视觉核弹！本方案详列巴西签证/2026最新免签政策核验要点、里约/萨尔瓦多实战防盗守则、国民称重自助餐（Comida por Quilo）控费神技与全境高效航段衔接。",
  score: { overall: 9.5, scenery: 9.8, culture: 9.5, value: 8.9, food: 9.3, transitEase: 8.3 },
  archetype: "风景与人文兼备",
  isSelfDriveRecommended: false,
  peakMonths: [1, 2, 6, 7, 8],
  lowMonths: [3, 4, 10, 11],
  currency: { code: "BRL", symbol: "R$", rmbRate: 1.32 },
  heroPhotos: [
    { title: "里约热内卢科科瓦多基督山俯瞰瓜纳巴拉湾与面包山日落", searchQuery: "Rio de Janeiro Christ the Redeemer Sugarloaf Mountain sunset Brazil" },
    { title: "伦索伊斯马拉赫塞斯千湖沙漠雪白沙丘与翡翠淡水湖群", searchQuery: "Lencois Maranhenses National Park white sand dunes turquoise lagoons Brazil" },
    { title: "伊瓜苏瀑布巴西侧全景栈道彩虹水幕奇观", searchQuery: "Iguazu Falls Brazilian side panoramic walkway rainbow Brazil" },
    { title: "萨尔瓦多佩洛里尼奥糖果色巴洛克世界遗产老城", searchQuery: "Pelourinho Salvador Bahia colorful colonial architecture Brazil UNESCO" }
  ],
  wuhanDeparture: {
    intro: "武汉赴巴西圣保罗（GRU）或里约热内卢（GIG）最经典零欧签联程为**国航北京—马德里—圣保罗**，或经**迪拜/多哈/亚的斯亚贝巴**直飞圣保罗/里约，再顺滑衔接国内航网！",
    details: "巴西国内航司三大巨头为**LATAM Brasil、GOL、Azul**，覆盖里约(GIG/SDU)、伊瓜苏(IGU)、萨尔瓦多(SSA)与圣路易斯(SLZ)；切记提前1–2个月购国内段早鸟票可省一半，且注意基础票多不含23kg托运行李需额外加购。",
    options: [
      {
        mode: "国航经马德里联程直飞圣保罗（最稳经典，免申根签）",
        route: "武汉(WUH) → 北京首都(PEK) → 马德里(MAD经停不出关) → 圣保罗(GRU) → 里约(GIG/SDU)",
        carriers: "中国国际航空 CA（北京-马德里-圣保罗同机联程）+ LATAM/GOL",
        duration: "约26–30小时",
        roundTripRmb: 10400,
        tips: "马德里同机经停走国际过境区无需申根签，且中餐饮食与2件23kg免费托运行李对国人极其友好！"
      },
      {
        mode: "经迪拜/多哈中东直飞里约或圣保罗（直抵里约GIG！）",
        route: "武汉(WUH) → 广州/上海/北京 → 迪拜(DXB)/多哈(DOH) → 里约热内卢(GIG)/圣保罗(GRU)",
        carriers: "阿联酋航空 EK（迪拜直飞里约GIG！）/ 卡塔尔航空 QR",
        duration: "约24–29小时",
        roundTripRmb: 11200,
        tips: "阿联酋航空直接落地里约热内卢国际机场GIG，省去圣保罗多转一程折腾！"
      },
      {
        mode: "经亚的斯亚贝巴直飞圣保罗（高性价比免欧美签）",
        route: "武汉(WUH) → 广州(CAN)/上海(PVG) → 亚的斯亚贝巴(ADD) → 圣保罗(GRU)",
        carriers: "埃塞俄比亚航空 ET + GOL/Azul",
        duration: "约26–31小时",
        roundTripRmb: 9600,
        tips: "常有万元以内特价，适合灵活日期出行与带大件装备的旅行者。"
      }
    ]
  },
  foreignerRestrictions: {
    intro: "签证行前务必核实2026最新对等免签实施细则或提前办妥VIVIS贴纸签；同时高度重视里约与萨尔瓦多的防抢手机实操习惯、黄热病疫苗接种建议及巴西无处不在的刷卡/PIX生态！",
    details: "巴西人民极其热情开朗、音乐和美食感染力无敌，但大城市贫富分化导致街头抢手机偶发——掌握“手机藏包、不露财、晚间坐Uber、选治安核心住区”四字真经就能玩得既痛快又安心！",
    visaPolicy: "【重要动态须行前核验】①**2026最新对等免签利好**：根据巴西官方于2026年公布的政策，自2026年5月起巴西对中国普通护照持有人实施短期对等免签试点（停留≤30天，有效期宣布延至2028年12月31日，入境须备有效期≥6个月护照、往返机票、全程酒店预订单与充足资金证明）；②**常规旅游签证（VIVIS）要求**：若计划单次停留超过30天、或遇政策微调及特殊入境目的，中国护照仍须按巴西常规制度通过e-Consular系统填表并向巴西签证申请中心（北京/上海/广州等）申办旅游贴纸签（约¥800–1,000，常批5年或10年多次）。**出发前14天务必核实巴西驻华大使馆最新公告！**",
    drivingLicensePolicy: "本15日路线横跨巴西东南与东北逾4,000公里（里约→伊瓜苏→萨尔瓦多→圣路易斯/千湖沙漠），全程推荐**3段国内航班 + 城际豪华巴士 + 公园认证4x4四驱皮卡团**，强烈不建议跨州自驾；且伦索伊斯国家公园内部严禁无证私家车驶入沙丘（极易陷车且须环保许可），必须搭乘当地持牌四驱车队！",
    paymentAndCash: "法定货币巴西雷亚尔（BRL / R$，约1 BRL ≈ ¥1.32）。巴西电子支付普及率拉美第一——**从豪华餐厅到海滩推车卖烤芝士串的小贩几乎全能非接触刷Visa/Mastercard（刷卡时告知店员“Crédito”信用卡通道！）**；另可于机场或市区Banco24Horas用外卡取少量R$300–500现金备用（注意单笔ATM手续费约R$24，尽量一次取足），千湖沙漠偏远村落阿廷斯（Atins）信号偶有波动备些现金最稳妥。",
    localAppBarriers: "巴西街头全城打车强烈优先用**Uber**或**99**（滴滴巴西版，极便宜且车多！），彻底避开语言不通和绕路风险；买跨城大巴票用**ClickBus**或**Busbud**；点餐/翻译务必下载Google Translate离线葡萄牙语包（巴西除五星酒店外英语普及率极低，记住“Obrigado/a 谢谢”和“Por favor 请”瞬间拉近距离！）。",
    permitsAndSafetyTips: [
      "【里约与萨尔瓦多核心防盗铁律】严禁在街头、公交车窗边或老城昏暗小巷边走路边低头举着手机导航/拍Vlog！看地图或叫Uber务必走进商铺、咖啡馆或便利店门内操作；不戴金银首饰与名表，海滩游泳切勿把贵重财物留在沙滩椅上无人看管。",
      "【远离未报团的贫民窟与高危街区】里约南区科帕卡巴纳、伊帕内玛与博塔弗戈主干道白天旅游警力密集相对安全；天黑后跨区出行一律坐Uber点对点直达酒店门口；切勿跟着地图抄近道误闯山坡Favela贫民窟！",
      "【黄热病疫苗与防蚊提示】虽入境巴西不强制全境查验黄热病证，但前往**伊瓜苏瀑布雨林、帕拉蒂海滨森林或延伸亚马逊地区**强烈建议行前至少10天接种黄热病疫苗并携带《小黄本》，且随身涂抹含DEET/派卡瑞丁驱蚊液防范登革热。",
      "【伦索伊斯千湖沙漠蓄水期与防晒】千湖沙漠最魔幻的“白沙+满池蓝绿淡水湖”只存在于**5月下旬至9月下旬**（6–8月巅峰满分！），11–2月旱季末期多数湖泊会干涸！沙丘无任何遮阴，赤脚或穿拖鞋下车务必抹SPF50+防晒、戴防风墨镜与手机防沙防水袋！",
      "【里约双机场与退税常识】里约有GIG（加利昂国际/国内）与SDU（桑托斯杜蒙特市中心海湾国内机场，距科帕卡巴纳仅20分钟！），订国内航班务必核清机场代码避免跑错场！"
    ]
  },
  simOptions: [
    {
      channel: "国际 eSIM 落地GIG/GRU免CPF税号秒连（强推首选！）",
      provider: "Airalo（Brazil Claro/Vivo eSIM）",
      priceRmb: 145,
      dataPlan: "15天 5GB 巴西4G/5G高速流量",
      validityDays: 30,
      difficulty: 1,
      realNameRequired: false,
      intro: "在巴西办本地实体SIM卡往往被要求提供当地税号CPF导致外国游客反复受阻，提前装eSIM落地直接避坑秒连Uber！",
      details: "走Vivo/Claro大网覆盖里约、伊瓜苏、萨尔瓦多及巴雷里尼亚斯市区。",
      purchaseLink: "https://www.airalo.com/brazil-esim"
    },
    {
      channel: "Vivo / Claro官方旗舰店凭护照办实体游客SIM",
      provider: "Vivo Brasil（全国覆盖最广，含东北马拉尼昂）",
      priceRmb: 72,
      dataPlan: "30天 12GB 预付费套餐（约R$55含卡费）",
      validityDays: 30,
      difficulty: 3,
      realNameRequired: true,
      intro: "Vivo在东北部伦索伊斯巴雷里尼亚斯信号明显优于其他运营商，适合愿意花半小时去大型直营店办卡的长线玩家。",
      details: "注意街边报亭买的SIM卡激活时必须输入巴西CPF税号，外国游客务必前往大商场（如RioSul）内的Vivo直营大店由柜员凭护照代为实名激活！",
      purchaseLink: "https://www.vivo.com.br/"
    },
    {
      channel: "国内预购拉美多国高速实体卡",
      provider: "巴西/阿根廷/南美通用实体电话卡",
      priceRmb: 168,
      dataPlan: "15天 8GB 南美区域高速流量",
      validityDays: 15,
      difficulty: 1,
      realNameRequired: false,
      intro: "无需CPF、国内提前配卡落地即用，连游伊瓜苏阿根廷侧也不断网。",
      details: "支持开热点供同伴共享。",
      purchaseLink: "https://www.taobao.com/"
    },
    {
      channel: "国内三大运营商拉美漫游流量包（收验证码保号）",
      provider: "中国移动 / 联通 / 电信",
      priceRmb: 248,
      dataPlan: "15天 巴西漫游流量包",
      validityDays: 15,
      difficulty: 1,
      realNameRequired: true,
      intro: "保障国内主号畅通接收刷卡短信与航变通知。",
      details: "提示：伦索伊斯沙丘腹地与普雷吉萨斯河部分河段无基站信号，请提前下载离线地图。",
      purchaseLink: "https://www.10086.cn/"
    }
  ],
  seasons: {
    bestSeason: "6–9月（干爽凉快、伦索伊斯千湖沙漠蓄满翡翠蓝湖巅峰期、里约与伊瓜苏少雨少蚊！）",
    intro: "决定巴西15日出片上限的最大变量就是伦索伊斯千湖沙漠的水位：5月底至9月是全年唯一“里约晴朗+伊瓜苏清凉+千湖满水”的三冠黄金窗口！",
    spring: {
      intro: "9–11月（南半球春季）：9月上中旬千湖沙漠依然美艳，10月起里约与萨尔瓦多转暖热闹。",
      details: "9月是避开欧美暑期人潮、同时抓住千湖沙漠碧池尾声的绝佳错峰期；11月千湖水位渐退，但帕拉蒂海湾与萨尔瓦多海水清澈温暖。",
      tempRangeC: "里约 19–27°C / 萨尔瓦多 23–29°C / 伦索伊斯 24–33°C",
      crowdLevel: "中等",
      priceIndex: "中等偏低",
      highlights: "9月千湖沙池尾声、伊瓜苏丰水彩虹、帕拉蒂碧海"
    },
    summer: {
      intro: "12–3月（南半球盛夏与2月狂欢节）：里约与萨尔瓦多热浪狂欢巅峰，北方千湖正逢雨季蓄水期。",
      details: "2月里约桑巴大道与萨尔瓦多全城街头狂欢节燃炸全球，但机酒暴涨3倍；此时伦索伊斯大雨倾盆且湖泊刚开始蓄水，不太适合拍晴天白沙。",
      tempRangeC: "里约 24–36°C / 萨尔瓦多 25–32°C / 伦索伊斯 24–31°C（多雨）",
      crowdLevel: "极高（新年与狂欢节爆满）",
      priceIndex: "全年最高",
      highlights: "里约/萨尔瓦多世界第一狂欢节、伊瓜苏汹涌洪峰"
    },
    autumn: {
      intro: "4–5月（南半球秋季）：里约酷暑消退转为宜人，5月下旬伦索伊斯雨停湖满拉开帷幕！",
      details: "5月底起伦索伊斯千湖沙漠正式进入满水晴天期，机酒尚不及7月巴西寒假贵，是识货玩家的抢跑神档期。",
      tempRangeC: "里约 20–28°C / 萨尔瓦多 24–30°C / 伦索伊斯 24–32°C",
      crowdLevel: "中低",
      priceIndex: "高性价比",
      highlights: "5月底千湖初满人少景绝、里约晴朗秋高气爽"
    },
    winter: {
      intro: "6–8月（南半球干爽冬季——千湖沙漠年度封神季！）：全境少雨晴空、白天照常穿短袖下水！",
      details: "别被“冬季”骗了——里约与萨尔瓦多白昼仍25–28°C照常海滩晒太阳，伦索伊斯上千座雨水湖满溢澄澈蓝绿、风朗天晴，是全路线绝对天花板季节！",
      tempRangeC: "里约 17–26°C / 伊瓜苏 11–24°C / 伦索伊斯 23–32°C",
      crowdLevel: "中高（7月巴西寒假略涨）",
      priceIndex: "中等偏高",
      highlights: "千湖沙漠满水碧池巅峰、里约基督山零雾万里晴空"
    }
  },
  stayZones: {
    "rio-copacabana-botafogo": {
      id: "rio-copacabana-botafogo",
      cityZh: "里约热内卢",
      cityLocal: "Rio de Janeiro",
      areaName: "科帕卡巴纳南段、伊帕内玛与博塔弗戈湾（Copacabana / Ipanema / Botafogo）",
      intro: "里约治安最好、地铁1/4号线直达且风景最绝的南区海湾带，步行即达世界传奇海滩与面包山。",
      details: "切记住里约务必锁定**南区（Zona Sul）**——尤其伊帕内玛、莱布隆、科帕卡巴纳（靠Posto 4–6南段）及博塔弗戈（正对面面包山剪影，潮店林立且打车至SDU机场仅15分钟！），坚决避开夜间寂寥的市中心老商业区。",
      hotels: [
        h("br-rj-h1", "伊帕内玛伊拉海滩青旅", "Ipanema Beach Hostel / El Misti Ipanema", "高分青旅床位", 125, 225, 4.7, 1840, -22.9844, -43.2048, "步行2分钟踩进世界最性感海滩伊帕内玛！带热带花园吧台、免费丰盛巴西早点与独立储物柜。", "位置在里约安全天花板街区，近地铁General Osório站，白天游泳傍晚走去看阿波阿多石日落超惬意。"),
        h("br-rj-h2", "博塔弗戈发现者精品青旅", "Discovery Hostel / Bamboo Rio", "高分青旅床位", 118, 210, 4.8, 1690, -22.9489, -43.1852, "多次蝉联巴西最佳青旅口碑王！坐落文艺安全的博塔弗戈与格洛丽亚区，高挑百年宅邸极洁净。", "步行直达地铁站与面包山，前台极细致讲解里约安全与基督山早鸟抢票秘笈。"),
        h("br-rj-h3", "科帕卡巴纳温莎快捷/伊比斯预算酒店", "ibis budget RJ Copacabana / Hotel Atlântico", "独立双人间", 245, 365, 4.4, 2940, -22.9718, -43.1879, "距科帕卡巴纳海滩与Cantagalo地铁站仅300米的标准连锁独立双人房。", "24小时门卫保安极安心，冷气给力，适合双人同行稳妥控费。"),
        h("br-rj-h4", "莱梅海滨温馨精品民宿", "Leme / Copa Design Suites", "特色民宿", 265, 395, 4.6, 580, -22.9634, -43.1682, "藏于科帕卡巴纳东端最宁静安全的莱梅海角（Leme），背靠绿山面朝白浪，人少清净！", "早晨沿黑白波浪石砖海滨长廊慢跑看日出，打车至面包山仅8分钟。"),
        h("br-rj-h5", "科帕卡巴纳宫贝尔蒙德传奇酒店（超预算备选）", "Belmond Copacabana Palace", "独立双人间", 3200, 4800, 4.9, 9840, -22.9672, -43.1789, "1923年落成的纯白新古典传奇地标，百年来接待过无数皇室与巨星的南美殿堂级海滨宫殿。", "自带奥林匹克规格海畔泳池与米其林星级餐厅，仅作顶级奢华梦想参考。", "传奇五星宫殿酒店，远超300元日常控费标准，控费请选南区高分青旅或连锁双人间。")
      ]
    },
    "paraty-historic": {
      id: "paraty-historic",
      cityZh: "帕拉蒂",
      cityLocal: "Paraty",
      areaName: "帕拉蒂世界遗产鹅卵石历史中心周边（Centro Histórico）",
      intro: "禁止机动车驶入的17世纪纯白彩窗葡式老港，每逢大潮海水漫上青石板街倒映蓝天彩屋，静谧安全到像童话！",
      details: "帕拉蒂拥有无数极富情调的花园泳池客栈（Pousada），淡平季仅¥140–270就能住进满院鸡蛋花与吊床的葡式宅邸，步行5分钟抵出海木帆船码头。",
      hotels: [
        h("br-pa-h1", "切拉加托帕拉蒂花园青旅", "Che Lagarto Hostel Paraty / Selina Paraty", "高分青旅床位", 105, 195, 4.6, 1480, -23.2206, -44.7192, "距帕拉蒂巴士总站与历史老城仅步行5分钟，大泳池与热带花园氛围轻松愉快。", "轻松拼团订帕拉蒂木帆船出海或Trindade秘境海滩一日小巴。"),
        h("br-pa-h2", "波萨达杜普林西比花院客栈", "Pousada do Príncipe (Standard)", "特色民宿", 255, 390, 4.7, 1320, -23.2194, -44.7161, "巴西皇室后裔家族创立的经典葡式花院泳池民宿，坐落老城入口紧邻长途车站。", "自助巴西热带水果与现烤芝士球早餐丰富到爆，花园凉亭极其出片。"),
        h("br-pa-h3", "卡萨马里亚复古彩门客栈", "Pousada Maré Cheia / Casa Mar", "独立双人间", 195, 295, 4.7, 640, -23.2189, -44.7142, "步行3分钟步入无车鹅卵石遗产古街的静谧独立双人间，干净清新带花园小院。", "房间冷气静音，提供丰盛现做木薯薄饼Tapioca早餐。"),
        h("br-pa-h4", "帕拉蒂海风民宿", "Pousada Brisa do Mar Paraty", "独立双人间", 165, 260, 4.6, 520, -23.2175, -44.7176, "性价比出众的家庭经营泳池小客栈，去老城与海湾码头皆在8分钟步程内。", "老板娘热情推荐小众免门票森林瀑布与老城平价海鲜馆。"),
        h("br-pa-h5", "波萨达利特拉里亚奢华文学酒店（超预算备选）", "Pousada Literária de Paraty", "独立双人间", 1850, 2900, 4.8, 1290, -23.2201, -44.7138, "藏身历史古街心脏的巴西顶级设计文学酒店，拥有逾3,000册藏书与极美庭院泳池。", "追求极致南美葡式慢奢美学的圆梦备选。", "历史中心顶奢设计酒店，超出控费档，日常控费优选本区前四家葡式花院。")
      ]
    },
    "foz-do-iguacu": {
      id: "foz-do-iguacu",
      cityZh: "伊瓜苏",
      cityLocal: "Foz do Iguaçu",
      areaName: "伊瓜苏市中心与通往瀑布120路巴士主干道（Centro & Av. das Cataratas）",
      intro: "搭乘120路红标公交30分钟直达伊瓜苏国家公园大门、热带鸟园与IGU国际机场，吃饭购物极其便捷！",
      details: "巴西侧伊瓜苏市区比阿根廷侧更现代宽敞，且酒店性价比高到离谱——¥120–240就能住进带大泳池与丰盛巴西自助早的舒适双人间！",
      hotels: [
        h("br-ig-h1", "塞特帕尔卡瀑布青旅", "Tetris Container Hostel", "精品胶囊", 115, 215, 4.7, 2340, -25.5542, -54.5768, "由15个彩色海运集装箱创意改造的全球网红泳池设计青旅！就在通往瀑布的120路公交主干道旁！", "带超大热带泳池、酒吧与独立双人间，下楼坐120路直接去瀑布与鸟园仅20分钟。"),
        h("br-ig-h2", "伊瓜苏瀑布概念精品酒店", "Hotel Tarobá Express", "独立双人间", 215, 320, 4.6, 3890, -25.5426, -54.5852, "口碑爆棚的现代智能酒店，紧邻市中心公交枢纽与各类烤肉自助餐厅。", "自助巴西热早餐丰盛到惊人，性价比与整洁度满分。"),
        h("br-ig-h3", "波萨达卡罗琳泳池客栈", "Pousada Caroline / Pousada Evelyn", "特色民宿", 165, 255, 4.7, 960, -25.5588, -54.5724, "Av. das Cataratas沿线绿树掩映的泳池花院客栈，去鸟园、瀑布与机场都近在咫尺！", "安静整洁、含丰盛家庭热早餐，老板可帮约伊泰普水电站或阿根廷侧包车。"),
        h("br-ig-h4", "伊比斯伊瓜苏市中心酒店", "ibis Foz do Iguaçu", "独立双人间", 240, 350, 4.5, 4120, -25.5419, -54.5861, "巴西全国品质最稳的标准国际连锁酒店，步行可达酒吧美食街Av. Jorge Schimmelpfeng。", "隔音佳冷气稳，适合早出晚归连刷瀑布与水电站。"),
        h("br-ig-h5", "卡塔拉塔斯贝尔蒙德粉红宫酒店（超预算备选）", "Hotel das Cataratas, A Belmond Hotel", "独立双人间", 3400, 5200, 4.9, 5920, -25.6897, -54.4391, "唯一坐落巴西侧伊瓜苏国家公园内的传奇粉红殖民宫殿，可享清晨闭园独享空无一人瀑布步道特权！", "推窗听瀑布轰鸣的终极人生奢华清单。", "国家公园内唯一粉红传奇奢华酒店，远超控费线，日常入住市区高分泳池酒店性价比无敌。")
      ]
    },
    "salvador-pelourinho-barra": {
      id: "salvador-pelourinho-barra",
      cityZh: "萨尔瓦多",
      cityLocal: "Salvador da Bahia",
      areaName: "圣安东尼奥复古老街与巴拉灯塔海滨区（Santo Antônio Além do Carmo & Barra）",
      intro: "强烈推荐住佩洛里尼奥北侧文艺宁静的圣安东尼奥老街（推窗俯瞰万圣湾日落！）或现代安全的巴拉灯塔海滨，避开佩洛里尼奥深夜偏巷！",
      details: "萨尔瓦多是巴西第一任古都与非裔文化心脏：白天深度沉浸佩洛里尼奥老城鼓声与黄金教堂，傍晚回到圣安东尼奥悬崖文艺老街或巴拉海滩吹海风极其安全惬意。",
      hotels: [
        h("br-ss-h1", "圣安东尼奥悬崖海湾客栈", "Pousada do Pilar / Casa das Portas Velhas", "特色民宿", 215, 325, 4.7, 790, -12.9668, -38.5061, "坐落文艺爆棚的圣安东尼奥老街，露台直面辽阔万圣湾（Baía de Todos os Santos）绝美日落！", "步行10分钟即达佩洛里尼奥世界遗产广场，街区满是精品咖啡馆、画廊与现场桑巴小酒馆，治安远胜老城边缘。"),
        h("br-ss-h2", "加莱里亚13泳池设计青旅", "Galeria 13 Hostel Pelourinho", "高分青旅床位", 105, 195, 4.7, 1340, -12.9718, -38.5094, "佩洛里尼奥中心警力密集主街上的彩色老宅泳池青旅，带超大绿植庭院与独立双人间。", "出门即听战舞击鼓声，含丰盛巴伊亚水果与木薯卷早餐。"),
        h("br-ss-h3", "巴拉海滨旅舍与套房", "Hostel Barra / Bahiacafé Design", "独立双人间", 195, 295, 4.6, 1180, -13.0085, -38.5308, "距离巴拉灯塔与法罗海滩步行仅3分钟的海滨双人房，海风习习且入夜散步极安心。", "打Uber去佩洛里尼奥老城仅15分钟（约¥18），海滨休闲与古迹兼得！"),
        h("br-ss-h4", "波萨达圣安东尼奥花园民宿", "Pousada Colonial Chile / Pousada Baluarte", "独立双人间", 245, 360, 4.6, 860, -12.9679, -38.5072, "百年葡式木百叶窗改造的温馨精品花院，早餐现做巴伊亚特色炸香蕉与热带鲜果汁。", "老板热情介绍周二晚佩洛里尼奥著名鼓乐大巡游与地道海鲜馆。"),
        h("br-ss-h5", "法萨诺萨尔瓦多历史奢华酒店（超预算备选）", "Hotel Fasano Salvador", "独立双人间", 2100, 3200, 4.8, 1960, -12.9765, -38.5142, "1930年代艺术装饰派历史大楼改造的五星传奇，屋顶无边泳池俯瞰整座万圣湾与拉塞尔达电梯！", "萨尔瓦多品味巅峰之作。", "五星艺术历史奢华酒店，超出300元控费档，日常控费优选圣安东尼奥或巴拉高分客栈。")
      ]
    },
    "barreirinhas-lencois": {
      id: "barreirinhas-lencois",
      cityZh: "巴雷里尼亚斯",
      cityLocal: "Barreirinhas",
      areaName: "普雷吉萨斯河畔大道与千湖沙漠越野集散圈（Beira Rio）",
      intro: "伦索伊斯马拉赫塞斯国家公园最大门户小镇！所有四驱沙丘皮卡团与普雷吉萨斯河快艇均直接上门至客栈接送，河畔美食街夜晚凉风习习。",
      details: "从圣路易斯机场（SLZ）乘4小时冷气穿梭巴士直达巴雷里尼亚斯；小镇极为安全淳朴，200元左右就能住进带大泳池与满院芒果树的温馨Pousada！如第13晚回圣路易斯过渡，老城亦有同级平价葡式花院可选。",
      hotels: [
        h("br-lm-h1", "普雷吉萨斯河畔花园客栈", "Pousada do Rio / Pousada Sossego do Cantinho", "特色民宿", 185, 290, 4.7, 940, -2.7478, -42.8264, "紧靠普雷吉萨斯河滨步道的热带泳池花院客栈，游完千湖沙漠归来跳进泳池冲沙超爽！", "步行5分钟达河畔烤鱼烤虾美食街Beira Rio，前台无缝预订认证4x4蓝湖美湖越野车。"),
        h("br-lm-h2", "巴雷里尼亚斯背包客栈", "Barreirinhas Hostel / Pousada Dunas", "高分青旅床位", 105, 190, 4.6, 670, -2.7492, -42.8289, "专为千湖沙漠旅人打造的干净热带青旅，含丰盛木薯卷与鲜榨百香果汁早餐，极好拼车去圣阿马鲁或阿廷斯！", "大厅提供吊床、晾泳衣架与沙丘防水袋借用指南。"),
        h("br-lm-h3", "恩坎托斯杜伦索伊斯民宿", "Pousada Encantes do Nordeste (Standard)", "独立双人间", 245, 370, 4.7, 1120, -2.7524, -42.8231, "热带茅草凉亭环绕大泳池的度假村式花园双人间，满院吊床仿佛置身绿洲秘境。", "自助早餐极富马拉尼昂特色，含现炸木薯球与本地果酱。"),
        h("br-lm-h4", "伊瓜拉苏河景温馨客栈", "Pousada Murici / Pousada Boa Vista", "独立双人间", 195, 295, 4.6, 580, -2.7469, -42.8251, "河滨安静街区的高口碑独立双人房，空调强冷、Wi-Fi稳定、每日协助安排码头快艇与返SLZ直达中巴。", "从门前即可看小舟悠悠划过红树林河面。"),
        h("br-lm-h5", "格兰伦索伊斯河畔生态度假村（超预算备选）", "Gran Lençóis Flat Residence / Porto Preguiças Resort", "独立双人间", 980, 1580, 4.7, 2450, -2.7412, -42.8336, "普雷吉萨斯河畔拥有私人游艇码头与巨型园林泳池的高端热带度假村，出船去阿廷斯不用去公共码头排队。", "家庭休闲与慢度假的顶级之选。", "河畔大型高端度假村，超出300元预算档，控费优选镇中心高分泳池Pousada。")
      ]
    }
  },
  restaurants: {
    "br-r1": r("br-r1", "加莱托萨特里科科帕卡巴纳烤肉屋", "Galeto Sat's Copacabana", "里约热内卢", ["lunch", "dinner"], "里约老字号炭烤嫩鸡与牛肉", 4.6, 11200, -22.9688, -43.1844, "1962年开业至今的里约传奇老牌炭烤店！半只蒜香柑橘汁明火炭烤童子鸡（Galeto）外皮焦脆汁水横流，配烤木薯粉Farofa与法式蒜香烤面包简直一绝！", "营业至凌晨且价位极其亲民，当地厨师下班都爱来这里炫炭烤鸡心串配冰冻Chopp生啤。", "“里约烤童子鸡天花板，烤蒜蓉面包一定要单加一份！”", [["招牌蒜香炭烤嫩童子鸡半只", "Galeto na Brasa com Arroz e Farofa", "份", 68], ["巴西经典烤牛臀盖肉串", "Espetinho de Picanha", "份", 76], ["炭烤香脆鸡心串", "Coração de Frango na Brasa", "份", 42], ["焦香蒜蓉黄油烤法棍", "Pão de Alho na Brasa", "份", 22], ["冰镇甘蔗青柠特饮（无酒精可选）", "Limonada Suíça / Caipirinha", "杯", 24]]),
    "br-r2": r("br-r2", "波尔基洛南区国民称重自助食堂", "Restaurante Kilo / Frontera / Delírio Tropical Ipanema", "里约热内卢", ["lunch", "dinner"], "巴西国民称重自助 Comida por Quilo", 4.6, 4820, -22.9841, -43.2022, "在巴西穷游控费的终极法宝叫**Comida por Quilo（按克称重自助餐）**！几十道现炒黑豆炖猪脚（Feijoada）、炭烤牛臀肉、热带水果沙拉任挑任夹，吃多少称多少，人均¥55–75营养爆炸！", "伊帕内玛与科帕卡巴纳遍布极高水准称重食堂，周三与周六必定供应热腾腾国菜黑豆炖肉Feijoada！", "“夹了烤牛肉、黑豆饭、炸香蕉和大堆新鲜热带水果才花了60块人民币！”", [["巴西国民称重热菜盘（约500g含炭烤肉）", "Prato por Quilo com Churrasco (500g)", "份", 62], ["巴西国菜黑豆猪脚炖肉配炸木薯粉", "Feijoada Completa com Couve e Farofa", "份", 72], ["现榨百香果或番石榴鲜果汁", "Suco Natural de Maracujá / Goiaba", "杯", 18], ["现烤芝士木薯球", "Pão de Queijo (4u)", "份", 16]]),
    "br-r3": r("br-r3", "比比热带阿萨伊与鲜果汁吧", "Bibi Sucos Copacabana / Ipanema", "里约热内卢", ["breakfast", "lunch", "dinner"], "国民阿萨伊冰碗与现榨果汁", 4.5, 9650, -22.9765, -43.1902, "来里约每天必炫一杯的亚马逊超级水果**阿萨伊（Açaí na Tigela）**！深紫色浓稠冰沙铺满鲜切香蕉片与香脆麦片，海滩暴晒完来一碗瞬间续命！", "这里还能吃到现做热木薯皮薄饼（Tapioca）与超过30种你从未听过的亚马逊热带现榨果汁（强推Acerola西印度樱桃与Cupuaçu古布阿苏！）。", "“在科帕卡巴纳游完泳来一大碗Açaí配香蕉麦片，简直里约灵魂！”", [["亚马逊阿萨伊冰沙大碗配香蕉麦片", "Açaí na Tigela 500ml com Banana e Granola", "碗", 36], ["现煎奶酪鸡丝木薯薄饼", "Tapioca de Frango com Catupiry", "份", 38], ["招牌里约双层芝士牛肉汉堡", "Bibi Cheeseburger Artesanal", "份", 58], ["西印度樱桃或腰果鲜榨果汁", "Suco Natural de Acerola / Caju", "杯", 22]]),
    "br-r4": r("br-r4", "科伦坡百年宫廷甜品咖啡馆", "Confeitaria Colombo (Centro)", "里约热内卢", ["breakfast", "lunch"], "1894年百年镜厅早茶与炸鸡团", 4.6, 36800, -22.9052, -43.1787, "1894年开业、拥有比利时巨型水晶镜与彩绘玻璃穹顶的“全球最美百年咖啡馆之一”！逛里约老城皇家葡文阅览室时顺道来喝巴西咖啡配国民炸鸡肉团Coxinha！", "一楼甜品吧台现点现吃既免去二楼高额自助费，又能美美拍满复古镜厅大片。", "“满屋百年雕花大镜子美轮美奂，鸡肉炸团子Coxinha酥脆流心！”", [["国民奶酪鸡丝黄金炸团", "Coxinha de Frango com Catupiry", "2个", 26], ["葡式蛋挞配巴西拿铁", "Pastel de Belém e Café com Leite", "套", 36], ["百年老店现烤咸肉派", "Empada de Camarão", "2个", 32], ["鲜榨巴西甜橙汁", "Suco de Laranja Natural", "杯", 18]]),
    "br-r5": r("br-r5", "巴尔乌尔卡面包山脚海墙小酒馆", "Bar Urca (Mureta da Urca)", "里约热内卢", ["lunch", "dinner"], "里约最浪漫海堤落日炸物吧", 4.6, 17400, -22.9477, -43.1631, "全里约年轻人与本地老饕最爱的私藏日落神地！在一楼窗口买一盒刚炸好的嫩虾饼（Pastel de Camarão）和冰饮，直接坐在对面矮海墙（Mureta）上双脚悬空对着基督山与瓜纳巴拉湾晚霞吹海风干杯！", "离面包山缆车站步行仅10分钟，下山顺路来此吃落日晚饭简直满分闭环。", "“全里约最chill的傍晚，坐在海墙边啃热虾饺看基督山落日！”", [["现炸鲜虾芝士脆饺（Pastel）", "Pastel de Camarão com Catupiry", "2个", 38], ["酥炸鳕鱼土豆丸（4粒）", "Bolinho de Bacalhau (4u)", "份", 42], ["乌尔卡特色鲜虾番茄焖饭（单人）", "Risoto de Camarão Urca", "份", 76], ["冰镇巴西瓜拉纳汽水或生啤", "Guaraná Antarctica / Chopp", "杯", 18]]),
    "br-r6": r("br-r6", "圣特雷莎巴尔杜米内罗炖肉馆", "Bar do Mineiro (Santa Teresa)", "里约热内卢", ["lunch", "dinner"], "米纳斯吉拉斯黑豆炖肉圣地", 4.6, 14900, -22.9219, -43.1886, "坐落文艺山坡圣特雷莎电车沿线的传奇老店！墙上挂满里约复古摄影，主打公认全城最佳的米纳斯风味黑豆猪脚Feijoada与酥炸黑豆培根丸！", "逛完塞勒隆彩梯、乘黄色老电车上山，刚好坐下来体验最地道浓烈的里约市井饭香。", "“酥炸黑豆丸配辣椒酱绝了，米纳斯猪肉饭分量大到两人吃不完！”", [["经典招牌黑豆猪脚炖肉（单人/分享）", "Feijoada do Mineiro", "份", 78], ["外酥里糯油炸黑豆培根丸", "Pastel de Feijão (4u)", "份", 36], ["米纳斯香煎猪里脊配甘蓝饭", "Lombo à Mineira com Tutu", "份", 72], ["百香果冰镇甘蔗朗姆特饮", "Caipirinha de Maracujá", "杯", 28]]),
    "br-r7": r("br-r7", "博塔弗戈阿马拉利烤牛臀肉排档", "Churrasqueira Rio / Carretão Lido (Lunch)", "里约热内卢", ["lunch", "dinner"], "平价正宗巴西烤牛臀肉 Picanha", 4.6, 8420, -22.9665, -43.1795, "想吃正宗外焦里粉的巴西国魂烤牛臀盖肉（Picanha）又不想花四五百去游客天价店？午市去这家本地老饕最爱的烤肉坊点单人Picanha铁板套餐，配黑豆饭、炸芭蕉与蒜蓉包人均仅¥90！", "肉香四溢、五分熟鲜嫩爆汁，绝对让你彻底爱上巴西牛肉。", "“Picanha切得厚实焦香，配着油醋番茄洋葱丁Vinagrete一口入魂！”", [["巴西国魂炭烤牛臀盖肉单人铁板", "Picanha na Chapa com Arroz, Feijão e Farofa", "份", 88], ["香脆油炸甜芭蕉条", "Banana à Milanesa", "份", 24], ["现烤芝士条串", "Queijo Coalho na Brasa com Melado", "份", 24], ["冰镇百香果鲜汁", "Suco de Maracujá", "杯", 18]]),
    "br-r8": r("br-r8", "帕拉蒂渔夫海滨海鲜馆", "Restaurante Punto Divino / Margarida Express", "帕拉蒂", ["lunch", "dinner"], "帕拉蒂古港鲜鱼香蕉炖锅", 4.6, 4120, -23.2202, -44.7134, "帕拉蒂标志性菜肴叫**Peixe Azul Marinho（蓝海鲜鱼炖青香蕉）**——将刚捕上岸的鲜鱼与绿香蕉慢炖入味配木薯粉糊Pirão，咸香中带一丝清甜果香，唯独绿岸海湾吃得到！", "百年鹅卵石古街暖黄灯笼下用餐，氛围浪漫到像电影画面。", "“蓝海鲜鱼配绿香蕉太特别了，鱼肉鲜甜嫩滑毫不违和！”", [["帕拉蒂非遗青香蕉炖鲜鱼", "Peixe Azul Marinho Tradicional", "份", 82], ["蒜蓉柠檬香煎绿岸海鱼排", "Filé de Peixe Grelhado com Banana", "份", 74], ["酥脆鲜虾炸饺", "Pastel de Camarão", "2个", 32], ["帕拉蒂手工甘蔗酒特调", "Gabriela / Caipirinha de Paraty", "杯", 26]]),
    "br-r9": r("br-r9", "帕拉蒂百年药房复古咖啡烘焙屋", "Café Pingado / Vanilla Caffè Paraty", "帕拉蒂", ["breakfast", "lunch"], "古街现磨咖啡与木薯薄饼", 4.7, 1680, -23.2191, -44.7145, "出海跳岛前必来的鹅卵石古街精品咖啡馆！手工烘焙米纳斯高原豆配刚烤出炉的芝士球与火腿木薯薄饼，清爽开启清晨。", "还售卖帕拉蒂特产手工木薯饼干与甘蔗黑糖点心。", "“浓缩奶咖浓香醇厚，坐在彩门古街边看潮水涨退太治愈！”", [["帕拉蒂鲜奶咖啡配四只热芝士球", "Café com Leite e 4 Pães de Queijo", "套", 32], ["手撕牛肉奶酪木薯薄饼", "Tapioca de Carne Seca com Queijo", "份", 42], ["现烤百香果慕斯派", "Torta de Maracujá", "块", 28], ["现打鲜菠萝薄荷汁", "Suco de Abacaxi com Hortelã", "杯", 18]]),
    "br-r10": r("br-r10", "帕拉蒂老城平价称重家常食堂", "Restaurante e Lanchonete Galeria do Engenho", "帕拉蒂", ["lunch", "dinner"], "葡式古港高性价比海鲜自助", 4.5, 1940, -23.2198, -44.7153, "跳岛出海归来饥肠辘辘的救星！老城边缘本地人排队称重热食，烤鲜鱼、椰奶炖虾、黑豆饭与焦糖布丁应有尽有，人均¥55吃超饱。", "菜品补货极快、干净整洁且不收昂贵景区溢价。", "“刚游完泳回来疯狂炫了大块烤鱼和黑豆饭，才花了50多块！”", [["帕拉蒂海鲜风味称重自助盘（500g）", "Buffet por Quilo com Peixe e Frutos do Mar", "份", 58], ["现煎海湾虾仁意面", "Espaguete ao Alho e Camarão", "份", 68], ["巴西牛奶焦糖布丁", "Pudim de Leite Condensado", "块", 20], ["冰镇鲜椰子水", "Água de Coco Gelada", "个", 16]]),
    "br-r11": r("br-r11", "帕拉蒂码头鲜鱼塔可与炸虾亭", "Quiosque do Cais / Pastelaria Paraty", "帕拉蒂", ["breakfast", "lunch", "dinner"], "海港热炸大虾饺与冰椰青", 4.6, 1340, -23.2182, -44.7119, "就在木帆船游船码头旁，现擀薄皮塞满嫩虾仁或棕榈心（Palmito）下油锅炸至气泡金黄，一只比手掌还大才¥24！", "等开船或下船吹着海风喝一颗冰镇大青椰配一只脆炸虾饺极爽。", "“现炸虾饺香脆爆汁，比老城网红店便宜一半！”", [["巨型脆炸鲜虾奶酪饺", "Pastel Grande de Camarão com Catupiry", "个", 28], ["热带棕榈心奶酪炸饺", "Pastel de Palmito com Queijo", "个", 22], ["冰镇鲜砍青椰子", "Coco Verde Gelado", "个", 16], ["巴西经典鸡肉炸团", "Coxinha Crocante", "个", 14]]),
    "br-r12": r("br-r12", "伊瓜苏布法罗平价烤肉与河鱼馆", "Churrascaria do Gaúcho / Búfalo Branco Express", "伊瓜苏", ["lunch", "dinner"], "南巴西高乔炭烤与巴拉那河鱼", 4.6, 5680, -25.5432, -54.5858, "伊瓜苏位于巴西南部巴拉那州，烤肉传承正宗南巴西高乔（Gaúcho）明火串烤！午市选精简高乔烤肉套餐或单点烤Picanha，花百元内享受肉食狂欢！", "沙拉吧配满炸木薯条、烤菠萝肉桂片与十余种热菜。", "“炭烤肉桂菠萝解腻神了！高乔牛肉火候和阿根廷不相上下！”", [["高乔炭烤牛臀肉配沙拉热菜自助", "Picanha Gaúcha com Buffet Livre", "份", 92], ["明火肉桂烤甜菠萝配烤鸡", "Frango na Brasa com Abacaxi com Canela", "份", 62], ["香脆金黄炸木薯条", "Mandioca Frita Crocante", "份", 24], ["鲜榨巴西甘蔗青柠汁", "Caldo de Cana com Limão", "杯", 16]]),
    "br-r13": r("br-r13", "伊瓜苏波尔图卡诺阿斯河鲜称重馆", "Barracão Happy Hour / Restaurante Trapiche", "伊瓜苏", ["lunch", "dinner"], "伊瓜苏平价本地大食堂", 4.6, 6120, -25.5416, -54.5844, "全城评分最高的国民级巴西热食自助食堂！除了各类巴西炖肉与烤鸡，更有巴拉那河特产鲜烤黄金鲷鱼与帕库鱼，明码实惠绝不宰客。", "看瀑布前或返城后吃一顿扎实热菜饭太幸福了。", "“本地家庭聚餐首选，菜品多达四十种，烤河鱼和焦糖布丁闭眼拿！”", [["伊瓜苏河鱼与烤肉称重自助（550g）", "Buffet por Quilo com Peixe do Paraná", "份", 64], ["招牌酥炸巴拉那河鱼柳", "Isca de Peixe Tilápia / Dourado", "份", 58], ["现炖牛尾木薯汤", "Vaca Atolada (Costela com Mandioca)", "碗", 46], ["鲜打番石榴果汁", "Suco de Goiaba", "杯", 16]]),
    "br-r14": r("br-r14", "伊瓜苏中东黎巴嫩烤肉卷饼铺", "Shawarma do Libanês / Castelo Libanês", "伊瓜苏", ["breakfast", "lunch", "dinner"], "三国边境特色黎巴嫩烤肉卷", 4.7, 7450, -25.5401, -54.5882, "冷知识：伊瓜苏拥有全南美最大规模的黎巴嫩与阿拉伯移民社区之一！这里的现烤鸡牛肉沙威玛（Shawarma）、手捏肉馅酥饼Esfiha与鹰嘴豆泥地道到媲美中东本土，一份超大卷饼仅¥32！", "逛完鸟园或伊泰普水电站回来，换换口味吃一顿外焦里嫩的蒜酱烤肉卷绝赞！", "“全巴西最好吃的黎巴嫩烤肉卷和肉饼，加蒜蓉酱香晕了！”", [["招牌炭烤牛羊混合沙威玛大卷", "Shawarma Misto com Molho de Alho", "份", 36], ["现烤阿拉伯开放式牛肉酥饼（3个）", "Esfihas Abertas de Carne e Queijo (3u)", "份", 28], ["炸黎巴嫩碎麦牛肉球配鹰嘴豆泥", "Kibe Frito com Homus", "份", 34], ["薄荷青柠冰沙", "Limonada com Hortelã", "杯", 18]]),
    "br-r15": r("br-r15", "伊瓜苏咖啡与手工烘焙早点铺", "Jauense Confeitaria Foz", "伊瓜苏", ["breakfast", "lunch"], "百年风格烘焙早茶与点心", 4.6, 5230, -25.5439, -54.5855, "伊瓜苏当地最受喜爱的早点烘焙老铺！早上7点即出炉热乎芝士木薯球、鸡肉炸团、三明治与鲜榨果汁，买好早餐与徒步零食直接冲120路去瀑布！", "甜点柜台里的巴西百香果塔与巧克力蛋糕颜值口味双在线。", "“去瀑布前打包芝士球和鸡肉派，好吃又顶饱！”", [["巴西奶酪球+热拿铁早餐组", "Café com Leite e Pães de Queijo", "套", 28], ["现烤火腿芝士热压法棍", "Misto Quente na Chapa", "份", 24], ["香酥牛肉 Empada 咸派", "Empada de Carne Seca", "2个", 28], ["百香果慕斯小蛋糕", "Torta Mousse de Maracujá", "块", 26]]),
    "br-r16": r("br-r16", "萨尔瓦多茜拉奶奶非裔炸虾豆饼摊", "Acarajé da Dinha / Acarajé da Cira", "萨尔瓦多", ["lunch", "dinner"], "巴伊亚非遗街头之魂 Acarajé", 4.7, 13800, -13.0124, -38.4889, "没吃过巴伊亚老奶奶身着纯白蕾丝蓬蓬裙现场用棕榈油现炸的**Acarajé**，等于没来过萨尔瓦多！外皮是黑眼豆泥炸得蓬松金黄，剖开塞满浓郁虾干椰奶酱（Vatapá）、鲜红虾仁、秋葵泥与番茄莎莎——咬下去香气炸裂，一只才¥22！", "老奶奶都会问你“Quente ou Frio（要辣还是不辣）”，巴伊亚辣椒极猛，初次强烈建议选微辣（Pouco quente）或Frio！", "“外酥里嫩塞满大虾仁和浓郁腰果椰奶酱，20块钱吃到世界级非遗街头美食！”", [["招牌大虾干椰奶酱黑眼豆炸饼", "Acarajé Completo com Camarão e Vatapá", "个", 26], ["芭蕉叶蒸黑眼豆虾仁糕（不油炸版）", "Abará Completo com Camarão", "个", 26], ["巴伊亚现烤椰丝黑糖糕", "Cocada Baiana", "份", 16], ["冰镇腰果鲜榨果汁", "Suco de Caju Gelado", "杯", 16]]),
    "br-r17": r("br-r17", "萨尔瓦多佩洛里尼奥老城海鲜椰奶锅馆", "Restaurante Odoyá / Dona Mariquita Express", "萨尔瓦多", ["lunch", "dinner"], "巴伊亚国菜椰奶海鲜陶锅 Moqueca", 4.6, 5420, -12.9714, -38.5086, "巴伊亚州最让全巴西垂涎的顶级名菜——**Moqueca Baiana（棕榈油椰奶海鲜陶锅）**！滚烫陶锅里炖煮大块新鲜海鱼与海虾，裹满浓醇鲜椰浆、香菜、彩椒与金黄棕榈油，舀一勺淋在米饭与木薯粉糊上香到舔盘！", "2人点一锅分享份人均仅¥85–95，1人可选单人陶锅套餐轻松控费！", "“椰奶香和海鲜鲜甜完美融合，淋在米饭上我一口气吃了两碗！”", [["巴伊亚招牌椰奶鲜鱼海虾陶锅（单人/分享份）", "Moqueca Baiana de Peixe e Camarão", "锅", 92], ["椰香木薯泥虾仁焖饭", "Bobó de Camarão", "份", 84], ["香煎甜芭蕉配黑豆木薯粉", "Banana da Terra Frita com Farofa", "份", 24], ["冰镇百香果热带果汁", "Suco de Maracujá Natural", "杯", 18]]),
    "br-r18": r("br-r18", "圣安东尼奥悬崖海景手冲咖啡坊", "Cafélier (Santo Antônio Além do Carmo)", "萨尔瓦多", ["breakfast", "lunch"], "百年悬崖观海复古咖啡馆", 4.7, 3260, -12.9665, -38.5064, "萨尔瓦多网红颜值天花板！坐在满墙老挂钟与古董留声机的彩窗露台，脚下即是湛蓝的万圣湾大海，喝一杯现磨巴伊亚查帕达高原手冲配现烤奶酪木薯卷！", "点一份芒果卡沙萨冰饮或热焦糖蛋糕，看帆船在蓝海上悠然滑行。", "“海湾景色太治愈了！木薯卷和手工咖啡都无可挑剔。”", [["现烤手撕牛肉奶酪木薯薄饼", "Tapioca de Carne do Sol com Queijo Coalho", "份", 42], ["巴伊亚高原单品手冲咖啡", "Café Filtrado da Chapada Diamantina", "杯", 24], ["现烤黄金玉米糕配鲜奶酪", "Cuscuz Nordestino com Queijo", "份", 34], ["手工热带菠萝冰饮", "Suco de Abacaxi com Hortelã", "杯", 18]]),
    "br-r19": r("br-r19", "佩洛里尼奥里贝拉百年热带冰淇淋屋", "Sorveteria da Ribeira (Pelourinho / Ribeira)", "萨尔瓦多", ["breakfast", "lunch", "dinner"], "1931年传奇60种热带水果冰淇淋", 4.7, 14600, -12.9721, -38.5091, "1931年创立的巴伊亚骄傲！一字排开逾60种神奇巴西本土热带水果口味：烤椰子、红刺果、芒果、百香果、阿萨伊、甘蔗酒味——全纯果肉打制，32°C老城漫步解暑神器！", "双球才¥24，强烈推荐点一个烤椰子（Tapioca或Coco Queimado）搭一个酸爽红莓果（Mangaba/Cajá）！", "“Mangaba和木薯布丁味冰淇淋惊艳到爆炸，每天必炫两球！”", [["热带珍稀鲜果双球冰淇淋", "Sorvete Artesanal 2 Bolas (Cajá / Mangaba / Tapioca)", "杯", 26], ["巴伊亚木薯椰奶冰球", "Bola de Tapioca com Coco Queimado", "份", 20], ["热带冰沙奶昔", "Milkshake de Frutas Baianas", "杯", 32], ["浓缩咖啡淋香草冰球", "Afogatto Baiano", "份", 28]]),
    "br-r20": r("br-r20", "巴拉海滨木薯煎饼与海鲜小馆", "Caranguejo do Farol / Pereira Express Barra", "萨尔瓦多", ["lunch", "dinner"], "灯塔海滨鲜烤鱼与蒜蓉蟹", 4.5, 4920, -13.0094, -38.5322, "守候巴拉灯塔大西洋日落前后的绝佳海滨小馆！主打现烤奶酪串、脆炸鲜鱼块与东北特色肉干焖木薯（Escondidinho de Carne de Sol）。", "坐在椰子树影下吹着大西洋晚风，物美价廉充满度假松弛感。", "“肉干焗木薯泥奶香拉丝太下饭了，看完灯塔日落走两步就到！”", [["东北晒干牛肉焗奶酪木薯泥", "Escondidinho de Carne do Sol", "份", 68], ["酥炸海滨鲜鱼柳配青柠", "Isca de Peixe Frito com Limão", "份", 58], ["现烤炭火奶酪串淋甘蔗糖浆", "Queijo Coalho com Melado", "份", 24], ["冰镇鲜砍青椰子", "Água de Coco Gelada", "个", 16]]),
    "br-r21": r("br-r21", "巴雷里尼亚斯河畔烤鱼烤虾馆", "Restaurante A Canoa (Beira Rio)", "巴雷里尼亚斯", ["lunch", "dinner"], "普雷吉萨斯河畔海鲜烤肉", 4.6, 4890, -2.7475, -42.8266, "巴雷里尼亚斯河滨大道Beira Rio最热门的敞开式木棚水岸餐馆！游完千湖沙漠吹着凉风大啖马拉尼昂名菜——大蒜香草烤海虾、酥烤海鱼与招牌绿菜豆饭（Arroz de Cuxá）！", "分量极大，单人点鱼排配绿叶芝麻特色米饭或2人分一份烤大虾都非常划算。", "“坐在河边吃蒜蓉海虾配马拉尼昂特色绿饭，看完千湖日落最完美收尾！”", [["马拉尼昂蒜蓉香草煎大虾（单人/分享）", "Camarão ao Alho e Óleo com Arroz de Cuxá", "份", 88], ["炭烤普雷吉萨斯鲜鱼排配木薯糊", "Peixe na Brasa com Pirão", "份", 76], ["东北特色干牛肉炒红豆饭", "Baião de Dois com Carne de Sol", "份", 66], ["马拉尼昂特色红醋栗冰果汁", "Suco Natural de Bacuri / Cupuaçu", "杯", 20]]),
    "br-r22": r("br-r22", "阿廷斯传奇露齐亚烤大虾茅草屋", "Restaurante da Luzia (Canto do Atins)", "巴雷里尼亚斯", ["lunch"], "全巴西朝圣级炭烤红树林海虾", 4.7, 3680, -2.5692, -42.7346, "火遍全巴西美食纪录片的沙漠渔村传奇！坐落于阿廷斯沙丘与大海交界的纯沙地茅草棚里——露齐亚家族用独门秘制酸甜果香酱炭烤超大只刚捕的红树林野虾，脚踩细沙躺进吊床吹海风，一口封神！", "乘普雷吉萨斯河快艇出海一日游必停此地午饭，单点半份或2人合拼一份秘制炭烤大虾配米饭木薯粉人均不到¥95！", "“为了这盘露齐亚炭烤大虾专程坐快艇跨河穿沙都值！吃完躺吊床发呆不想走！”", [["露齐亚秘制酱明火炭烤海虾（单人/分享份）", "Camarão Grelhado da Luzia", "份", 92], ["渔村椰奶炖鲜鱼", "Peixada Maranhense", "份", 76], ["现炸香蕉脆片配辣酱", "Chips de Banana da Terra", "份", 22], ["冰镇野生巴库里热带果汁", "Suco de Bacuri Gelado", "杯", 20]]),
    "br-r23": r("br-r23", "巴雷里尼亚斯芒果树花园披萨与烤肉屋", "Mangue Restaurant / Bambae Barreirinhas", "巴雷里尼亚斯", ["lunch", "dinner"], "河畔平价烤肉与热带轻食", 4.5, 2940, -2.7481, -42.8262, "河滨大道上颇具热带度假风情的口碑餐馆，主打巴西东北干牛肉焗木薯泥、薄脆烤披萨与冰镇巴库里水果奶昔。", "冷风习习、上菜快，非常适合从美湖看日落归来大口补充电解质与蛋白质。", "“干牛肉木薯泥太香浓了，必喝马拉尼昂特产Bacuri果汁！”", [["干牛肉烤芝士木薯泥砂锅", "Escondidinho de Carne de Sol", "份", 68], ["鲜虾芝士手拍薄脆披萨", "Pizza Artesanal de Camarão", "份", 76], ["烤奶酪串配焦糖蜂蜜", "Queijo Coalho Assado", "份", 24], ["巴库里热带酸甜冰沙", "Creme / Suco de Bacuri", "杯", 22]]),
    "br-r24": r("br-r24", "巴雷里尼亚斯早市木薯薄饼与果汁摊", "Tapiocaria Beira Rio / Café Barreirinhas", "巴雷里尼亚斯", ["breakfast", "lunch"], "早班四驱车前热早点", 4.6, 1180, -2.7488, -42.8271, "赶08:30四驱越野车进千湖沙漠前补充能量！现摊雪白木薯粉热饼裹奶酪鸡蛋与烤椰丝，外加两杯热带鲜果汁和瓶装水打包带上车。", "马拉尼昂的特色粉红瓜拉纳汽水**Guaraná Jesus**（粉红泡泡糖肉桂味）全巴西独此一州有售，一定要买一罐拍照尝鲜！", "“热腾腾木薯薄饼配粉色耶稣汽水，千湖沙漠打卡标配！”", [["双拼奶酪煎蛋木薯薄饼", "Tapioca de Queijo Coalho com Ovo", "份", 26], ["玉米蒸糕配东北炖肉", "Cuscuz Recheado com Carne", "份", 34], ["马拉尼昂限定粉色瓜拉纳汽水", "Guaraná Jesus (Lata)", "罐", 12], ["鲜榨古布阿苏果汁", "Suco de Cupuaçu", "杯", 18]]),
    "br-r25": r("br-r25", "圣路易斯瓷砖老城海鲜传统小馆", "Cafofinho da Tia Dica / Senac São Luís", "巴雷里尼亚斯", ["lunch", "dinner"], "圣路易斯世遗老城马拉尼昂菜", 4.7, 3120, -2.5307, -44.3046, "第14天在圣路易斯世界遗产葡式蓝白瓷砖老城候机转场时的宝藏馆子！主打马拉尼昂招牌绿芝麻酱米饭（Arroz de Cuxá）配香脆虾仁饺（Torta de Camarão）。", "菜品地道考究，离老城主街步行仅3分钟。", "“吃到了最正宗的马拉尼昂绿饭和虾仁酥派，满墙老瓷砖超有味道！”", [["马拉尼昂虾仁烤蛋派配绿芝麻饭", "Torta de Camarão com Arroz de Cuxá", "份", 68], ["酥炸鲜鱼柳配木薯粉", "Peixe Frito Maranhense", "份", 62], ["东北干牛肉炒饭", "Maria Isabel (Arroz com Carne Seca)", "份", 56], ["冰镇粉色耶稣汽水或鲜果汁", "Guaraná Jesus / Suco de Bacuri", "杯", 16]]),
    "br-r26": r("br-r26", "圣保罗维拉马达莱纳涂鸦街巴西烤肉馆", "Restaurante Consulado Mineiro / Vila Madalena", "里约热内卢", ["lunch", "dinner"], "离境缓冲告别巴西传统料理", 4.6, 5140, -23.5568, -46.6889, "如最后一天经圣保罗GRU机场离境，打卡蝙蝠侠胡同（Beco do Batman）后顺道来吃告别大餐；若返里约离境则同档打卡南区烤肉，人均百元内尽享巴西经典风味！", "黑豆饭、烤牛臀肉、焦糖烤香蕉与最后一杯甘蔗青柠特饮画上圆满句点。", "“蝙蝠侠胡同出来拐角就能吃到正宗米纳斯传统大菜，份量感人！”", [["米纳斯传统烤猪肉黑豆拼盘", "Feijão Tropeiro com Lombo", "份", 76], ["炭烤牛臀肉单人餐", "Picanha com Mandioca", "份", 88], ["肉桂炸香蕉配芝士", "Banana Frita com Queijo e Canela", "份", 26], ["现磨巴西黑咖啡配芝士球", "Cafezinho com Pão de Queijo", "套", 22]])
  },
  days: [
    {
      title: "初抵桑巴山海之都：GIG落地南区、科帕卡巴纳海滩与塞勒隆彩梯初遇",
      cityZh: "里约热内卢",
      intro: "飞越万水千山降落“非凡之城”里约热内卢！避开机场黑车用eSIM一键叫Uber直奔治安最佳的南区海滨，赤脚踩上黑白波浪石砖的科帕卡巴纳海滩、喝冰镇青椰配阿萨伊冰碗，傍晚打卡红绿黄陶瓷拼贴的塞勒隆彩梯！",
      details: "首日轻松倒时差，先熟悉南区地铁与防盗铁律（看手机进商铺、贵重物锁柜），用最热烈明快的里约海滩阳光与蒜香炭烤嫩鸡开启15日巴西史诗。",
      stayZoneId: "rio-copacabana-botafogo",
      nightStayIntro: "宿里约南区伊帕内玛/科帕卡巴纳/博塔弗戈，治安优良、地铁直达。",
      dailyBaseTransportRmb: 115,
      dailyTicketsRmb: 0,
      hourlyBlocks: [
        t("10:00-11:00", "GIG国际机场乘Uber/正规机场巴士赴里约南区海滨", "Aeroporto Internacional Galeão (GIG) → Copacabana / Ipanema", -22.8099, -43.2505, 85, "Uber约R$60–75（约¥85）", "在到达大厅连好eSIM直接叫Uber Comfort直达南区住处（拒绝出口外主动揽客黑车！），穿越瓜纳巴拉湾高架时远方基督山与面包山轮廓已扑面而来。", "若不赶时间亦可乘Frescao蓝色冷气机场大巴2018路直沿科帕卡巴纳海滩停靠（约R$25）。", {
          mode: "网约车 / 机场冷气大巴",
          lineName: "Uber / 99 或 Real Auto Ônibus 2018（GIG→Zona Sul）",
          ticketingMethod: "Uber绑定外卡直付，或机场大厅巴士亭刷卡买票",
          timetable: "24小时运行，非高峰车程约35–55分钟",
          fareLocal: "Uber约R$65（大巴R$25）",
          fareRmb: 85,
          boardingSpotFinder: "GIG Terminal 2到达层外侧官方网约车专用上客区"
        }),
        b("11:15-12:15", "checkin", "办理南区旅舍入住、换清凉沙滩装并把护照锁入保险柜", "Zona Sul Check-in & Safety Prep", -22.9844, -43.2048, 0, "入住安顿", "只带当日所需信用卡、少量雷亚尔与手机轻装出门，把护照原件和多余现金稳妥锁入房间保险柜。", "记住里约铁律：海滩不留无人看管财物，街头不边走边举手机！"),
        b("12:30-13:45", "meal", "比比果汁吧初尝亚马逊阿萨伊冰碗与热木薯薄饼", "Bibi Sucos Copacabana", -22.9765, -43.1902, 68, "阿萨伊大碗+鸡丝木薯薄饼约¥68", "长途飞行后吃一大碗冰凉浓醇的深紫色阿萨伊冰沙配香蕉麦片，瞬间暑气全消、能量满血！", "顺便买一杯从未喝过的亚马逊鲜果汁Acerola尝鲜。"),
        b("14:00-15:45", "walk", "科帕卡巴纳4公里黑白波浪大道漫步与科帕卡巴纳古堡观湾", "Praia de Copacabana & Forte de Copacabana", -22.9866, -43.1879, 14, "古堡门票R$10（约¥14）", "沿着布雷·马克思设计的经典黑白石块海浪长廊悠闲步行，看满沙滩踢排球、踢足球与晒太阳的巴西人，走至南端古堡眺望整条黄金月牙滩！", "古堡内的科伦坡海景分店咖啡视角无敌。"),
        t("16:00-16:30", "乘Uber/地铁赴拉帕老区打卡塞勒隆彩梯", "Copacabana → Escadaria Selarón (Lapa)", -22.9153, -43.1792, 30, "Uber车费约R$22（约¥30）", "直接打Uber点对点送至塞勒隆彩梯下口，避开拉帕老城区偏僻岔路。", "傍晚光线斜射在215级彩色瓷砖台阶上色泽极艳丽，注意收紧拉链并趁天黑前18:00搭Uber返回南区！", {
          mode: "网约车 / 地铁",
          lineName: "Uber / 99（或地铁1号线至Glória/Cinelândia站）",
          ticketingMethod: "Uber直接点对点定位Escadaria Selarón",
          timetable: "随时呼叫，车程约20分钟",
          fareLocal: "约R$22",
          fareRmb: 30,
          boardingSpotFinder: "科帕卡巴纳主干道商铺门口安全叫车"
        }),
        b("16:30-17:45", "attraction", "塞勒隆215级世界万国陶瓷阶梯与拉帕白色引水桥", "Escadaria Selarón & Arcos da Lapa", -22.9153, -43.1792, 0, "免费街头艺术圣地", "智利艺术家塞勒隆耗尽毕生心血用来自60多个国家的2,000余块手绘瓷砖镶嵌出的魔幻红黄绿台阶，仔细找找其中藏着的中国长城与故宫瓷砖！", "顺道远拍白色双层古罗马风拉帕引水桥（Arcos da Lapa），天擦黑立刻坐Uber回南区。"),
        b("19:00-20:45", "meal", "加莱托萨特里科炭烤蒜香嫩童子鸡与烤蒜蓉包首夜大餐", "Galeto Sat's Copacabana", -22.9688, -43.1844, 88, "炭烤童子鸡+烤鸡心+蒜蓉包+饮品约¥88", "在香气扑鼻的南区百年老牌烤肉馆大快朵颐，今晚早睡养足精神明早抢首班火车登基督山！")
      ]
    },
    {
      title: "里约山海双巅峰：清晨红色齿轨电车登基督山、乌尔卡海墙与面包山日落",
      cityZh: "里约热内卢",
      intro: "人类城市自然景观的终极封神日！抢早乘百年红色齿轨小火车穿行热带雨林直抵710米科科瓦多山巅仰望展开双臂的救世基督巨像；午后漫步至面包山乘双段360°玻璃缆车守候落日将瓜纳巴拉湾与全城万家灯火点亮的奇迹瞬间！",
      details: "强烈建议提前2–3天于官方**Trem do Corcovado**官网订08:00/08:30早班票，既能抢在午后云雾笼罩山顶前拍到蓝天耶稣像，又省去大太阳下排队两小时；傍晚下面包山后顺路坐在乌尔卡矮海墙啃炸虾饺看星空，完美到窒息！",
      stayZoneId: "rio-copacabana-botafogo",
      nightStayIntro: "续住里约南区。",
      dailyBaseTransportRmb: 48,
      dailyTicketsRmb: 410,
      hourlyBlocks: [
        t("07:30-08:00", "南区乘Uber直抵科斯梅韦柳基督山小火车总站", "Zona Sul → Estação Trem do Corcovado (Cosme Velho)", -22.9408, -43.1986, 26, "Uber车费约R$20（约¥26）", "07:30出发避开早高峰，提前15分钟凭电子票二维码在复古红砖车站检票上车。", "登车抢**右侧靠窗座位**，穿过蒂茹卡热带雨林陡坡时右侧突然劈开整片里约海湾与面包山惊鸿一瞥！", {
          mode: "网约车 + 山地齿轨小火车",
          lineName: "Uber + Trem do Corcovado（科科瓦多红色齿轨电车）",
          ticketingMethod: "强烈建议提前在tremdocorcovado.rio官网按时段预购往返含门票套票",
          timetable: "08:00–19:00每20分钟一班，单程爬山约20分钟",
          fareLocal: "Uber约R$20 + 官网套票约R$128",
          fareRmb: 26,
          boardingSpotFinder: "Rua Cosme Velho 513红色基督山小火车站"
        }),
        b("08:15-10:30", "attraction", "世界新七大奇迹：科科瓦多山巅救世基督像全景俯瞰全城", "Cristo Redentor (Corcovado)", -22.9519, -43.2105, 170, "含往返红色齿轨电车+基督山门票约R$128（约¥170）", "站在38米高的装饰艺术派巨型基督像脚下，360°上帝视角一览面包山、瓜纳巴拉湾、罗德里戈泻湖、科帕卡巴纳月牙湾与马拉卡纳球场！", "早上08:30顺光且游客稀少，躺地广角能轻松避开人群与基督像同框合影！"),
        b("11:00-12:30", "walk", "里约植物园百年王棕大道与热带巨莲池（Jardim Botânico）", "Jardim Botânico do Rio de Janeiro", -22.9681, -43.2248, 45, "植物园门票约R$35（约¥45）", "距基督山脚仅10分钟车程的百年皇家热带植物园！两排高达30米的皇家棕榈树排成绿色神殿大道，林间野生绒猴与巨嘴鸟自由穿梭。", "园内树荫遮天极其凉爽，正好躲避里约正午烈日。"),
        b("12:45-14:00", "meal", "伊帕内玛称重热食大食堂狂吃黑豆饭与烤肉补能", "Delírio Tropical / Kilo Ipanema", -22.9841, -43.2022, 65, "称重自助热菜+鲜榨果汁约¥65", "挑选现烤牛肉、黑豆、炒羽衣甘蓝与新鲜菠萝木瓜大口补充体力，回酒店或海边树荫小憩一小时。", "15:15整理好相机出发前往里约另一座山海皇冠——面包山！"),
        t("15:15-15:40", "乘Uber抵红海滩（Praia Vermelha）面包山缆车起点", "Ipanema → Parque Bondinho Pão de Açúcar", -22.9555, -43.1656, 22, "Uber车费约R$16（约¥22）", "坐落于静谧军校环绕的红海滩旁（全里约最安全的绝美小海湾！），提前在线购Bondinho电子票直接扫码免排队登缆车。", "务必于日落前1.5小时登顶，一网打尽蓝天海湾、玫瑰金晚霞与魔幻蓝调夜景！", {
          mode: "网约车 + 高空玻璃缆车",
          lineName: "Uber + Bondinho Pão de Açúcar（两段全透明观景缆车）",
          ticketingMethod: "bondinho.com.br官网提前刷外卡订票省现场排长队",
          timetable: "08:30–20:00循环发车，第一段登乌尔卡山、第二段登396米面包山",
          fareLocal: "Uber约R$16 + 缆车往返约R$148",
          fareRmb: 22,
          boardingSpotFinder: "Praça General Tibúrcio红海滩面包山缆车站"
        }),
        b("15:45-18:30", "attraction", "登顶396米面包山（Pão de Açúcar）守候全球最美都市海湾日落！", "Pão de Açúcar Sunset", -22.9492, -43.1545, 195, "两段玻璃缆车往返门票约R$148（约¥195）", "先在乌尔卡山看飞机超低空贴着海面起降SDU机场，再乘二段缆车登顶面包山！当夕阳缓缓沉落于基督山正后方，整片群峰海湾与白色帆船化作紫金油画，全场游客自发鼓掌欢呼！", "天黑蓝调时刻亮起万家灯火再恋恋不舍乘缆车下山。"),
        b("18:50-20:30", "meal", "步行10分钟赴乌尔卡矮海墙吃现炸大虾饺看夜景干杯！", "Bar Urca (Mureta da Urca)", -22.9477, -43.1631, 78, "现炸虾饺+鳕鱼丸+海鲜焖饭+饮品约¥78", "和满海堤弹着吉他的里约本地人并排坐在矮石墙上，吹着瓜纳巴拉湾柔风炫脆炸大虾饺与冰啤，体验100%纯正Carioca里约人生！")
      ]
    },
    {
      title: "人文复古与性感海滩：皇家葡文阅览室、黄色古电车上圣特雷莎与伊帕内玛日落",
      cityZh: "里约热内卢",
      intro: "深入里约的百年文化与市井脉搏！上午走进宛如哈利波特魔法大厅的1837年皇家葡文阅览室、吃百年科伦坡镜厅茶点，午后乘敞开式黄色古董电车摇摇晃晃跨过拉帕拱桥驶上文艺山城圣特雷莎，傍晚去伊帕内玛阿波阿多巨石和千人齐齐鼓掌欢送大西洋日落！",
      details: "上午老城区（Centro）请挑周一至周五白天造访（周末老城冷清且皇家阅览室闭馆！），下午回伊帕内玛海滩享受纯粹南美海滨慢调。",
      stayZoneId: "rio-copacabana-botafogo",
      nightStayIntro: "续住里约南区，明早轻松出发赴世界遗产古港帕拉蒂。",
      dailyBaseTransportRmb: 52,
      dailyTicketsRmb: 42,
      hourlyBlocks: [
        t("08:45-09:15", "乘里约地铁1号线北赴老城Uruguaiana/Carioca站", "Metrô Rio Linha 1 → Estação Carioca / Uruguaiana", -22.9068, -43.1779, 10, "地铁单程R$7.5（约¥10，直接感应刷Visa/Mastercard进闸！）", "里约地铁安全干净空调足，刷支持非接触的境外Visa/Mastercard直接“嘀”一声进站，免去排队买票！", "出站即身处里约历史核心，步行5分钟抵魔法图书馆。", {
          mode: "城市地铁",
          lineName: "MetrôRio Linha 1 / Linha 4（橙线/黄线直通）",
          ticketingMethod: "闸机直接非接触刷外币Visa/Mastercard，或人工窗买Giro单程卡",
          timetable: "周一至六05:00–00:00，周日07:00–23:00，每5分钟一班",
          fareLocal: "单程R$7.50",
          fareRmb: 10,
          boardingSpotFinder: "Ipanema/Copacabana各地铁入口乘往Uruguai方向列车"
        }),
        b("09:20-10:30", "attraction", "全球最美十大图书馆之一：皇家葡文阅览室（Real Gabinete Português）", "Real Gabinete Português de Leitura", -22.9054, -43.1822, 0, "免费入内参观（周一至五10:00–17:00开放）", "推门瞬间仿佛闯入奇幻魔法世界：三层通天深褐雕花柚木书架摆满35万册16世纪古籍，头顶彩色铁艺穹顶倾泻梦幻光芒！", "注意保持安静且严禁闪光灯，一楼与二楼入口处拍对称全景震撼极了。"),
        b("10:40-11:30", "meal", "科伦坡百年水晶镜厅喝咖啡吃现炸鸡肉团Coxinha", "Confeitaria Colombo", -22.9052, -43.1787, 48, "咖啡+蛋挞+鸡肉炸团约¥48", "步行4分钟闪现1894年富丽堂皇的镜厅咖啡馆，在比利时雕花巨镜环绕中慢品早茶。", "若想看极具未来感的白色骨架建筑，可顺道乘轻轨VLT去海滨打卡“明天博物馆（Museu do Amanhã）”外景。"),
        t("12:00-12:40", "乘百年黄色开源电车跨拉帕拱桥盘旋登上圣特雷莎山城", "Bonde de Santa Teresa (Estação Carioca → Largo dos Guimarães)", -22.9219, -43.1886, 28, "百年古董黄电车往返R$20（约¥28）", "拉美最古老仍在运行的敞开式木质黄色有轨电车！轰隆隆驶过18世纪高空拉帕引水桥顶部，一路叮当作响攀上绿树成荫、遍布艺术画室与百年老洋房的波西米亚山丘圣特雷莎！", "坐稳扶好、手机握紧勿伸出车外，沿途俯瞰老城极具电影质感。", {
          mode: "百年历史有轨电车",
          lineName: "Bonde de Santa Teresa（Carioca总站发车）",
          ticketingMethod: "Carioca车站窗口现金/刷卡买往返R$20车票",
          timetable: "周一至五08:00–17:00约每20分钟一班（周六至16:00）",
          fareLocal: "往返R$20",
          fareRmb: 28,
          boardingSpotFinder: "地铁Carioca站旁Petrobras大厦背面Lélio Gama街电车总站"
        }),
        b("12:45-14:30", "meal", "圣特雷莎米内罗酒馆吃正宗黑豆猪脚饭Feijoada与炸黑豆丸", "Bar do Mineiro & Parque das Ruínas", -22.9219, -43.1886, 82, "黑豆猪脚饭+炸黑豆丸+饮品约¥82", "大啖巴西最具代表性的周三/周末国民硬菜黑豆炖肉，饭后步行5分钟打卡废墟公园（Parque das Ruínas）红砖拱门露台免费俯瞰里约湾！", "14:45叫Uber直接返回伊帕内玛海滩准备最经典的夕阳仪式。"),
        b("15:30-18:15", "attraction", "伊帕内玛海滩戏水与阿波阿多巨石（Arpoador）千人鼓掌送日落！", "Praia de Ipanema & Pedra do Arpoador", -22.9892, -43.1912, 14, "海滩与日落巨石免费（买青椰约¥14）", "在《来自伊帕内玛的女孩》诞生地看两座兄弟山（Morro Dois Irmãos）剪影，日落前半小时爬上礁石角阿波阿多，当金红太阳落进山海交界，上千名里约人与游客自发齐声鼓掌欢呼！", "这独一无二的浪漫集体仪式会让你彻底爱上这座自由热烈的城市。"),
        b("19:15-21:00", "meal", "南区炭烤牛臀盖肉Picanha铁板配烤芝士串晚餐", "Churrasqueira Rio / Carretão Lido", -22.9665, -43.1795, 92, "招牌牛臀盖肉铁板+烤芭蕉+鲜果汁约¥92", "用多汁外焦的巴西国魂牛臀肉收尾里约精华三日，今晚把去帕拉蒂的2天轻装双肩包收拾妥当（大箱可存里约或随大巴带走）。")
      ]
    },
    {
      title: "绿岸翡翠海岸线：沿山海大路南下世界遗产葡式潮汐古港帕拉蒂",
      cityZh: "帕拉蒂",
      intro: "离开喧嚣国际大都市，乘冷气直达巴士沿着群山碧海紧贴的绿岸公路（Costa Verde）南行4小时，步入时光静止在17世纪的纯白彩窗葡式黄金古港——帕拉蒂（Paraty）！傍晚赤脚走过潮汐淹没的青石街巷，品尝绿香蕉鲜鱼炖锅与古法甘蔗酒！",
      details: "帕拉蒂曾是巴西内陆金矿运往葡萄牙里斯本的唯一出海口，如今整座老城禁止任何汽车进入，满街亮红亮蓝木门窗、白墙绿植与悠扬古典吉他声，治安极好、放松感满分！",
      stayZoneId: "paraty-historic",
      nightStayIntro: "宿帕拉蒂历史老城步行圈葡式花院泳池客栈。",
      dailyBaseTransportRmb: 165,
      dailyTicketsRmb: 0,
      hourlyBlocks: [
        t("07:30-08:10", "南区乘Uber赴里约新长途巴士总站（Rodoviária Novo Rio）", "Zona Sul → Rodoviária do Rio", -22.8995, -43.2094, 38, "Uber约R$28（约¥38）", "提前在ClickBus/Costa Verde官网买好08:30或09:00发往帕拉蒂的大巴票，早到20分钟打印或扫码登车。", "巴士总站楼上咖啡厅可顺手买热芝士球与咖啡带上车。", {
          mode: "网约车",
          lineName: "Uber / 99（南区→Rodoviária Novo Rio）",
          ticketingMethod: "Uber直接呼叫",
          timetable: "车程25–35分钟",
          fareLocal: "约R$28",
          fareRmb: 38,
          boardingSpotFinder: "住处门口上车直达长途巴士站出发层"
        }),
        t("08:45-13:00", "乘Costa Verde空调大巴沿绿岸碧海悬崖公路直抵帕拉蒂", "Rio de Janeiro → Paraty (Rodovia Rio-Santos BR-101)", -23.2206, -44.7192, 127, "Costa Verde单程票约R$95（约¥127）", "一路左手是点缀着365座绿岛的大西洋翡翠湾与大岛（Ilha Grande），右手是郁郁葱葱的大西洋热带雨林峭壁，强推选**左侧靠窗位**！", "巴士准点停靠帕拉蒂镇巴士站，步行仅6分钟即可走入历史中心客栈。", {
          mode: "城际豪华冷气巴士",
          lineName: "Viação Costa Verde（Rio→Paraty）",
          ticketingMethod: "ClickBus / Costa Verde官网提前刷外卡订座",
          timetable: "每日约07:00–20:00每2小时一班，车程约4–4.5小时",
          fareLocal: "约R$95",
          fareRmb: 127,
          boardingSpotFinder: "Rodoviária Novo Rio二楼Costa Verde检票月台"
        }),
        b("13:15-14:00", "checkin", "入住葡式花院泳池客栈并预订明早木帆船出海位", "Paraty Pousada Check-in", -23.2194, -44.7161, 0, "花院安顿", "放下背包跳出城市喧嚣，请客栈帮忙敲定明天09:30或10:30出发的经典木帆船（Escuna）四岛浮潜出海票（约R$85–110/人）。", "轻装换上凉鞋或防滑平底鞋——老城300年前铺就的硕大圆形鹅卵石（Pé-de-Moleque）极不平整，切勿穿高跟鞋！"),
        b("14:15-15:30", "meal", "老城平价称重海鲜食堂或码头脆炸虾饺简餐", "Galeria do Engenho / Quiosque do Cais", -23.2198, -44.7153, 58, "称重海鲜热饭+冰椰青约¥58", "大口享用绿岸现捕海鱼与黑豆饭，再喝一口清凉现砍青椰水。", "午后阳光柔和斜照在白墙彩窗间，开始漫游摄影天堂。"),
        b("15:45-18:00", "walk", "帕拉蒂世界遗产无车石板老城、圣丽塔白色海滨教堂与潮汐水街倒影", "Centro Histórico de Paraty & Igreja de Santa Rita", -23.2178, -44.7124, 0, "世界遗产古街免费漫步", "穿过挂满三角梅的纯白殖民小巷，打卡帕拉蒂最上镜的海畔圣丽塔白教堂；若逢涨潮时段，海水会顺着排水槽悄然漫上青石街道，将蓝天白云与鲜艳彩门完美倒映如水城威尼斯！", "沿途还能免费试饮帕拉蒂非遗铜锅酿造的肉桂蜂蜜甘蔗酒（Cachaça Gabriela）。"),
        b("18:15-19:15", "free", "海港老码头看彩色木帆船归港暮色与古街艺术画廊闲逛", "Cais de Paraty & Rua do Comércio", -23.2182, -44.7119, 0, "免费渔港黄昏", "成排五彩传统木帆船静静停泊在山海环抱的港湾中，街头乐手在百年石阶上拨响巴萨诺瓦木吉他。", "氛围安静温柔到完全忘却时间。"),
        b("19:30-21:15", "meal", "渔夫海滨餐馆品尝帕拉蒂非遗青香蕉炖鲜鱼", "Punto Divino / Restaurante Caiçara", -23.2202, -44.7134, 88, "青香蕉炖鲜鱼+鲜虾饺+特饮约¥88", "在摇曳烛光下品味传承数百年的绿岸渔民名菜Peixe Azul Marinho，回花院伴着热带蛙鸣安然入眠。")
      ]
    },
    {
      title: "翡翠海湾木帆船跳岛：帕拉蒂四岛蓝湖浮潜、热带小鱼群与傍晚返里约",
      cityZh: "帕拉蒂",
      intro: "登上色彩斑斓的传统大木帆船（Escuna）驶入群山环绕、风平浪静的帕拉蒂湾！连跳蓝色泻湖（Lagoa Azul）与隐秘无人白沙滩，跃入清澈见底的碧绿海水与热带彩鱼共游，傍晚乘车平稳返回里约衔明早飞伊瓜苏！",
      details: "帕拉蒂湾被大西洋雨林青山温柔环抱，全年风浪极小、海水暖滑如翡翠，即使不擅长深潜也能穿着船上免费浮力棒轻松在蓝湖看鱼群！15:30回港淋浴后乘16:30大巴回里约（20:45抵达，无缝衔接明晨直飞伊瓜苏）。",
      stayZoneId: "rio-copacabana-botafogo",
      nightStayIntro: "今晚返回宿里约南区/机场便捷区，便于次晨轻松飞抵伊瓜苏。",
      dailyBaseTransportRmb: 165,
      dailyTicketsRmb: 135,
      hourlyBlocks: [
        b("08:30-09:15", "meal", "复古烘焙咖啡屋享芝士球拿铁并寄存退房行李", "Café Pingado Paraty", -23.2191, -44.7145, 38, "拿铁+芝士球+木薯卷约¥38", "退房将行李寄存客栈，里穿泳衣、备大毛巾、拖鞋、防晒霜与手机防水套步行5分钟至木帆船码头。", "09:45前登船抢二层阴凉观景座或船头日光浴软垫。"),
        t("10:00-11:00", "登传统木帆船扬帆驶向大西洋翡翠海湾群岛", "Cais de Paraty → Ilha Comprida & Lagoa Azul", -23.1642, -44.6512, 135, "5小时四岛跳岛木帆船全票约R$100（约¥135，含浮力棒与水果）", "帆船缓行于墨绿雨林覆盖的数十座海岛间，微风拂面、船上播放轻柔桑巴乐曲，美得像加勒比与桂林山水的混血！", "也可升级拼快艇（Lancha）避开大船人流探访更私密海滩（约R$180）。", {
          mode: "海湾木帆船跳岛航线",
          lineName: "Passeio de Escuna Baía de Paraty（4岛经典线）",
          ticketingMethod: "码头亭或客栈提前预订（含4个海湾停泊浮潜点）",
          timetable: "10:00开船，约15:00返回帕拉蒂码头",
          fareLocal: "约R$95–110/人",
          fareRmb: 135,
          boardingSpotFinder: "Cais de Paraty历史码头木船泊位"
        }),
        b("11:00-12:45", "attraction", "康普里达岛与蓝色泻湖（Lagoa Azul）跃水喂热带彩鱼浮潜", "Ilha Comprida & Praia da Lula", -23.1518, -44.6488, 0, "已含在船票内", "船锚抛在透明果冻海中央，戴上浮潜面镜跳入温润碧水——成群黄黑条纹雀鲷鱼立刻游到指尖转圈！随后上岸卢拉秘境白沙滩拍椰林悬崖照。", "船员会奉上免费现切热带西瓜菠萝解暑。"),
        b("12:50-14:00", "meal", "海岛木屋或船上现烹柠檬烤鲜鱼午餐与红海滩戏水", "Praia Vermelha Paraty Island Stop", -23.1924, -44.6584, 68, "海岛现烤鲜鱼饭或码头炸虾饺约¥68", "停靠幽静绿荫红海滩，吃一盘滚烫蒜香炸鱼配冷饮，把烦恼全泡进大西洋柔波里。", "14:15起锚伴着午后海风悠然返港。"),
        b("15:00-16:00", "free", "返抵帕拉蒂码头回客栈快速淡水冲凉取行李", "Paraty Return & Freshen Up", -23.2194, -44.7161, 16, "冰椰子与路途点心约¥16", "客栈一般非常大方允许退房客人借用公共淋浴间冲掉海盐换上干爽长衣，神清气爽步行6分钟至巴士站！", "核对16:30返回里约的Costa Verde大巴座位。"),
        t("16:30-20:45", "乘冷气大巴沿黄昏海岸线返回里约热内卢", "Paraty → Rodoviária Novo Rio → Zona Sul", -22.8995, -43.2094, 165, "返程大巴R$95 + 进城Uber R$28（合计约¥165）", "在舒适大巴座椅里美美补觉4小时，晚间抵里约巴士总站后直接叫Uber回南区或SDU机场周边酒店入住。", "确保把手机相机充满电，明天飞赴世界第一大瀑布群伊瓜苏！", {
          mode: "城际巴士 + 网约车",
          lineName: "Viação Costa Verde（Paraty→Rio）+ Uber",
          ticketingMethod: "提前在ClickBus刷外卡订妥16:30返程票",
          timetable: "16:30发车，约20:45抵里约总站",
          fareLocal: "大巴R$95 + Uber R$28",
          fareRmb: 165,
          boardingSpotFinder: "帕拉蒂巴士总站Rodoviária de Paraty"
        }),
        b("21:00-22:00", "meal", "南区宵夜补能：热腾腾烤鸡串与百香果汁轻晚餐", "Galeto Sat's / Bibi Sucos", -22.9688, -43.1844, 62, "烤鸡串+鲜果汁约¥62", "简单吃顿热食夜宵早歇，准备明早2小时直飞巴拉那热带边城伊瓜苏！")
      ]
    },
    {
      title: "飞抵瀑布雨林边城：里约直飞伊瓜苏、热带鸟园金刚鹦鹉与伊泰普世纪水电站",
      cityZh: "伊瓜苏",
      intro: "仅2小时航程从里约海滩空降三国交界的红土雨林伊瓜苏！下午先步入拉美最震撼的开放式热带鸟园（Parque das Aves）看漫天蓝黄金刚鹦鹉掠过头顶、巨嘴鸟驻足树梢，随后探访人类工程奇迹——巴西巴拉圭合建的伊泰普巨型水电站！",
      details: "伊瓜苏机场（IGU）距离热带鸟园与国家公园大门仅5分钟车程！上午飞抵放好行李后下午轻松连刷鸟园与伊泰普水电站，把明天整个阳光充沛的白天完整留给伊瓜苏瀑布巴西侧全景暴击！",
      stayZoneId: "foz-do-iguacu",
      nightStayIntro: "宿伊瓜苏市区120路巴士主干道高分泳池酒店，明早直通瀑布。",
      dailyBaseTransportRmb: 720,
      dailyTicketsRmb: 215,
      hourlyBlocks: [
        t("07:30-11:30", "里约（GIG/SDU）直飞2小时降落伊瓜苏瀑布国际机场（IGU）", "Rio de Janeiro (GIG/SDU) → Foz do Iguaçu (IGU)", -25.5961, -54.4872, 650, "早鸟国内机票约¥550–780（含机场Uber）", "乘GOL或LATAM直飞2小时跨越大西洋森林直降伊瓜苏！降落前从高空常能隐约瞥见远方雨林中升腾的巨大瀑布白雾柱！", "落地直接坐Uber或120路公交20分钟直抵住处放包。", {
          mode: "国内直飞航班",
          lineName: "LATAM Brasil / GOL（GIG或SDU → IGU）",
          ticketingMethod: "航司官网提前1–2个月预购早鸟票（加购托运行李）",
          timetable: "每日多班直飞，飞行约2小时10分钟",
          fareLocal: "约R$480–580",
          fareRmb: 650,
          boardingSpotFinder: "里约SDU或GIG国内出发厅"
        }),
        b("11:45-13:00", "checkin", "办理伊瓜苏泳池酒店入住与本地大食堂丰盛热午餐", "Foz do Iguaçu Check-in & Restaurante Trapiche", -25.5416, -54.5844, 62, "称重巴拉那烤河鱼热饭约¥62", "大吃一盘巴拉那河现烤鲜鱼与黑豆饭，换上透气浅色夏装并涂好防蚊液出发！", "从酒店门口直接搭120路公交或Uber仅15分钟直达鸟园。"),
        t("13:15-13:40", "乘120路公交/Uber奔赴大西洋雨林热带鸟园", "Foz Centro → Parque das Aves", -25.6142, -54.4828, 25, "Uber约R$18（120路公交仅R$5）", "120路公交像一条黄金观光线，一路串起市中心、IGU机场、热带鸟园与伊瓜苏国家公园正门！", "鸟园正对国家公园大门对面，环境绿意荫蔽完全不晒。", {
          mode: "市内公交 / 网约车",
          lineName: "120路（Parque Nacional专线）或 Uber",
          ticketingMethod: "上车刷外卡/现金R$5，或Uber约R$18直达门口",
          timetable: "120路每15分钟一班，车程20分钟",
          fareLocal: "约R$18",
          fareRmb: 25,
          boardingSpotFinder: "Av. das Cataratas沿线任意120路公交站台"
        }),
        b("13:45-15:45", "attraction", "拉美最惊艳沉浸式热带鸟园：穿行金刚鹦鹉飞翔巨笼与巨嘴鸟雨林", "Parque das Aves", -25.6142, -54.4828, 120, "外籍门票R$90（约¥120）", "绝非传统铁笼动物园——你直接走进比篮球场还大的雨林开放式生态巨网中！几十只鲜红、钴蓝金刚鹦鹉呼啸着从耳畔齐飞，呆萌大嘴巨嘴鸟（Tucano）就在手边木栏上歪头看你！", "园内还救助了大量遭非法走私获救的粉红火烈鸟、角雕与红朱鹮，意义非凡且超级出片！"),
        t("16:00-16:35", "乘Uber跨越市区北赴伊泰普巨型水电站游客中心", "Parque das Aves → Itaipu Binacional", -25.4378, -54.5861, 45, "Uber车费约R$34（约¥45）", "横贯伊瓜苏城北30分钟，抵达曾长期稳居全球发电量冠军的巴西-巴拉圭跨国世纪工程！", "提前在turismoitaipu.com.br预约16:30全景大巴场次（Itaipu Panorâmica）。", {
          mode: "网约车",
          lineName: "Uber / 99（鸟园→Itaipu游客中心）",
          ticketingMethod: "App一键下单直达Centro de Recepção de Visitantes",
          timetable: "车程约30分钟",
          fareLocal: "约R$34",
          fareRmb: 45,
          boardingSpotFinder: "热带鸟园正门出口叫车"
        }),
        b("16:40-18:30", "attraction", "伊泰普世纪水电站双层观光大巴全景震撼巡礼", "Itaipu Binacional — Visita Panorâmica", -25.4081, -54.5889, 95, "全景参观票R$72（约¥95）", "乘双层敞篷大巴驶近长达7.9公里、高196米的巨兽混凝土主坝！一边供应巴拉圭全国近90%电力、一边点亮巴西圣保罗与里约大都会的世纪工程震撼无比！", "傍晚如逢周五/周六还可顺赏水坝夜间宏伟灯光秀（Itaipu Iluminada）。"),
        b("19:30-21:15", "meal", "三国边境传奇黎巴嫩烤肉卷饼或高乔炭烤大餐", "Shawarma do Libanês / Churrascaria do Gaúcho", -25.5401, -54.5882, 78, "烤肉卷+牛肉酥饼或高乔烤肉人均¥75–85", "感受伊瓜苏独有的巴西+中东移民文化碰撞，咬一口热气腾腾的蒜酱沙威玛配薄荷青柠冰沙完美结束今天！")
      ]
    },
    {
      title: "上帝的水幕交响：伊瓜苏巴西侧全景栈道、冲瀑快艇与夜飞非裔彩城萨尔瓦多",
      cityZh: "萨尔瓦多",
      intro: "核心7日最燃高潮！上午走进伊瓜苏国家公园巴西侧——如果说阿根廷侧是身处瀑布其中，巴西侧就是坐在巨幕IMAX正中央一览275道瀑布270°全景奔涌！再踏上直插魔鬼咽喉底部的悬浮栈桥淋一场彩虹圣水，傍晚飞往热辣多彩的东北古都萨尔瓦多！",
      details: "巴西侧游览线路极其紧凑高效（核心全景栈道+魔鬼咽喉伸出平台约3小时即可逛透，加上玛库科丛林快艇冲瀑共4.5小时），14:30从容回程取包直抵仅5分钟外的IGU机场飞往萨尔瓦多（SSA）！",
      stayZoneId: "salvador-pelourinho-barra",
      nightStayIntro: "飞抵萨尔瓦多，宿圣安东尼奥悬崖文艺区或巴拉灯塔海滨安全客栈。",
      dailyBaseTransportRmb: 1120,
      dailyTicketsRmb: 585,
      hourlyBlocks: [
        b("07:45-08:30", "meal", "伊瓜苏老铺吃现烤芝士球与鸡肉炸团、退房存包", "Jauense Confeitaria Foz", -25.5439, -54.5855, 36, "芝士球+咖啡+退房寄存约¥36", "把行李稳妥寄存在酒店（或直接存入国家公园大门储物柜，因为公园离IGU机场才5分钟车程超顺路！）。", "穿速干衣、凉鞋，手机装进防水套！"),
        t("08:45-09:10", "直奔伊瓜苏国家公园巴西侧正门换乘双层绿色观光巴士", "Foz Centro → Parque Nacional do Iguaçu", -25.6128, -54.4822, 25, "Uber约R$18（国家公园门票含双层大巴计入下项）", "提前官网购好Parque Nacional do Iguaçu分时入园票（外籍约R$117），刷二维码登双层绿色生态大巴驶入11公里翠绿雨林直抵瀑布起点！", "大巴先在玛库科冲瀑站停靠，再抵全景步道起点。", {
          mode: "网约车 + 公园双层生态巴士",
          lineName: "Uber + Parque Nacional do Iguaçu Shuttle",
          ticketingMethod: "cataratasdoiguacu.com.br官网预购外籍门票（已含园内全部大巴）",
          timetable: "09:00–16:00入园，双层大巴每10分钟一班",
          fareLocal: "Uber R$18 + 门票R$117",
          fareRmb: 25,
          boardingSpotFinder: "Parque Nacional do Iguaçu游客中心大巴站台"
        }),
        b("09:15-11:30", "attraction", "伊瓜苏巴西侧1.2公里绝世全景步道与魔鬼咽喉悬空水雾栈桥！", "Trilha das Cataratas & Passarela Garganta do Diabo", -25.6914, -54.4384, 155, "巴西国家公园外籍全票约R$117（约¥155）", "每走十步都令人起鸡皮疙瘩：整面宽达2.7公里的瀑布群宛如白色银河从翠绿断崖轰鸣坠落！尽头长长的悬浮栈桥直接伸入魔鬼咽喉水幕正前方，万千彩虹环绕周身，水花溅湿满脸爽彻心扉！", "切记备轻便雨衣护好相机，顺光拍出的双彩虹大片无需任何滤镜。"),
        b("11:45-13:45", "attraction", "玛库科丛林电动车 + 激流双引擎快艇正面冲瀑狂欢（Macuco Safari）", "Macuco Safari Boat Tour", -25.6808, -54.4422, 430, "玛库科丛林快艇全票约R$325（约¥430）", "坐电动丛林拖车听导游寻兰花与美洲豹足迹，换乘大马力橡皮艇逆流飙进深谷，船长故意三次把船头扎进百米巨瀑水柱之下，全船湿身尖叫大笑！", "如不想再湿身亦可在全景电梯顶层观景台俯瞰魔鬼咽喉喝一杯冰咖啡。"),
        b("14:00-15:00", "meal", "景区出口快餐回味高乔牛肉与换回干爽衣服直赴IGU机场", "Porto Canoas / IGU Airport Prep", -25.6889, -54.4375, 65, "简餐热食+鲜果汁约¥65", "换上干爽舒爽衣物，取回寄存行李乘车仅5–15分钟即抵伊瓜苏机场IGU准备跨区北飞东北巴伊亚！", "提示：巴西国内航班建议提前1.5小时抵机场值机。"),
        t("16:40-21:45", "经圣保罗/巴西利亚转飞东北非裔文化古都萨尔瓦多（SSA）", "Foz do Iguaçu (IGU) → (GRU/BSB) → Salvador (SSA)", -12.9086, -38.3225, 1020, "跨区联程机票约¥920–1,180", "乘LATAM或GOL北飞2,400公里降落大西洋暖风吹拂的巴伊亚首府萨尔瓦多！走出机场温润海风与桑巴节奏立刻将你包裹。", "提前买同一票号联程直挂行李最顺心。", {
          mode: "国内联程航班",
          lineName: "LATAM Brasil / GOL（IGU→GRU/BSB→SSA）",
          ticketingMethod: "航司官网提前1–2个月锁定联程早鸟票",
          timetable: "含中转约4.5–5.5小时",
          fareLocal: "约R$760–880",
          fareRmb: 1020,
          boardingSpotFinder: "IGU国内出发区值机，SSA到达层出站"
        }),
        t("22:00-22:45", "SSA机场乘Uber直达圣安东尼奥/巴拉安全客栈安歇", "Salvador Airport (SSA) → Santo Antônio / Barra", -12.9668, -38.5061, 75, "Uber车费约R$55（约¥75）", "夜间抵达坚决使用Uber直达客栈正门并请前台开门迎入，切勿夜间背大包在老城小巷步行。", "洗个暖水澡好好休息，明天一头扎进全南美色彩最热辣的非裔巴西魂脉！", {
          mode: "网约车",
          lineName: "Uber / 99（SSA机场→城区）",
          ticketingMethod: "到达厅外网约车专用通道上车",
          timetable: "24小时运行，车程约35–45分钟",
          fareLocal: "约R$55",
          fareRmb: 75,
          boardingSpotFinder: "SSA航站楼到达口Uber专属上客岛"
        })
      ]
    },
    {
      title: "非裔巴西灵魂之城：佩洛里尼奥糖果老城、黄金教堂、拉塞尔达电梯与战舞鼓夜",
      cityZh: "萨尔瓦多",
      intro: "踏入拉丁美洲最具非洲血脉与艺术生命力的世界遗产古都！漫步迈克尔·杰克逊拍摄MV的佩洛里尼奥鹅卵石糖果彩墙广场，惊叹贴满近一吨纯金箔的圣弗朗西斯科巴洛克教堂，乘72米悬崖大电梯俯瞰万圣湾，夜晚在街头震耳欲聋的Olodum战鼓声中感受巴伊亚的沸腾血液！",
      details: "萨尔瓦多老城分为上城（Cidade Alta，遗产彩屋）与下城（Cidade Baixa，港口市集），以标志性艺术装饰派垂直升降机拉塞尔达电梯（Elevador Lacerda）相连。白天警力极密安心逛拍，记得礼貌拒绝主动系彩色丝带索费的小贩！",
      stayZoneId: "salvador-pelourinho-barra",
      nightStayIntro: "续住萨尔瓦多圣安东尼奥悬崖老街或巴拉海滨。",
      dailyBaseTransportRmb: 32,
      dailyTicketsRmb: 48,
      hourlyBlocks: [
        b("08:30-09:30", "meal", "圣安东尼奥悬崖观海咖啡馆早茶配巴伊亚木薯卷", "Cafélier Santo Antônio", -12.9665, -38.5064, 58, "手冲咖啡+肉干奶酪木薯卷约¥58", "坐在满屋古董挂钟的悬崖木窗前眺望湛蓝万圣湾，用热腾腾巴伊亚风味早餐醒神。", "轻装出门：手机装贴身斜挎内袋，随身带几十雷亚尔现金买非遗炸虾饼。"),
        b("09:45-11:30", "attraction", "佩洛里尼奥世界遗产广场、豪尔赫·亚马多故居与蓝白玫瑰圣母堂", "Largo do Pelourinho & Igreja Nossa Senhora do Rosário dos Pretos", -12.9714, -38.5083, 20, "亚马多故居门票约R$15（约¥20）", "明黄、粉红、薄荷绿与宝蓝色的17世纪葡式连排小楼沿陡峭鹅卵石坡道倾泻而下，这就是迈克尔·杰克逊《They Don't Care About Us》取景地！走进黑人奴隶耗时近百年亲手筑成的天空蓝玫瑰圣母堂。", "避坑小贴士：广场上常有人热情往手腕套免费许愿丝带（Fita）或往手臂涂白彩绘，之后强索高额小费——微笑坚定说“Não, obrigado”摆手走开即可！"),
        b("11:40-12:50", "attraction", "金碧辉煌震撼眼球：圣弗朗西斯科纯金巴洛克教堂与瓷砖回廊", "Igreja e Convento de São Francisco", -12.9746, -38.5089, 20, "教堂门票约R$15（约¥20）", "步入瞬间全员失声惊呼——整座教堂从祭坛、拱顶到每一尊天使木雕竟用掉逾**800公斤纯金箔**通体贴金！庭院四周的蓝白葡萄牙手绘瓷砖（Azulejos）同样美轮美奂！", "堪称全南美最奢华耀眼的殖民巴洛克艺术孤品。"),
        b("13:00-14:30", "meal", "佩洛里尼奥老城吃滚烫巴伊亚国菜椰奶海鲜陶锅Moqueca", "Restaurante Odoyá", -12.9714, -38.5086, 92, "巴伊亚椰奶鲜鱼海虾陶锅+米饭木薯糊约¥92", "热气腾腾的赤陶锅端上桌，椰香、鲜虾与海鱼鲜甜交织，淋在白米饭上堪称巴西味蕾最华丽的乐章！", "饭后顺路买两球里贝拉百年热带水果冰淇淋消暑。"),
        t("15:00-16:15", "乘72米悬崖地标拉塞尔达电梯速降下城逛莫德洛百年海港市集", "Elevador Lacerda → Mercado Modelo", -12.9741, -38.5134, 8, "电梯费几乎免费（R$0.15象征价）+ 回程短途交通约¥8", "乘1873年建成的世界首座城市公共垂直观光电梯，30秒俯冲72米悬崖直抵万圣湾海畔！在1861年古典海关建筑改造的莫德洛市集淘手工贝壳、木雕与巴伊亚乐器Berimbau！", "出电梯平台的栏杆处是俯瞰整座万圣湾与圣马塞洛海上圆形古堡的经典机位。", {
          mode: "城市公共垂直观光电梯",
          lineName: "Elevador Lacerda（Praça Municipal ↔ Praça Cairu）",
          ticketingMethod: "入口象征性付费R$0.15或阶段免票直乘",
          timetable: "06:30–22:00连续运行，单程仅30秒",
          fareLocal: "R$0.15",
          fareRmb: 8,
          boardingSpotFinder: "上城Praça Tomé de Sousa海崖边标志性白色高塔电梯厅"
        }),
        b("16:45-18:15", "attraction", "老城广场观摩地道巴西战舞（Capoeira）与街头打击乐排练", "Terreiro de Jesus Capoeira Circle", -12.9729, -38.5099, 0, "街头战舞免费观看（可自愿投币R$10支持舞者）", "巴伊亚正是巴西国粹战舞Capoeira的发源地！伴随单弦弓琴节奏，舞者在圆圈里腾空倒立回旋踢腿，融合了非洲武术、舞蹈与音乐，看得热血沸腾！", "若恰逢周二晚，佩洛里尼奥更有全城万人狂欢的“周二祝福之夜”免费鼓乐大巡游！"),
        b("18:45-20:30", "meal", "巴伊亚老奶奶街头摊炫现炸非遗大虾黑眼豆饼Acarajé", "Acarajé da Dinha / Largo de Santana", -13.0124, -38.4889, 54, "大虾黑眼豆炸饼+芭蕉叶蒸糕+鲜腰果汁约¥54", "乘Uber去热闹安全的里奥维梅略（Rio Vermelho）海滨广场吃全城公认最正宗的现炸Acarajé，吹海风听街头小乐队演出，再坐Uber安稳回客栈。")
      ]
    },
    {
      title: "彩色祈愿带与大西洋灯塔：邦芬教堂、里贝拉海滨冰淇淋与巴拉灯塔日落",
      cityZh: "萨尔瓦多",
      intro: "领略萨尔瓦多宗教融合与大西洋海角之美！上午赴布满数百万条彩色许愿丝带的邦芬大教堂（Igreja do Bonfim）系上三结祈福带，去1931年百年老店炫60种神奇热带水果冰淇淋，傍晚坐在1698年黑白条纹巴拉灯塔草坡上看夕阳沉入南大西洋！",
      details: "本日节奏温柔舒适，串联北半岛的邦芬教堂、里贝拉海湾与南端最现代时髦的巴拉海滨（Barra），全面体验这座融合欧洲天主教与西非约鲁巴坎东布莱（Candomblé）信仰的奇幻海港。",
      stayZoneId: "salvador-pelourinho-barra",
      nightStayIntro: "萨尔瓦多最后一晚，打包泳衣防晒与拖鞋准备明早飞向千湖沙漠！",
      dailyBaseTransportRmb: 72,
      dailyTicketsRmb: 26,
      hourlyBlocks: [
        b("08:30-09:15", "meal", "客栈享巴伊亚鲜果热早并备防晒遮阳帽", "Salvador Morning Breakfast", -12.9668, -38.5061, 28, "客栈早点+咖啡约¥28", "巴伊亚地处南纬12°热带海岸，防晒和水分随时备足。", "09:30在客栈门前叫Uber北上伊塔帕吉佩半岛（约20分钟）。"),
        t("09:30-09:55", "乘Uber抵伊塔帕吉佩半岛邦芬教堂山丘", "Santo Antônio → Basílica do Senhor do Bonfim", -12.9237, -38.5081, 26, "Uber车费约R$20（约¥26）", "直达萨尔瓦多最具精神象征意义的白墙蓝窗双塔教堂！门外整排铁栅栏密密麻麻系满数百万条五颜六色的彩色许愿带，微风吹起宛如彩虹巨幕！", "注意同样礼貌避开主动追着给手腕硬系丝带索价的人，去教堂官方小店R$2买一捆10条自己绑最清净！", {
          mode: "网约车",
          lineName: "Uber / 99（老城→Bonfim）",
          ticketingMethod: "Uber下单直达教堂广场",
          timetable: "车程20分钟",
          fareLocal: "约R$20",
          fareRmb: 26,
          boardingSpotFinder: "客栈正门上车"
        }),
        b("10:00-11:30", "attraction", "邦芬大教堂系三结彩虹许愿带与奇迹展厅", "Basílica do Senhor do Bonfim", -12.9237, -38.5081, 0, "教堂免费参观（自购许愿丝带约¥5）", "当地传说把一条彩带在手腕系三个结、每个结许一个心愿，待丝带自然磨断时愿望便会成真！步入侧厅“奇迹室”更可见成千上万还愿者悬挂的蜡像与谢牌，震撼人心。", "随后打车8分钟前往海滨百年冰淇淋老祖宗总店。"),
        b("11:45-13:00", "meal", "里贝拉百年冰淇淋总店狂尝6种稀奇热带果味与海滨简餐", "Sorveteria da Ribeira (Matriz)", -12.9125, -38.4962, 58, "三球稀奇热带果冰淇淋+咸虾派约¥58", "1931年原址总店！从没听过的Cajá、Graviola、Umbu、木薯椰奶味全都能免费挖一小勺试吃再下单！", "吃着冰凉雪芭望着平静蓝湾，体会老萨尔瓦多慢时光。"),
        t("13:15-13:50", "乘Uber南返巴拉海滨（Barra）午后慢享大西洋碧海", "Ribeira → Farol da Barra", -13.0103, -38.5329, 32, "Uber车费约R$24（约¥32）", "穿越城市回到风浪平缓、水色清透的巴拉港海滩（Porto da Barra），曾被《卫报》评为全球最美城市海滩之一！", "租把遮阳伞躺着游泳发呆，彻底放松充电。", {
          mode: "网约车",
          lineName: "Uber / 99（Ribeira→Barra）",
          ticketingMethod: "Uber直接点对点定位Porto da Barra",
          timetable: "车程约30分钟",
          fareLocal: "约R$24",
          fareRmb: 32,
          boardingSpotFinder: "里贝拉冰淇淋总店门口上车"
        }),
        b("14:00-17:45", "attraction", "巴拉港碧海游泳 + 1698年黑白条纹巴拉灯塔与航海博物馆日落", "Porto da Barra & Farol da Barra", -13.0103, -38.5329, 26, "灯塔古堡航海博物馆门票R$20（约¥26）", "游完泳散步5分钟登上美洲最古老灯塔之一巴拉灯塔！17:30在灯塔下的礁石草坡找块草地坐下，看整轮红日直直坠入万圣湾与大西洋交汇的深蓝海面，绝美无比！", "傍晚海风清凉，周边警力密集，极其安全惬意。"),
        b("18:30-20:30", "meal", "灯塔海滨餐馆吃干牛肉焗木薯泥、烤奶酪串与脆炸海鱼", "Caranguejo do Farol / Barra", -13.0094, -38.5322, 84, "干牛肉木薯泥+烤奶酪+鲜鱼柳约¥84", "吹着大西洋晚风结束巴伊亚两日文化暴击，明早飞往巴西终极视觉奇观——千湖沙漠！")
      ]
    },
    {
      title: "奔赴上帝的白沙蓝池：萨尔瓦多飞圣路易斯，冷气直通车4小时抵巴雷里尼亚斯",
      cityZh: "巴雷里尼亚斯",
      intro: "向赤道以南2°进发！上午乘机飞抵拥有满城葡萄牙蓝白瓷砖的马拉尼昂首府圣路易斯（SLZ），午后无缝衔接冷气直通中巴4小时一路向东，穿过成片棕榈绿洲抵达千湖沙漠门户河畔小镇巴雷里尼亚斯！",
      details: "强烈建议提前1–2天向巴雷里尼亚斯客栈或正规车行（如Coopertur / Guanabara / São Paulo Turismo）预约SLZ机场/市区直达酒店门口的冷气拼车小巴（Van约R$85–110/人），落地直接上车省去进城再转大巴的奔波！",
      stayZoneId: "barreirinhas-lencois",
      nightStayIntro: "宿巴雷里尼亚斯普雷吉萨斯河畔泳池客栈，准备次日赤脚闯千湖！",
      dailyBaseTransportRmb: 1090,
      dailyTicketsRmb: 0,
      hourlyBlocks: [
        t("07:30-08:15", "萨尔瓦多乘Uber赴国际机场（SSA）值机飞往马拉尼昂州", "Salvador Centro → Airport (SSA)", -12.9086, -38.3225, 70, "Uber车费约R$52（约¥70）", "早起乘车避开城区早高峰，提前1.5小时抵达SSA航站楼办理托运。", "把泳衣、拖鞋、防晒霜、防风墨镜与干湿分离袋放最易取处。", {
          mode: "网约车",
          lineName: "Uber / 99（市区→SSA机场）",
          ticketingMethod: "App叫车直达出发层",
          timetable: "车程约35–45分钟",
          fareLocal: "约R$52",
          fareRmb: 70,
          boardingSpotFinder: "客栈正门上车"
        }),
        t("09:30-13:10", "乘国内航班北飞马拉尼昂瓷砖首府圣路易斯（SLZ）", "Salvador (SSA) → (经REC/FOR或直飞) → São Luís (SLZ)", -2.5854, -44.2341, 880, "国内单程机票约¥750–1,050", "乘Azul/LATAM/GOL向北跨越巴西东北海岸线，降落于仅距赤道2.5°的翠绿岛城圣路易斯。", "如选早班抵达，中午正好无缝接上14:00直发巴雷里尼亚斯的直通空调拼车！", {
          mode: "国内航班",
          lineName: "Azul / LATAM / GOL（SSA→SLZ）",
          ticketingMethod: "航司官网提前1–2个月锁定早鸟价",
          timetable: "直飞约2小时10分（经停约3.5小时）",
          fareLocal: "约R$650–780",
          fareRmb: 880,
          boardingSpotFinder: "SSA国内出发厅登机"
        }),
        b("13:15-14:00", "meal", "SLZ机场快餐喝第一罐限定粉色“耶稣汽水”与吃木薯卷", "SLZ Airport Café", -2.5854, -44.2341, 38, "木薯薄饼+粉色Guaraná Jesus约¥38", "一落地马拉尼昂州立刻买一罐粉嫩冒泡的州限定国民汽水Guaraná Jesus尝鲜打卡！", "走出到达出口即见举着名字牌的拼车司机接人。"),
        t("14:15-18:15", "乘冷气拼车中巴沿棕榈绿洲公路直抵巴雷里尼亚斯", "São Luís (SLZ) → Barreirinhas", -2.7478, -42.8264, 140, "上门接送冷气拼车Van约R$100–110/人（约¥140）", "4小时全程柏油公路平顺好走，中途停靠莫罗斯（Morros）服务区买现炸木薯饼与热带鲜果，窗外满眼高大巴巴苏棕榈林与湿地绿洲。", "司机会挨家把旅客直接送到巴雷里尼亚斯各自客栈大门口！", {
          mode: "机场直通冷气拼车小巴",
          lineName: "Coopertur / São Paulo Turismo Van（SLZ→Barreirinhas）",
          ticketingMethod: "提前1–2天通过客栈WhatsApp或车行预订",
          timetable: "每日多班（07:30/14:00/16:00），车程约4小时",
          fareLocal: "约R$100–110/人",
          fareRmb: 140,
          boardingSpotFinder: "SLZ机场到达厅出口司机会举牌接头"
        }),
        b("18:20-19:00", "checkin", "办理河畔泳池客栈入住并确认明后两天四驱车与快艇团", "Barreirinhas Pousada Check-in", -2.7478, -42.8264, 0, "入住安顿", "巴雷里尼亚斯民风极淳朴安全！核对好明日“上午蓝湖Lagoa Azul + 下午美湖Lagoa Bonita日落”双线或深度拼车4x4（两线合计仅约R$220–260/人！）。", "换上清爽短裤拖鞋，步行5分钟逛河滨大道。"),
        b("19:15-20:45", "meal", "河畔大道A Canoa吹着晚风大啖蒜蓉煎大虾与马拉尼昂绿饭", "Restaurante A Canoa (Beira Rio)", -2.7475, -42.8266, 88, "蒜蓉海虾+特色绿饭+巴库里果汁约¥88", "坐在灯火温柔的普雷吉萨斯河岸木棚下，品尝马拉尼昂州鲜掉眉毛的海鲜与酸甜野生巴库里果汁。", "河畔小摊顺手买防水手机袋与防晒备品。"),
        b("21:00-21:45", "walk", "普雷吉萨斯河畔夜市悠闲散步与早歇养精蓄锐", "Avenida Beira Rio Night Stroll", -2.7472, -42.8269, 0, "免费小镇慢逛", "与里约不同，这里夜晚平静松弛到可以把手机放心揣兜里漫步，早睡蓄力迎接明天的人生奇观暴击！")
      ]
    },
    {
      title: "上帝的千湖调色盘：4x4皮卡冲沙跳进蓝湖、鱼湖与美湖（Lagoa Bonita）绝世日落",
      cityZh: "巴雷里尼亚斯",
      intro: "此生必见的地球外星奇观巅峰日！爬上改装四驱丰田越野皮卡（Jardineira）渡河穿林、颠簸冲入绵延1,550平方公里的纯白粉沙海——上午纵身跃入清澈甘甜的蓝湖（Lagoa Azul）与鱼湖游泳，下午攀上30米垂直拉绳白沙山，在美湖（Lagoa Bonita）连绵翡翠湖链中守候惊心动魄的沙漠落日！",
      details: "伦索伊斯马拉赫塞斯的沙粒洁白细腻到像面粉、踩在脚底冰凉不烫脚，蓄满雨水的淡水湖温暖透亮、毫无咸涩！一天连刷两大皇冠线路（上午蓝湖09:00–13:00 + 下午美湖日落14:00–19:30），每段都有充分下水畅游与航拍时间！",
      stayZoneId: "barreirinhas-lencois",
      nightStayIntro: "续住巴雷里尼亚斯河畔泳池客栈，冲洗白细沙粒。",
      dailyBaseTransportRmb: 320,
      dailyTicketsRmb: 0,
      hourlyBlocks: [
        b("07:45-08:30", "meal", "河畔客栈丰盛热带早餐并备齐泳衣拖鞋防水装备", "Barreirinhas Morning Prep", -2.7478, -42.8264, 30, "客栈含早+买2L饮水与干粮约¥30", "直接里穿亮色泳衣（红/黄/宝蓝在雪白沙丘上极其炸眼！），外罩速干防晒衣，穿夹脚拖鞋（沙丘全程脱鞋赤脚走最爽！）。", "把毛巾、高倍防晒、太阳镜与手机防沙袋装进轻便双肩包。"),
        t("08:45-10:00", "登改装四驱越野皮卡渡河穿深沙土路闯入伦索伊斯核心区", "Barreirinhas → Circuito Lagoa Azul (4x4 Toyota)", -2.6518, -42.8742, 160, "上午蓝湖线4x4越野拼车约R$120（约¥160）", "越野皮卡开上大木筏摆渡过普雷吉萨斯河，随后一头扎进水洼密布、颠簸过山车般的深沙土径，45分钟后豁然劈开一片铺满天际的纯白奶油沙海！", "坐车顶敞篷木排座吹着风超级带感，抓稳栏杆护好遮阳帽！", {
          mode: "国家公园认证4x4四驱皮卡",
          lineName: "Circuito Lagoa Azul（Toyota Hilux Jardineira）",
          ticketingMethod: "通过客栈或河畔正规旅行社预订拼车（含上门接送）",
          timetable: "08:45客栈上门接，13:00返抵镇上",
          fareLocal: "约R$110–130/人",
          fareRmb: 160,
          boardingSpotFinder: "客栈正门门口四驱越野车直接接送"
        }),
        b("10:00-12:15", "attraction", "赤脚穿越雪白粉沙海：跳进蓝湖（Lagoa Azul）与鱼湖碧水畅游！", "Lagoa Azul & Lagoa do Peixe", -2.6394, -42.8796, 0, "国家公园免费开放（已含向导带领）", "脱掉鞋子踩在凉丝丝宛如白糖的细腻沙丘上，眼前骤然出现一连串湛蓝、薄荷绿与蒂芙尼蓝的纯净雨水湖！一头扎进28°C温暖清甜的淡水湖游泳仰漂，四周全是延绵无尽的白沙浪纹！", "沙丘上绝对找不到一片树荫，每次出水记得补涂防晒。"),
        b("13:00-14:00", "meal", "返镇于芒果树花园享干牛肉木薯泥热午餐与快速补防晒", "Mangue Restaurant Barreirinhas", -2.7481, -42.8262, 68, "干牛肉木薯泥+冰鲜果汁约¥68", "上午回镇简单吃饱热饭并冲去鞋沙，14:15换乘下午班四驱越野车向整片沙漠颜值巅峰“美湖（Lagoa Bonita）”进发！", "备一件轻薄防风外套，日落后沙丘风起颇凉爽。"),
        t("14:15-15:35", "四驱皮卡再次渡河深入白沙腹地抵达30米美湖绝壁起点", "Barreirinhas → Circuito Lagoa Bonita (4x4)", -2.6625, -42.9482, 160, "下午美湖日落线4x4越野拼车约R$120（约¥160）", "美湖线深入沙漠更深处，车尾抵达一座高达30米的雪白陡峭沙丘脚下——紧拉垂下的粗麻绳一步步攀上沙顶，翻顶刹那全员尖叫失语！", "这是整个伦索伊斯公认视觉冲击力最强的“千湖海洋”制高点！", {
          mode: "国家公园认证4x4四驱皮卡",
          lineName: "Circuito Lagoa Bonita Sunset（4x4 Jardineira）",
          ticketingMethod: "客栈或河畔旅行社预订拼车（含上门接送）",
          timetable: "14:15上门接，约19:30观完日落返镇",
          fareLocal: "约R$110–130/人",
          fareRmb: 160,
          boardingSpotFinder: "客栈门口准点登车"
        }),
        b("15:40-18:20", "attraction", "美湖（Lagoa Bonita）百座碧池漫游与摄人心魄的沙漠熔金日落！", "Lagoa Bonita Panoramic Sunset", -2.6591, -42.9524, 0, "终身难忘的地球奇观", "站在沙脊俯瞰几十座大小不一的蓝绿色淡水湖在纯白新月形沙丘之间如蓝宝石般铺向地平线！连泡三座不同深浅的碧水池后，17:30爬回高沙脊看烈日沉进白沙海，整片沙丘被染成金橙与粉紫，风吹沙雾如梦似幻！", "沙脊摊贩卖的冰椰子与热木薯饼让人幸福到落泪。"),
        b("19:45-21:15", "meal", "冲沙归来河畔大快朵颐炭烤鲜鱼与鲜虾披萨庆功", "Restaurante A Canoa / Mangue", -2.7475, -42.8266, 86, "炭烤海鱼+烤奶酪+鲜果汁约¥86", "冲洗掉满身细腻白沙，在河风灯火中回看今天拍下的每一张足以当电脑壁纸的神图！")
      ]
    },
    {
      title: "绿河红树林与沙漠尽头渔村：快艇穿普雷吉萨斯河、猴群沙丘、红白灯塔与阿廷斯烤大虾",
      cityZh: "巴雷里尼亚斯",
      intro: "换乘高速快艇体验千湖沙漠另一面魔幻画卷！沿蜿蜒如亚马逊的普雷吉萨斯河一路直奔大西洋出海口：先登“小千湖”瓦苏拉斯沙丘喂呆萌野生卷尾猴，爬上160级曼达卡鲁灯塔360°航拍沙海入海口，中午在沙漠尽头无车原始渔村阿廷斯脚踩细沙狂炫全巴西封神的露齐亚炭烤大虾！",
      details: "这是一条将“亚马逊式红树林河流 + 金色沙丘野生猴 + 悬海灯塔 + 荒野大西洋白滩渔村”无缝打包的满分一日快艇航线，轻松惬意无体力负担，老少皆宜！",
      stayZoneId: "barreirinhas-lencois",
      nightStayIntro: "续住巴雷里尼亚斯，明晨深度收官伦索伊斯并返圣路易斯。",
      dailyBaseTransportRmb: 185,
      dailyTicketsRmb: 0,
      hourlyBlocks: [
        b("07:45-08:20", "meal", "河畔早市吃奶酪木薯薄饼、带足防晒防风帽步行至码头", "Tapiocaria Beira Rio", -2.7488, -42.8271, 32, "木薯薄饼+鲜果汁约¥32", "快艇高速劈浪风大且微溅水花，带件薄防晒风衣、稳固系带帽与拖鞋泳衣。", "08:30步行3分钟抵河滨游船码头登8–12人座遮阳高速快艇。"),
        t("08:30-09:30", "乘高速快艇破浪穿行红树林密布的普雷吉萨斯河", "Barreirinhas → Vassouras (Rio Preguiças Speedboat)", -2.6345, -42.7621, 185, "全天普雷吉萨斯河三站快艇拼船约R$140（约¥185）", "河面宽阔碧绿，两岸是高大茂密的水上红树林、棕榈林与湿地白鹭，高速劈浪前行凉风阵阵舒服到极点！", "首站停靠河流拐弯处的金色沙洲“小伦索伊斯”瓦苏拉斯。", {
          mode: "河流高速观光快艇",
          lineName: "Passeio de Lancha Voadeira Rio Preguiças（Vassouras + Mandacaru + Caburé/Atins）",
          ticketingMethod: "客栈或河畔码头旅行社提前一日订位",
          timetable: "08:30发船，16:30返抵巴雷里尼亚斯码头",
          fareLocal: "约R$130–150/人",
          fareRmb: 185,
          boardingSpotFinder: "Beira Rio河滨主游船浮桥码头"
        }),
        b("09:35-10:45", "attraction", "瓦苏拉斯“小千湖”沙洲邂逅野生卷尾猴群与椰林吊床", "Vassouras (Pequenos Lençóis)", -2.6345, -42.7621, 16, "免费登岛（买冰椰青约¥16）", "一踏上木栈道，几只机灵可爱的野生棕卷尾猴（Macaco-prego）立刻从树冠跃下好奇打量游客！深入背后金色连绵小沙丘，拍下河流、雨林与沙海三景同框大片。", "提醒：切勿喂食人类加工零食并拉紧背包拉链防止小猴顺手牵羊！"),
        b("11:00-12:00", "attraction", "登顶曼达卡鲁35米红白螺旋灯塔俯瞰沙漠、巨河与大西洋交汇！", "Farol de Mandacaru (Preguiças)", -2.5936, -42.7072, 0, "海军灯塔免费开放攀登", "沿着160级螺旋铁梯直登红白条纹灯塔顶层露台——震撼到失语的免费无人机上帝视角：左边是茫茫雪白千湖沙漠，脚下是宽阔普雷吉萨斯河口，右边是奔腾大西洋白浪！", "村口小摊的现打野生腰果沙冰与手编棕榈草帽非常值得入手。"),
        b("12:20-14:45", "meal", "卡布雷沙滩半岛或阿廷斯沙地渔村朝圣露齐亚秘制炭烤大虾！", "Caburé Beach / Restaurante da Luzia (Atins)", -2.5692, -42.7346, 94, "露齐亚秘制炭烤大虾+配菜+鲜果汁约¥94", "抵达一边是淡水河、一边是大西洋浪涛的狭长沙嘴卡布雷，或直接选开往阿廷斯（Atins）线深入无水泥路的原始风筝冲浪天堂——赤脚踩在洁白沙地茅草屋下大口狂炫焦香多汁的露齐亚秘制炭烤大虾，饭后在海风吊床打盹！", "若选择住阿廷斯一晚还能在无光污染的沙漠夜空下看漫天银河与荧光海。"),
        t("15:00-16:30", "快艇逆流伴着金色斜阳驰返巴雷里尼亚斯", "Caburé / Atins → Barreirinhas", -2.7478, -42.8264, 0, "含在往返全天快艇票内", "午后斜阳把高耸红树林染成暖金，在快艇清风中回味一天串起猴群、灯塔、大西洋与烤大虾的奇幻体验。", "16:30稳稳泊岸，回客栈泡泳池洗漱舒展。", {
          mode: "快艇返程",
          lineName: "Rio Preguiças Speedboat 返程",
          ticketingMethod: "含于全天拼船票内",
          timetable: "15:00发船，16:30抵巴雷里尼亚斯",
          fareLocal: "已含往返船票",
          fareRmb: 0,
          boardingSpotFinder: "Caburé/Atins沙滩停船浮桥"
        }),
        b("18:30-20:30", "meal", "巴雷里尼亚斯河畔烤肉摊吃东北干牛肉红豆饭配冰椰奶饮", "Restaurante A Canoa / Mangue", -2.7475, -42.8266, 76, "东北干牛肉红豆饭+鲜果汁约¥76", "向客栈确认明日上午去圣阿马鲁秘境沙湖（或滑沙/水上漂流）及下午16:00返圣路易斯的冷气直达车。")
      ]
    },
    {
      title: "千湖终极珍藏：清澈卡多萨森林漂流（或圣阿马鲁蓝池）与傍晚返世界遗产圣路易斯",
      cityZh: "巴雷里尼亚斯",
      intro: "告别千湖沙漠前再玩一场最治愈的本地玩法！上午钻进水晶般透明见底的福尔米加/卡多萨森林清溪（Rio Cardosa），躺进大号泳圈顺着清冽水流在绿树藤蔓下悠然漂流1小时；或选择乘四驱车深入更静谧巨型的圣阿马鲁（Santo Amaro）白沙大湖！傍晚乘冷气中巴返抵瓷砖古城圣路易斯！",
      details: "如果预算有余且热爱航拍，今天上午亦可于巴雷里尼亚斯小机场乘30分钟轻型4座观光小飞机（约R$650/人）从500米高空亲眼见证“千湖沙漠大地指纹”神级上帝视角！傍晚16:00搭车返回圣路易斯入住一晚衔接次日航班。",
      stayZoneId: "barreirinhas-lencois",
      nightStayIntro: "今晚可乘16:00直通车返抵圣路易斯市区/机场旁快捷酒店宿营（同级控费¥180–260），或续住次晨早班车直达机场，确保次日航程零误机。",
      dailyBaseTransportRmb: 255,
      dailyTicketsRmb: 0,
      hourlyBlocks: [
        b("08:00-08:40", "meal", "客栈最后享热带水果木薯早餐并整理退房行李", "Barreirinhas Morning Checkout", -2.7478, -42.8264, 30, "客栈早点+咖啡约¥30", "将大箱寄存客栈前台，轻松穿泳衣与涉水鞋迎接上午的森林水晶溪漂流！", "若选择30分钟轻型小飞机高空俯瞰千湖沙漠，则于09:00抵镇边小机场起飞。"),
        t("09:00-10:00", "乘四驱越野车穿越棕榈沙路赴卡多萨透明森林河（Boia Cross）", "Barreirinhas → Rio Cardosa", -2.9312, -42.9056, 115, "卡多萨水晶河漂流半日团含4x4接送与泳圈约R$85（约¥115）", "1小时颠簸土路尽头藏着一条如翡翠玻璃般清澈见底的森林冷泉河！连水底细白沙粒与游动小银鱼都根根分明。", "河水冰凉甘甜且流速平缓，旱季烈日下比空调房还舒爽！", {
          mode: "四驱越野半日接驳",
          lineName: "Passeio Cardosa Boia Cross（4x4往返）",
          ticketingMethod: "客栈提前一日预订半日拼车团",
          timetable: "09:00上门接，13:00返抵镇上",
          fareLocal: "约R$85/人",
          fareRmb: 115,
          boardingSpotFinder: "客栈正门上车"
        }),
        b("10:00-12:00", "attraction", "躺大号泳圈顺水晶河道悠闲森林漂流（Boia Cross）", "Flutuação no Rio Cardosa", -2.9328, -42.9094, 0, "含泳圈与向导陪同", "整个人舒舒服服仰躺在黑色大泳圈里，随着轻柔水流漂过垂满凤梨兰花的翠绿岸林，抬头是蓝天白云，低头是清澈水草，治愈力直接拉满！", "终点上岸处有乡间小亭售现烤鲜鱼与冰镇椰子水。"),
        b("13:00-14:30", "meal", "回镇冲澡吃最后一顿河畔嫩烤海鱼与冰镇巴库里冰沙", "Restaurante A Canoa", -2.7475, -42.8266, 76, "烤鱼排+巴库里冰沙约¥76", "整理满箱阳光与白沙回忆，最后看一眼静谧流动的普雷吉萨斯河与彩色木船。", "午后有充足空档在河畔慢逛手工艺品。"),
        b("14:35-15:45", "walk", "巴雷里尼亚斯手工艺中心淘布里蒂棕榈草编包与客栈候车", "Centro de Artesanato de Barreirinhas", -2.7485, -42.8277, 0, "免费逛手工艺市集", "马拉尼昂妇女用天然布里蒂（Buriti）棕榈纤维手编的度假草帽与镂空包包质感高级又便宜，非常适合当伴手礼。", "15:45回客栈大厅静候提前预约的返圣路易斯直达空调车上门接人。"),
        t("16:00-20:00", "乘冷气直通中巴返抵马拉尼昂首府圣路易斯（São Luís）", "Barreirinhas → São Luís Centro / Airport Area", -2.5307, -44.3046, 140, "直通冷气中巴约R$100–110/人（约¥140）", "伴着夕阳西下平稳驶回圣路易斯，中途停歇买根现烤玉米与木薯饼垫肚。", "司机直接将你送至圣路易斯历史老城或机场近旁客栈，次日游瓷砖老城+午后直飞圣保罗/里约最从容！", {
          mode: "城际冷气直通拼车小巴",
          lineName: "Coopertur / São Paulo Turismo（Barreirinhas→São Luís）",
          ticketingMethod: "通过客栈提前预订上门接送座",
          timetable: "16:00发车，约20:00抵圣路易斯",
          fareLocal: "约R$100–110",
          fareRmb: 140,
          boardingSpotFinder: "巴雷里尼亚斯客栈门口准点接送"
        }),
        b("20:15-21:30", "meal", "圣路易斯老城小馆初尝马拉尼昂虾仁派与特色绿芝麻饭", "Cafofinho da Tia Dica", -2.5307, -44.3046, 72, "马拉尼昂虾仁烤派+绿饭+粉色汽水约¥72", "品味这座拥有浓厚雷鬼乐与葡法混合气质的独特海岛古城风味！", "晚上尽量搭Uber出入老城，早些安睡。")
      ]
    },
    {
      title: "葡式瓷砖古城漫游与飞返国际枢纽：圣路易斯早逛世遗老城、直飞圣保罗/里约告别宴",
      cityZh: "里约热内卢",
      intro: "上午在世界遗产圣路易斯老城穿行于逾3,500栋满墙18世纪葡萄牙手绘蓝白瓷砖的奇幻古街，感受全巴西最独树一帜的“瓷砖之城”；午后乘国内直飞返回国际出发枢纽（圣保罗GRU或里约GIG）留足安全冗余，晚上用一顿正宗巴西烤肉牛臀肉为15日史诗举杯告别！",
      details: "务必预留离境前一整晚回到国际航班起飞城市（如国航经马德里回汉即飞圣保罗GRU、阿联酋回汉即飞里约GIG），彻底杜绝巴西东北天气偶发延误导致误国际大航班的风险！",
      stayZoneId: "rio-copacabana-botafogo",
      nightStayIntro: "宿国际离境枢纽（里约南区或圣保罗维拉马达莱纳/机场便捷区），整理手信轻松迎返程。",
      dailyBaseTransportRmb: 1080,
      dailyTicketsRmb: 15,
      hourlyBlocks: [
        b("08:30-09:15", "meal", "圣路易斯老城晨间手冲咖啡与现烤玉米奶酪糕", "São Luís Centro Histórico Café", -2.5301, -44.3052, 34, "咖啡+东北玉米糕约¥34", "趁热带骄阳未烈，早起漫步全美洲保存最密集的葡萄牙手绘陶瓷立面遗产老街！", "白天游人渐多，老城主街Rua Portugal视野极其惊艳。"),
        b("09:20-11:15", "attraction", "圣路易斯世界遗产瓷砖街（Rua Portugal）、狮子宫与渔夫广场", "Centro Histórico de São Luís & Palácio dos Leões", -2.5284, -44.3071, 15, "瓷砖街免费（博物馆小额门票约¥15）", "17世纪由法国人建城、后被葡萄牙人贴满隔热防潮彩釉瓷砖的独特岛城！明黄、湖蓝与青花釉面在阳光下熠熠生辉，顺逛圣路易斯大教堂与狮子总督宫海景露台！", "可于手工艺中心买几块正宗手绘瓷砖冰箱贴与哈瓦那人字拖。"),
        b("11:30-12:30", "meal", "老城午市再享鲜炸海鱼配绿芝麻饭与冰椰青", "Senac / Tia Dica São Luís", -2.5307, -44.3046, 66, "鲜鱼简餐+鲜果汁约¥66", "吃饱喝足取好行李，乘Uber仅25分钟直赴圣路易斯国际机场（SLZ）。", "留足机场候机时间核对托运行李额度。"),
        t("13:00-17:30", "乘国内航班从东北瓷砖岛城直飞返抵里约（GIG）或圣保罗（GRU）", "São Luís (SLZ) → Rio de Janeiro (GIG) / São Paulo (GRU)", -22.8099, -43.2505, 980, "国内单程机票约¥850–1,100", "3.5小时一路纵穿巴西辽阔腹地，从赤道白沙千湖重回灯火辉煌的国际大都会！", "选择与明天跨洋返汉同一座城市的落地航班，实现无缝安心衔接。", {
          mode: "国内直飞航班",
          lineName: "LATAM Brasil / GOL / Azul（SLZ→GIG/GRU）",
          ticketingMethod: "航司官网提前1–2个月预购含托运早鸟价",
          timetable: "直飞约3小时30分钟",
          fareLocal: "约R$730–840",
          fareRmb: 980,
          boardingSpotFinder: "SLZ国内出发大厅安检登机"
        }),
        t("17:50-18:45", "机场乘Uber入城办理最后一晚住宿", "GIG/GRU Airport → Hotel", -22.9718, -43.1879, 85, "Uber车费约R$65（约¥85）", "抵达酒店放下满载沙丘照片的背包，轻装去逛附近大超市买伴手礼！", "超市里巴西顶级手冲咖啡豆（Pilão/Orfeu）、哈瓦那人字拖（Havaianas仅¥45–70一双！）、坚果巧克力与棕榈油物美价廉。", {
          mode: "网约车",
          lineName: "Uber / 99（机场→市区酒店）",
          ticketingMethod: "机场网约车区叫车直达",
          timetable: "车程约35–50分钟",
          fareLocal: "约R$65",
          fareRmb: 85,
          boardingSpotFinder: "到达大厅外Uber上客区"
        }),
        b("19:00-19:45", "walk", "大型超市与哈瓦那人字拖旗舰店一站式囤满巴西手信", "Havaianas & Supermercado Zona Sul", -22.9841, -43.2044, 0, "按个人预算采购手信", "买上几双款式超全的本土价哈瓦那人字拖、Orfeu庄园精品咖啡豆、帕索卡花生糖（Paçoca）与巴西坚果装进托运箱！", "若落脚圣保罗，则可顺逛文艺彩绘地标蝙蝠侠胡同（Beco do Batman）。"),
        b("20:00-21:45", "meal", "南美告别炭烤夜宴：最后一次厚切牛臀盖肉Picanha与甘蔗青柠酒", "Churrasqueira Rio / Consulado Mineiro", -22.9665, -43.1795, 96, "炭烤Picanha+烤芝士+饮品人均¥92–98", "举起一杯冰爽清甜的国民鸡尾酒Caipirinha，致敬15天里桑巴山海、瀑布彩虹、非裔鼓声与千湖白沙的滚烫回忆！")
      ]
    },
    {
      title: "满载热情与碧池记忆返汉：最后一杯阿萨伊冰碗、海滨惜别与跨洋归航",
      cityZh: "里约热内卢",
      intro: "在明媚南大西洋阳光下享受最后半日松弛时光！慢悠悠再吃一碗冰爽阿萨伊配香蕉麦片、把身上剩余的雷亚尔现金在街角花完，提前3.5小时乘车赴国际机场（GIG/GRU）从容退税托运，飞越海洋满载热辣记忆返回武汉！",
      details: "里约与圣保罗通往国际机场的高速在午后极易大堵车，切记预留至少3.5–4小时出门；同时检查巴西甘蔗酒或红酒托运严密包裹，随身液体不超过100ml。",
      stayZoneId: "rio-copacabana-botafogo",
      nightStayIntro: "今日乘跨洋国际航班宿于机上返程武汉（无需当地续住）。",
      dailyBaseTransportRmb: 105,
      dailyTicketsRmb: 0,
      hourlyBlocks: [
        b("08:30-09:30", "meal", "南区最后一大碗亚马逊阿萨伊冰沙配巴西热芝士球", "Bibi Sucos Copacabana", -22.9765, -43.1902, 52, "阿萨伊大碗+热芝士球+咖啡约¥52", "最后一次把巴西两大街头灵魂风味收入味蕾，核对全箱行李不超23kg托运限重。", "将剩余零散雷亚尔现金集中整理。"),
        b("09:45-11:15", "walk", "海滨波浪长廊最后慢步告别大西洋海浪与基督山远影", "Praia de Copacabana / Ipanema Farewell", -22.9844, -43.2048, 0, "免费临别海风漫步", "脱鞋再踩一次细软海沙，拍下最后一张椰影、滑板少年与远方绿色奇峰交织的南美明信片。", "回酒店取寄存箱子并检查充电宝、护照与登机牌。"),
        b("11:30-12:45", "meal", "临行前最后一次国民称重食堂热菜大餐", "Restaurante Kilo Zona Sul", -22.9841, -43.2022, 66, "黑豆饭+烤肉+热带水果盘约¥66", "告别前吃一顿舒坦热乎的米饭黑豆与炭烤肉，上国际长途机不怕饿。", "确保手信中无新鲜水果、肉干等禁止带入中国海关的违禁品！"),
        t("13:15-14:30", "提前3.5小时乘Uber/正规机场巴士奔赴国际机场（GIG/GRU）", "Zona Sul → Galeão International Airport (GIG) / GRU", -22.8099, -43.2505, 90, "Uber车费约R$65–75（约¥90）", "避开16:00晚高峰超级拥堵，留足充裕时间走国际出发托运与边检。", "国际大厅免税店也可补购最后几罐巴西坚果与哈瓦那人字拖。", {
          mode: "网约车 / 机场巴士",
          lineName: "Uber / 99（市区→GIG/GRU国际出发层）",
          ticketingMethod: "Uber直接点对点送至Terminal 2/3国际出发门廊",
          timetable: "车程约45–75分钟视实时路况",
          fareLocal: "约R$65–75",
          fareRmb: 90,
          boardingSpotFinder: "酒店门口上车直达国际出发大厅"
        }),
        b("14:40-16:00", "checkin", "办理跨洋联程行李直挂与巴西离境边检盖章", "International Departure Check-in & Immigration", -22.8099, -43.2505, 0, "正规离境手续", "确认托运行李标签终点为武汉或国内首站，收好边检出境记录与登机牌。", "将剩余少量雷亚尔在安检后咖啡店买咖啡甜品清零。"),
        b("16:15-17:30", "free", "候机区整理15日巴西山海、瀑布与千湖白沙大片", "International Departure Gates", -22.8099, -43.2505, 48, "候机咖啡简餐约¥48", "给手机充饱电、备好降噪耳机与颈枕，细细回味15天热情似火的巴西奇旅。", "留意登机口变更信息，准点登机。"),
        t("18:00-23:55", "跨洋航班腾空起飞，经马德里/迪拜/多哈/亚的斯亚贝巴返回武汉", "Rio (GIG) / São Paulo (GRU) → Hub → Wuhan (WUH)", -22.8099, -43.2505, 15, "已含在武汉往返国际机票内", "舷窗外灯火璀璨的巴西海岸线渐渐远去，满怀桑巴热情与千湖白沙的梦幻记忆平安归航武汉！", "跨洋长航记得多喝水起身舒展双腿，顺利倒回东八区时差。", {
          mode: "跨洋国际航班",
          lineName: "国航 CA / 阿联酋航空 EK / 卡塔尔航空 QR / 埃塞俄比亚航空 ET（巴西→武汉）",
          ticketingMethod: "已含武汉往返联程国际机票内",
          timetable: "全程含中转约25–30小时返抵武汉天河机场",
          fareLocal: "已含往返机票内",
          fareRmb: 15,
          boardingSpotFinder: "GIG/GRU国际候机区对应登机口"
        })
      ]
    }
  ],
  costSummary: {
    wuhanRoundTripRmb: 10400,
    visaRmb: 0,
    simRmb: 145,
    contingencyPerDayRmb: 115,
    note: "按2026年5月起巴西对华30天对等免签试点暂计签证费¥0（若停留超30天或遇政策变动改办VIVIS贴纸签须另计约¥850–1,000，行前务必复核使馆公告！）；境内3段跨区航班+绿岸大巴+千湖沙漠4x4越野与快艇全套交通已悉数计入每日交通费用，善用巴西称重自助餐与刷外卡直付性价比极佳！"
  }
};

runPlan(planBR);
