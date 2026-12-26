import { dep, sim, season, hotel, zone, rest, tg, blk, day, toMap } from "../helpers.mjs";

export const szSpec = {
  slug: "sz-mbabane-mlilwane-hlane-sibebe",
  collection: "budget_paradise",
  countryIso2: "SZ",
  countryNameZh: "斯威士兰",
  regionLabel: "斯威士兰袖珍王国·徒步犀牛草原与西贝贝全球第二大独石",
  title: "斯威士兰15日袖珍王国轻奢穷游自驾：米利瓦内骑车追斑马→西贝贝全球第二独石→马洛洛贾雾林→赫拉内白犀牛狮群",
  segmentLabel: "7日姆巴巴纳-埃祖尔韦尼-米利瓦内-西贝贝巨岩精华 / 15日含马洛洛贾雾林+赫拉内皇家国家公园+姆卡亚黑犀+马坦加文化",
  intro: "非洲大陆最精致紧凑的袖珍山谷王国（Eswatini）！无大型猛兽的米利瓦内草原自由骑行与斑马角马擦肩，亲脚攀登仅次于澳洲乌鲁鲁的全球第二大单体花岗岩西贝贝巨石，并在赫拉内皇家水塘与濒危白犀牛、狮群近距对望，消费亲民、公路丝滑！",
  details: "斯威士兰（现官方英文称Eswatini）面积仅与海南岛的一半相仿，却在方圆两小时车程内浓缩了高山云雾森林、非洲大草原白犀牛黑犀牛保护区与浓郁的斯威士王室民俗！前7日从约翰内斯堡自驾4小时经奥斯胡克口岸丝滑入境，扎根“天堂山谷”埃祖尔韦尼（Ezulwini），在米利瓦内保护区无拘无束骑行徒步亲近斑马疣猪、探秘闻名南非的手工蜡烛与回收玻璃工坊、挑战登顶西贝贝全球第二大独石；后8日北探马洛洛贾高山雾林悬索滑索与四千年人类最老红赭矿，东下低地草原赫拉内皇家国家公园夜守水塘白犀牛与雄狮，并走进姆卡亚濒危黑犀牛保护区深度收官！**行前须特别注意签证办理路径（见涉外政策专节）。**",
  score: {
    overall: 8.9,
    scenery: 9.1,
    culture: 8.6,
    value: 9.0,
    food: 7.9,
    transitEase: 8.1,
  },
  archetype: "风景与体验兼备",
  isSelfDriveRecommended: true,
  peakMonths: [7, 8, 9, 12],
  lowMonths: [1, 2, 3],
  currency: { code: "SZL", symbol: "E", rmbRate: 0.39 },
  heroPhotos: [
    { title: "西贝贝全球第二大花岗岩单体巨石日落山谷", searchQuery: "Sibebe Rock Eswatini granite monolith landscape" },
    { title: "赫拉内皇家国家公园水塘畔野生白犀牛群", searchQuery: "Hlane Royal National Park white rhino waterhole Eswatini" },
    { title: "米利瓦内野生动物保护区夕阳骑行与传统蜂巢茅屋", searchQuery: "Mlilwane Wildlife Sanctuary beehive huts Eswatini" },
    { title: "马洛洛贾高山云雾保护区翠绿峡谷瀑布", searchQuery: "Malolotja Nature Reserve mountains Eswatini" },
  ],
  wuhanDeparture: {
    intro: "武汉无直飞，斯威士兰夹在南非与莫桑比克之间——最便捷省钱的方式是飞抵南非约翰内斯堡（JNB），于机场提车办妥跨国许可函后，沿全柏油高速轻松自驾约4小时过奥斯胡克（Oshoek）口岸入境（亦可由约堡短飞曼齐尼KMIII机场SHO，约50分钟）！",
    details: "经深圳（国航）、香港（国泰）或迪拜/多哈/新加坡飞抵约翰内斯堡（JNB）往返约5,600-7,600元，极适合单独深度慢游斯威士兰全境或顺联南非克鲁格国家公园！**关键提醒**：因进出须两次跨越边境，务必行前确认【南非多次入境旅游签 + 经第三国使领馆办妥的斯威士兰贴纸签】！",
    options: [
      dep(
        "深圳/香港直飞约堡 + 机场提SUV自驾4小时入境（最高性价比）",
        "武汉 WUH → 深圳 SZX / 香港 HKG → 约翰内斯堡 JNB → 奥斯胡克口岸(Oshoek) → 姆巴巴纳",
        "中国国际航空（深圳直飞约堡）/ 国泰航空（香港直飞约堡）",
        "总耗时约16-20小时 + 自驾4小时(360km)",
        5800,
        "JNB机场提紧凑SUV并向车行申请斯威士兰跨国许可函（Cross-Border Letter），全程优质柏油高速零越野难度！"
      ),
      dep(
        "中东/狮城联程抵约堡转短飞恩沙卡（曼齐尼）国际机场",
        "武汉 WUH → 广州/上海 → 多哈 DOH / 迪拜 DXB / 新加坡 SIN → 约翰内斯堡 JNB → 曼齐尼 SHO",
        "卡塔尔航空 / 阿联酋航空 + Airlink / Eswatini Air",
        "总耗时约19-25小时",
        7200,
        "不想开4小时城际高速的旅人可由约堡直飞斯威士兰国王姆斯瓦蒂三世国际机场（SHO，仅50分钟），机场提车轻松环游。"
      ),
      dep(
        "埃塞航空亚的斯亚贝巴经约堡联程线",
        "武汉 WUH → 广州 CAN / 成都 TFU → 亚的斯亚贝巴 ADD → 约翰内斯堡 JNB",
        "埃塞俄比亚航空（ET）联程",
        "总耗时约18-23小时",
        6200,
        "旺季票价平稳、托运行李额度丰厚，轻松携带徒步与望远镜装备。"
      ),
    ],
  },
  selfDriveGuide: {
    intro: "斯威士兰是全非洲最轻松、最适合自驾新手的袖珍国度！国土虽小但主干MR3/MR1/MR7公路全部为优质宽敞柏油路，城市间车程全在30-90分钟之内，普通两驱紧凑SUV即可横扫95%景点！",
    details: "斯威士兰右舵靠左行驶，交通秩序良好、车流量稀疏且极少堵车。从约翰内斯堡机场提车走N17直达奥斯胡克（Oshoek / Ngwenya）口岸仅360公里（4小时平稳柏油），过境时出示租车行《斯威士兰跨国许可函》并缴约E100（约39元）公路费即丝滑通行！连赫拉内皇家国家公园与米利瓦内保护区内的土路也非常平整，普通SUV就能稳健自驾追犀牛与斑马！",
    hubCity: "南非约翰内斯堡坦博机场（JNB）提还紧凑型SUV（经奥斯胡克口岸往返，或顺联克鲁格）",
    recommendedVehicle: "高底盘紧凑型SUV（如Toyota Corolla Cross / Suzuki Grand Vitara / VW T-Cross，普通2WD底盘稍高即可轻松胜任全境柏油与保护区砂石道）",
    dailyRentalRmb: 265,
    estimatedFuelRmb: 1150,
    estimatedTollsRmb: 135,
    totalDrivingKm: 1620,
    roadConditions: "MR3横贯高速（姆巴巴纳—埃祖尔韦尼—曼齐尼）为现代化四车道柏油高速公路！前往马洛洛贾高山保护区、皮格斯皮克（Piggs Peak）与东部赫拉内国家公园全程均为优质双车道柏油路；仅保护区内部与卢邦博（Lubombo）山顶支线为压实红土砂石路，白昼控速40-50km/h极为轻松。",
    altitudeAndSafetyTips: "斯威士兰自驾五大铁律：①斯威士兰乡村道路（包括MR3以外主道）经常有成群牛羊与山羊悠闲踱步路中央，随时保持警觉、绝对禁止天黑后赶城际公路！②过奥斯胡克（Oshoek，07:00-22:00开放）或马洪巴（Mahamba）口岸时请卡紧开放时间，备好租车跨国函原件与行驶证复印件；③米利瓦内与赫拉内保护区内动物拥有绝对路权，严禁下车惊扰犀牛、大象与河马，保持安全车距；④遇斯威士国王车队（警灯鸣笛开道）务必立即靠左停车熄火礼让直至车队全部通过！⑤车内不放贵重背包于明面，在曼齐尼市集停车选正规看护停车场。",
    wuhanDirectDriveComparison: {
      totalKmFromWuhan: 17100,
      highwayRoute: "不可行陆路跨洲线（须横跨中亚、中东与东非多国边境逾17,100公里并办理繁杂ATA车辆担保）",
      extraDrivingDays: 54,
      estimatedTollsRmb: 6400,
      estimatedFuelRmb: 20500,
      verdict: "从武汉陆路驾车赴斯威士兰毫无可行性。最优解法：武汉飞抵约堡落地提紧凑SUV自驾4小时过境（两周租车+油费路桥费双人分摊日均仅约140元/人！）。",
    },
  },
  foreignerRestrictions: {
    intro: "**行前头号必读签证实情**：目前斯威士兰与中国无外交关系且无免签/电子签待遇，中国大陆普通护照持有人**无法落地签**，必须提前经斯威士兰驻第三国使领馆（最常通过**斯威士兰驻南非比勒陀利亚高级专员公署**或驻伦敦/吉隆坡等使领馆）申办贴纸旅游签，且必须同步持**南非多次入境签**！",
    details: "斯威士兰利兰吉尼（SZL）与南非兰特（ZAR）**1:1完全等值挂钩**，全境餐厅、加油站、酒店与保护区100%直接收南非兰特现钞（但离开斯威士兰后SZL在南非基本拒收，离境前把SZL零钞花光留兰特即可！）。西部高地（姆巴巴纳、埃祖尔韦尼、马洛洛贾）海拔1200-1800米几乎零疟疾风险，但东部低地大草原（赫拉内皇家国家公园、姆卡亚、姆劳拉）在10-5月湿热季属轻中度恶性疟疾区，须备防蚊液并咨询医生评估用药。",
    visaPolicy: "中国大陆普通护照赴斯威士兰须**事前办妥贴纸签证**：因国内无斯威士兰驻华使领馆，实操中最常规且合规的路径是——先办妥**南非多次入境旅游签**，提前预留3-5个工作日在南非比勒陀利亚（Pretoria）的斯威士兰高级专员公署（Eswatini High Commission）窗口亲自或通过南非正规代办递交材料申请贴纸签（约R100-R400视单次/多次，备妥护照、照片、在职/资金证明、南非往返机票与斯威士兰全程酒店订单；也可在境外常驻/旅行国经当地斯威士兰使馆前置申办）。切勿听信谣言盲目无签冲关，奥斯胡克口岸对中国护照无落地签！",
    drivingLicensePolicy: "严格靠左行驶（右舵车）。中国驾照原件+英文认证翻译件全境合规通用，提车务必附带南非车行盖章的《斯威士兰跨国许可函（Cross-Border Letter）》与车辆登记证复印件以供奥斯胡克海关核查。",
    paymentAndCash: "南非兰特（ZAR）与斯威士兰利兰吉尼（SZL）1:1等值通用！埃祖尔韦尼商圈、大超市（Pick n Pay / Spar）、加油站与Big Game Parks旗下三大保护区（米利瓦内/赫拉内/姆卡亚）全部支持Visa/Mastercard实体芯片卡与Apple Pay！仅需备R1,500-2,000现金用于村落手作市集、西贝贝向导小费与路边水果摊。",
    localAppBarriers: "斯威士兰无Uber！自驾是最丝滑方案（全境高密度柏油路极好开）。离线导航务必提前缓存 **Google Maps** 与 **Maps.me / Organic Maps** 斯威士兰全境离线包；预订米利瓦内/赫拉内/姆卡亚官营茅草圆屋与犀牛追踪直接用权威官网 **biggameparks.org** 锁房最靠谱透明！",
    permitsAndSafetyTips: [
      "【无签切勿冲关提醒】再次重申：中国护照必须在进入斯威士兰前经驻南非比勒陀利亚或第三国斯威士兰使领馆办妥贴纸签，并持南非多次入境签确保丝滑往返！",
      "【王室礼仪与文化禁忌】斯威士兰是传统君主制王国，当地人对国王与王室传统（如8月底9月初著名的芦苇节Umhlanga与12月恩夸拉丰收节Incwala）怀有深厚敬意。切勿对王室议论失礼、遇警车护卫的王室车队务必靠边停车礼让，重大传统节庆拍照务必遵守官方指引区！",
      "【东部低地防疟疾】西部高地清爽无疟，但赴东部赫拉内与姆卡亚保护区（尤其10-5月湿热季）傍晚须穿浅色长袖喷含30%+DEET防蚊液并咨询旅行门诊评估防疟药。",
      "【温和治安与西贝贝安全】斯威士兰治安在南部非洲名列前茅、乡民极友善热情，但攀登光滑陡峭的西贝贝巨石务必避开雨后湿滑岩面并雇佣本地村落向导防迷途；曼齐尼与姆巴巴纳老市场白天逛最稳妥，夜晚不独行暗巷。",
      "【保护区提前锁位】Big Game Parks旗下的米利瓦内蜂巢村与赫拉内水塘白犀牛茅草屋在周末与南非假期极抢手，务必提前1-2个月在官网预留！",
    ],
  },
  simOptions: [
    sim(
      "姆巴巴纳/埃祖尔韦尼商场官方营业厅（全境覆盖绝对王者）",
      "MTN Eswatini",
      55,
      "30天 / 10GB-15GB 4G高速流量 + 本地语音",
      30,
      2,
      true,
      "斯威士兰覆盖面最广、网速最稳的老牌龙头运营商，从西贝贝巨石到马洛洛贾高山再到东部赫拉内水塘均有信号！",
      "过奥斯胡克口岸后25分钟进姆巴巴纳The Gables或Swazi Plaza商场即见醒目黄色MTN门店，持护照实名登记约5分钟激活，花E140（约55元）畅享大流量包。",
      "https://www.mtn.co.sz/"
    ),
    sim(
      "本土新锐高速低价竞争者",
      "Eswatini Mobile",
      48,
      "30天 / 15GB 4G大流量卡",
      30,
      2,
      true,
      "斯威士兰第二大本土移动运营商，主打超低流量资费与城内极速4G，在姆巴巴纳、埃祖尔韦尼与曼齐尼网速飞快。",
      "须持护照在The Gables或The Mall商场实名开卡；结伴出行推荐一人办MTN、一人办Eswatini Mobile双网护航。",
      "https://www.eswatinimobile.co.sz/"
    ),
    sim(
      "南非实体卡跨国无缝衔接（免换卡短途备选）",
      "MTN South Africa / Vodacom SA 南部非洲漫游包",
      105,
      "14天 / 南部非洲跨国漫游包",
      14,
      1,
      true,
      "如果刚从南非约堡自驾入境且手机已插南非MTN/Vodacom卡，开通跨境包即可过关立刻无缝导航进城！",
      "过境后顺路到埃祖尔韦尼买张55元本地MTN卡可大幅省下漫游数据开销。",
      "https://www.mtn.co.za/"
    ),
    sim(
      "国际数字eSIM与国内漫游包（保号收验证码）",
      "Airalo / Nomad 斯威士兰eSIM 或中国移动无忧行漫游包",
      158,
      "15天 / 3GB-5GB 流量（走MTN网络）",
      15,
      1,
      false,
      "落地过境即刻联网报平安，同时保留国内主卡免费接收银行3DS与信用卡验证短信。",
      "马洛洛贾深谷与卢邦博边境山径偶有弱信号，出行前下载Maps.me全斯威士兰离线地图万无一失。",
      "https://www.airalo.com/eswatini-esim"
    ),
  ],
  seasons: {
    bestSeason: "5-9月（南半球干凉季：赫拉内水塘白犀牛大聚会、晴朗干爽零泥泞，8月底可遇传奇芦苇节！）",
    intro: "斯威士兰西部高地凉爽多雨、东部低地温暖干燥！5-9月南半球旱季晴空万里、马洛洛贾高山徒步与西贝贝攀岩岩石干爽不打滑，赫拉内水塘更是白犀牛与大象成群扎堆饮水的巅峰季；8月底9月初还能赶上举世闻名的斯威士传统芦苇节（Umhlanga）！",
    spring: season(
      "（南半球9-10月春）观兽高潮尾声叠加漫山野花初放，气温舒适宜人！",
      "东部赫拉内水塘依然动物云集，西部马洛洛贾高山百花争艳，白昼22-28°C极其适合骑行米利瓦内草原与攀登西贝贝巨石！",
      "13-27°C",
      "中（9月初芦苇节期间小高峰）",
      "中等均衡（1.02x-1.15x）",
      "8月底/9月初盛大传统芦苇节、马洛洛贾高山野花、赫拉内高密度观白犀牛。"
    ),
    summer: season(
      "（南半球12-2月湿热绿季）群山瀑布满水葱翠如翡翠，午后常有雷阵雨且东部较热。",
      "12月中下旬可遇传统丰收大典Incwala；瀑布如马坦加飞瀑水量最丰沛，但东部赫拉内午后湿热可达34°C且疟蚊活跃，攀爬西贝贝巨石切记避开雨天防滑。",
      "18-33°C",
      "12月圣诞高 / 1-2月低",
      "12月旺季1.28x / 1-2月低谷0.78x",
      "满水磅礴的马坦加瀑布、12月传统丰收大典、郁郁葱葱如画的天堂山谷。"
    ),
    autumn: season(
      "（南半球3-5月秋）性价比黄金错峰窗！雨水退去天高气爽、草木青黄交错极上镜！",
      "4-5月暴雨结束、瀑布依然充沛而空气通透如洗，蚊虫骤减、早晚凉爽，无论自驾西高地还是东草原观兽都舒服到极致。",
      "11-26°C",
      "中低（清幽舒朗）",
      "性价比极佳（0.85x-0.98x）",
      "青翠无雾马洛洛贾山脊、干爽攀爬西贝贝巨石、错峰入住赫拉内水塘茅屋。"
    ),
    winter: season(
      "（南半球6-8月干凉巅峰季）零雨晴空、蚊虫绝迹，赫拉内与姆卡亚犀牛观兽全年冠军！",
      "西部高地清晨微寒（4-8°C）白天晒太阳20°C极其爽快；东部大草原草木低矮视野通透，白犀牛、黑犀牛与非洲象成群聚集水塘，安全零泥泞且极少疟蚊！",
      "5-23°C（低地白天25°C）",
      "高（南非冬假与欧美暑期）",
      "高位旺季（1.15x-1.30x）",
      "全天候晴朗攀登西贝贝、赫拉内与姆卡亚巅峰观犀、零蚊虫干爽草原夜。"
    ),
  },
  stayZones: toMap([
    zone(
      "sz-ezulwini-mbabane",
      "姆巴巴纳·埃祖尔韦尼",
      "Mbabane / Ezulwini Valley",
      "“天堂山谷”埃祖尔韦尼与米利瓦内无猛兽生态草原（Ezulwini / Mlilwane / Lobamba）",
      "紧邻斯威士兰王室圣地洛班巴与全境口碑第一的米利瓦内自然保护区！睡进斯威士传统草编蜂巢圆屋，清晨推门就能看见斑马与疣猪在草坪漫步！",
      "埃祖尔韦尼山谷（意为天堂山谷）是全斯威士兰餐饮、工艺市集、温泉与高分旅舍最集中的黄金大本营，车程20分钟内串联姆巴巴纳、西贝贝巨石、马坦加瀑布与米利瓦内草原！",
      [
        hotel("sz-h-ezu-1", "夏日庄园天堂山谷精品酒店", "Summerfield Botanical Garden & Exclusive Resort", "独立双人间", 980, 1480, 4.7, 740, -26.4725, 31.2385, "掩映于百亩奇花异木私人植物园中的奢华精品度假村，瀑布泳池与湖景餐台美轮美奂。", "斯威士兰高分精品花园酒店标杆。", { fallback: true, fallbackNote: "私人植物园顶奢度假村高于300元档，列为升级备选；同山谷米利瓦内蜂巢村与高分青旅性价比无敌！" }),
        hotel("sz-h-ezu-2", "米利瓦内传奇蜂巢茅草圆屋村", "Mlilwane Wildlife Sanctuary (Beehive Village & Camp)", "特色民宿", 185, 298, 4.7, 1680, -26.4892, 31.1865, "全斯威士兰最令人尖叫的特色宿处！住进100%纯手工茅草编织的传统斯威士蜂巢圆屋（Beehive Hut）或草坪营地，斑马、黑斑羚与疣猪天天在门口吃草！", "园内零大型猛兽，出门租辆山地车或赤脚慢跑就能与野生动物零距离同游，性价比封神！"),
        hotel("sz-h-ezu-3", "莉迪亚天堂山谷传奇背包客旅舍", "Lidwala Lodge Ezulwini", "高分青旅床位", 125, 265, 4.7, 1140, -26.4185, 31.1715, "正对执行官岩（Execution Rock）悬崖脚下的全斯威士兰人气第一青旅！泳池绿荫、洁净床位与独立花园双人间全员赞爆！", "步行5分钟直抵The Gables商圈餐馆，老板免费手绘西贝贝与马坦加隐藏徒步秘籍！"),
        hotel("sz-h-ezu-4", "桑德曼花园精品客栈", "Mogi Boutique Hotel / Mountain View Mbabane", "独立双人间", 265, 385, 4.6, 520, -26.3285, 31.1485, "俯瞰姆巴巴纳松林峡谷与西贝贝山峦的清静独立双人间，宽敞舒适安全泊车，距西贝贝起点仅15分钟！", "极适合喜欢安静独立房型、打算早起攀登西贝贝巨石的双人自驾客。"),
        hotel("sz-h-ezu-5", "斯威士兰马坦加森林平价木屋", "Mantenga Lodge (Budget / Standard Wing)", "独立双人间", 275, 395, 4.5, 920, -26.4415, 31.1645, "直望巍峨执行官岩峭壁与紧邻马坦加文化村瀑布的老牌花园旅社，木甲板餐厅风景绝佳！", "出门车程3分钟即看马坦加传统歌舞与大瀑布，动线极顺。"),
      ]
    ),
    zone(
      "sz-malolotja-piggspark",
      "马洛洛贾·皮格斯皮克",
      "Malolotja / Piggs Peak / Bulembu",
      "西部1800米高山云雾森林、悬索滑索与幽灵石棉古镇（Malolotja / Ngwenya / Bulembu）",
      "截然不同于草原的苍翠云端高山！住在马洛洛贾国家公园木屋俯瞰万丈草谷、挑战树冠飞跃滑索，并探秘隐藏山谷中的百年历史古镇布伦布！",
      "马洛洛贾自然保护区（Malolotja Nature Reserve）距姆巴巴纳仅35分钟全柏油车程，拥有人类已知最古老矿山——4.3万年前的恩格温亚红赭矿与绵延两百公里高山草甸瀑布步道！",
      [
        hotel("sz-h-mal-1", "森林高地皮格斯皮克温泉酒店", "Phophonyane Falls Ecolodge & Nature Reserve", "独立双人间", 680, 1080, 4.7, 640, -25.8545, 31.2685, "隐藏在皮格斯皮克苍翠瀑布原始雨林深处的获奖生态树屋与蜂巢套房，溪瀑穿院而过！", "哪怕控费不住，也强烈推荐买张小额日游门票去走一圈80米波波尼亚内瀑布森林栈道！", { fallback: true, fallbackNote: "瀑布雨林获奖生态树屋高于300元档，列为升级备选；同片区马洛洛贾官营木屋与布伦布百年老宅仅两百元档！" }),
        hotel("sz-h-mal-2", "马洛洛贾国家公园高山木屋与云海营地", "Malolotja Nature Reserve Cabins & Campsite", "特色民宿", 165, 295, 4.6, 860, -26.1365, 31.1325, "直接睡在海拔1600米斯威士兰最美高山自然保护区里！壁炉原木小屋或观云露营位，出门即入树冠滑索与89米马洛洛贾大瀑布步径！", "清晨云雾在山谷翻涌、常见珍稀黑斑角马与蓝鹤悠然漫步营地草坪！"),
        hotel("sz-h-mal-3", "布伦布百年矿山古镇花园老宅", "Bulembu Country Lodge", "独立双人间", 215, 315, 4.6, 580, -25.9665, 31.1342, "坐落斯威士兰最迷人幽静的高山百年红瓦“幽灵老矿镇”！由非营利社区复育改造的1930年代殖民木屋旅馆，盈余全数资助孤儿教育！", "空气甘甜凉爽、满山松柏花海，兼设极其迷人的矿镇历史博物馆与有机蜂蜜坊！"),
        hotel("sz-h-mal-4", "霍霍云雾山庄经济庭院房", "Hawane Resort (Budget Rondavels)", "特色民宿", 235, 345, 4.5, 620, -26.2085, 31.0885, "坐落马洛洛贾大门外10分钟、毗邻哈瓦内大坝湿地的舒适茅草圆屋旅舍，壁炉温暖、泳池与骑马牧场俱全。", "距恩格温亚手工回收玻璃厂与口岸极近，地理位置四通八达。"),
        hotel("sz-h-mal-5", "皮格斯皮克绿山平价旅舍", "Maguga Lodge (Standard Wing) / Piggs Peak Guesthouse", "独立双人间", 245, 360, 4.4, 490, -26.0785, 31.2585, "俯瞰碧蓝壮阔马古加（Maguga）高山大坝湖景的清爽平价旅舍，距波波尼亚内瀑布与古老岩画极近！", "推窗即见如镜蓝湖，餐食实惠又方便次日东切低地大草原！"),
      ]
    ),
    zone(
      "sz-hlane-lubombo",
      "赫拉内·卢邦博",
      "Hlane Royal NP / Mlawula / Siteki",
      "东部低地皇家白犀牛狮群大草原与卢邦博山脊社区（Hlane / Mkhaya / Siteki）",
      "斯威士兰最震撼的野生动物皇冠！住在赫拉内皇家国家公园无电网煤油灯茅草屋，坐在恩德洛武营地水塘边平视成群白犀牛与野生大象，距雄狮领地仅一步之遥！",
      "赫拉内（Hlane意为“荒野”）由斯威士国王亲自守护，拥有全斯威士兰最大规模的白犀牛与狮群，且消费不到南非私营保护区的五分之一！相邻的卢邦博山巅谢乌拉（Shewula）社区营地更是全非洲社区旅游获奖典范！",
      [
        hotel("sz-h-hla-1", "姆卡亚濒危黑犀牛全包野奢营", "Mkhaya Game Reserve Stone Camp", "独立双人间", 1650, 2600, 4.9, 540, -26.6425, 31.7385, "非洲反盗猎传奇！半开放天然石头木屋隐于古河床密林，一价全含徒步追踪濒危黑犀牛、白犀牛与水牛！", "即便不住高价过夜营，也可从赫拉内驱车45分钟报名姆卡亚极具性价比的半日/一日犀牛追踪团！", { fallback: true, fallbackNote: "濒危黑犀牛顶级全包石头营高于300元档，列为顶奢参考；控费请选赫拉内官营茅草屋与谢乌拉悬崖社区营！" }),
        hotel("sz-h-hla-2", "赫拉内恩德洛武水塘白犀牛传奇营地", "Hlane Royal National Park (Ndlovu Camp Hut/Campsite)", "特色民宿", 195, 298, 4.7, 1780, -26.2625, 31.8842, "全南部非洲性价比封神的观犀神级营地！无电网纯浪漫煤油灯传统茅屋与露营位——走到营地餐厅木栏前，几头重达两吨的野生白犀牛就在十米外水塘低头喝水！", "还能报名官方高性价比敞篷车进入狮子大象区近距离看狮群、花豹与巨象，体验完爆千元酒店！"),
        hotel("sz-h-hla-3", "谢乌拉卢邦博悬崖获奖社区生态营", "Shewula Mountain Camp", "特色民宿", 145, 265, 4.7, 490, -26.1465, 32.0225, "100%由当地斯威士村民自治运营的联合国获奖生态营地！高踞卢邦博山崖之巅俯瞰赫拉内大草原直抵莫桑比克山脉，传统石砌圆屋干净温暖！", "清晨跟村落青年徒步山崖、吃传统农家炖菜，全部收入直建村里小学与诊所，温暖到动容！"),
        hotel("sz-h-hla-4", "姆劳拉河谷生态保护区营地", "Mlawula Nature Reserve (Siphiso Camp)", "特色民宿", 135, 245, 4.5, 420, -26.1985, 32.0085, "紧邻赫拉内东侧、极少游客涉足的翠绿峡谷大河保护区！自带平整大树荫露营位与平价帆布帐篷，可自由步行穿行卢邦博溪谷寻斑马捻角羚与百种珍鸟！", "距赫拉内仅20分钟车程，幽静原始、性价比爆棚。"),
        hotel("sz-h-hla-5", "斯泰基山顶花园客栈", "Mabuda Farm Guesthouse Siteki", "特色民宿", 225, 335, 4.7, 510, -26.4625, 31.9545, "海拔600米卢邦博山巅百年有机咖啡农场客栈！满院芒果、牛油果与古老巨树，既凉爽无蚊又距赫拉内与姆卡亚保护区皆仅35分钟车程！", "农场现烘咖啡、自制牛油果吐司与漫山观鸟步径让每个旅人舍不得退房！"),
      ]
    ),
  ]),
  restaurants: toMap([
    // Ezulwini, Mbabane, Malkerns & Mlilwane (11)
    rest("sz-r-ezu-1", "Malandelas Restaurant 马尔肯斯艺术草坪传奇餐厅", "Malandelas Restaurant & Internet Café", "姆巴巴纳·埃祖尔韦尼", ["breakfast", "lunch", "dinner"], "斯威士兰第一文化创意花园餐馆", 4.7, 1980, -26.5225, 31.1985, "全斯威士兰最具名气与灵魂的花园餐厅（也是全非洲传奇音乐节Bushfire举办地House on Fire所在！）！面朝漫山翠绿菠萝田与马鲁蒂群山大啖现烤牛排、椰香咖喱与手工精酿！", "相邻就是闻名非洲的Gone Rural环保草编与Baobab Batik蜡染工坊，逛吃一整午都不够！", "Eswatini's cultural heart beside House on Fire—sublime lamb curries, craft beers, and rolling valley views.", [["马尔肯斯香辣椰奶炖羊排咖喱", "Malandelas Highland Lamb Curry", "1份", 76], ["炭烤斯威士嫩臀排配烤蔬", "Chargrilled 250g Rump Steak", "1份", 84], ["现烤手工蔬菜羊乳酪薄饼", "Malkerns Roast Veg & Feta Flatbread", "1份", 54], ["斯威士兰国民西贝贝拉格", "Sibebe Premium Lager 340ml", "1瓶", 16]]),
    rest("sz-r-ezu-2", "Mlilwane Hippo Haunt 河马潭岸露天茅草餐厅", "Hippo Haunt Restaurant Mlilwane", "姆巴巴纳·埃祖尔韦尼", ["breakfast", "lunch", "dinner"], "保护区水岸观河马烤肉餐馆", 4.5, 1340, -26.4892, 31.1865, "直接建在米利瓦内水潭岸边！一边嚼着热腾腾斯威士风味烤肉汉堡配冰镇Sibebe啤酒，一边看着十米外水潭里的巨鳄、河马与散步过桌脚的可爱疣猪家族！", "价格极其公道亲民，骑行完保护区浑身出汗回来喝冰啤吃烤鸡太解压！", "Dine right above resident hippos and crocs while warthogs graze beside your table—great burgers and breakfasts.", [["河马潭炭烤牛肉芝士堡配薯条", "Hippo Haunt Beef Burger & Fries", "1份", 62], ["斯威士传统炖牛肉配玉米糊(Sishwala)", "Traditional Beef Stew & Sishwala", "1份", 56], ["晨骑丰盛培根双蛋热早饭", "Mlilwane Safari Breakfast", "1份", 52], ["冰镇西贝贝国民啤酒", "Sibebe Lager Cold", "1瓶", 16]]),
    rest("sz-r-ezu-3", "eDladleni 姆巴巴纳第一正宗斯威士传统国菜馆", "eDladleni Restaurant Mbabane", "姆巴巴纳·埃祖尔韦尼", ["lunch", "dinner"], "正宗现代斯威士本土传统料理", 4.6, 890, -26.3145, 31.1415, "全斯威士兰最获美食家推崇的正宗斯威士传统餐厅！优雅庭院里一次吃遍国民硬玉米糊Sishwala、慢炖牛尾、南瓜玉米泥Sidvudvu与传统炖羊杂！", "完全不是粗糙快餐，而是把斯威士几百年家常老味道做得精致浓香且人均只需65-80元！", "Best authentic Swazi cuisine in the kingdom—tender slow-braised goat, sishwala, and creamy pumpkin sidvudvu.", [["斯威士国民传统慢炖嫩山羊配硬玉米糊", "Swazi Stewed Goat & Sishwala", "1份", 68], ["金黄香甜传统南瓜玉米糊(Sidvudvu)", "Traditional Pumpkin Sidvudvu", "1份", 24], ["炭火烤土鸡配花生酱野菠菜", "Charcoal Indigenous Chicken & Ligusha", "1份", 62], ["传统自酿姜汁甜汽水(Emahewu)", "Chilled Local Ginger / Emahewu", "1杯", 14]]),
    rest("sz-r-ezu-4", "Swazi Candles Courtyard Café 蜡烛工坊树荫咖啡简餐", "Sambane Tea Garden (Swazi Candles Centre)", "姆巴巴纳·埃祖尔韦尼", ["breakfast", "lunch"], "百年手工蜡烛市集花园茶屋", 4.6, 1120, -26.5295, 31.2115, "逛完享誉全球的Swazi Candles手工彩绘动物蜡烛工厂与黑蚂蚁市集，直接坐进绿树荫下的Sambane花园茶屋！现烤咸派、牛油果三明治与自家柠檬蛋糕超赞！", "免费Wi-Fi与满园热带兰花，极适合慢悠悠消磨马尔肯斯文艺下午。", "Charming tea garden inside the Swazi Candles craft hub—fresh quiches, strong espresso, and warm cakes.", [["马尔肯斯培根菠菜现烤咸派", "Spinach & Bacon Homemade Quiche", "1份", 50], ["牛油果烟熏鸡肉法棍三明治", "Smoked Chicken Avo Ciabatta", "1份", 52], ["手工柠檬蛋白霜蛋糕", "Homemade Lemon Meringue", "1块", 26], ["斯威士高地现磨澳白", "Swazi Flat White", "1杯", 18]]),
    rest("sz-r-ezu-5", "Calabash Continental Restaurant 天堂山谷老牌德奥猪肘牛排馆", "Calabash Restaurant Ezulwini", "姆巴巴纳·埃祖尔韦尼", ["lunch", "dinner"], "天堂山谷四十年传奇欧非烤肉", 4.5, 1280, -26.4165, 31.1705, "扎根埃祖尔韦尼山谷逾四十年的传奇老字号！距离Lidwala青旅仅步行几分钟，脆皮德式烤猪肘、蒜蓉嫩牛排与黑椒炸猪排份量惊人！", "气氛温暖复古、性价比高，深受驻斯威士兰国际人士与老驴友钟爱。", "A 40-year Ezulwini legend serving crispy schnitzels, pepper steaks, and chilled draught beer.", [["经典奥式香脆炸猪排配土豆泥", "Crispy Pork Schnitzel & Mash", "1份", 72], ["炭烤胡椒酱250克嫩牛排", "Calabash 250g Pepper Steak", "1份", 84], ["蒜香奶油烩蘑菇配烤面包", "Garlic Cream Mushrooms", "1份", 34], ["本地生啤", "Sibebe Draught 500ml", "1杯", 18]]),
    rest("sz-r-ezu-6", "Mugg & Bean The Gables 山谷商圈便捷早午餐屋", "Mugg & Bean Gables Ezulwini", "姆巴巴纳·埃祖尔韦尼", ["breakfast", "lunch"], "山谷中心全天候早午餐咖啡", 4.4, 1460, -26.4152, 31.1712, "就在埃祖尔韦尼核心The Gables购物广场内，早晨07:30开门，出发攀登西贝贝巨石或东赴赫拉内前吃份热三明治配无限续杯咖啡最省时顺路！", "紧邻MTN门店与Pick n Pay大超市，一站式补给超高效。", "Handy Gables Mall brunch stop—giant muffins, toasted sandwiches, and bottomless filter coffee before hitting the road.", [["斯威士山谷农夫双蛋大早餐", "Gables Classic Breakfast", "1份", 58], ["炭烤鸡肉培根卷饼", "Grilled Chicken Bacon Wrap", "1份", 54], ["现烤巨型巧克力豆松饼", "Giant Choc-Chip Muffin", "1个", 22], ["无限续杯热滤泡咖啡", "Bottomless Filter Coffee", "1杯", 20]]),
    rest("sz-r-ezu-7", "Mantenga Lodge View Deck 马坦加峭壁观景露台餐馆", "Mantenga Lodge Restaurant Ezulwini", "姆巴巴纳·埃祖尔韦尼", ["breakfast", "lunch", "dinner"], "执行官岩绝景露台西非简餐", 4.5, 940, -26.4415, 31.1645, "宽阔木质露台正对拔地而起的标志性执行官岩（Execution Rock）峭壁！看完马坦加传统歌舞与大瀑布开车3分钟即达，单点烤鸡与牛排汉堡人均70元坐拥绝景！", "树荫婆娑微风习习，午后喝一杯冰镇青柠姜啤极为舒心。", "Elevated timber deck facing dramatic Execution Rock—ideal lunch spot right after Mantenga Falls.", [["执行官岩炭烤双层芝士牛肉堡", "Mantenga Beef Burger & Chips", "1份", 62], ["霹雳辣半只炭烤鸡配米饭", "Half Peri-Peri Chicken & Rice", "半只", 64], ["香煎蒜香无须鳕鱼柳", "Pan-seared Hake & Tartare", "1份", 68], ["南非干型苹果酒", "Savanna Dry Cider", "1瓶", 20]]),
    rest("sz-r-ezu-8", "Ramblas Restaurant 姆巴巴纳市中心口碑葡非海鲜烤鸡", "Ramblas Restaurant Mbabane", "姆巴巴纳·埃祖尔韦尼", ["lunch", "dinner"], "首都老牌葡式烤鸡与大虾馆", 4.5, 1180, -26.3225, 31.1422, "紧邻莫桑比克令斯威士兰拥有极正宗的葡式海鲜烤肉风味！姆巴巴纳城中人气老店的霹雳辣烤鸡、蒜蓉大虾与莫桑比克2M啤酒地道又实惠！", "离西贝贝巨石下山路程仅15分钟，爬完巨石下来大口撸虾烤鸡爽极了！", "Beloved Mbabane institution serving fiery Mozambican-style peri-peri prawns and flame-grilled chicken.", [["葡式明火霹雳辣炭烤半鸡", "Ramblas Half Peri-Peri Chicken", "半只", 58], ["蒜蓉辣椒煎印度洋大虾", "Mozambican Style Garlic Prawns", "1份", 86], ["葡式大蒜煎牛排配荷包蛋", "Classic Prego Steak & Egg", "1份", 68], ["冰镇莫桑比克2M或西贝贝啤酒", "Chilled 2M / Sibebe Beer", "1瓶", 16]]),
    rest("sz-r-ezu-9", "Mbabane Market Braai 首都老集市40元国民烤肉大排档", "Mbabane Central Market Grill", "姆巴巴纳·埃祖尔韦尼", ["breakfast", "lunch"], "烟火市集超平价本地烤肉玉米糊", 4.3, 460, -26.3265, 31.1445, "逛完姆巴巴纳多彩手工草编集市（Swazi Market）顺路体验最滚烫平价的本土食堂！不到35元吃上炭烤牛肉块、玉米糊Sishwala与烤甜玉米！", "满街热情笑脸与现切热带水果（5元一大袋甜菠萝！），体验原汁原味斯威士市井。", "Bustling central market braai—tender charcoal beef, warm sishwala, and sweet local pineapples for pennies.", [["集市炭火烤牛肉配玉米糊", "Market Charcoal Beef & Sishwala", "1份", 36], ["热炖红豆与传统玉米粒(Tinkhobe)", "Stewed Beans & Tinkhobe Corn", "1份", 20], ["本地香辣炒甘蓝嫩叶", "Spiced Market Greens", "1份", 14], ["现切马尔肯斯甜菠萝盘", "Fresh Malkerns Sweet Pineapple", "1份", 10]]),
    rest("sz-r-ezu-10", "Solani's Shisanyama 姆巴巴纳网红山坡炭火烤肉派对", "Solani's Shisanyama Mbabane", "姆巴巴纳·埃祖尔韦尼", ["lunch", "dinner"], "现代潮流斯威士炭火烧烤吧", 4.5, 1620, -26.3325, 31.1585, "斯威士兰最潮最火的现代化Shisanyama炭火烧烤广场！在肉铺自选新鲜带骨牛排、羊排与香肠当场明火烤香，配热玉米糊与辣蔬酱氛围燃爆！", "周末午后常有斯威士DJ暖场，治安井然有序、体验酷炫现代南部非洲社交文化！", "Eswatini's hottest modern shisanyama—pick fresh cuts at the butcher counter and enjoy smoky braai with great vibes.", [["现切炭烤带骨牧场羊排", "Fresh Butcher Charcoal Lamb Chops", "250g", 68], ["明火炭烤农夫牛肉肠配玉米糊", "Boerewors & Pap Platter", "1份", 48], ["南非特色香辣蔬菜杂烩酱", "Homemade Spicy Chakalaka", "1份", 18], ["冰镇西贝贝生啤", "Sibebe Draught 500ml", "1杯", 18]]),
    rest("sz-r-ezu-11", "Vicky's Bakery & Café 埃祖尔韦尼街角手工甜点早茶", "Yebo Art Gallery & Café Ezulwini", "姆巴巴纳·埃祖尔韦尼", ["breakfast", "lunch"], "当代艺廊庭院咖啡轻食", 4.7, 540, -26.4255, 31.1695, "紧邻斯威士兰第一当代艺术画廊Yebo Art Gallery！满墙充满张力的本土版画与油画配一杯现磨咖啡与牛油果鸡蛋吐司，文艺气息满格。", "看展免费，适合顺路淘精致明信片与原版丝网印刷画作。", "Inspiring local contemporary art gallery paired with fresh espresso, pastries, and light garden lunches.", [["牛油果水波蛋酸种吐司", "Gallery Avo & Poached Eggs", "1份", 52], ["烤南瓜羊奶酪菠菜沙拉", "Roast Butternut & Feta Salad", "1份", 48], ["现烤肉桂胡萝卜方糕", "Artisan Carrot Cake", "1块", 24], ["现磨卡布奇诺", "Fresh Cappuccino", "1杯", 18]]),

    // Malolotja, Ngwenya, Piggs Peak & Bulembu (7)
    rest("sz-r-mal-1", "Ngwenya Glass Village Café 回收玻璃工坊花园咖啡馆", "Ngwenya Glass Coffee Shop", "马洛洛贾·皮格斯皮克", ["breakfast", "lunch"], "闻名非洲手工回收玻璃村早午餐", 4.7, 1380, -26.2245, 31.0285, "过奥斯胡克口岸进境仅5分钟就是享誉全球的恩格温亚手工回收玻璃吹制工厂！看完工匠用废汽水瓶吹出栩栩如生的玻璃大象与犀牛，在绿树露台吃手工热派、酸种吐司与巧克力店甜点极美妙！", "同一院落还藏着精品巧克力工坊与手工木雕坊，出入境必停绝佳首末站！", "Must-stop craft village near Oshoek border—watch master glassblowers then enjoy pies, salads, and artisan chocolate.", [["恩格温亚手工鸡肉蘑菇酥皮派", "Homemade Chicken Mushroom Pie", "1份", 48], ["培根牛油果手工三明治", "Glass Village Bacon Avo Toastie", "1份", 46], ["隔壁工坊手工斯威士黑巧拼盘", "Artisan Eswatini Chocolate Taster", "1份", 28], ["现磨热拿铁咖啡", "Fresh Mountain Latte", "1杯", 18]]),
    rest("sz-r-mal-2", "Bulembu Country Lodge Dining 布伦布百年幽灵矿镇壁炉餐厅", "Bulembu Country Lodge Kitchen", "马洛洛贾·皮格斯皮克", ["breakfast", "lunch", "dinner"], "百年高山历史矿镇温暖家常菜", 4.6, 480, -25.9665, 31.1342, "掩映于高山松柏花海里的1930年代红瓦古镇餐厅！全部食材取自社区农场与有机蜂场，热腾腾高山炖牛肉、自烤全麦面包配布伦布纯天然野花蜂蜜让人瞬间融化！", "在这里花的每一分餐费都在资助小镇数百名孤儿成长与上学，温暖至极！", "Wholesome home cooking in a revitalised 1930s mountain mining town—don't miss their pure Bulembu forest honey.", [["布伦布社区农庄慢炖牛肉配土豆泥", "Bulembu Braised Beef & Mash", "1份", 68], ["现烤全麦面包配有机野花蜂蜜早餐", "Farmhouse Toast & Bulembu Honey", "1份", 44], ["热番茄罗勒浓汤配蒜蓉硬包", "Homemade Tomato Basil Soup", "1碗", 34], ["高山热红茶配柠檬蜂蜜", "Honey Lemon Rooibos Tea", "1杯", 14]]),
    rest("sz-r-mal-3", "Phophonyane Falls Forest Bistro 瀑布原始雨林树荫餐吧", "Phophonyane Falls Lodge Restaurant", "马洛洛贾·皮格斯皮克", ["breakfast", "lunch", "dinner"], "80米瀑布森林木屋精致简餐", 4.7, 520, -25.8545, 31.2685, "建在波波尼亚内瀑布原始密林溪畔的鸟语花香露台！走完80米瀑布步道回来坐着听激流鸟鸣，享一盘香草烤鳟鱼或现烤蔬菜奶酪吐司，灵气十足！", "哪怕作为日游访客也能预约午餐，人均不过70-85元享顶级热带雨林餐桌！", "Lush rainforest deck serenaded by cascading waterfalls—superb trout, soups, and fresh salads.", [["高地香草香煎虹鳟鱼配时蔬", "Herb Pan-seared Highland Trout", "1条", 78], ["炭烤卤米奶酪牛油果沙拉", "Grilled Halloumi & Avo Salad", "1份", 56], ["手工胡萝卜坚果蛋糕配咖啡", "Homemade Cake & Filter Coffee", "1套", 36], ["冰镇新鲜百香果饮", "Fresh Passionfruit Cooler", "1杯", 16]]),
    rest("sz-r-mal-4", "Maguga Dam View Terrace 马古加碧湖大坝观景餐厅", "Maguga Lodge Restaurant", "马洛洛贾·皮格斯皮克", ["breakfast", "lunch", "dinner"], "翡翠高山大坝水景烤肉简餐", 4.4, 590, -26.0785, 31.2585, "居高临下直望蔚蓝浩瀚的马古加高山大坝水库！穿行北部山道途经此地吃一份炭烤大坝罗非鱼或霹雳辣鸡堡，湖风拂面舒畅无比。", "价格实惠公道，顺道可打卡大坝旁著名的恩桑古瓦内古老桑族岩画！", "Sweeping panoramic views over shimmering Maguga Dam—tasty grilled bream and hearty burgers.", [["马古加湖现烤罗非鱼配薯条", "Grilled Maguga Dam Bream", "1份", 66], ["炭烤霹雳辣鸡肉堡", "Maguga Peri-Peri Chicken Burger", "1份", 56], ["现煎双蛋烤肠湖景早午餐", "Dam View Morning Breakfast", "1份", 50], ["冰镇西贝贝啤酒", "Sibebe Lager", "1瓶", 16]]),
    rest("sz-r-mal-5", "Hawane Stables Grill 哈瓦内湿地牧场烤肉小馆", "Hawane Resort Restaurant", "马洛洛贾·皮格斯皮克", ["breakfast", "lunch", "dinner"], "马洛洛贾门户暖炉农场料理", 4.5, 510, -26.2085, 31.0885, "紧靠马洛洛贾国家公园大门外的乡村大木梁餐馆！徒步完高山雾林或者飞完树冠滑索回来，一碗滚烫牛尾炖锅配热面包瞬间把高寒吹散！", "环境宽松舒适、适合团队家庭聚餐。", "Cosy timber-beam lodge right near Malolotja—rich oxtail stews and hot toasted sandwiches after zip-lining.", [["哈瓦内慢炖红酒牛尾配玉米糊", "Hawane Braised Oxtail & Pap", "1份", 76], ["现烤芝士培根烤吐司配薯条", "Toasted Bacon & Cheddar", "1份", 44], ["现煮热蘑菇奶油浓汤", "Wild Mushroom Cream Soup", "1碗", 34], ["温暖姜汁热饮", "Hot Ginger Lemon Honey", "1杯", 16]]),
    rest("sz-r-mal-6", "Malolotja Trailhead Picnic Pack 马洛洛贾云端悬崖徒步野餐", "Malolotja Camp Self-catered Picnic", "马洛洛贾·皮格斯皮克", ["breakfast", "lunch"], "国家公园高山木屋自炊与路餐", 4.6, 310, -26.1365, 31.1325, "马洛洛贾保护区内无商业餐厅，提前在姆巴巴纳超市备好南非风干肉、牛油果酸种包、山谷烤肠与木炭，在1600米云海木屋壁炉前自煎自烤无比浪漫！", "带份保温壶热红茶和鸡肉卷去89米马洛洛贾大瀑布观景崖野餐，美到失语！", "Stock up in Mbabane for scenic campfire braais at Malolotja cabins and cliffside waterfall picnics.", [["超市现切牧场羊排木屋自烤", "Highland Lamb Chops Cabin Braai", "300g", 66], ["打包牛油果烤鸡酸种三明治", "Trailhead Avo Chicken Sandwich", "1份", 42], ["斯威士风干牛肉干(Umncweba)能量包", "Local Beef Biltong (Umncweba)", "150g", 44], ["热咖啡保温壶与早间煎蛋", "Cabin Morning Eggs & Coffee", "1份", 28]]),
    rest("sz-r-mal-7", "Piggs Peak Market Grill 皮格斯皮克松林山镇烤肉摊", "Piggs Peak Local Grill & Bakery", "马洛洛贾·皮格斯皮克", ["breakfast", "lunch"], "北部松林小镇平价本土快餐", 4.3, 290, -25.9612, 31.2465, "北部松林山城皮格斯皮克热火朝天的本地集市烤肉铺！花38元吃份炭烤鸡腿玉米糊，顺路逛逛旁边的Peak Fine Craft手工艺精品村。", "快捷、实惠、极富北部山区纯朴生活味。", "Lively northern mountain town pitstop—charcoal chicken quarters and warm pap before exploring Bulembu.", [["炭烤香草大鸡腿配玉米糊", "Piggs Peak Charcoal Quarter Chicken", "1份", 38], ["现烤牛肉酥皮热派", "Hot Local Steak Pie", "1个", 22], ["油炸金黄甜面球(Magwinya)", "Warm Magwinya Fried Dough", "3个", 12], ["冰镇百香果汽水", "Chilled Passion Soda", "1罐", 12]]),

    // Hlane, Mkhaya, Shewula & Siteki (8)
    rest("sz-r-hla-1", "Hlane Ndlovu Waterhole Restaurant 赫拉内白犀牛水塘炭火露台", "Ndlovu Camp Restaurant Hlane Royal NP", "赫拉内·卢邦博", ["breakfast", "lunch", "dinner"], "十米平视白犀牛与大象水塘餐吧", 4.7, 1420, -26.2625, 31.8842, "全斯威士兰最梦幻的百元餐桌！坐在无遮挡大木露台边吃热腾腾草原炖牛肉配玉米糊与炭烤牛排，眼前十米开外的水塘正有三五头野生白犀牛带着幼崽悠闲喝水！", "晚上没有电灯全靠温馨煤油灯照明，氛围野性浪漫到爆表，主菜多仅55-84元极其公道！", "Unforgettable bush dining—eat hearty stews and steaks by lantern light while white rhinos drink metres away!", [["赫拉内荒野炭烤250克嫩臀排", "Hlane 250g Bush Rump Steak", "1份", 84], ["传统慢炖红酒牛肉配玉米糊", "Royal Park Beef Stew & Pap", "1份", 62], ["清晨观犀双蛋香肠热早餐", "Ndlovu Waterhole Full Breakfast", "1份", 54], ["冰镇斯威士西贝贝拉格", "Sibebe Lager 340ml", "1瓶", 16]]),
    rest("sz-r-hla-2", "Shewula Cliffside Community Kitchen 谢乌拉悬崖村落妈妈厨房", "Shewula Mountain Camp Kitchen", "赫拉内·卢邦博", ["breakfast", "lunch", "dinner"], "获奖社区传统斯威士农家菜", 4.8, 460, -26.1465, 32.0225, "建在卢邦博山崖边俯瞰千里草原的社区厨房！村里大妈用柴火大铁锅现炖极度鲜甜的农家走地鸡、花生菠菜与香软玉米糊，每一口都是家的温暖！", "提前预约晚饭约55-68元管饱，餐毕在星光崖边欣赏村落儿童传统鼓舞欢笑不断！", "Authentic home-cooked Swazi feasts prepared by local village women overlooking endless bushveld plains.", [["柴火铁锅慢炖斯威士走地土鸡", "Shewula Village Free-range Chicken", "1份", 58], ["农家现采花生碎炖绿叶菜与南瓜", "Farmhouse Peanut Greens & Pumpkin", "1份", 24], ["手工传统玉米糊配炖豆子", "Sishwala & Savoury Red Beans", "1份", 28], ["山村现煮甘草姜味热茶", "Village Ginger Herb Tea", "1杯", 12]]),
    rest("sz-r-hla-3", "Mabuda Coffee Farm Café 斯泰基百年咖啡农庄花园早午餐", "Mabuda Farm Coffee Shop Siteki", "赫拉内·卢邦博", ["breakfast", "lunch", "dinner"], "有机咖啡农庄手冲与手工烘焙", 4.8, 520, -26.4625, 31.9545, "卢邦博山巅的隐世吃货宝藏！品尝农庄自家种植采收并现烘的斯威士兰单一产区咖啡，配园里现摘超甜牛油果酸种吐司与焦糖香蕉松饼！", "环境清凉如世外庄园，走完酷热的东部草原上来喝一杯冰手冲简直救命！", "Hidden gem on a working organic coffee farm—fresh estate brews, orchard avocados, and homemade pastries.", [["马布达有机庄园单品手冲咖啡", "Mabuda Single-Estate Pour Over", "1杯", 22], ["庄园现摘牛油果水波蛋吐司", "Orchard Avo & Poached Eggs", "1份", 54], ["现烤焦糖香蕉核桃煎饼", "Farmhouse Banana Pecan Pancakes", "1份", 42], ["自制烤蔬菜牛肉农场炖锅", "Mabuda Farm Beef & Veg Stew", "1份", 66]]),
    rest("sz-r-hla-4", "Simunye Country Club Terrace 西蒙耶甘蔗绿洲俱乐部餐吧", "Simunye Country Club Restaurant", "赫拉内·卢邦博", ["breakfast", "lunch", "dinner"], "东部绿洲花园西式烤肉与披萨", 4.5, 680, -26.2085, 31.9225, "距赫拉内皇家国家公园大门仅15分钟车程的绿荫大草坪俱乐部！泳池清凉、柴火现烤披萨与大份霹雳辣烤鸡极其便宜美味，是东部草原午间避暑干饭神点！", "顺路在西蒙耶镇大超市与加油站补足冰块、饮水与炭烤肉类带回营地。", "Lush green country club minutes from Hlane—crisp pizzas, chilled drinks, and shady lawns to beat the lowveld heat.", [["西蒙耶柴火炭烤鸡肉蘑菇披萨", "Simunye Wood-fired Chicken Pizza", "1张", 68], ["香脆炸鱼排配柠檬薯条", "Club Crispy Hake & Chips", "1份", 62], ["炭烤香肠牛肉热三明治", "Boerewors & Steak Toasted", "1份", 46], ["冰镇百香果柠檬苏打", "Passionfruit Rock Shandy", "1杯", 18]]),
    rest("sz-r-hla-5", "Mkhaya Bush Stone Lunch 姆卡亚濒危黑犀牛保护区荒野大树午宴", "Mkhaya Game Reserve Bush Lunch", "赫拉内·卢邦博", ["lunch"], "大树河床荫下精致荒野烤肉", 4.9, 490, -26.6425, 31.7385, "参加姆卡亚保护区著名的黑犀牛追踪日游最令人陶醉的中场环节：在百年香肠树绿荫木桌下享厨师柴火铁锅慢炖鲜嫩烤肉、烤南瓜与冰爽果汁，耳畔鸟语花香！", "日游套票常直接包含丰盛荒野热午餐，体验奢华保护区同级礼遇！", "Dine beneath towering sausage trees on slow-cooked cast-iron stews right in the heart of black rhino country.", [["姆卡亚铸铁锅慢炖香草羊肉", "Mkhaya Cast-iron Herb Lamb Stew", "1份", 76], ["柴火烤蜜汁南瓜与玉米烤饼", "Fire-roasted Honey Butternut & Cornbread", "1份", 24], ["新鲜热带水果沙拉配酸奶", "Bush Fresh Fruit Salad", "1份", 20], ["冰镇斯威士柑橘饮", "Chilled Swazi Citrus Cooler", "1杯", 16]]),
    rest("sz-r-hla-6", "Siteki Town Grill 斯泰基山顶集市平价烤羊排摊", "Siteki Market Local Braai", "赫拉内·卢邦博", ["breakfast", "lunch"], "东部山城烟火平价烤肉", 4.3, 280, -26.4525, 31.9465, "卢邦博首府斯泰基集市边热火朝天的本地平价烤肉屋，不到40元吃上现烤带骨牛肉排配热玉米糊与清脆沙拉。", "从赫拉内驶向姆卡亚或马布达农场途中顺路快速补碳水极方便。", "Authentic Siteki hillside grill—smoky charcoal beef ribs and hot sishwala for local prices.", [["斯泰基炭火烤牛排配玉米糊", "Siteki Charcoal Beef & Sishwala", "1份", 42], ["明火烤四分之一辣鸡", "Quarter Peri-Peri Chicken", "1份", 34], ["现炒时令绿叶蔬菜", "Sauteed Local Greens", "1份", 14], ["冰镇姜汁汽水", "Stoney Ginger Beer", "1罐", 12]]),
    rest("sz-r-hla-7", "Mlawula Siphiso Camp Braai 姆劳拉河谷自炊炭烤野餐", "Siphiso Camp Bush Braai Mlawula", "赫拉内·卢邦博", ["breakfast", "lunch", "dinner"], "原始峡谷大树荫营地炭烤", 4.6, 260, -26.1985, 32.0085, "提前在西蒙耶鲜肉超市买好斯威士牧场现切牛排、香肠与新鲜玉米，在姆劳拉清静河谷树荫下生起木炭火自烤，一边看彩鸟戏水一边大口吃肉！", "零商业喧嚣、花五六十元吃出顶级荒野烧烤大餐的纯粹快乐。", "Self-catered campfire braai under giant Mlawula trees using fresh local steaks bought in Simunye.", [["西蒙耶鲜切草饲牛排营地炭烤", "Simunye Butcher T-Bone Pack", "300g", 66], ["斯威士农夫炭烤牛肉肠", "Swazi Boerewors Coil", "250g", 36], ["锡纸炭火烤红薯甜玉米", "Campfire Sweet Potato & Corn", "1份", 18], ["营地清晨手冲与煎蛋吐司", "Bush Morning Toast & Coffee", "1份", 26]]),
    rest("sz-r-hla-8", "Big Bend Riverside Bistro 乌苏图大河湾绿洲简餐", "Nisela / Big Bend River Terrace", "赫拉内·卢邦博", ["breakfast", "lunch"], "南低地大河湾补给烤肉简餐", 4.4, 340, -26.8285, 31.9325, "探访南部大河湾与姆卡亚保护区沿线清凉宜人的绿荫餐吧，供应现煎牛肉汉堡、炸鱼薯条与新鲜现打热带果汁。", "结束东部低地环线沿MR8平稳西返埃祖尔韦尼时极佳的歇脚站。", "Breezy southern lowveld stop offering crisp fish and chips, burgers, and cold drinks by the Usutu valley.", [["乌苏图河湾双层牛肉芝士堡", "Riverside Beef Burger & Chips", "1份", 58], ["香酥炸海鱼排配柠檬", "Crispy Hake & Fries", "1份", 62], ["培根鸡蛋热烤吐司", "Bacon & Egg Toasted", "1份", 38], ["新鲜芒果冰沙", "Fresh Mango Smoothie", "1杯", 20]]),
  ]),
  days: [
    // Day 1
    day(
      "武汉飞抵约堡提SUV、自驾4小时跨奥斯胡克口岸进斯威士兰：恩格温亚回收玻璃坊初见天堂山谷",
      "姆巴巴纳·埃祖尔韦尼",
      "sz-ezulwini-mbabane",
      385,
      40,
      "经深圳/香港或中东落地约翰内斯堡（JNB），提妥附带《斯威士兰跨国许可函》的紧凑型SUV，沿平坦高速轻松自驾4小时经奥斯胡克口岸（出示提前办妥的斯威士兰贴纸签！）丝滑入境，顺访传奇恩格温亚回收玻璃工坊直入“天堂山谷”埃祖尔韦尼！",
      "再次提醒：中国护照务必事先经驻南非比勒陀利亚或第三国斯威士兰使领馆办妥贴纸签，并持南非多次签。首日跨过山口进入翠绿群山环抱的埃祖尔韦尼仅360公里轻松柏油路，完全零压力。",
      "连住埃祖尔韦尼莉迪亚青旅（Lidwala）或米利瓦内传奇蜂巢茅屋村。",
      [
        blk("08:00-09:15", "transit", "约堡机场提紧凑SUV核验《斯威士兰跨国函》与取兰特现金出发", "JNB Airport SUV Pickup with Eswatini Cross-Border Permit", -26.1367, 28.2411, 265, "紧凑SUV日租含全险约265元/车(双人分摊)", "凭中国驾照原件+英文认证翻译件提车，核对加盖公章的Eswatini Cross-Border Letter原件，ATM取R2,000南非兰特（斯威士兰1:1通用！）。", "驶上宽敞笔直的N17高速一路向东奔向绿色山国！", tg("约堡提车自驾跨国", "约堡机场 JNB → N17公路 → 奥斯胡克口岸(Oshoek) → 姆巴巴纳/埃祖尔韦尼(360km)", "提前1周通知租车行开具Eswatini跨国许可，过奥斯胡克口岸缴E100(约39元)车辆路费", "09:15出城约13:15抵达奥斯胡克口岸(07:00-22:00开放)", "R680/天(含全险)+一次性跨国费R900", 265, "JNB航站楼对面Car Rental Building统一提车直连高速", "约堡入斯威士兰全程高等级柏油大道，新手也能轻松自驾。", "核实护照内同时具备有效斯威士兰贴纸签与南非多次入境签！")),
        blk("09:30-13:45", "drive", "穿行姆普马兰加起伏牧场经奥斯胡克口岸顺利过境斯威士兰", "Drive JNB via Oshoek Border to Ngwenya (360km)", -26.2118, 30.9895, 120, "油费及过路费120元+斯国路费40元", "窗外渐次升起翠绿连绵的斯威士高地山峦，在奥斯胡克（Oshoek / Ngwenya）口岸快捷盖南非出境章与斯威士兰入境章并缴约40元车辆路费！", "刚过口岸仅5分钟就是全非洲最迷人的环保工艺地标——恩格温亚玻璃村！"),
        blk("14:00-15:15", "meal", "Ngwenya Glass回收玻璃工坊观吹制表演与花园热派午茶", "Ngwenya Glass Village & Café", -26.2245, 31.0285, 66, "鸡肉蘑菇热派+手冲拿铁约66元", "登上玻璃工坊二层观景廊亲看斯威士艺匠将100%回收旧汽水瓶熔成火红玻璃液，灵巧吹制出晶莹剔透的大象、犀牛与高脚杯！顺便在树荫咖啡馆享热派简餐。", "顺逛同院落手工黑巧坊，买几块伴手礼路上解馋！"),
        blk("15:30-16:30", "walk", "驶入埃祖尔韦尼天堂山谷：The Gables商圈办MTN卡与超市补给", "The Gables Mall Ezulwini (MTN & Pick n Pay)", -26.4152, 31.1712, 0, "SIM已单列，逛商场免费", "沿着现代化四车道MR3高速仅25分钟直降温暖葱翠的“天堂山谷”埃祖尔韦尼！在The Gables办55元15GB MTN实名流量卡并买齐饮水水果。", "停车场安全有序，购物环境媲美开普敦。"),
        blk("16:45-17:45", "checkin", "莉迪亚传奇花园旅舍入住与仰望执行官岩落日峭壁", "Lidwala Lodge Ezulwini Check-in", -26.4185, 31.1715, 0, "住宿已计入酒店预算", "安顿好干净舒爽的山谷房，走出院子仰望正前方被夕阳染成古铜色的标志性花岗岩巨峰执行官岩（Execution Rock）！", "向友善的前台请教明早米利瓦内保护区骑行与传统蜂巢屋攻略。"),
        blk("18:30-20:15", "meal", "Calabash四十年传奇老馆脆皮炸猪排与西贝贝生啤首宴", "Calabash Restaurant Ezulwini", -26.4165, 31.1705, 86, "香脆炸猪排+西贝贝生啤约86元", "从旅舍步行几分钟即抵天堂山谷四十年口碑老店，大口吃肉喝冰爽西贝贝国民拉格扫去长途飞行倦意！", "早睡倒时差，明早搬进神奇的无猛兽草原米利瓦内骑车追斑马！"),
        blk("20:30-21:15", "free", "备妥骑行防晒装与离线地图检查", "Mlilwane Cycling Prep", -26.4185, 31.1715, 0, "免费", "准备舒适运动鞋与双筒望远镜，明天零压力自由探索草原生命剧场！", "安心甜睡。"),
      ]
    ),
    // Day 2
    day(
      "零猛兽自由草原狂欢：米利瓦内保护区山地车追斑马角马、睡传统蜂巢茅屋与河马潭日落",
      "姆巴巴纳·埃祖尔韦尼",
      "sz-ezulwini-mbabane",
      35,
      115,
      "斯威士兰最具童话色彩的一天！驱车10分钟驶入先驱保护区米利瓦内（Mlilwane Wildlife Sanctuary）——这里没有狮豹等陆地猛兽，你可以自由骑着山地车或赤脚徒步穿过辽阔草原，与成群斑马、角马、疣猪与优雅尼亚拉羚羊仅隔五米并肩而行！",
      "晚上直接住进保护区里纯手工茅草编成的传统斯威士“蜂巢圆屋（Beehive Village）”，围着大篝火欣赏斯威士传统青年战舞，体验最纯正的非洲野趣！",
      "夜宿米利瓦内野生动物保护区传统蜂巢茅草圆屋村（Beehive Village）。",
      [
        blk("07:45-08:30", "meal", "The Gables早午餐咖啡醒神并驱车10分钟入米利瓦内草原", "Mugg & Bean Ezulwini to Mlilwane", -26.4152, 31.1712, 58, "农夫早午餐+无限咖啡约58元", "喝饱热咖啡，沿绿荫田园道仅10分钟抵达斯威士兰历史最悠久的野生动物保护区大门！", "大门口缴外籍保育费（约E110即45元）轻松驾车驶入主营地（Rest Camp）。"),
        blk("08:45-09:45", "checkin", "米利瓦内传奇蜂巢圆屋村登记放行李与租借草原山地车", "Mlilwane Beehive Village & Mountain Bike Rental", -26.4892, 31.1865, 115, "保护区门票45元+半日山地车租借约70元", "刚停好车，一窝翘着小尾巴的野疣猪和几只优雅黑斑羚就晃晃悠悠走过你脚边！在接待处租好山地车戴上头盔准备开启独步非洲的自由骑行追兽！", "蜂巢圆屋以古老编草绳工艺穹顶搭建，内配现代洁净床品与暖灯，奇特又舒适！"),
        blk("09:45-12:45", "attraction", "米利瓦内无猛兽大草原自由山地车骑行：与斑马、角马、鸵鸟擦肩而过！", "Mlilwane Wildlife Sanctuary Mountain Bike Safari", -26.4715, 31.1780, 0, "含于车租与门票", "沿着起伏缓坡与碧绿草甸骑行12公里河马与岩崖环线：不必关在铁皮车里，迎着草原清风随时停下与五米外低头啃草的成群斑马、蓝角马、白尾羚羊与巨型鸵鸟自拍！", "注意避开岸边河马与鳄鱼出没的深潭岸线，保持十米以上礼貌距离。"),
        blk("13:00-14:15", "meal", "Hippo Haunt河马潭露天木台牛肉汉堡与河马共餐", "Hippo Haunt Restaurant Mlilwane", -26.4892, 31.1865, 76, "河马潭牛肉堡+西贝贝啤酒约76元", "骑得大汗淋漓回到水岸大露台大嚼多汁汉堡，看脚下潭水里肥硕河马打哈欠、巨鳄晒背与织布鸟掠水！", "午后短暂在泳池或蜂巢屋凉荫午休一小时。"),
        blk("15:15-17:30", "attraction", "攀登执行官岩（Execution Rock）峭壁步径俯瞰整个天堂山谷日落全景", "Execution Rock (Nyonyane Peak) Guided/Self Hike", -26.4625, 31.1812, 35, "油费摊销及饮水约35元，步道免费", "沿着保护区标记清晰的花岗岩山径往返轻徒步2小时登顶标志性执行官岩（传说古时惩罚重犯之崖），360度纵览整个米利瓦内草原、洛班巴王宫山谷与漫天绯红晚霞！", "山顶微风吹拂，拍出全斯威士兰最具震撼力的山谷全景！"),
        blk("18:15-19:15", "walk", "米利瓦内营地篝火传统斯威士战舞与围炉热饮", "Mlilwane Campfire Swazi Traditional Dance", -26.4892, 31.1865, 0, "住客免费观赏(可礼貌小费支持舞者)", "夜幕降临大篝火熊熊燃起，身穿传统兽皮与彩羽的斯威士舞者高举木盾跳起雄浑有力的高踢腿Sibhaca战舞，节奏燃爆草原之夜！", "在星空下近距离感受王国古老骄傲的民族生命力。"),
        blk("19:30-21:00", "meal", "河马潭传统慢炖牛肉玉米糊Sishwala星空晚宴", "Hippo Haunt Evening Supper", -26.4892, 31.1865, 72, "传统炖牛肉玉米糊+饮品约72元", "钻进冬暖夏凉的传统茅草蜂巢穹顶屋，伴着远方河马低哼与清脆蛙鸣安然入梦！", "明早驱车出谷奔赴斯威士兰最著名的文化瀑布、蜡烛工坊与非洲传奇艺术剧场！"),
      ]
    ),
    // Day 3
    day(
      "马尔肯斯艺术与王室民俗日：马坦加飞瀑歌舞、手工蜡烛工厂与“火焰之屋”艺术奇境",
      "姆巴巴纳·埃祖尔韦尼",
      "sz-ezulwini-mbabane",
      45,
      85,
      "全天沉浸于斯威士兰惊艳南部非洲的艺术手作与王室人文！上午观摩原汁原味的马坦加文化村歌舞与翡翠飞瀑、探访王室圣地洛班巴国家博物馆，下午玩转誉满非洲的马尔肯斯艺术长廊：Swazi Candles蜡烛工坊、Gone Rural编艺与奇幻“火焰之屋（House on Fire）”！",
      "这一天车程总计不到55公里，步调轻松惬意，能让你彻底理解斯威士兰为何被南非艺术家赞为“南部非洲的巴厘岛乌布”！",
      "换回埃祖尔韦尼莉迪亚花园旅舍或马坦加峭壁旅社。",
      [
        blk("07:45-08:30", "meal", "米利瓦内河马潭晨雾早饭告别斑马邻居", "Mlilwane Morning Breakfast", -26.4892, 31.1865, 52, "早饭热咖啡约52元", "退房告别蜂巢圆屋村，驱车仅15分钟抵达风景旖旎的马坦加自然保护区大门。", "上午11:15准点上演全斯威士兰水准最高的传统Sibhaca战舞与高歌表演！"),
        blk("09:00-12:15", "attraction", "马坦加活态文化村（Mantenga）传统蜂巢建筑群、高踢腿战舞与马坦加大瀑布", "Mantenga Cultural Village, Traditional Dance & Waterfall", -26.4495, 31.1585, 65, "自然保护区+文化村+歌舞联票约E165(约65元)", "在双语向导带领下步入完整复原的19世纪斯威士大家族蜂巢庭院了解婚姻礼仪，11:15在露天广场欣赏气势磅礴的鼓乐歌舞，随后漫步翠绿密林近观清冽奔腾的马坦加大瀑布！", "记得给大瀑布水潭拍张慢门丝绸流水大片。"),
        blk("12:30-13:45", "meal", "Mantenga Lodge峭壁露台双层牛肉堡或霹雳辣半鸡午宴", "Mantenga Lodge View Deck", -26.4415, 31.1645, 78, "霹雳辣半鸡+冰苹果酒约78元", "坐在正对执行官岩峭壁的大露台吹风干饭，随后驱车10分钟探访斯威士兰王室精神圣地洛班巴（Lobamba）。", "注意洛班巴王宫门前严禁拍照，仅可参观国家博物馆与纪念公园！"),
        blk("14:00-15:15", "attraction", "洛班巴斯威士兰国家博物馆（Umsamo）与索布扎二世国王纪念园", "Eswatini National Museum & King Sobhuza II Memorial", -26.4485, 31.2055, 20, "联票约E50(约20元)", "一小时立体读懂斯威士王国数百年建国史、传统王室服制、早期石器与独立先驱索布扎二世传奇人生，展馆整洁人少。", "随即驱车15分钟南入翠绿菠萝山谷——马尔肯斯艺术走廊！"),
        blk("15:30-18:00", "attraction", "马尔肯斯三大艺术传奇：Swazi Candles彩绘动物蜡烛坊 + Gone Rural草编 + 火焰之屋奇幻剧场", "Swazi Candles, Gone Rural & House on Fire (Malkerns)", -26.5225, 31.1985, 45, "油费45元，各大工坊参观免费(手信自选)", "亲看匠人把热彩蜡徒手捏成斑马、变色龙与犀牛艺术蜡烛（全手工不褪色！）；再闯入宛如高迪混搭非洲魔幻城堡的传奇艺术剧场House on Fire，每一堵彩砖墙都是摄影大片！", "顺道在Sambane花园喝杯现磨澳白配手工柠檬蛋糕歇歇脚！"),
        blk("18:30-20:30", "meal", "Malandelas艺术花园传奇餐厅椰奶炖羊排与西贝贝拉格晚宴", "Malandelas Restaurant Malkerns", -26.5225, 31.1985, 88, "马尔肯斯椰奶羊排咖喱+西贝贝啤酒约88元", "在绿意艺术氛围满格的花园里大啖全斯威士兰口碑第一的椰奶羊排咖喱！", "餐毕驱车15分钟返回埃祖尔韦尼或姆巴巴纳住处早歇，明早迎战震撼全球的西贝贝第二大独石攀登！"),
        blk("20:45-21:30", "free", "备妥防滑抓地徒步鞋与两升饮水迎战西贝贝花岗岩巨石", "Sibebe Rock Hike Prep", -26.4185, 31.1715, 0, "免费", "确认明早天朗气清无雨（西贝贝光洁花岗岩遇雨湿滑切勿冒险攀登！），早睡养精蓄锐。", "设定07:00早起闹钟。"),
      ]
    ),
    // Day 4
    day(
      "征服全球第二大单体巨石：攀登30亿年西贝贝花岗岩巨峰 + 姆巴巴纳传统国菜与潮流炭烤夜",
      "姆巴巴纳·埃祖尔韦尼",
      "sz-ezulwini-mbabane",
      45,
      95,
      "硬核又极度爽快的地质挑战日！仅距首都姆巴巴纳15公里，拔地而起一座诞生于30亿年前、规模仅次于澳洲乌鲁鲁的全球第二大单体暴露花岗岩——西贝贝巨石（Sibebe Rock）！随社区向导一步步踏上无垠灰白巨岩穹顶，360度俯瞰整个松林王国！",
      "西贝贝巨石高出松谷350米、延伸3公里，登顶往返约3.5-4小时（请社区认证向导既安全防迷路又直惠松谷村落）；下午回姆巴巴纳品尝全王国第一传统国菜eDladleni与潮流山坡炭烤广场！",
      "夜宿姆巴巴纳山谷花园精品客栈或续住埃祖尔韦尼。",
      [
        blk("07:15-08:00", "meal", "Yebo艺廊咖啡馆牛油果水波蛋早餐补足攀岩热量", "Yebo Café Ezulwini", -26.4255, 31.1695, 64, "牛油果鸡蛋吐司+卡布奇诺约64元", "吃饱优质蛋白与碳水，驱车30分钟经姆巴巴纳驶入松谷（Pine Valley）西贝贝社区徒步起点！", "每人带足2升水、防晒帽、防滑运动鞋与轻便防风外套。"),
        blk("08:45-12:45", "attraction", "攀登30亿年全球第二大单体花岗岩：西贝贝巨石（Sibebe Rock）360度云端穹顶", "Sibebe Rock Guided Summit Hike (World's 2nd Largest Monolith)", -26.2565, 31.1865, 95, "社区保护费+认证本地向导合计约E240(约95元)", "沿着古老的天然岩隙、清澈岩潭与宽阔倾斜花岗岩巨背一路攀升！越往上视野越惊世骇俗——连绵起伏的松谷、古老洞穴遗迹与无边斯威士群峰在脚下铺展百里，登顶瞬间的豪迈感绝对值回机票！", "山顶平滑穹顶极适合拍酷炫航拍视角大片，下山稳步缓行护好膝盖。"),
        blk("13:15-14:30", "meal", "eDladleni姆巴巴纳口碑第一斯威士传统慢炖山羊与南瓜糊庆功午宴", "eDladleni Restaurant Mbabane", -26.3145, 31.1415, 82, "斯威士慢炖山羊+硬玉米糊+南瓜泥+本地姜饮约82元", "爬完世界第二大巨石饥肠辘辘，直奔首都第一正宗斯威士国菜馆！软烂浓香的传统炖山羊配绵甜南瓜玉米泥Sidvudvu直击味蕾天花板！", "顺道回客栈冲凉换上干净轻装休整片刻。"),
        blk("15:00-16:45", "walk", "姆巴巴纳传统手工市集（Swazi Market）淘草编篮、皂石雕与彩色蜡染布", "Mbabane Swazi Craft Market & Downtown", -26.3265, 31.1445, 45, "今日油费摊销约45元，市集免费逛", "钻进色彩缤纷、热情洋溢的姆巴巴纳老手工大市集：欣赏斯威士妇女巧手编织的Siswati剑麻果盘、传统彩珠饰品与鲜亮Lihiya国服花布！", "白昼逛市集安全欢快，价格比景区艺廊更实惠且乐于微笑谈价。"),
        blk("17:00-18:15", "walk", "姆巴巴纳高坡观景道俯瞰落日群峰与超市采买明日进山粮草", "Mbabane Mountain View & Supermarket Prep", -26.3285, 31.1485, 0, "免费", "顺手在姆巴巴纳超市备好明天住马洛洛贾高山木屋的两日鲜肉、鸡蛋、吐司与饮水，省心又省钱！", "傍晚准备打卡斯威士兰年轻潮人最爱的山坡炭烤广场！"),
        blk("18:30-20:30", "meal", "Solani's Shisanyama姆巴巴纳潮流山坡炭火羊排派对晚宴", "Solani's Shisanyama Mbabane", -26.3325, 31.1585, 86, "现切炭烤羊排+农夫香肠+辣蔬+生啤约86元", "像本地潮人一样在肉铺挑好新鲜带骨羊排交给大厨明火炭烤，伴着欢快非洲律动大口吃肉喝西贝贝生啤，庆祝征服西贝贝巨石！", "早睡休息，明晨向西北爬升迈入1800米云雾秘境马洛洛贾高山保护区！"),
        blk("20:45-21:30", "free", "整理防风抓绒衣与冲锋衣备战明日高山云雾林", "Malolotja Highveld Prep", -26.3285, 31.1485, 0, "免费", "西部高地海拔高且晨雾清凉，备妥保暖外套与登山杖！", "舒睡缓解今日攀岩肌酸。"),
      ]
    ),
    // Day 5
    day(
      "探秘四万年前人类最古老矿山：恩格温亚红赭矿遗址、马洛洛贾高山雾林与高空树冠飞索",
      "马洛洛贾·皮格斯皮克",
      "sz-malolotja-piggspark",
      55,
      320,
      "向西北爬升仅35分钟便告别山谷迈入海拔1600米以上的翠绿云端秘境——马洛洛贾自然保护区（Malolotja Nature Reserve）！上午探访震撼人类考古史的4.3万年前恩格温亚红赭石古矿（地球已知人类最古老矿山！），下午在险峻云雾大峡谷上空体验惊险刺激的树冠悬索滑索（Canopy Tour）！",
      "马洛洛贾保护区囊括了斯威士兰最原始的高山草甸、珍稀苏铁古林与纵横瀑布深谷，住进公园内暖融融的原木壁炉山屋，推窗即见云涛翻滚与罕见蓝鹤漫步！",
      "连住马洛洛贾国家公园高山木屋（或门外哈瓦内湿地圆屋）。",
      [
        blk("08:00-08:45", "meal", "姆巴巴纳清晨热咖啡退房沿MR3西北爬升赴马洛洛贾", "Mbabane to Malolotja Departure", -26.3285, 31.1485, 42, "早饭咖啡约42元", "35分钟平坦高山柏油路直抵马洛洛贾国家公园大门，空气骤然清冽香甜、满山绿草如绒！", "大门口缴外籍门票（约E80即32元）领取详细地形徒步图。"),
        blk("09:15-11:00", "attraction", "狮子洞（Lion Cavern）4.3万年前地球已知最古老人类采矿遗址——恩格温亚红赭石古矿", "Ngwenya Lion Cavern (World's Oldest Mine, 43,000 BP)", -26.2015, 31.0285, 45, "保护区门票32元+古矿向导小费约13元", "立于海拔1800米巨型赤红露天铁矿崖壁与幽深石洞前屏息凝神：早在四万三千年前的旧石器时代，远古智人便在此开采闪耀金属光泽的红赭石（Speculite）用于原始岩画与身体仪式！", "一脚踩在人类文明四万年的矿业原点上，历史纵深感拉满！"),
        blk("11:15-12:15", "checkin", "马洛洛贾国家公园高山木屋安顿与观云野餐简餐", "Malolotja Mountain Cabin Check-in", -26.1365, 31.1325, 46, "自备牛油果鸡肉三明治+热茶约46元", "入住掩映在云雾草甸边的壁炉木屋，在木露台晒太阳吃三明治，远远可见成群斑马与黑角马在翠绿山坡悠然食草。", "13:00准点抵达公园内Siphofaneni大峡谷树冠滑索大本营穿戴安全背带！"),
        blk("13:15-16:00", "attraction", "马洛洛贾云雾大峡谷高空树冠飞跃滑索（Canopy Tour）：10条钢索凌空飞越原始绝壁森林！", "Malolotja Canopy Tour Zip-lining & Suspension Bridge", -26.1125, 31.1165, 275, "专业全套装备10段高空滑索约E700(约275元)", "在专业双安全员护航下沿着10条架设于百米深绝壁峡谷上空的钢索与50米空中吊桥呼啸滑翔！脚下是古树参天的原始云雾深谷与奔涌激流，刺激又安全，新手也能秒变空中飞人！", "向导沿途还会科普悬崖峭壁上罕见的亿年古植物苏铁与高山鹰巢！"),
        blk("16:15-17:45", "walk", "马洛洛贾高地湿地观鸟道漫步寻濒危蓝鹤与夕阳云海", "Malolotja Highveld Sunset Rim Walk", -26.1345, 31.1295, 55, "今日油费摊销约55元", "滑索落地肾上腺素满满，趁斜阳漫步木屋周边高地泥炭湿地，偶遇南非国鸟优雅的蓝鹤（Blue Crane）与满坡火炬野花！", "入夜高地凉风阵阵，生起木屋壁炉和屋外炭火炉！"),
        blk("18:30-20:30", "meal", "马洛洛贾高山木屋壁炉自烤牧场羊排大餐（或驱车10分赴哈瓦内吃红酒牛尾）", "Malolotja Cabin Braai / Hawane Dinner", -26.1365, 31.1325, 76, "自烤羊排+烤土豆蔬菜/哈瓦内牛尾约76元", "在海拔千六百米的高山凉夜里围着暖炉大口啃滋滋冒油的烤羊排，窗外繁星低垂、静谧得只听得见山风拂草！", "明早深入马洛洛贾最壮丽的89米大瀑布深谷轻徒步！"),
        blk("20:45-21:30", "free", "高山冷冽暗夜观星与准备明日瀑布轻徒步水囊", "Malolotja Night Sky", -26.1365, 31.1325, 0, "免费", "记住带足1.5L水与防晒帽应对明日爽朗的高山瀑布步径！", "温暖安眠。"),
      ]
    ),
    // Day 6
    day(
      "高山瀑布秘境与时光凝固矿镇：徒步89米马洛洛贾大瀑布 + 探秘百年红瓦古镇布伦布",
      "马洛洛贾·皮格斯皮克",
      "sz-malolotja-piggspark",
      65,
      40,
      "上午沿着鲜花点缀的高山溪谷轻徒步打卡斯威士兰落差第一瀑——89米马洛洛贾大瀑布（Malolotja Falls），午后沿着惊艳如阿尔卑斯般的翠绿山脊土石景观道穿越松林直抵斯威士兰最温柔神秘的百年红瓦“幽灵古镇”——布伦布（Bulembu）！",
      "布伦布曾是世界五大石棉矿城之一，1990年代矿场关闭后一度荒废成鬼城，2006年由慈善社区接手重建成生机勃勃的生态蜜蜂小镇与孤儿家园，斑驳的1930年代维多利亚红瓦教堂、矿业博物馆与满山松涛令人深深动容！",
      "夜宿布伦布百年矿山古镇花园老宅（Bulembu Country Lodge）。",
      [
        blk("07:30-08:15", "meal", "木屋晨雾煎蛋吐司与热手冲咖啡元气开局", "Malolotja Cabin Morning Breakfast", -26.1365, 31.1325, 38, "自炊早饭约38元", "推开门迎着清冽如玉的高山朝雾吃早饭，收拾妥行李装车后驱车至瀑布步径停车场开启爽朗晨徒步！", "保护区步道标识极清晰，无须高价请向导即可安全慢游。"),
        blk("08:30-11:30", "attraction", "马洛洛贾大瀑布（Malolotja Falls, 89m）高山草甸深谷环线徒步", "Malolotja Falls Scenic Mountain Trail", -26.1045, 31.1245, 0, "含于保护区门票", "穿行漫山野花与古老岩石山径约6公里往返，清澈高山溪流骤然飞跌89米落入深邃碧绿峡谷，轰鸣水雾与远方层叠青峰构筑斯威士兰最美高山名片！", "中途常见红褐斑马与高山苇羚在草坡静静打量徒步客，纯净无垢！"),
        blk("11:45-13:00", "meal", "哈瓦内湿地餐馆热蘑菇浓汤与芝士烤吐司午饭休整", "Hawane Stables Grill", -26.2085, 31.0885, 68, "热蘑菇浓汤+芝士烤吐司+姜饮约68元", "出公园大门吃顿热腾腾鲜汤简餐，随后一路北行穿过松涛如海的北部山区奔赴传奇百年矿镇布伦布！", "由皮格斯皮克西拐通往布伦布的19公里盘山土石路如绿色森林隧道般仙气飘飘！"),
        blk("13:15-15:00", "drive", "穿越北部苍翠松林盘山大道抵海拔1250米百年矿镇布伦布（Bulembu）", "Drive Malolotja via Piggs Peak to Bulembu (75km)", -25.9665, 31.1342, 65, "盘山油费约65元", "沿着满山参天巨松、溪流与层峦叠嶂的高地公路盘旋抵达被群峰深锁的红瓦秘密花园古镇——布伦布！", "立刻入住1930年代殖民风格花园老宅并开启时光倒流漫步！"),
        blk("15:15-17:45", "attraction", "布伦布矿镇历史博物馆、百年废弃缆车站奇观与纯天然有机蜂蜜坊", "Bulembu Museum, Historic Cableway & Honey Factory", -25.9675, 31.1355, 40, "博物馆及历史导览捐赠约40元", "惊叹于当年长达20公里、翻越高山直接将矿石凌空运往南非巴伯顿的世界最长空中运矿索道遗迹！探访极具温度的社区蜂蜜工厂、手工面包坊与红砖百年老礼堂，品尝一口满嘴花香的布伦布森林纯蜂蜜！", "顺手买一小罐布伦布有机森林原蜜带回武汉，既好吃又100%资助当地孤儿社区！"),
        blk("18:30-20:15", "meal", "Bulembu百年老宅壁炉农庄慢炖牛肉与纯蜜全麦面包晚宴", "Bulembu Country Lodge Dining", -25.9665, 31.1342, 78, "社区慢炖牛肉+蜂蜜烤面包+热红茶约78元", "坐在百年暖木餐厅里听管理人员娓娓道来这座“从废弃矿城到爱之山谷”的重生奇迹，温情暖彻心扉！", "明晨东出皮格斯皮克打卡80米波波尼亚内瀑布与千年桑族岩画，迎来核心7日圆满收官！"),
        blk("20:30-21:15", "free", "古镇清凉松涛星空散步与休整", "Bulembu Pine Forest Night", -25.9665, 31.1342, 0, "免费", "四野寂静如欧洲瑞士山村，零蚊扰、睡感极佳。", "早睡养神。"),
      ]
    ),
    // Day 7
    day(
      "北部瀑布密林与岩画传奇：波波尼亚内80米雨林瀑布、恩桑古瓦内千年岩画与马古加翡翠大坝",
      "马洛洛贾·皮格斯皮克",
      "sz-malolotja-piggspark",
      55,
      65,
      "核心7日自然与古迹完美压轴！上午驱车穿行北部松林直奔隐秘如仙境的波波尼亚内原始瀑布森林（Phophonyane Falls），下午顺访全斯威士兰最精美的四千年恩桑古瓦内桑族红岩画与碧蓝如镜的马古加高山大坝！",
      "北部霍霍区（Hhohho）是斯威士兰最苍翠多水、鲜少大团光顾的宝藏带：一天之内仅开70公里轻松柏油山路，便把80米层叠雨林飞瀑、史前岩画与高峡平湖尽收囊中，明晨即可直接一路东下奔赴野性低地大草原追白犀牛与雄狮！",
      "夜宿马古加翡翠大坝观景客栈（Maguga Lodge标准翼）。",
      [
        blk("08:00-08:45", "meal", "布伦布全麦面包配有机野花蜂蜜早餐与退房东行", "Bulembu Honey Breakfast Departure", -25.9665, 31.1342, 48, "蜂蜜全麦早餐+咖啡约48元", "沐浴晨光告别爱之古镇布伦布，沿苍翠松林道返回皮格斯皮克向北仅12公里直抵波波尼亚内生态瀑布自然保护区！", "穿防滑徒步鞋、带广角与微距镜头赏雨林兰花奇蝶。"),
        blk("09:30-12:15", "attraction", "波波尼亚内（Phophonyane）80米多级原始雨林瀑布群与悬空木吊桥秘境徒步", "Phophonyane Falls Rainforest & Suspension Bridge Trail", -25.8545, 31.2685, 45, "保护区日游门票约E115(约45元)", "漫步在百年古树盘根错节、藤蔓垂挂的神秘热带山地雨林木栈道上！80米高奔腾清流顺着光滑片麻岩巨阶层层跌落成雪白水帘，踩过晃悠吊桥仿佛置身哥斯达黎加云林！", "常能偶遇色彩极绚丽的红胸蕉鹃（Purple-crested Turaco）掠过林梢！"),
        blk("12:30-13:45", "meal", "Phophonyane瀑布林荫露台香煎高地虹鳟鱼午宴", "Phophonyane Falls Forest Bistro", -25.8545, 31.2685, 86, "香煎高地虹鳟+百香果冰饮约86元", "听着近在咫尺的瀑布轰鸣在鲜花环绕的露台品尝鲜嫩香草虹鳟，彻底沉醉于北部密林仙境！", "饭后顺路停皮格斯皮克手工艺精品坊（Peak Fine Craft），欣赏纯羊马海毛手织披肩与银饰。"),
        blk("14:30-16:00", "attraction", "恩桑古瓦内（Nsangwini）四千年桑族红赭石洞穴岩画遗址探访", "Nsangwini Rock Art Shelter (4,000 Years Old)", -26.0625, 31.2420, 20, "社区岩画保护费与向导约E50(约20元)", "随村落年轻向导徒步下切20分钟至科马蒂河谷花岗岩悬崖巨洞！清晰可见四千年前桑族先民绘制的巨型大象、成排舞者、带翅神秘精灵与狮子狩猎图，是全斯威士兰保存最震撼的史前画廊！", "回程顺路俯瞰科马蒂峡谷奇峻地貌，核心7日完美圆满！"),
        blk("16:15-17:30", "checkin", "马古加翡翠大坝观景客栈入住与水库悬崖晚霞散步", "Maguga Dam View Lodge Check-in", -26.0785, 31.2585, 55, "今日油费摊销约55元", "推开阳台即见115米大坝拦蓄出的无边蓝宝石山湖，在无边微风中迎接紫红晚霞！", "检查防蚊液与浅色长袖——明天即将一路东降告别凉爽高地、杀入野性炽热的东部大草原追逐白犀牛与雄狮！"),
        blk("18:30-20:15", "meal", "Maguga大坝水景露台炭烤罗非鱼与西贝贝冰啤晚宴", "Maguga Dam View Terrace", -26.0785, 31.2585, 80, "炭烤大坝罗非鱼+西贝贝啤酒约80元", "告别苍翠凉爽的西部高山，举杯迎接延长8日野性低地草原五大兽狂飙大戏！", "早睡充电。"),
        blk("20:30-21:15", "free", "给长焦镜头满电准备明日赫拉内水塘白犀牛大片", "Hlane Rhino Gear Prep", -26.0785, 31.2585, 0, "免费", "确保望远镜、头灯（赫拉内营地无电网用煤油灯超浪漫！）与防蚊液全部放于随手包内。", "安然入眠。"),
      ]
    ),
    // Day 8
    day(
      "东降野性低地大草原：自驾穿越甘蔗绿海抵赫拉内皇家国家公园、煤油灯茅屋与十米水塘观白犀牛！",
      "赫拉内·卢邦博",
      "sz-hlane-lubombo",
      95,
      260,
      "延长8日狂野开篇！上午沿着优质柏油大道一路东降海拔1000米，穿过一望无际的翠绿甘蔗绿海直扑国王亲护的野性大草原——赫拉内皇家国家公园（Hlane Royal National Park）！下午自驾追大象白犀牛并报名狮群敞篷巡游，夜晚借煤油灯微光十米平视白犀牛一家水塘夜饮！",
      "赫拉内距马古加仅约125公里（约2小时顺畅车程）！园内恩德洛武营地（Ndlovu Camp）刻意不接市电、入夜燃起温馨煤油灯，营地主水塘距餐厅围栏仅十米，几乎每晚都有成群白犀牛与大象排队走到眼皮底下喝水！",
      "连住赫拉内皇家国家公园恩德洛武水塘茅草屋（或露营位）。",
      [
        blk("08:00-08:45", "meal", "马古加湖景晨早退房并加油一路东降低地草原", "Maguga Morning Departure to Lowveld", -26.0785, 31.2585, 50, "早饭咖啡约50元", "沿着优美的MR1转MR3一路向东缓缓下降，植被迅速从高山松林蜕变为高大刺槐与广袤非洲大草原！", "抵达西蒙耶镇大超市顺道备足冰水、干粮与驱蚊液。"),
        blk("09:00-11:15", "drive", "穿行翠绿甘蔗带直抵赫拉内皇家国家公园恩德洛武大门（125km）", "Drive Maguga Dam to Hlane Royal National Park (125km)", -26.2625, 31.8842, 95, "油费摊销约95元", "短短2小时平滑柏油直达国家公园入口，缴保育门票（约E90即35元）驱车仅3分钟便抵达被古老阔叶林荫环绕的恩德洛武传奇营地！", "立刻在接待处预约下午15:30的官方狮子大象特许区（Lion Enclosure）敞篷追踪车位与明日清晨步行追白犀牛！"),
        blk("11:30-12:30", "checkin", "恩德洛武水塘无电网浪漫煤油灯传统茅草屋入住", "Hlane Ndlovu Camp Check-in", -26.2625, 31.8842, 0, "住宿已计入酒店预算", "安顿好质朴洁净的非洲茅草圆屋，走到主水塘木栅栏前惊喜发现：大中午竟然已有三头巨型白犀牛带着小犀牛宝宝在十几米外泥潭里呼呼大睡！", "提醒：营地餐厅配有公共充电插排可给手机相机满电！"),
        blk("12:45-14:00", "meal", "Ndlovu水塘露天餐吧边看十米外白犀牛边吃草原炖牛肉午宴", "Hlane Ndlovu Waterhole Restaurant", -26.2625, 31.8842, 76, "皇家草原炖牛肉+玉米糊+冰西贝贝约76元", "捧着冰爽啤酒盯着十米开外的濒危白犀牛吃饭，全非洲百元餐桌中无出其右的顶级奢侈！", "稍作休整换上卡其猎游装，15:15登上公园官方持证敞篷车进入雄狮大象核心区！"),
        blk("15:30-18:15", "attraction", "赫拉内皇家公园官方敞篷车深入雄狮与大象核心区夕阳大追猎！", "Hlane Lion & Elephant Sanctuary Guided Sunset Drive", -26.2415, 31.8620, 260, "公园门票35元+官方敞篷狮象区追兽约E580(约225元，合计260元)", "赫拉内将白犀牛大草原（可自驾）与雄狮非洲象区（限乘官方越野车）分区管理以严密保护犀牛！跨过双层电网大门，追踪员精准锁定树荫下慵懒苏醒的雄狮家族与高大威猛的野生非洲象群，伴着非洲稀树草原火焰落日美到令人颤栗！", "记得在日落闭门前随车返回恩德洛武主水塘抢占夜观黄金第一排！"),
        blk("18:45-20:45", "meal", "恩德洛武水塘煤油灯炭烤臀排晚宴 + 十米平视野生白犀牛群夜饮！", "Hlane Lantern-lit Steak Dinner & Rhino Night Watch", -26.2625, 31.8842, 92, "250g荒野炭烤臀排+饮品约92元", "点点温暖煤油灯映亮餐台，泛光灯轻柔照着水塘——一头又一头披着铠甲般的庞大野生白犀牛从夜色灌木中踏步而出低头饮水，近到听得见它们的鼻息声！", "严禁开闪光灯惊扰犀牛，静静沉浸于永生难忘的非洲荒野之夜！"),
        blk("21:00-21:30", "free", "听远处狮吼与水塘动静于煤油灯茅屋安眠", "Hlane Bush Night", -26.2625, 31.8842, 0, "免费", "涂好防蚊液放好蚊帐，明晨06:00更刺激——在护林员带领下双脚步行接近野生白犀牛！", "早睡满电。"),
      ]
    ),
    // Day 9
    day(
      "步行贴近濒危白犀牛与自驾大草原：赫拉内清晨徒步追犀牛、马哈卢拉秃鹫水塘与西蒙耶避暑",
      "赫拉内·卢邦博",
      "sz-hlane-lubombo",
      55,
      245,
      "终生铭记的双脚野性体验！清晨迎着朝阳跟随赫拉内经验丰富的斯威士护林员徒步深入刺槐灌木丛，屏息接近二十米外啃草的野生白犀牛群！上午再开着自己的SUV漫游赫拉内广阔自驾草原追长颈鹿、斑马与秃鹫水塘！",
      "赫拉内拥有南部非洲数量最多的濒危白背秃鹫筑巢区，上午自驾缓慢穿行北侧大草原（Mahlindza水塘）与古老马鲁拉树林极度自由舒爽，正午去15分钟外的西蒙耶绿洲俱乐部吃现烤披萨吹风纳凉！",
      "续住赫拉内恩德洛武营地，再享一晚水塘夜观白犀牛奇迹！",
      [
        blk("05:45-06:15", "meal", "恩德洛武水塘清晨热咖啡点心抢早集结", "Hlane Dawn Coffee", -26.2625, 31.8842, 24, "早茶咖啡约24元", "披上素色卡其耐磨徒步装、穿安静抓地鞋并喷好驱蚊液，在接待处与持证斯威士生态向导汇合！", "切记听从向导手势指令，始终保持下风向悄声前行。"),
        blk("06:15-08:45", "attraction", "赫拉内皇家国家公园2.5小时原生态步行追踪野生白犀牛（Rhino Walk）", "Hlane Guided Walking White Rhino Safari", -26.2785, 31.8712, 210, "官方步行追白犀牛团约E540(约210元)", "双脚踩在带露水的红土兽道上解读新鲜犀牛脚印、辨认马鲁拉酒果树与长颈鹿啃食痕，骤然在灌木空地发现三头如坦克般威武的白犀牛就在二十米外悠然进食！心跳加速却安全可控，彻底颠覆传统车游体验！", "走完归来浑身热血沸腾，饥肠辘辘直扑大餐桌！"),
        blk("09:00-10:00", "meal", "Ndlovu水塘丰盛双蛋烤肠庆功早午餐", "Ndlovu Camp Full Breakfast", -26.2625, 31.8842, 58, "水塘热早午餐+无限咖啡约58元", "大口吃着热煎蛋培根看着不远处悠闲走过的黑斑羚，休息片刻发动自己的SUV开启自由草原巡游！", "园内土路极其平整，限速30km/h慢慢开最易撞见野生动物。"),
        blk("10:15-12:30", "drive", "自驾SUV深度漫游赫拉内马林扎水塘（Mahlindza）观长颈鹿、水羚、斑马与秃鹫巢", "Hlane Self-Drive Game Loop (Mahlindza Dam)", -26.2985, 31.9080, 55, "门票35元+园内油费约55元", "开着爱车自由驶入远离营地的广袤草原区：成群高大长颈鹿优雅迈过土路、大群斑马与角马在水塘饮水，古老高树梢筑满数十个濒危白背秃鹫巨巢！", "在安全隐蔽观鸟屋静坐20分钟，随手拍出顶级非洲草原生态画卷。"),
        blk("12:45-14:30", "meal", "西蒙耶绿洲俱乐部柴火鸡肉披萨午餐与绿茵避暑午休", "Simunye Country Club Terrace", -26.2085, 31.9225, 82, "柴火鸡肉披萨+百香果冰饮约82元", "驱车出北门仅15分钟躲进绿草如茵的西蒙耶俱乐部吹风扇吃热披萨，顺道在超市补满油箱与饮水冰块！", "15:00重返赫拉内迎接柔和斜阳下的草原黄金二刷！"),
        blk("15:15-17:45", "drive", "赫拉内古马鲁拉森林环道夕阳逆光拍摄白犀牛与水塘大象剪影", "Hlane Afternoon Golden Hour Self-Drive", -26.2715, 31.8940, 0, "含于门票", "低角度金光洒满非洲金黄草海，河马潭边鱼鹰展翼、林缘成群优雅的捻角羚与白犀牛在尘光中熠熠生辉！", "18:00闭门前准时返回恩德洛武营地水塘。"),
        blk("18:30-20:30", "meal", "水塘露台煤油灯传统牛肉炖菜告别赫拉内之夜", "Hlane Farewell Lantern Dinner", -26.2625, 31.8842, 76, "炖牛肉玉米糊+西贝贝啤酒约76元", "最后一次在煤油灯光中与十米外喝水的白犀牛一家温柔道晚安！明晨东攀卢邦博山脉探秘姆劳拉原始河谷与联合国获奖社区崖顶营地谢乌拉！", "早睡蓄力。"),
      ]
    ),
    // Day 10
    day(
      "卢邦博山崖生态与温情社区：姆劳拉河谷徒步 + 联合国获奖谢乌拉悬崖村落之夜",
      "赫拉内·卢邦博",
      "sz-hlane-lubombo",
      45,
      115,
      "上午驱车20分钟进入紧邻莫桑比克边境的幽静处女地——姆劳拉自然保护区（Mlawula Nature Reserve）徒步翠绿河谷观珍禽斑马，下午盘山攀上海拔500米卢邦博山崖之巅，入住100%由当地斯威士村民自治运营的联合国获奖社区生态营——谢乌拉（Shewula Mountain Camp）！",
      "谢乌拉（Shewula）代表了非洲生态旅游最动人的模样：无奢华商业雕琢，却有俯瞰整片低地草原与莫桑比克群山的绝版百里悬崖视野、村落阿姨铁锅炖出的纯正农家土鸡与孩子发自内心的灿烂欢笑！",
      "夜宿谢乌拉卢邦博悬崖获奖社区生态营（Shewula Mountain Camp传统石砌圆屋）。",
      [
        blk("07:30-08:15", "meal", "赫拉内水塘最后一杯晨光咖啡退房告别白犀牛", "Hlane Morning Farewell Coffee", -26.2625, 31.8842, 48, "早饭咖啡约48元", "挥别国王荒野大草原，向东仅20分钟车程即抵被苍翠卢邦博峡谷环抱的姆劳拉自然保护区！", "穿防滑鞋带望远镜与饮水，准备自由漫步鸟类天堂河谷。"),
        blk("08:45-12:00", "attraction", "姆劳拉自然保护区（Mlawula）姆布鲁齐大峡谷生态徒步与珍鸟斑马奇遇", "Mlawula Nature Reserve Mbuluzi Gorge Walk", -26.1985, 32.0085, 35, "保护区外籍门票约E85(约35元)", "保护区内无大型猛兽可自由徒步！沿着清澈的姆布鲁齐河峡谷穿行苍天巨树与奇异苏铁林，邂逅优雅的斑马、蓝角马、林羚与逾350种鲜艳非洲飞鸟，静谧到仿佛承包整条峡谷！", "在Siphiso河畔大树荫下歇脚吹河风小憩。"),
        blk("12:15-13:30", "meal", "Siphiso河畔大树荫野餐（或回西蒙耶俱乐部吃炸鱼薯条午餐）", "Mlawula / Simunye River Lunch", -26.2085, 31.9225, 68, "脆炸鱼排薯条+饮品约68元", "吃饱喝足补充能量，驱车45分钟顺着风景如画的盘山土石公路一路攀上卢邦博山脉之巅！", "山顶空气骤然变得凉爽干燥，远方地平线直插莫桑比克！"),
        blk("14:30-15:30", "checkin", "谢乌拉悬崖社区生态营地入住，独揽百里低地草原全景！", "Shewula Mountain Camp Check-in", -26.1465, 32.0225, 45, "今日油费摊销约45元", "步入纯手工石砌圆顶茅屋，推开门竟是毫无遮挡的百里绿色草原绝壁悬崖！远方的赫拉内林海与夕阳微光尽收眼底！", "由热心的村落青年向导带你走进真实的谢乌拉山顶斯威士村落。"),
        blk("15:45-18:00", "attraction", "谢乌拉山顶村落深度人文导览：拜访传统草医、村落小学与悬崖绝景日落", "Shewula Village Cultural Walk & Escarpment Sunset", -26.1485, 32.0265, 80, "社区人文导览与村落基金约E200(约80元)", "漫步红土村庄听青年向导真诚讲述斯威士农耕生活、拜访当地传统草药师（Sangoma）了解天然草本智慧，黄昏立于悬崖巨石迎候全卢邦博山最壮美的火烧云落日！", "完全没有商业化假笑，每一句交流都真诚平等而动人！"),
        blk("18:30-20:45", "meal", "谢乌拉悬崖妈妈厨房柴火铁锅走地鸡与村落儿童传统鼓乐晚宴", "Shewula Cliffside Community Dinner", -26.1465, 32.0225, 76, "柴火炖走地鸡+花生绿叶菜+玉米糊约76元", "围着篝火大口吃着大妈用柴火铁锅慢炖的鲜香走地鸡与软糯南瓜，看社区孩子在漫天银河下欢快敲起非洲手鼓起舞，灵魂瞬间被治愈！", "早睡享受卢邦博山巅清爽绝佳睡眠。"),
        blk("21:00-21:30", "free", "悬崖石屋星空夜静思与整理次日赴姆卡亚濒危黑犀牛行程", "Mkhaya Black Rhino Prep", -26.1465, 32.0225, 0, "免费", "确认提前通过biggameparks.org订妥明天上午10:00准点发车的姆卡亚黑犀牛保护区日游车位！", "安稳入眠。"),
      ]
    ),
    // Day 11
    day(
      "非洲反盗猎传奇：姆卡亚保护区敞篷追濒危黑犀牛与水牛 + 斯泰基百年有机咖啡农庄夜",
      "赫拉内·卢邦博",
      "sz-hlane-lubombo",
      75,
      680,
      "斯威士兰野生动物体验的终极皇冠！上午驱车南抵被全球保育界赞作“犀牛诺亚方舟”的姆卡亚保护区（Mkhaya Game Reserve）——乘敞篷路虎近距离追踪极度濒危、全非洲最难一见的野生黑犀牛（Black Rhino）、马羚与非洲水牛！傍晚入住斯泰基山巅百年有机咖啡农庄喝庄园现烘手冲！",
      "姆卡亚严禁私家车驶入且实行严格预约制（每日仅在10:00与16:00在Phuzumoya铁桥大门统一迎接预约访客！），花约680元报全包日游（含敞篷四驱双猎游、大树荫下铸铁锅午宴与保育费）比每晚两千元过夜划算三倍且同样高概率集齐黑白双犀！",
      "夜宿斯泰基马布达百年有机咖啡农庄客栈（Mabuda Farm Guesthouse）。",
      [
        blk("07:30-08:15", "meal", "谢乌拉崖顶晨雾农家早饭挥别温暖村落", "Shewula Sunrise Breakfast", -26.1465, 32.0225, 42, "农家早饭热茶约42元", "迎着第一缕晨光最后凝望千里草原云雾，告别村里阿姨与向导，驱车南下经斯泰基与大弯方向准点赴姆卡亚大门！", "全程柏油约1小时15分，务必**09:45前准时到达Phuzumoya大门**绝不迟到！"),
        blk("08:30-09:45", "drive", "沿着卢邦博山麓南驰直抵姆卡亚保护区普祖莫亚铁门集合点", "Drive Shewula via Siteki to Mkhaya Phuzumoya Gate (78km)", -26.6425, 31.7385, 75, "油费摊销约75元", "按时将爱车稳妥停放在大门外安全监控车场，10:00整保护区铁门隆隆开启，登上顶级开放式路虎越野车闯入戒备森严的黑犀牛圣殿！", "全员换上素色防晒装、带好长焦镜头屏息以待！"),
        blk("10:00-12:45", "attraction", "姆卡亚濒危黑犀牛保护区敞篷路虎追踪：极度濒危黑犀牛、白犀牛、马羚与大水牛！", "Mkhaya Game Reserve Endangered Black Rhino Safari", -26.6485, 31.7450, 680, "姆卡亚官方日游含门票、双段敞篷车追踪与大树午宴约E1,750(约680元)", "在枪械护林员紧密联动无线电指引下，追踪并下车近距屏息凝望全球最濒危巨兽之一——尖唇孤傲的野生黑犀牛（Black Rhino）！同时邂逅优雅的马羚（Roan）、黑貂羚、长颈鹿与成群非洲水牛！", "向导详述姆卡亚凭铁腕反盗猎数十年护住国宝犀牛血脉的传奇，令人肃然起敬！"),
        blk("13:00-14:15", "meal", "姆卡亚百年香肠树河床荫下铸铁锅炖羊肉荒野午宴", "Mkhaya Bush Stone Tree-shade Lunch", -26.6425, 31.7385, 0, "丰盛三道式荒野热午宴已含于姆卡亚日游", "在鸟鸣清脆的原始树荫石屋餐台享用厨师柴火铁锅慢炖的鲜嫩香草羊肉、蜜汁烤南瓜与冰爽柑橘饮，享受野奢级服务！", "午宴后再来一小时精华林道二刷追拍河马与长颈鹿，15:45满载震撼送出铁门取车！"),
        blk("16:00-16:50", "drive", "驱车北返攀上凉爽的斯泰基山巅抵达马布达百年有机咖啡农庄", "Drive Mkhaya to Mabuda Farm Siteki (45km)", -26.4625, 31.9545, 0, "已含油费", "仅45分钟平滑公路即可从炽热低地重返海拔600米清风徐徐、满院百年芒果与咖啡树的童话山巅农场！", "洗净一天红尘即刻喝上一杯现磨手冲咖啡！"),
        blk("17:00-18:15", "checkin", "马布达百年咖啡农庄客栈入住与日落观鸟花园漫步", "Mabuda Farm Guesthouse Check-in", -26.4625, 31.9545, 0, "住宿已计入酒店预算", "安顿好温馨农家花园小屋，沿着满是牛油果树、澳洲坚果与百年咖啡丛的农场小径散步观鸟，美如世外桃源！", "买一包农庄新鲜烘焙的Mabuda单品咖啡豆作手信。"),
        blk("18:30-20:30", "meal", "马布达咖啡农庄手工慢炖农场牛肉与焦糖香蕉松饼晚宴", "Mabuda Coffee Farm Café Supper", -26.4625, 31.9545, 84, "农庄慢炖牛肉+现烘手冲咖啡+甜饼约84元", "庆祝在短短三天里竟然同时把稀世野生白犀牛、黑犀牛、雄狮、非洲象与水牛全数收入镜头！", "早睡享受卢邦博山巅凉爽甜梦。"),
      ]
    ),
    // Day 12
    day(
      "卢邦博山巅慢牧歌与西返中央谷：马布达咖啡庄园晨游、曼齐尼集市烟火与温泉休整",
      "姆巴巴纳·埃祖尔韦尼",
      "sz-ezulwini-mbabane",
      75,
      55,
      "在马布达有机咖啡农庄悠闲喝完早间现烘手冲、体验咖啡豆从红果到烘焙的秘密，随后沿着平坦MR3大道西行1.5小时经商业大城曼齐尼热闹市集重返熟悉的“天堂山谷”埃祖尔韦尼，傍晚泡一场天然地热温泉彻底洗尽奔波！",
      "斯威士兰袖珍国土的超级优势今日尽显：无须疲于奔命拉长途车，仅一个多小时就从东部卢邦博山顶轻松回到西部天堂山谷，把大把时光留给咖啡庄园、手工艺市集与地热泡汤！",
      "连住埃祖尔韦尼莉迪亚花园旅舍或山谷舒适精品客栈。",
      [
        blk("08:00-09:00", "meal", "马布达农庄现摘牛油果水波蛋与单品现烘手冲慢早餐", "Mabuda Coffee Farm Breakfast", -26.4625, 31.9545, 72, "现摘牛油果鸡蛋吐司+单品手冲约72元", "在绿荫斑驳、鸟语花香的咖啡农庄花园慢享极度治愈的有机早午餐。", "09:15跟随农庄主人漫步30分钟深入了解斯威士兰小众有机咖啡采摘与日晒烘焙流程！"),
        blk("09:15-10:45", "attraction", "马布达百年咖啡庄园导览与卢邦博山脊林径晨步", "Mabuda Coffee Plantation Tour & Farm Walk", -26.4635, 31.9565, 25, "农庄导览体验约25元", "亲闻刚烘焙出炉的馥郁咖啡豆香，沿农庄瀑布小溪散步采风，彻底沉浸在东南部非洲最松弛的慢生活美学里！", "11:00启程沿MR7/MR3全柏油大道一路轻松西行返抵埃祖尔韦尼山谷！"),
        blk("11:00-12:45", "drive", "自斯泰基山巅西驰110公里穿过乌苏图谷地抵商业之都曼齐尼", "Drive Siteki to Manzini & Ezulwini (110km)", -26.4985, 31.3805, 75, "油费摊销约75元", "不到两小时平滑公路便抵达全斯威士兰最具烟火气的经济枢纽曼齐尼（Manzini）！", "逢周四/周五可顺逛声名远播的曼齐尼大农贸与传统手工艺跳蚤市场（注意白昼停正规车场、收好随身财物）。"),
        blk("13:00-14:15", "meal", "曼齐尼/马尔肯斯Sambane蜡烛花园茶屋烤鸡三明治与手工蛋糕", "Sambane Tea Garden Malkerns", -26.5295, 31.2115, 68, "鸡肉牛油果三明治+柠檬蛋糕+咖啡约68元", "回到心爱的绿树花园茶屋躲避午间骄阳，顺便把之前心水却没舍得买的手工彩绘大象犀牛蜡烛一举拿下！", "14:30驶回仅15分钟外的埃祖尔韦尼山谷安顿休整。"),
        blk("14:45-16:00", "checkin", "重返埃祖尔韦尼天堂山谷旅舍安顿洗衣", "Ezulwini Valley Return Check-in", -26.4185, 31.1715, 0, "住宿已计入酒店预算", "洗净东部大草原的尘土，把满箱斯威士兰蜡烛、咖啡豆、有机蜂蜜与蜡染彩布初步归类整理。", "16:30换上泳衣去享受天堂山谷招牌天然地热温泉！"),
        blk("16:30-18:15", "attraction", "埃祖尔韦尼天然地热抱石温泉池（Cuddle Puddle Thermal Spring）舒筋解乏", "Ezulwini Valley Natural Thermal Hot Springs", -26.4095, 31.1685, 30, "温泉入池约E80(约30元)", "浸泡在富含天然矿物质的40°C地下天然热泉中仰望黄昏粉紫山峦，彻底融化连日攀登西贝贝与走遍保护区的肌肉酸痛！", "神清气爽，准备享用一顿热辣过瘾的葡非海鲜大餐！"),
        blk("18:45-20:30", "meal", "Ramblas姆巴巴纳老牌海鲜馆莫桑比克蒜蓉大虾与霹雳辣烤鸡晚餐", "Ramblas Restaurant Mbabane", -26.3225, 31.1422, 90, "蒜蓉大虾/辣烤半鸡+2M冰啤约90元", "紧邻印度洋莫桑比克让首都的蒜蓉海鲜极其鲜弹实惠，吃得满嘴喷香超满足！", "早睡迎接明天南探马洪巴百年峡谷与乌苏图深谷松林秘境！"),
      ]
    ),
    // Day 13
    day(
      "隐藏松林与南方溪谷秘境：姆利拉尼/乌苏图大松林骑行、古教堂与手工丝绸织布寻宝",
      "姆巴巴纳·埃祖尔韦尼",
      "sz-ezulwini-mbabane",
      65,
      45,
      "绝大多数游客从未涉足的斯威士兰西南部苍翠“非洲挪威”秘境！上午驱车穿行绵延数十公里的乌苏图原始巨松林带（Bhunya & Mhlambanyatsi），探访优雅清凉的森林小教堂与古朴高尔夫森林村，下午寻访闻名世界的珊瑚阶手工马海毛挂毯坊（Coral Stephens）与姆巴巴纳艺廊！",
      "这一整日距离天堂山谷半径仅45公里，绿荫遮天、松香扑鼻且满路野花，不仅补全了斯威士兰西南森林地貌，更让你以最惬意从容的姿态淘齐世界级非洲手工艺珍品！",
      "续住埃祖尔韦尼天堂山谷旅舍，次日踏上回南非约堡的绝美风景返程。",
      [
        blk("08:15-09:00", "meal", "埃祖尔韦尼早午餐咖啡慢享清新山谷晨光", "Ezulwini Morning Café", -26.4152, 31.1712, 54, "咖啡+现烤牛角包吐司约54元", "不慌不忙享受山谷微风，09:15驾车沿绿荫蜿蜒的MR19一路攀升驶入南半球最大人工松林之一——乌苏图翠绿林海！", "备件薄卫衣感受清凉松林气温。"),
        blk("09:30-12:00", "drive", "穿行乌苏图苍翠林海（Mhlambanyatsi）漫步森林溪畔小径与古石教堂", "Usutu Forest Scenic Loop & Mhlambanyatsi Village", -26.4525, 31.0185, 65, "油费摊销约65元", "驶入宛如北美俄勒冈或北欧挪威般的无边巨松森林小镇姆兰巴尼亚齐！漫步清澈森林小溪、打卡林间百年英伦石砌礼拜堂与林中湖泊，偶遇野生森林麂与彩色蕉鹃！", "清新负氧离子让人身心瞬间满血重启！"),
        blk("12:15-13:30", "meal", "姆兰巴尼亚齐林间古宅Forest Inn壁炉烤鸡卷与手工蛋糕午餐", "Foresters Arms Forest Veranda Lunch", -26.4620, 31.0225, 82, "林间烤鸡卷/炖肉派+热红茶约82元", "藏在松林深处的百年英式乡村庄园露台，单点午间轻食或热派配一壶红茶优雅惬意得像穿越进英国科茨沃尔德！", "饭后沿着山脊林道返回埃祖尔韦尼与洛班巴周边淘手作精品。"),
        blk("14:00-16:00", "attraction", "斯威士兰顶级手工织布与手艺巡礼：Baobab Batik蜡染坊 + Tintsaba剑麻编织馆", "Baobab Batik & Tintsaba Sisal Craft Studio", -26.5265, 31.2055, 45, "工坊参观免费，支持体验小课或小额手信约45元", "亲眼见证斯威士兰女性合作社用纯天然蜂蜡手工绘染出瑰丽非洲动物挂画，以及用本地山间剑麻手编出的世界博物馆收藏级几何细纹篮与银饰！", "顺道再补拍几张马尔肯斯满山菠萝田的明媚田园大片！"),
        blk("16:15-17:45", "walk", "埃祖尔韦尼山谷最后的集市散步与清空剩余SZL利兰吉尼零钞", "Ezulwini Craft Market & SZL Spend", -26.4175, 31.1710, 0, "免费逛览", "核对钱包里的纸钞：把所有斯威士兰利兰吉尼（SZL）在超市或手工艺摊位花光（记住南非境内拒收SZL！），仅保留南非兰特（ZAR）用于明天出境返南非加油吃饭！", "回旅舍稳妥整理全套手信——用厚衣物妥帖包好易碎的恩格温亚回收玻璃大象与彩绘蜡烛！"),
        blk("18:30-20:30", "meal", "eDladleni或Malandelas斯威士兰收官盛大告别晚宴", "Ezulwini / Mbabane Kingdom Farewell Dinner", -26.5225, 31.1985, 90, "嫩牛排/传统斯威士炖羊肉+西贝贝啤酒约90元", "举起最后一杯冰镇西贝贝拉格，回味13天从自由骑行斑马草原、攀登全球第二巨石、云雾滑索百年矿镇到十米平视白犀牛黑犀牛的满满奇迹！", "明早优雅跨回南非顺游绝美的姆普马兰加巴伯顿世界遗产古地质山道赴约堡缓冲一晚！"),
        blk("20:45-21:30", "free", "检查南非多次签页、跨国车函与明日返程行李打包", "Cross-Border Return Prep", -26.4185, 31.1715, 0, "免费", "确认全部玻璃工艺品与蜂蜜妥善包进托运行李中心防破损。", "早睡养神。"),
      ]
    ),
    // Day 14
    day(
      "挥别袖珍王国重返南非：再访恩格温亚过奥斯胡克口岸、穿行世界遗产巴伯顿古山谷抵约堡缓冲夜",
      "姆巴巴纳·埃祖尔韦尼",
      "sz-ezulwini-mbabane",
      155,
      0,
      "留出国际航班前一整天安全跨国缓冲！上午告别天堂山谷经恩格温亚再次打卡买最后一颗手工玻璃犀牛，凭南非多次签丝滑过奥斯胡克口岸重返南非，沿着壮美的姆普马兰加草原大道稳抵约翰内斯堡机场周边安全区安心休整一晚！",
      "将跨国出境与360公里自驾安排在第14天而非第15天航班当天，彻底消除边检排队或雨雾拥堵导致的误机风险！傍晚在约堡安全商圈吃顿大餐、舒舒服服打包待发。",
      "夜宿约翰内斯堡机场周边/罗斯班克安全区合作客栈（或约堡东郊缓冲一晚，本线顺畅衔接次日还车飞武汉）。",
      [
        blk("08:00-08:45", "meal", "莉迪亚旅舍/The Gables最后一份山谷早餐告别斯威士兰", "Ezulwini Farewell Breakfast", -26.4152, 31.1712, 54, "早餐+咖啡约54元", "加满油告别温暖秀美的“天堂山谷”埃祖尔韦尼，驱车35分钟重返西部山顶奥斯胡克口岸！", "沿途最后再看一眼葱郁连绵的斯威士群峰。"),
        blk("09:20-10:15", "walk", "恩格温亚玻璃工坊补购最后伴手礼与办理奥斯胡克出境重返南非", "Ngwenya Stop & Oshoek Border Return to South Africa", -26.2118, 30.9895, 0, "过境免重复交费", "在口岸顺畅盖上斯威士兰出境章，随后在南非边检出示**有效南非多次入境签**丝滑重返南非！", "全程手续通常仅20-35分钟，切忌在边检大厅拍照。"),
        blk("10:30-14:45", "drive", "沿着姆普马兰加N17平坦草原高速西返约翰内斯堡（360km）", "Drive Oshoek Border via N17 to Johannesburg (360km)", -26.5225, 29.9850, 155, "油费及N17过路费约155元", "穿行埃尔默洛（Ermelo）辽阔金黄牧场与湖泊平原，中途在贝特尔（Bethal）或塞昆达高速大型服务区喝咖啡拉伸！", "约14:45在晚高峰前轻松平稳抵达约翰内斯堡东区安全商圈入住休整！"),
        blk("13:00-13:45", "meal", "高速驿站南非现烤热肉派与霹雳辣鸡简餐", "N17 Highway Service Plaza Lunch", -26.4625, 29.4685, 54, "烤鸡餐+饮品约54元", "干净明亮的南非高速驿站快速补给热食，精神饱满完成最后140公里返程。", "全程白昼安全驾驶零压力。"),
        blk("15:15-16:30", "checkin", "约翰内斯堡安全商圈客栈安顿并彻底整理全部托运行李", "Johannesburg Safe District Check-in & Final Pack", -26.1436, 28.0419, 0, "缓冲夜住宿已统筹", "把半个月的斯威士兰彩绘蜡烛、回收玻璃雕像、布伦布蜂蜜、马布达有机咖啡与南非红茶稳妥装箱并称重核实！", "把全车清理干净，留好明早满油还车的收尾行程。"),
        blk("17:00-18:30", "walk", "罗斯班克/机场商圈封闭步行街轻松逛逛与买最后红茶手信", "Rosebank / Safe Mall Afternoon Stroll", -26.1462, 28.0412, 0, "免费漫步", "在24小时武装保安巡逻的封闭高档商圈里轻松散步买几盒南非红灌木茶与阿玛鲁拉大象酒礼盒。", "感受回归南非大都市的繁华便利。"),
        blk("19:00-20:45", "meal", "约堡商圈南非旗舰Nando's霹雳烤鸡或草饲牛排收官晚宴", "Johannesburg Final Celebration Supper", -26.1456, 28.0415, 84, "半只明火辣鸡/牛排+饮品约84元", "为15天零事故深度走透袖珍王国斯威士兰干杯喝彩！", "早睡备战明晨还车退税飞返武汉！"),
      ]
    ),
    // Day 15
    day(
      "约堡坦博机场满油还SUV、退税并搭乘国际联程航班平安飞返武汉",
      "姆巴巴纳·埃祖尔韦尼",
      "sz-ezulwini-mbabane",
      55,
      0,
      "睡到自然醒享受安全商圈最后一杯醇香澳白，驱车25分钟直抵坦博国际机场（JNB）满油还车、办VAT退税，带着一箱精巧玻璃犀牛、彩绘蜡烛、有机蜂蜜与漫山白犀牛黑犀牛记忆平稳飞返武汉天河机场！",
      "因前一天已提早抵达约堡，今天完全零赶路压力：上午悠闲逛咖啡馆整理照片，午后从容还车值机直挂武汉，衔接国航/国泰/卡航/阿航晚间主力航班游刃有余。",
      "搭乘晚间国际航班飞返武汉天河机场，圆满收官15日斯威士兰袖珍王国自驾全览。",
      [
        blk("08:30-09:30", "meal", "商圈烘焙咖啡馆慢享南非最后一杯招牌澳白与可颂早餐", "Johannesburg Morning Farewell Café", -26.1449, 28.0410, 58, "澳白+现烤可颂三明治约58元", "从容核查护照原件、全程电子登机牌、充电宝锂电池均已随身携带。", "核实布伦布纯蜂蜜（液体/膏状超过100ml）已稳妥装入托运行李箱防安检没收！"),
        blk("10:00-11:30", "walk", "最后整理托运箱重量并退房驱车赴坦博机场", "Check-out & Drive to JNB Airport", -26.1367, 28.2411, 55, "市区收尾油费约55元", "驱车仅25-30分钟直抵坦博国际机场入口加油站将油箱补满，保留最后一张满油小票备查。", "驶入清晰醒目的Car Rental Return还车大楼。"),
        blk("12:00-13:00", "checkin", "坦博国际机场顺利验车还SUV并步行入国际出发大厅", "JNB Airport SUV Return & Terminal Entry", -26.1367, 28.2411, 0, "已含租车费", "与车行工作人员绕车核验并确认无车损电子结算回执、申请解冻信用卡押金预授权。", "全环线1600公里丝滑自驾零刮擦圆满达成！推车走连廊5分钟进国际出发厅。"),
        blk("13:15-14:30", "meal", "坦博机场国际区热餐简餐与最后消费剩余兰特零钞", "OR Tambo Airport Departure Lunch", -26.1367, 28.2411, 68, "热餐+饮品约68元", "吃顿热气腾腾午饭，花掉零散兰特硬币与纸钞。", "若在南非境内有单张满R250税务发票商品，按指引前往VAT柜台核验盖章办理15%退税！"),
        blk("15:00-16:30", "checkin", "JNB国际联程值机托运直挂武汉与出境边检", "JNB International Check-in & Immigration", -26.1367, 28.2411, 0, "含于往返联程票", "提前3小时从容办理国际值机将两件23kg行李直挂武汉天河机场（WUH），轻松通过边检安检。", "在宽敞免税区补购最后一罐红茶或大象奶油酒。"),
        blk("16:45-18:45", "free", "国际登机口歇脚回味15天袖珍王国犀牛巨石与蜂蜜香记忆", "Departure Gate Photo Review", -26.1367, 28.2411, 0, "免费", "把白犀牛、黑犀牛、西贝贝全球第二独石与蜂巢圆屋的高清美照云端同步，给武汉家人发送登机通知！", "做好长途宽体机安睡准备。"),
        blk("19:30-21:30", "transit", "登机经深圳/香港/多哈/迪拜联程飞返武汉天河国际机场", "JNB International Flight Home to WUH", -26.1367, 28.2411, 0, "国际回程已计入大交通", "宽体客机离开南部非洲高原平稳飞返祖国，次日平安降落武汉天河机场，15日斯威士兰袖珍王国深度自驾完美落幕！", "如在东部赫拉内/姆卡亚期间曾遵医嘱服抗疟预防药，返汉后按疗程服完尾程即可彻底安心！", tg("国际远程联程航班", "约翰内斯堡 JNB → 深圳/香港/多哈/迪拜 → 武汉 WUH", "JNB国际出发A/B厅领取联程登机牌，行李一票直挂武汉", "主流晚间起飞，次日晚抵汉，总耗时约16-21小时", "含于往返联程票", 0, "OR Tambo国际出发大厅现代清晰，登机顺畅", "提前一天入城缓冲零误机风险，收官优雅从容。", "长途机舱多补温水、备好颈枕眼罩舒享归航。")),
      ]
    ),
  ],
  costSummary: {
    wuhanRoundTripRmb: 5800,
    visaRmb: 880,
    simRmb: 55,
    contingencyPerDayRmb: 105,
    note: "签证预算含南非多次签(~680元)+斯威士兰经驻比勒陀利亚/第三国使领馆贴纸签费用(~200元，不含在南非递签期间额外交通宿费)。斯威士兰境内物价极其友好，按双人分摊约堡提紧凑SUV全险油费估算（含武汉往返、骑行米利瓦内、西贝贝向导、马洛洛贾树冠滑索、赫拉内白犀牛步行与狮群车、姆卡亚黑犀牛全包日游及全程高分食宿）：15日总预算约13,800-16,400元/人；7日核心精华段约9,600-11,400元/人！",
  },
};
