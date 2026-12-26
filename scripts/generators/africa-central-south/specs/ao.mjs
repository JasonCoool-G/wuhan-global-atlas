import { dep, sim, season, hotel, zone, rest, tg, blk, day, toMap } from "../helpers.mjs";

export const aoSpec = {
  slug: "ao-luanda-kalandula-miradouro-tundavala",
  collection: "global_flagship",
  countryIso2: "AO",
  countryNameZh: "安哥拉",
  regionLabel: "安哥拉免签卡兰杜拉飞瀑·月球峡谷与坦达瓦拉大裂谷",
  title: "安哥拉15日免签奇观纵贯：罗安达月球峡谷→卡兰杜拉百米瀑布与黑石山→本格拉海岸→卢班戈发卡天路与坦达瓦拉裂谷",
  segmentLabel: "7日罗安达-月球峡谷-彭戈安东戈黑石山-卡兰杜拉飞瀑精华 / 15日含本格拉+卢班戈天路+坦达瓦拉绝壁+纳米贝沙漠",
  intro: "中国护照免签30天解锁非洲最神秘的地质巨擘！站在仅次于维多利亚瀑布的非洲第二大瀑布卡兰杜拉彩虹谷底，惊叹于海岸红岩月球峡谷、世界级发卡天路塞拉达莱巴与坦达瓦拉千米裂谷绝壁，还能一路直抵大西洋岸红色纳米贝沙漠！",
  details: "安哥拉自2023年底起对中国普通护照正式实施单方面旅游免签政策（每次30天），令这座昔日高门槛的葡语非洲能源大国瞬间敞开怀抱！前7日从大西洋海湾首都罗安达出发，探访圣米格尔百年古堡、穆苏卢细白沙洲、城南外星地貌“月球观景台”峡谷，并东进马兰热省震撼仰望400米宽、105米高的卡兰杜拉大瀑布与拔地而起的彭戈安东戈黑色巨石阵；后8日飞抵或南下优雅海滨城本格拉与凉爽高原城卢班戈，驾乘盘旋56道险弯的非洲最美公路塞拉达莱巴发卡天路、俯瞰坦达瓦拉千米绝壁裂谷，直抵纳米贝沙漠拥抱大西洋！",
  score: {
    overall: 9.0,
    scenery: 9.6,
    culture: 8.2,
    value: 7.4,
    food: 8.3,
    transitEase: 6.6,
  },
  archetype: "风景为主",
  isSelfDriveRecommended: false,
  peakMonths: [6, 7, 8, 9],
  lowMonths: [1, 2, 3, 4],
  currency: { code: "AOA", symbol: "Kz", rmbRate: 0.0079 },
  heroPhotos: [
    { title: "卡兰杜拉百米宽幅瀑布雷鸣水雾与彩虹", searchQuery: "Kalandula Falls Malanje Angola waterfall rainbow" },
    { title: "塞拉达莱巴盘山发卡天路夕阳绝壁公路", searchQuery: "Serra da Leba Pass hairpin road Lubango Angola" },
    { title: "罗安达南郊米拉杜罗月球海岸红岩峡谷", searchQuery: "Miradouro da Lua Luanda Angola cliffs" },
    { title: "坦达瓦拉千米大裂谷悬崖云海日出", searchQuery: "Tundavala Gap escarpment Lubango Angola" },
  ],
  wuhanDeparture: {
    intro: "武汉无直飞，免签丝滑首选经亚的斯亚贝巴（ADD）转埃塞俄比亚航空或经迪拜（DXB）/多哈（DOH）直抵罗安达新国际机场（NBJ / 老机场LAD），全程免第三方过境签！",
    details: "安哥拉已启用全新的安东尼奥·阿戈什蒂纽·内图博士国际机场（NBJ，距罗安达市区约42公里）并逐步承接国际干线，行前请核实机票标注为LAD还是NBJ以便安排接机。埃塞航空（ADD）与阿联酋航空（DXB）航班最稳，淡季往返约6,400-8,900元。",
    options: [
      dep(
        "埃塞航空亚的斯亚贝巴一程联程（性价比最高免过境签）",
        "武汉 WUH → 广州 CAN / 成都 TFU → 亚的斯亚贝巴 ADD → 罗安达 LAD/NBJ",
        "埃塞俄比亚航空（ET）联程",
        "总耗时约18-24小时（含中转3-6小时）",
        6800,
        "中转亚的斯亚贝巴无需过境签，含两件23kg托运行李，对华游客落地罗安达免签入境极省心。"
      ),
      dep(
        "阿联酋航空迪拜直抵罗安达线（宽体机舒适首选）",
        "武汉 WUH → 广州/上海 → 迪拜 DXB → 罗安达 LAD/NBJ",
        "阿联酋航空（EK）联程",
        "总耗时约18-24小时",
        7400,
        "迪拜直飞罗安达航程约7.5小时，免迪拜过境签且机舱舒适度一流。"
      ),
      dep(
        "卡塔尔航空多哈直飞罗安达线",
        "武汉 WUH → 广州/成都 → 多哈 DOH → 罗安达 LAD/NBJ",
        "卡塔尔航空（QR）联程",
        "总耗时约18-23小时",
        7500,
        "若行程计划后续顺游免签/电子签邻国圣多美和普林西比（从罗安达乘TAAG仅2小时直飞！），罗安达堪称完美跳板！"
      ),
    ],
  },
  foreignerRestrictions: {
    intro: "中国普通护照享安哥拉单方面免签30天红利，但**必须强制查验国际黄热病疫苗接种证书（小黄本）**！同时高度注意罗安达市区夜间安保与全境恶性疟疾防蚊用药。",
    details: "安哥拉官方语言为葡萄牙语，除首都高端酒店与部分青年外英语普及度极低，务必提前下载 **Google Translate 葡语离线包** 并善用翻译沟通！罗安达曾经以“全球最贵外派城市”闻名，但随宽扎汇率走低，如今本地餐厅、Macon长途空调大巴与本土客栈价格已非常友好（本土烤鱼餐50-85元即可吃撑！）。务必严防登革热与恶性疟疾（尤其11-4月雨季），备足30%+DEET驱蚊液。",
    visaPolicy: "中国普通护照持有人赴安哥拉旅游享受**单方面免签政策**（单次停留最长30天，每年累计不超过90天）。入境边检必查四件套：①有效期6个月以上护照；②往返电子机票行程单；③全程或首站正规酒店预订单；④**有效国际黄热病疫苗接种证书（小黄本，须在出发前至少10天接种完毕！）**。缺小黄本可能被拒登机或现场强制补打隔离，切勿抱侥幸心理！",
    drivingLicensePolicy: "本方案不推荐普通游客自驾（`isSelfDriveRecommended: false`）：安哥拉右行（左舵）但罗安达交通极为拥堵、路警临检频繁且葡语沟通门槛高，城际公路偶有突然深坑。利用【Macon长途豪华空调巴士（罗安达↔马兰热/本格拉）+ TAAG安哥拉航空国内短飞（罗安达↔卢班戈/纳米贝）+ 当地正规包车向导】，既省心又避开一切交警麻烦！",
    paymentAndCash: "安哥拉宽扎（AOA）为唯一合法日常现金！安哥拉国内银行卡系统Multicaixa与国际Visa/Mastercard网络互联度较低——许多本地ATM只认本地卡、中小餐馆不支持刷外币卡！强烈建议携带**充足2013年后全新大面额美元现金（$50/$100，无折损污渍）**在机场及市区正规银行/大型酒店/持牌换汇所兑换宽扎现金（千万勿在街头黑市找陌生人换钱以防假钞抢劫！），仅高端酒店与超市支持刷Visa芯片卡。",
    localAppBarriers: "罗安达市区打车强烈推荐安装本地广受好评的合法网约车软件 **Yango** 或 **Heetch Angola**（一口价透明、定位安全，完胜路边黑车！）；城际大巴首选安哥拉规模最大、最准点安全的 **Macon Transportes**（可提前1天至罗安达Macon售票点凭护照购空调对号票）；离线地图必备 **Maps.me / Organic Maps** 与 **Google Translate 葡语包**。",
    permitsAndSafetyTips: [
      "【强制黄热病小黄本】无国际预防接种证书（黄热病）绝对无法顺利入境安哥拉，请务必至少提前2周在武汉国际旅行卫生保健中心接种领证！",
      "【防疟疾与饮水安全】罗安达及马兰热低地全年属恶性疟疾高风险区（卢班戈高地海拔1760米风险较低），出行前务必咨询旅行门诊评估预防用药，日落后穿浅色长袖喷DEET防蚊液；严禁直饮自来水，全程饮用密封瓶装水。",
      "【罗安达治安红线】白昼在罗安达海滨大道（Marginal）、罗安达岛（Ilha de Luanda）与穆苏卢沙洲治安相对平稳，但入夜后绝对不要在街道独自步行，点对点叫Yango专车，收起名表金饰与外露大相机。",
      "【严禁拍摄军警与政府建筑】安哥拉对总统府（Cidade Alta）、军事基地、机场停机坪与警察检查站拍照极度敏感，切勿举相机对准穿制服人员，以免设备被扣或遭长时间盘问。",
      "【外币现金出入境限额】携带超过等值10,000美元现金须申报；安哥拉宽扎（AOA）离境前请全部花光或合规小额消化，离境后境外几乎无法兑换，且海关限制携带大额宽扎出境。",
    ],
  },
  simOptions: [
    sim(
      "罗安达机场/市区营业厅（全境覆盖绝对王者）",
      "Unitel Angola",
      68,
      "30天 / 10GB-15GB 4G高速流量 + 本地语音",
      30,
      2,
      true,
      "安哥拉覆盖面最广、最老牌的通信龙头，罗安达、马兰热卡兰杜拉、本格拉与卢班戈均稳健通网！",
      "落地机场或罗安达市区Unitel官方门店持护照原件拍照实名登记（须现场录入指纹/证件信息约10分钟），充值买Mais/Net大流量月包约Kz8,500（约68元）超耐用。",
      "https://www.unitel.ao/"
    ),
    sim(
      "新锐高速4G高性价比竞争者（城区网速飞快）",
      "Africell Angola",
      55,
      "30天 / 15GB 4G/5G高速大流量套餐",
      30,
      2,
      true,
      "近年强势登陆安哥拉的紫标高速电信商！罗安达、本格拉与卢班戈网速极快、资费比Unitel更便宜且门店排队少。",
      "持护照实名开卡非常丝滑，推荐双人出行一人买Unitel（保乡村覆盖）、一人买Africell（享城内飞速低价流量）完美互补！",
      "https://www.africell.ao/"
    ),
    sim(
      "老牌国营通信商城市备选",
      "Movicel Angola",
      60,
      "30天 / 10GB 预付数据卡",
      30,
      3,
      true,
      "安哥拉老牌本土电信运营商，主要城市基础语音与数据资费亲民。",
      "偏远地区与瀑布公路沿线信号弱于Unitel，更适合作为城市段备用副卡。",
      "https://www.movicel.co.ao/"
    ),
    sim(
      "国际数字eSIM与国内运营商漫游（落地即叫Yango不断联）",
      "Airalo / Nomad 安哥拉eSIM 或中国移动无忧行漫游包",
      175,
      "15天 / 5GB 漫游流量（接Unitel网络）",
      15,
      1,
      false,
      "免去机场排长队办实名卡，飞机一滑行落地即可联网叫Yango接机专车并与国内亲友报平安。",
      "单价高于本地实名卡，适合先买小额过渡包或用主卡保号接银行验证码，主力数据交给Unitel/Africell。",
      "https://www.airalo.com/angola-esim"
    ),
  ],
  seasons: {
    bestSeason: "5-9月（南半球干凉季“Cacimbo”：少雨无暑热、坦达瓦拉云海清晰、纳米贝沙漠清凉！）",
    intro: "安哥拉横跨热带沿海与海拔近两千米的威拉高原！5-9月干凉季（当地称Cacimbo季）清凉舒爽、蚊虫显著减少、纳米贝沙漠不灼人；若专为追求卡兰杜拉瀑布全年最震撼的滔天水量，则4月底-6月初（雨季刚停、水量充沛且天空放晴）堪称绝代神窗！",
    spring: season(
      "（南半球9-10月干季转暖）晴空少云、卢班戈裂谷能见度极高，海滨渐暖宜出海。",
      "沿海与纳米贝沙漠温度回升明媚舒适，10月下旬起北方马兰热偶有初阵雨，整体路况优良，尚未进入湿热雨季。",
      "18-29°C（卢班戈高原13-26°C）",
      "中（游客舒朗不拥挤）",
      "中等平稳（1.00x-1.12x）",
      "坦达瓦拉裂谷极高透明度、本格拉蔚蓝海湾、塞拉达莱巴发卡天路落日。"
    ),
    summer: season(
      "（南半球12-2月湿热雨季）卡兰杜拉瀑布水量激增，但沿海闷湿多雨且疟蚊活跃。",
      "罗安达白天闷热可达32-34°C伴短时骤雨，偏远土路泥泞偶阻，需格外加强防疟措施；适合以海滨城与高地为主并享淡季低价。",
      "23-33°C",
      "低（商务与游客淡季）",
      "全年较低（0.82x-0.92x）",
      "奔腾咆哮的丰水期卡兰杜拉瀑布、翠绿欲滴的威拉高原、较低酒店房费。"
    ),
    autumn: season(
      "（南半球3-5月雨季收尾巅峰）4月底-5月是卡兰杜拉大瀑布与非洲彩虹谷全年最震撼时刻！",
      "暴雨过后河水满盈，400米宽卡兰杜拉飞瀑万马奔腾气势惊天！同时5月天空迅速放晴、酷暑退去，兼得满水瀑布与好天气的双重红利。",
      "19-30°C",
      "中低（冷门高颜值窗）",
      "性价比极佳（0.90x-1.02x）",
      "满水雷鸣卡兰杜拉双彩虹、苍翠黑石山云雾、初入清爽干季的坦达瓦拉。"
    ),
    winter: season(
      "（南半球6-8月Cacimbo干凉季）全境最宜人季节！滴雨不落、白昼24°C、蚊虫极少！",
      "大西洋本格拉寒流送来宜人海风，罗安达与本格拉仿佛春日暖阳；海拔1760米卢班戈夜晚降到7-10°C须穿薄羽绒，但空气干燥清冽、沙漠与裂谷自驾游舒适度100分！",
      "16-25°C（卢班戈夜7-12°C）",
      "中高（本地度假与国际探险旺季）",
      "偏高（1.12x-1.26x）",
      "绝美干爽气候、最小疟疾蚊扰、清晰壮阔的塞拉达莱巴发卡天路与纳米贝大沙漠。"
    ),
  },
  stayZones: toMap([
    zone(
      "ao-luanda",
      "罗安达",
      "Luanda",
      "罗安达岛海滨半岛与马热拉老城区（Ilha de Luanda / Marginal / Ingombota）",
      "安哥拉最安全舒爽的海湾半岛与棕榈大道！推窗看大西洋浪花与城市天际线，步行直达海鲜烤鱼大排档与穆苏卢渡口。",
      "罗安达曾因石油繁荣高星酒店天价，但如今选对罗安达岛（Ilha）与城心高性价比本土精品旅舍/民宿（Residencial），每晚210-298元即可享有洁净空调、24小时安保与绝佳海风位置！",
      [
        hotel("ao-h-lad-1", "罗安达史诗萨纳海滨地标酒店", "EPIC SANA Luanda Hotel", "独立双人间", 1450, 2250, 4.6, 1890, -8.8172, 13.2355, "坐落海滨大道旁的罗安达顶奢五星地标，高空泳池直望罗安达湾帆影与圣米格尔古堡。", "安保与葡式餐饮均属安哥拉最高规格。", { fallback: true, fallbackNote: "罗安达顶级五星商务酒店远高于300元档，列为高品质备选；控费请优先选以下高口碑本地精品客栈。" }),
        hotel("ao-h-lad-2", "罗安达岛海风精品客栈", "Residencial Mar Azul / Ilha Guest House", "独立双人间", 245, 365, 4.5, 420, -8.7865, 13.2265, "坐落罗安达最安全惬意的海滨沙洲半岛上！出门步行2分钟踩白沙、直奔著名烤鱼吧与日落海堤。", "房间洁净空调强劲、配备用发电机不断电，免费热带早茶深受自助旅人好评。"),
        hotel("ao-h-lad-3", "奥姆瓦老城葡式旅舍", "Hotel Alvalade Budget / Residencial Omwa Luanda", "独立双人间", 225, 335, 4.4, 510, -8.8295, 13.2368, "靠近阿尔瓦拉德安全住宅区与机场干道的整洁实惠本土旅舍，24小时门禁与友好葡语/简单英语前台。", "乘Yango 10分钟直抵海滨大道与圣米格尔古堡，性价比冠绝全城。"),
        hotel("ao-h-lad-4", "穆苏卢沙洲棕榈平价木屋", "Mussulo Beach Bungalows (Budget Wing)", "特色民宿", 265, 390, 4.6, 680, -8.9420, 13.1085, "罗安达城南15分钟快艇即达的绝美棕榈椰林细沙岛！避开城市堵车睡在碧海白滩边，周末宛如加勒比海滩派对。", "选择非周末平价茅草小屋仅两百余元，海风温柔且远离市区喧嚣。"),
        hotel("ao-h-lad-5", "市中心马热拉阳光公寓旅社", "Residencial Maianga / Hostels Luanda", "高分青旅床位", 165, 275, 4.4, 340, -8.8235, 13.2312, "位于马热拉高坡老街区的精干平价旅社，交通四通八达且近Macon大巴售票处与正规超市Kero。", "适合精打细算、次日一早要搭长途巴士赴马兰热瀑布的背包客。"),
      ]
    ),
    zone(
      "ao-malanje-kalandula",
      "马兰热·卡兰杜拉",
      "Malanje / Kalandula",
      "卡兰杜拉百米瀑布悬崖与彭戈安东戈黑石山门户（Kalandula / Malanje）",
      "面朝400米宽、105米高非洲第二大瀑布轰鸣水雾醒来！周边串联拔地而起的远古彭戈安东戈神秘黑石峰林。",
      "瀑布正对面的网红悬崖酒店虽绝美但溢价较高，聪明玩法是在马兰热整洁平价本土客栈或瀑布村社区客舍住宿（160-290元），清晨乘包车直冲瀑布上下双视角，把省下的钱花在全天包车深入黑石山！",
      [
        hotel("ao-h-kal-1", "卡兰杜拉瀑布悬崖观瀑酒店", "Pousada Calandula (Falls View Hotel)", "独立双人间", 780, 1180, 4.5, 860, -9.0758, 16.0025, "全非洲位置最奢华的观瀑悬崖酒店——推开窗与餐厅露台直面400米宽卡兰杜拉大瀑布万马奔腾！", "哪怕不住客房，也一定买杯咖啡饮料上露台拍一张居高临下的上帝全景照！", { fallback: true, fallbackNote: "瀑布正对面独家悬崖酒店高于300元档，列为升级备选；瀑布镇与马兰热市区有众多高性价比整洁客栈。" }),
        hotel("ao-h-kal-2", "卡兰杜拉瀑布村绿荫客舍", "Residencial Quedas de Kalandula", "独立双人间", 195, 295, 4.4, 290, -9.0985, 15.9682, "位于卡兰杜拉小镇主路旁的整洁家庭式平价客栈，距瀑布悬崖与谷底徒步起点仅10分钟车程！", "安静实惠，老板熟悉带路下到瀑布谷底拍彩虹仰拍神级机位的本地年轻向导。"),
        hotel("ao-h-kal-3", "马兰热帕兰卡内格拉经济酒店", "Hotel Palanca Negra Malanje", "独立双人间", 245, 360, 4.3, 460, -9.5405, 16.3412, "以安哥拉国宝“巨型黑貂羚”命名的省府老牌稳健酒店，距Macon大巴总站近、热水空调与安保俱佳。", "极方便以马兰热为支点，包车一天无缝串游卡兰杜拉大瀑布+彭戈安东戈黑石山！"),
        hotel("ao-h-kal-4", "马兰热花园平价宾馆", "Residencial Kalandula / Malanje Guest House", "独立双人间", 175, 280, 4.3, 310, -9.5442, 16.3485, "马兰热安静街区院落独立空调双人间，含热早餐、免费Wi-Fi并可协助预约可靠葡语包车司机。", "性价比极高，周边烤鸡馆与小型超市步行可达。"),
        hotel("ao-h-kal-5", "卡坎达黑石山麓生态农庄屋", "Pedras Negras Community Guesthouse (Cacuso)", "特色民宿", 155, 255, 4.4, 210, -9.6650, 15.5880, "坐落通往彭戈安东戈黑石阵门户卡库索的质朴乡村生态屋，清晨推门即可远望奇诡黑色石峰林立朝霞！", "价格亲民质朴，是抢拍黑石山日出晨雾的极佳据点。"),
      ]
    ),
    zone(
      "ao-benguela-lobito",
      "本格拉·洛比托",
      "Benguela / Lobito",
      "葡式百年粉墙海滨古城与洛比托细白沙嘴（Praia Morena / Restinga）",
      "安哥拉最优雅温婉的海滨度假双子城！没有首都的拥堵浮躁，满街殖民粉红老宅、蓝海白滩与全安哥拉最鲜甜实惠的现烤海鲜！",
      "本格拉的莫雷纳海滩（Praia Morena）与邻城洛比托狭长的雷斯廷加白沙半岛（Restinga）治安极佳、微风和煦，是从罗安达陆路或飞抵后南进卢班戈发卡天路前最治愈的海滨中转驿站。",
      [
        hotel("ao-h-bg-1", "洛比托雷斯廷加海滨精品酒店", "Hotel Terminus Lobito", "独立双人间", 680, 1020, 4.5, 740, -12.3395, 13.5622, "始建于1933年的复古葡萄牙殖民海滨地标，坐落大西洋碧浪拍岸的狭长沙嘴尖端！", "历史韵味浓郁、泳池面海，是本格拉省建筑名片。", { fallback: true, fallbackNote: "百年复古海滨标杆酒店高于300元档，列为品质备选；莫雷纳海滩与沙嘴沿线有多家高分平价客栈。" }),
        hotel("ao-h-bg-2", "莫雷纳海风殖民精品客栈", "Residencial Praia Morena Benguela", "独立双人间", 235, 345, 4.5, 480, -12.5762, 13.3945, "步行3分钟直抵本格拉标志性莫雷纳棕榈海滩与海滨大道！白墙红瓦洁净舒爽，含现烤葡式面包早餐。", "傍晚出门即可沿着海岸长廊慢跑看大西洋日落与吃烤龙虾大虾。"),
        hotel("ao-h-bg-3", "洛比托沙嘴阳光民宿", "Residencial Restinga Lobito", "特色民宿", 215, 320, 4.5, 390, -12.3485, 13.5535, "夹在平静港湾与大西洋白浪之间的狭长沙嘴海景平价客栈！出门十步就能吃遍沙嘴一线平价炭烤海鲜吧。", "安全安静，深受安哥拉本地度假家庭与欧洲背包客喜爱。"),
        hotel("ao-h-bg-4", "巴伊亚阿苏尔蓝湾平价海屋", "Baía Azul Beach Guesthouse", "特色民宿", 245, 365, 4.6, 520, -12.7185, 13.2495, "距本格拉南郊30公里的“蓝湾（Baía Azul）”绝美三连月牙碧海悬崖！房间简约清新直面果冻蓝海湾。", "海水清澈见底堪称全安哥拉颜值第一海岸线，极适合放空游泳一天！"),
        hotel("ao-h-bg-5", "本格拉百年中心旅馆", "Hotel Mombaka / Residencial Benguela", "独立双人间", 195, 295, 4.3, 410, -12.5795, 13.4055, "坐落本格拉历史老街心，步行可达1748年古老圣母教堂与Macon城际车站，洁净实惠超便利。", "适合轻装中转前往南部凉爽高原城卢班戈的精明旅人。"),
      ]
    ),
    zone(
      "ao-lubango-namibe",
      "卢班戈·纳米贝",
      "Lubango / Namibe",
      "海拔1760米威拉高原凉都与大西洋红沙漠门户（Lubango / Moçâmedes）",
      "安哥拉颜值巅峰大本营！向西30分钟盘旋世界级发卡天路塞拉达莱巴、俯瞰坦达瓦拉千米大裂谷绝壁，一路直下纳米贝感受大西洋浪花拍打红色沙海！",
      "卢班戈气候凉爽如云南昆明、治安平和且物价远低于罗安达！连住高性价比高原花园木屋（Pululukwa外围平价房/Casper Lodge），包车串联基督像、坦达瓦拉大裂谷、发卡天路与纳米贝红沙漠极度高效！",
      [
        hotel("ao-h-lub-1", "普卢卢夸高原湖畔野奢庄园", "Pululukwa Resort Lubango", "独立双人间", 880, 1380, 4.7, 1180, -14.8785, 13.4520, "坐落卢班戈西郊绿树湖畔的童话庄园，斑马、长颈鹿与羚羊在欧式木屋草坪间悠然漫步！", "距坦达瓦拉裂谷入口仅15分钟车程，安哥拉最美度假地之一。", { fallback: true, fallbackNote: "高原湖畔顶级动物庄园高于300元档，列为收官奢享备选；市区与纳米贝海滨有大量超高性价比平价旅舍。" }),
        hotel("ao-h-lub-2", "卡斯珀高原花园旅舍", "Casper Lodge Lubango", "独立双人间", 245, 360, 4.6, 560, -14.9185, 13.4925, "卢班戈国际旅行者口碑第一的高性价比精品花园客栈！绿荫泳池、高素质葡英双语员工与靠谱裂谷沙漠包车团队。", "地理位置极佳，仰头即可望见山巅白色基督像，早餐丰盛舒心。"),
        hotel("ao-h-lub-3", "威拉高原红瓦精品客栈", "Residencial Serra da Chela Lubango", "独立双人间", 195, 295, 4.5, 430, -14.9162, 13.4968, "紧邻卢班戈老城绿树广场的干净平价旅馆，暖气热水充足（高原夜晚凉爽极受用！），步行逛餐厅极其方便。", "老板协助联络赴纳米贝沙漠与穆伊拉（Muila）红泥彩珠部落的正规文化向导。"),
        hotel("ao-h-lub-4", "纳米贝（莫萨梅德斯）大西洋海滨客栈", "Hotel Infotur / Residencial Namibe Beach", "独立双人间", 225, 335, 4.4, 380, -15.1945, 12.1485, "面朝纳米贝冷流大西洋海湾的清爽粉红葡式建筑客栈，是深入纳米贝红沙丘、百岁兰荒漠与拱门海滩的绝佳基地！", "海风清爽零闷热，傍晚出门就是海鲜炭烤小馆。"),
        hotel("ao-h-lub-5", "纳米贝沙漠绿洲生态小屋", "flamingos / Arco Oasis Budget Camp Namibe", "特色民宿", 185, 290, 4.5, 260, -15.7285, 12.1180, "掩映于纳米贝干涸河谷天然奇岩拱门绿洲旁（Lagoa do Arco）的质朴星空生态小屋，抬头就是南半球绝美银河！", "与纳米比亚纳米布沙漠同属一片最古老沙漠地质带，人烟绝迹如置身火星！"),
      ]
    ),
  ]),
  restaurants: toMap([
    // Luanda (8)
    rest("ao-r-lad-1", "Lookal Mar 罗安达岛一线海滨炭烤穆费特鱼吧", "Lookal Mar Ilha de Luanda", "罗安达", ["lunch", "dinner"], "海滩一线葡非海鲜炭烤", 4.5, 2450, -8.7845, 13.2275, "罗安达岛人气极旺的蔚蓝海景大露台！单点安哥拉国民海鲜大餐Mufete（木炭整烤鲜鱼配烤甜芭蕉、煮木薯与红棕榈油豆子）人均85元即可坐享一线大西洋浪花！", "傍晚微风拂面、治安安心，配冰镇安哥拉国民Cuca啤酒简直满分体验！", "Breezy beachside deck on Ilha de Luanda serving iconic grilled mufete fish and chilled Cuca lagers.", [["安哥拉国民炭烤鱼拼盘(Mufete)", "Mufete de Peixe Grelhado (Fish, Plantain & Cassava)", "1份", 76], ["蒜香柠檬炭烤大西洋虎虾", "Camarão Grelhado ao Alho", "1份", 86], ["安哥拉椰奶棕榈鸡(Muamba de Galinha)", "Muamba de Galinha & Funge", "1份", 68], ["安哥拉国民库卡冰啤", "Cuca Beer 330ml", "1瓶", 16]]),
    rest("ao-r-lad-2", "Quintal da Tia Maria 罗安达传统家庭国菜院", "Quintal da Tia Maria Luanda", "罗安达", ["lunch", "dinner"], "正宗安哥拉家庭传统菜", 4.6, 1340, -8.8215, 13.2342, "躲在老城树荫院落里被本地人赞为“外婆手艺”的宝藏国民饭馆！必尝国菜Muamba de Galinha（红棕榈果油秋葵慢炖鸡）、木薯糊Funge与干鱼烩茄子Calulu！", "彻底打破罗安达高物价谣言，一大份滚烫浓香的传统双菜拼盘竟不到65元，吃出纯粹安哥拉灵魂！", "Authentic Angolan home cooking in a shaded courtyard—rich palm-oil muamba chicken and silky cassava funge.", [["安哥拉第一国菜红棕榈油炖鸡(Muamba)", "Muamba de Galinha com Funge", "1份", 62], ["传统咸鲜鱼干秋葵烩茄子(Calulu)", "Calulu de Peixe & Feijão de Óleo", "1份", 58], ["安哥拉花生碎炖嫩木薯叶(Kizaca)", "Kizaca com Amendoim", "1份", 28], ["传统野生猴面包树果冷饮(Múcua)", "Sumo de Múcua (Baobab Juice)", "1杯", 14]]),
    rest("ao-r-lad-3", "Cais de Quatro 罗安达岛老牌海风简餐吧", "Cais de Quatro Ilha de Luanda", "罗安达", ["lunch", "dinner"], "海岛露台炭烤与葡式小食", 4.5, 2890, -8.7825, 13.2288, "罗安达岛历史最悠久的人气海滩餐吧！虽然整只龙虾昂贵，但单点招牌葡式蒜香牛排夹包Prego、炭烤鲜鱿鱼圈与金黄炸木薯条人均稳控75元内坐拥绝版夕阳！", "周末常有欢快安哥拉基宗巴（Kizomba）音乐氛围，安全又热闹。", "Iconic Ilha hangout—order crispy calamari or a juicy steak prego roll right over the Atlantic waves.", [["蒜蓉柠檬香煎鲜鱿鱼配薯条", "Choco / Lulas Grelhadas", "1份", 72], ["葡式大蒜牛排热夹包(Prego no Pão)", "Prego Especial no Pão", "1份", 46], ["酥炸鲜虾奶油饺与鳕鱼饼拼盘", "Rissóis & Pastéis de Bacalhau", "6个", 44], ["冰镇恩戈拉金啤", "N'gola Lager", "1瓶", 16]]),
    rest("ao-r-lad-4", "Pastelaria Luanda / Café del Mar 葡式蛋挞与早午餐馆", "Pastelaria Alvalade Luanda", "罗安达", ["breakfast", "lunch"], "地道葡式饼屋与街头早茶", 4.5, 1520, -8.8288, 13.2375, "罗安达清晨6:30就开始排队的经典葡式面包甜点铺！现烤焦糖蛋挞、火腿奶酪烤吐司（Tosta Mista）与浓醇安哥拉本土罗布斯塔咖啡不到40元搞定一顿完美早茶！", "顺路买两只酥皮鸡肉角带上长途巴士当早餐绝佳。", "Bustling Portuguese pastelaria in Alvalade serving warm custard tarts, toasted sandwiches, and rich Angolan coffee.", [["现烤焦糖酥皮葡式蛋挞", "Pastel de Nata Quente", "2个", 22], ["热压火腿奶酪双层烤吐司", "Tosta Mista em Pão Caseiro", "1份", 36], ["酥皮香料鸡肉馅角(Empada)", "Empada de Frango", "2个", 24], ["安哥拉浓香热拿铁(Galão)", "Galão de Café Angolano", "1杯", 16]]),
    rest("ao-r-lad-5", "Oon.dah / Esplanada Grill 海滨大道炭烤鸡排吧", "Esplanada Marginal Grill Luanda", "罗安达", ["lunch", "dinner"], "海滨棕榈林炭烤快餐", 4.4, 1620, -8.8115, 13.2305, "面向宏伟圣米格尔古堡与椰林海滨步道的清爽露天烤肉馆，主打明火霹雳辣半鸡、葡式猪扒饭（Bitoke）与鲜榨热带果汁！", "位置绝佳、白昼安全热闹，逛完海滨大道与国家人类学博物馆顺步即至。", "Shady grill right on the Marginal waterfront—tender bitoque steak with fried egg and fiery peri-peri chicken.", [["葡式蒜香煎牛排盖荷包蛋饭(Bitoke)", "Bitoque de Vaca com Ovo e Arroz", "1份", 66], ["明火炭烤霹雳辣半鸡配薯条", "Meio Frango no Churrasco", "半只", 54], ["金黄炭烤甜芭蕉配烤玉米", "Banana Pão Grelhada", "1份", 18], ["鲜榨百香果冰汁", "Sumo Natural de Maracujá", "1杯", 16]]),
    rest("ao-r-lad-6", "Mussulo Island Beach Barraca 穆苏卢白沙岛烤鱼棚", "Barraca da Praia Mussulo", "罗安达", ["lunch"], "椰林白沙岛渔民现烤鲜鱼", 4.6, 890, -8.9425, 13.1095, "乘快艇15分钟踏上罗安达后花园穆苏卢细白沙洲！赤脚坐在椰荫下吃渔民清晨现捞现烤的鲜鱼Mufete配红棕榈油炖豆子与冰椰青，彻底逃离大城喧嚣！", "风平浪静如马尔代夫浅礁，吃饱直接在暖海里游一圈太惬意。", "Barefoot beachfront grill on Mussulo peninsula—chargrilled reef fish, sweet plantains, and fresh coconuts.", [["穆苏卢渔民炭烤当日整鱼", "Peixe Fresco Grelhado do Mussulo", "1条", 68], ["红棕榈油慢炖香软花豆配木薯", "Feijão de Óleo de Palma & Mandioca", "1份", 26], ["炭烤大虾小份试鲜", "Camarão na Brasa (Porção)", "1份", 76], ["冰凉鲜剖大椰青", "Água de Coco Fresca", "1只", 14]]),
    rest("ao-r-lad-7", "Miradouro da Lua Cliff Kiosk 月球峡谷悬崖咖啡小吃亭", "Miradouro da Lua Viewpoint Café", "罗安达", ["breakfast", "lunch"], "红岩绝壁观景轻食简餐", 4.3, 640, -9.2368, 13.0955, "紧靠城南40公里外星地貌“月球观景台”红岩绝壁的小木亭！热烤香肠夹包、炸木薯饼配一杯冰凉猴面包树果汁，面对大西洋绝壁峡谷吃路餐格外有范！", "顺路还能支持周边摊贩的手工木雕小象与彩绘布包。", "Simple cliffside kiosk right by the Mars-like lunar canyons—cold múcua juice and hot rolls with an epic view.", [["葡式炭烤香肠热夹包", "Chouriço no Pão", "1份", 34], ["香脆炸安哥拉木薯丸", "Bolinho de Mandioca", "4个", 20], ["现烤鸡肉三明治简餐", "Sandes de Frango", "1份", 36], ["冰镇猴面包树果浓饮", "Sumo de Múcua Gelado", "1杯", 14]]),
    rest("ao-r-lad-8", "Churrasqueira Baía 罗安达老城国民炭火烤肉铺", "Churrasqueira da Baía Ingombota", "罗安达", ["lunch", "dinner"], "本地上班族平价明火烧烤", 4.4, 980, -8.8148, 13.2345, "罗安达老城闹市极具性价比的明火烤肉食堂，50元就能吃上一大盘滋滋冒油的炭烤猪肋排、辣鸡与黑豆饭！", "出餐极快、价格实在透明，是罗安达控费控预算的秘密武器。", "No-frills bustling downtown grill—smoky charcoal ribs, spicy chicken, and hearty bean rice for local prices.", [["炭烤秘制猪肋排配薯条", "Entrecosto Grelhado com Batata", "1份", 64], ["明火辣烤鸡腿配黑豆米饭", "Frango Grelhado com Feijão", "1份", 46], ["蒜蓉炒时蔬沙拉", "Salada Mista Fresca", "1份", 18], ["冰镇国民库卡啤酒", "Cuca 330ml", "1瓶", 16]]),

    // Malanje & Kalandula (5)
    rest("ao-r-kal-1", "Pousada Calandula Falls Terrace 瀑布悬崖观瀑露台餐吧", "Restaurante Pousada Calandula", "马兰热·卡兰杜拉", ["breakfast", "lunch", "dinner"], "直面400米宽大瀑布悬崖餐馆", 4.5, 780, -9.0758, 16.0025, "全非洲最震撼的观瀑餐桌！伴着卡兰杜拉百米大瀑布雷鸣水雾与绚丽彩虹，单点安哥拉传统棕榈鸡、炭烤河鱼或热牛排包人均70-85元，风景无价！", "哪怕住在山脚平价客舍也一定要来露台吃顿午饭或喝杯咖啡拍绝版瀑布正面大片！", "Dine right across from thundering 105m-tall Kalandula Falls—the rainbow mist views alone are unforgettable.", [["安哥拉红棕榈炖鸡配木薯糊", "Muamba de Galinha & Funge", "1份", 68], ["香烤卢卡拉河鲜鱼配米饭", "Peixe do Rio Grelhado", "1份", 66], ["葡式煎蛋大蒜牛排饭(Bitoke)", "Bitoque Clássico", "1份", 68], ["冰镇库卡拉格啤酒", "Cuca Gelada", "1瓶", 16]]),
    rest("ao-r-kal-2", "Kalandula Village Grill 瀑布镇烟火烤鸡玉米糊摊", "Churrasqueira Vila de Kalandula", "马兰热·卡兰杜拉", ["breakfast", "lunch", "dinner"], "瀑布村超实惠本土烤肉馆", 4.3, 280, -9.0985, 15.9682, "距离卡兰杜拉瀑布大门仅10分钟的镇中心平价炭烤小馆，35元一大盘明火烤鸡配热腾腾木薯糊Funge与辣酱！", "老板朴实热心，从谷底爬完陡坡上来大汗淋漓来这里喝冰汽水吃烤鸡爽翻！", "Simple, welcoming village grill near Kalandula Falls—smoky grilled chicken and warm funge at bargain prices.", [["明火木炭烤鸡块配木薯糊", "Frango na Brasa com Funge", "1份", 38], ["家常番茄洋葱炖牛肉饭", "Carne Guisada com Arroz", "1份", 44], ["现炸金黄甜芭蕉片", "Banana Pão Frita", "1份", 14], ["新鲜百香果冷饮", "Sumo de Maracujá", "1杯", 12]]),
    rest("ao-r-kal-3", "Restaurante Palanca Negra 马兰热省府传统葡非馆", "Restaurante Palanca Negra Malanje", "马兰热·卡兰杜拉", ["breakfast", "lunch", "dinner"], "省府老牌稳健葡非融合菜", 4.3, 410, -9.5405, 16.3412, "马兰热市中心干净明亮的老牌餐馆，招牌传统干鱼炖Calulu、葡式炖山羊与热乎乎汤面极受商旅与自助客信赖。", "搭乘Macon大巴抵达马兰热或探完黑石山返回城里最稳妥舒心的热饭据点。", "Reliable central Malanje dining room serving hearty goat stews, traditional calulu, and hot breakfasts.", [["马兰热红酒慢炖嫩山羊(Cabrito)", "Cabrito Guisado à Moda de Malanje", "1份", 68], ["传统干鱼秋葵木薯叶炖菜(Calulu)", "Calulu Tradicional & Funge", "1份", 56], ["清晨葡式煎蛋面包咖啡套", "Pequeno-Almoço Completo", "1份", 38], ["安哥拉恩戈拉啤酒", "N'gola Beer", "1瓶", 16]]),
    rest("ao-r-kal-4", "Cacuso Pedras Negras Cantina 黑石山麓驿站食堂", "Cantina de Cacuso / Pedras Negras", "马兰热·卡兰杜拉", ["breakfast", "lunch"], "黑石山公路乡野简餐", 4.3, 190, -9.4405, 15.7420, "从罗安达赴卡兰杜拉与彭戈安东戈黑石山必经的卡库索绿树小镇小饭馆，现烤山羊串、烤玉米与炸木薯条朴实鲜香。", "探秘亿万年形成的诡异黑色巨石城前后顺停歇脚补水最顺路！", "Rustic highway canteen near the dramatic Black Rocks of Pungo Andongo—tasty grilled goat and cassava.", [["卡库索炭烤山羊串配炸木薯", "Espetada de Cabrito & Mandioca", "1份", 46], ["农家炖红豆牛肉配米饭", "Feijoada Angolana Simples", "1份", 48], ["热煎蛋卷夹法棍面包", "Omelete no Pão", "1份", 28], ["冰镇野生罗望子汁", "Sumo de Tamarindo", "1杯", 12]]),
    rest("ao-r-kal-5", "Pastelaria Malanje 马兰热老街清晨烘焙咖啡屋", "Pastelaria Central Malanje", "马兰热·卡兰杜拉", ["breakfast", "lunch"], "高原小城现烤面包早茶", 4.4, 240, -9.5425, 16.3445, "清晨6:30即出炉松软葡式硬皮面包与肉馅卷饼的整洁街角饼屋，出发包车冲卡兰杜拉瀑布晨光彩虹前必打包热咖啡与三明治！", "价格只有罗安达的一半，当地人满满友善微笑。", "Warm morning rolls, savoury patties, and strong coffee right in downtown Malanje before heading to the falls.", [["热火腿奶酪烤吐司三明治", "Tosta Mista Quente", "1份", 28], ["现烤牛肉脆皮馅饼(Pastel)", "Pastel de Carne", "2个", 22], ["手工椰丝焦糖蛋糕", "Bolo de Coco Caseiro", "1块", 18], ["安哥拉现煮黑咖啡", "Café Expresso Angolano", "1杯", 12]]),

    // Benguela & Lobito (6)
    rest("ao-r-bg-1", "Tudo na Brasa 本格拉海滨炭火大虾烤肉人气王", "Tudo na Brasa Benguela", "本格拉·洛比托", ["lunch", "dinner"], "海滨古城第一炭火烧烤", 4.6, 1380, -12.5758, 13.3962, "本格拉市民与游客全员疯狂打Call的明火烧烤名店！大西洋鲜虎虾、蒜香烤整条红鲷与炭烤嫩牛排份量感人、人均不过75元！", "离莫雷纳白沙滩步行几步即达，傍晚海风徐徐、烟火满格！", "Benguela's favourite grill—sizzling garlic prawns, tender picanha steaks, and cold beers steps from Praia Morena.", [["蒜蓉柠檬炭烤本格拉大虎虾", "Camarão Tigre na Brasa", "1份", 78], ["炭火烤安哥拉嫩牛臀排(Picanha)", "Picanha na Brasa com Feijão Preto", "1份", 76], ["炭烤整条大西洋鲜红鲷", "Pargo Grelhado Inteiro", "1条", 68], ["安哥拉库卡鲜啤", "Cuca Draught", "1杯", 16]]),
    rest("ao-r-bg-2", "Restinga Seafood Deck 洛比托狭长沙嘴渔排烤吧", "Restaurante Restinga Mar Lobito", "本格拉·洛比托", ["lunch", "dinner"], "大西洋沙嘴现捞海鲜大排档", 4.6, 1120, -12.3455, 13.5565, "坐落在洛比托雷斯廷加细长沙嘴水岸边！大西洋寒暖流交汇带来惊人丰沛海产：58元一碗鲜甜浓香的葡式海鲜汤烩饭配肥美章鱼沙拉！", "吹着海风看对岸港湾货轮点点渔火，惬意程度碾压首都。", "Seafood heaven on Lobito's narrow Restinga sandspit—rich seafood rice and tender grilled octopus.", [["葡式番茄鲜海鲜烩饭(Arroz de Marisco)", "Arroz de Marisco da Restinga", "1份", 76], ["大西洋蒜蓉橄榄油炭烤章鱼", "Polvo à Lagareiro", "1份", 78], ["香煎鲜石斑鱼排配烤土豆", "Garoupa Grelhada com Batata", "1份", 66], ["冰镇恩戈拉拉格啤酒", "N'gola Lager", "1瓶", 16]]),
    rest("ao-r-bg-3", "Baía Azul Cliff Café 蓝湾绝美月牙碧海餐吧", "Restaurante Baía Azul Benguela", "本格拉·洛比托", ["breakfast", "lunch", "dinner"], "蓝湾果冻海一线悬崖简餐", 4.6, 840, -12.7185, 13.2495, "面向全安哥拉最清澈果冻蓝三连月牙湾！游完泳光着脚上来点一盘现烤鲜海鱼Mufete或蒜蓉鱿鱼配冰镇百香果汁，美如南欧地中海！", "价格竟然比首都便宜三成，蓝天白沙配烤鱼绝对是行程超级惊喜！", "Stunning azure-bay beachfront dining—fresh grilled mufete fish and chilled drinks over crystal water.", [["蓝湾现烤鲜海鱼穆费特拼盘", "Mufete da Baía Azul", "1份", 70], ["香酥炸大西洋鲜鱿鱼圈", "Lulas Fritas Crocantes", "1份", 58], ["葡式大蒜牛排夹包配薯条", "Prego no Prato", "1份", 56], ["鲜榨芒果百香果冰汁", "Sumo de Manga e Maracujá", "1杯", 18]]),
    rest("ao-r-bg-4", "Pastelaria Morena 莫雷纳海滨百年葡挞早餐屋", "Pastelaria Praia Morena", "本格拉·洛比托", ["breakfast", "lunch"], "海滨大道葡式早茶烘焙", 4.5, 760, -12.5772, 13.3958, "早晨沿着棕榈成行的莫雷纳大道散步必进的明亮饼屋！现出炉滚烫肉桂蛋挞、鲜虾奶油酥角与冰美式仅需35元左右。", "面朝蔚蓝晨海吃葡式早茶，彻底爱上本格拉的悠闲气质！", "Sunny seafront bakery on Praia Morena—flaky custard tarts, prawn croquettes, and crisp morning espresso.", [["刚出炉葡式蛋挞配肉桂粉", "Pastéis de Nata", "2个", 20], ["金黄鲜虾奶油炸角", "Rissóis de Camarão", "3个", 28], ["火腿奶酪牛角包三明治", "Croissant Misto Quente", "1个", 30], ["葡式冰拿铁咖啡", "Galão Gelado", "1杯", 16]]),
    rest("ao-r-bg-5", "Sabores de Benguela 本格拉老街传统炖菜馆", "Restaurante Sabores de Benguela", "本格拉·洛比托", ["lunch", "dinner"], "安哥拉中部传统家常料理", 4.5, 490, -12.5802, 13.4048, "藏在本格拉粉红老宅街区的质朴小馆，周六必吃的安哥拉国民黑豆炖肉Feijoada与红棕榈鸡Muamba鲜香入味，只要50元吃撑！", "本地中产家庭周末聚餐首选，味道纯正地道零游客套路。", "Authentic local flavours in historic Benguela—hearty Saturday feijoada bean stew and rich palm-oil chicken.", [["安哥拉经典黑豆慢炖猪牛肉饭", "Feijoada à Angolana", "1份", 54], ["红棕榈油慢炖土鸡配玉米糊", "Muamba de Galinha & Pirão", "1份", 56], ["清炒大蒜时令绿叶菜", "Couve Salteada ao Alho", "1份", 18], ["冰凉自酿姜汁饮", "Kissangua / Ginger Drink", "1杯", 12]]),
    rest("ao-r-bg-6", "Café da Estação Lobito 本格拉百年铁路起点咖啡吧", "Café da Estação Lobito", "本格拉·洛比托", ["breakfast", "lunch"], "百年跨非铁路终点站复古茶屋", 4.4, 380, -12.3568, 13.5455, "毗邻由中国全新现代化重建的传奇百年“本格拉铁路”大西洋起点站！逛完复古站前广场喝一杯热咖啡配烤鸡三明治，极具铁路史情怀！", "顺道直观了解这条连接大西洋与刚果/赞比亚铜带矿区的跨世纪铁路动脉。", "Historic café near the Atlantic terminus of the legendary Benguela Railway—strong espresso and hot toasties.", [["铁路站热烤鸡肉奶酪包", "Sandes de Frango Quente", "1份", 38], ["葡式马介休炸鱼饼配沙拉", "Pastéis de Bacalhau", "4个", 44], ["手工焦糖布丁", "Pudim Caseiro", "1块", 22], ["现煮浓黑咖啡", "Bica Expresso", "1杯", 14]]),

    // Lubango & Namibe (7)
    rest("ao-r-lub-1", "Kimbo do Soba 卢班戈高原传统部落烤肉馆", "Kimbo do Soba Lubango", "卢班戈·纳米贝", ["lunch", "dinner"], "威拉高原特色传统烤肉与炖菜", 4.6, 1180, -14.9145, 13.4952, "卢班戈最具人气与非洲文化氛围的特色木屋餐馆！威拉高原以全安哥拉最肥美的牧场牛肉著称，250g炭烤嫩牛排配黑豆米饭与甜芭蕉竟然只要68元！", "海拔1760米晚间微凉，点一锅热气腾腾红酒炖山羊或烤牛肉配本地恩戈拉啤酒（正酿于卢班戈！）简直人间美事！", "Lubango's most beloved traditional restaurant—incredible Huíla highland beef steaks and local N'gola beer.", [["威拉高原牧场炭烤嫩牛排", "Bife da Huíla na Brasa 250g", "1份", 72], ["安哥拉红棕榈炖山羊配玉米糊", "Cabrito à Moda da Huíla & Funge", "1份", 68], ["炭火烤香肠拼烤甜芭蕉", "Chouriço & Banana Pão Grelhada", "1份", 42], ["卢班戈原产地恩戈拉啤酒", "N'gola Beer (Brewed in Lubango)", "1瓶", 14]]),
    rest("ao-r-lub-2", "Casper Garden Bistro 卡斯珀高原花园融合餐厅", "Casper Lodge Restaurant Lubango", "卢班戈·纳米贝", ["breakfast", "lunch", "dinner"], "旅行者口碑第一高原西葡餐", 4.6, 740, -14.9185, 13.4925, "游完坦达瓦拉千米大裂谷与发卡天路回来最治愈的绿树庭院餐馆！主打现烤薄底披萨、黑椒牛柳意面与丰盛现做高原早餐。", "洁净优雅、员工会讲流利英语并热情提供沙漠与裂谷实时天气情报。", "Warm highland garden bistro—crispy wood-fired pizzas, tender pepper steaks, and great English-speaking hosts.", [["高原黑椒蘑菇炭烤牛柳", "Peppercorn Highland Steak", "1份", 78], ["柴火窑烤火腿橄榄薄披萨", "Casper Wood-fired Pizza", "1张", 68], ["清晨高原农夫双蛋培根早餐", "Huíla Morning Big Breakfast", "1份", 52], ["卢班戈鲜磨手冲咖啡", "Fresh Angolan Filter Coffee", "1杯", 18]]),
    rest("ao-r-lub-3", "Miradouro Cristo Rei Café 基督山巅全景咖啡小馆", "Cristo Rei Viewpoint Terrace Lubango", "卢班戈·纳米贝", ["breakfast", "lunch"], "山巅30米基督像全景轻食", 4.5, 920, -14.9412, 13.5088, "坐落俯瞰整座卢班戈盆地的高耸30米白色基督像山巅！喝着冰凉安哥拉咖啡啃现烤葡式牛排包，脚下高原红顶城镇如微缩模型般铺展！", "下午逆光极佳，是打卡完坦达瓦拉顺路回城小憩的绝妙高台。", "Scenic hilltop café right beside Lubango's 30m Christ the King statue with sweeping valley panoramas.", [["山巅现烤葡式蒜香牛排包", "Cristo Rei Prego Roll", "1份", 44], ["热压火腿奶酪烤吐司", "Tosta Mista da Serra", "1份", 34], ["手工橙香海绵蛋糕", "Bolo de Laranja", "1块", 20], ["高原热卡布奇诺", "Highland Cappuccino", "1杯", 18]]),
    rest("ao-r-lub-4", "O Barril 卢班戈百年橡木桶老牌葡餐馆", "Restaurante O Barril Lubango", "卢班戈·纳米贝", ["lunch", "dinner"], "正宗葡式烤乳猪与炖肉老店", 4.5, 860, -14.9168, 13.4975, "卢班戈市民世代光顾的老字号葡萄牙家族餐厅，招牌慢烤脆皮乳猪（Leitão）、蒜蓉烤马介休鳕鱼与葡式土豆青菜汤（Caldo Verde）令人仿佛置身波尔图！", "份量惊人、性价比极高，冷凉高原夜喝一碗滚烫青菜香肠热汤暖进心窝。", "Classic Portuguese-Angolan tavern famous for crisp roast suckling pig, caldo verde soup, and hearty portions.", [["葡式慢烤金黄脆皮猪排配薯条", "Leitão Assado à Portuguesa", "1份", 78], ["经典葡式羽衣甘蓝香肠热汤", "Caldo Verde Tradicional", "1大碗", 32], ["蒜蓉橄榄油烤安哥拉鲜鱼", "Peixe Assado no Forno", "1份", 68], ["葡式焦糖鸡蛋布丁", "Pudim Flan Caseiro", "1份", 22]]),
    rest("ao-r-lub-5", "Praia das Miragens Grill 纳米贝海滨炭烤龙虾鲜鱼屋", "Restaurante Praia das Miragens Namibe", "卢班戈·纳米贝", ["lunch", "dinner"], "寒流大西洋渔港鲜烤海鲜", 4.6, 720, -15.1925, 12.1462, "从塞拉达莱巴发卡天路直降大西洋渔港纳米贝（莫萨梅德斯）！本格拉寒流送来极其肥美低价的大西洋冰洋鲜鱼、章鱼与螃蟹，人均70元实现海鲜盛宴！", "推窗即见粉红老建筑与沙漠边缘惊涛，鲜甜程度全安哥拉数一数二！", "Cold Benguela Current waters deliver phenomenal seafood in Namibe—sweet grilled crab, octopus, and crisp fish.", [["寒流大西洋炭烤肥美鲜海鱼", "Peixe Fresco do Namibe Grelhado", "1条", 64], ["蒜香黄油煎纳米贝鲜鱿鱼", "Lulas na Chapa com Alho", "1份", 66], ["纳米贝香料炖海蟹配米饭", "Caril de Caranguejo do Namibe", "1份", 78], ["冰镇恩戈拉拉格", "N'gola Beer Cold", "1瓶", 14]]),
    rest("ao-r-lub-6", "Lagoa do Arco Desert Kitchen 纳米贝奇岩拱门绿洲餐亭", "Arco Oasis Local Grill Namibe", "卢班戈·纳米贝", ["breakfast", "lunch"], "红沙漠奇岩绿洲乡野简餐", 4.4, 240, -15.7285, 12.1180, "藏在荒凉如火星的纳米贝红岩沙漠深处竟然有一片碧绿芦苇湖泊与砂岩巨拱！在绿洲驿站吃顿热炭烤山羊与现切甜瓜，宛如沙漠海市蜃楼！", "荒漠里极其难得的热食补给点，记得提前请司机告知备餐。", "Unforgettable oasis stop amid the red sandstone arches of Namibe Desert—grilled meat and cold drinks.", [["纳米贝沙漠炭烤山羊肉配米饭", "Cabrito Grelhado do Deserto", "1份", 58], ["现煎火腿煎蛋法棍路餐", "Sandes de Omelete e Fiambre", "1份", 34], ["沙漠绿洲冰镇西瓜甜瓜盘", "Fruta Fresca do Oásis", "1盘", 18], ["冰镇库卡或柠檬汽水", "Refrigerante / Cuca Gelada", "1罐", 14]]),
    rest("ao-r-lub-7", "Mercado do Lubango Grill 卢班戈高原菜场烤肉早茶摊", "Padaria & Grill do Mercado Lubango", "卢班戈·纳米贝", ["breakfast", "lunch"], "高原鲜果市集平价烟火早饭", 4.3, 390, -14.9195, 13.4995, "威拉高原盛产全安哥拉最脆甜的草莓、苹果、柑橘与玉米！逛完色彩绚烂的卢班戈早市，在街角饼屋吃热烤肉包配高原鲜果汁仅30元！", "顺道买一大袋几块钱的高原甜橘子带上盘山天路解渴防晕车。", "Bustling Lubango highland market stop—fresh orchard strawberries, hot savoury rolls, and crisp morning juice.", [["高原现烤牛肉酥皮热包", "Pão com Carne Assada", "1份", 32], ["炭火烤玉米棒配海盐", "Milho Assado na Brasa", "2根", 12], ["高原鲜榨甜橙百香果汁", "Sumo Natural de Laranja", "1大杯", 14], ["现切当季高原甜草莓柑橘", "Morangos e Tangerinas da Huíla", "1盒", 16]]),
  ]),
  days: [
    // Day 1
    day(
      "免签飞抵大西洋海湾罗安达：小黄本通关、办Unitel卡与罗安达岛落日首烤",
      "罗安达",
      "ao-luanda",
      110,
      0,
      "凭中国护照30天免签政策与强制国际黄热病小黄本丝滑降落罗安达！办妥Unitel/Africell实名流量卡、换宽扎现金，入住安全海风吹拂的罗安达岛，傍晚用一盘国民炭烤鱼Mufete配库卡啤酒迎接大西洋落日！",
      "请注意核实航班降落在全新内图博士国际机场（NBJ，距城42km）还是旧二月四日机场（LAD，距城6km）；落地后直接用Yango或预约接机直达海风习习的罗安达岛（Ilha de Luanda）最舒心安全。",
      "连住罗安达岛海风精品客栈或阿尔瓦拉德安全区旅舍。",
      [
        blk("13:00-14:45", "transit", "罗安达机场查验小黄本免签入境、办卡并乘Yango进罗安达岛", "Luanda Airport (NBJ/LAD) to Ilha de Luanda", -8.8584, 13.2312, 110, "Yango/机场接驳约Kz13,500(约110元)", "出示有效期6个月以上护照、往返机票、首晚酒店单与**黄热病小黄本**免费盖章入境！到达厅办Unitel/Africell实名卡并正规兑换宽扎现钞，乘Yango直赴海滨半岛。", "切勿接受航站楼外无牌陌生人换钱或拉黑车搭讪。", tg("Yango网约专车 / 客栈举牌接机", "罗安达国际机场(LAD 6km / NBJ新机场42km) → 罗安达岛安全海滨区", "连上本地SIM或机场Wi-Fi呼叫Yango专车，或提前请客栈安排一口价接机车", "LAD进城约20-35分钟，NBJ新机场进城约50-70分钟（视晚高峰拥堵而定）", "Kz9,000-Kz18,000", 110, "到达厅出口直接汇合Yango车辆或举牌司机，核对车牌后上车", "避开罗安达复杂市区换乘，直达治安最友好的大西洋海湾半岛。", "再次检查护照上的30天免签入境章日期是否清晰无误。")),
        blk("15:00-16:00", "checkin", "罗安达岛海风精品客栈入住安顿并换夏装", "Ilha de Luanda Guest House Check-in", -8.7865, 13.2265, 0, "住宿已计入酒店预算", "安顿行李，把护照原件与大额美元锁进房间保险柜，随身仅携护照复印件与当日宽扎零钞。", "顺便请前台协助确认第3天前往马兰热卡兰杜拉瀑布的Macon早班空调大巴票务。"),
        blk("16:15-17:45", "walk", "罗安达岛海滨半岛棕榈白滩漫步与远眺天际线", "Ilha de Luanda Beachfront Promenade", -8.7845, 13.2275, 0, "免费海滩漫步", "左手是波澜壮阔的蔚蓝大西洋白浪，右手是宁静停满帆船与摩天大楼剪影的罗安达海湾，海风驱散长途飞行倦意！", "白昼半岛治安平稳活跃，满是散步踢球的开朗安哥拉年轻人。"),
        blk("18:00-19:30", "meal", "Lookal Mar海滩露台首尝国民炭烤鱼Mufete与库卡冰啤", "Lookal Mar Ilha de Luanda", -8.7845, 13.2275, 90, "国民Mufete炭烤鱼拼盘+库卡啤酒约90元", "大快朵颐安哥拉最具代表性的海岸美食：木炭直烤鲜嫩海鱼配焦甜烤芭蕉、绵密煮木薯与红棕榈豆泥！", "夕阳将大西洋染成紫金琥珀色，浪漫治愈极了。"),
        blk("19:45-20:45", "walk", "海滨餐吧短程回栈与核查次日月球峡谷包车", "Ilha Evening Return", -8.7865, 13.2265, 0, "免费", "天黑后在主灯亮街短步或叫Yango直接回客栈门禁内，严守夜不出僻巷铁律。", "核对明早08:30出发串联圣米格尔古堡、城南外星月球峡谷与穆苏卢白沙洲的安排。"),
        blk("21:00-21:45", "free", "调试Google Translate葡语离线包与防蚊防护", "Portuguese App & Malaria Prep", -8.7865, 13.2265, 0, "免费", "睡前拉紧蚊帐并检查驱蚊液，早早休息倒清7小时时差。", "记住礼貌葡语：Bom dia（早安）、Obrigado（谢谢）、Quanto custa（多少钱）。"),
        blk("21:45-22:15", "walk", "海风露台短暂听浪放松安眠", "Atlantic Night Breeze", -8.7865, 13.2265, 0, "免费", "养精蓄锐准备明日惊艳全场的火星红岩海岸月球峡谷！", "定好07:30起床闹钟。"),
      ]
    ),
    // Day 2
    day(
      "罗安达大航海史诗与火星红崖：圣米格尔古堡、月球观景台峡谷与穆苏卢细白沙洲",
      "罗安达",
      "ao-luanda",
      155,
      35,
      "上午登上1576年矗立海湾高崖的圣米格尔古堡俯瞰全城、打卡埃菲尔风格铁宫与国菜红棕榈鸡，午后沿大西洋海岸南驰40公里直面被风雨雕琢成外星峡谷的“月球观景台（Miradouro da Lua）”与翡翠白滩穆苏卢沙洲！",
      "城南月球观景台与穆苏卢渡口完美串在同一条海岸南线上！包一台Yango半日专车或通过客栈约可靠司机，40分钟就从繁华葡非首都瞬间掉进赤红陡峭的火星悬崖世界。",
      "续住罗安达岛海风客栈。",
      [
        blk("07:45-08:30", "meal", "Pastelaria Alvalade现烤葡式蛋挞与浓醇安哥拉拿铁早茶", "Pastelaria Alvalade Luanda", -8.8288, 13.2375, 48, "蛋挞+烤吐司+热拿铁约48元", "品尝百年殖民留下的地道葡式清晨烟火气，顺手打包两只鸡肉馅角路上解馋。", "叫Yango 10分钟直奔海湾制高点百年古堡。"),
        blk("08:45-10:30", "attraction", "圣米格尔1576年百年海防古堡（Fortaleza de São Miguel）与铁宫外观", "Fortress of São Miguel & Palácio de Ferro", -8.8075, 13.2232, 35, "古堡门票约Kz4,000(约35元)", "步入安哥拉最古老的白色海崖军事堡垒，院内蓝白葡式瓷砖画（Azulejos）生动镌刻着四个世纪的大航海风云，城墙炮口俯瞰整片罗安达湾与岛屿绝美全景！顺路外观传为埃菲尔设计的优雅铁宫。", "切记远离毗邻总统府山丘方向拍照，仅拍摄古堡内部与海湾景观。"),
        blk("10:45-12:00", "attraction", "国家人类学博物馆与安哥拉传统部落面具艺术珍藏", "Museu Nacional de Antropologia Luanda", -8.8135, 13.2335, 15, "门票约Kz1,500(约15元)", "一小时精读安哥拉十余个古老民族的神秘木雕面具、乐器与农渔技艺，尤其震撼于乔奎族（Chokwe）精美绝伦的“思考者（O Pensador）”国宝雕像！", "逛完步行5分钟直达国民外婆家常菜院享正宗国菜！"),
        blk("12:15-13:30", "meal", "Quintal da Tia Maria外婆院落首尝红棕榈油国菜Muamba与木薯糊", "Quintal da Tia Maria Luanda", -8.8215, 13.2342, 74, "红棕榈炖鸡Muamba+花生木薯叶+猴面包果汁约74元", "体验最纯正的安哥拉灵魂滋味！浓香金红的棕榈油慢炖走地鸡配绵糯白木薯糊Funge，再喝一口清爽酸甜的野生猴面包果汁Múcua！", "餐毕乘预约专车沿海岸南下40公里奔赴火星奇观！"),
        blk("14:00-15:45", "attraction", "米拉杜罗月球观景台（Miradouro da Lua）：大西洋岸外星赤红侵蚀峰林", "Miradouro da Lua Cliffs Luanda", -9.2368, 13.0955, 115, "南线专车拼摊约115元，峡谷免费", "站在垂直悬崖木栈道上瞬间倒吸凉气——百万年大西洋海风与暴雨把沿海石灰岩和红粘土切割成无数尖锐锯齿峰塔与万丈深沟，一侧是火星红崖、另一侧是湛蓝巨浪！", "在悬崖小亭喝杯14元冰猴面包果汁，拍下安哥拉封面级奇观大片！"),
        blk("16:15-18:15", "attraction", "乘快艇15分钟登穆苏卢细白沙洲（Ilha do Mussulo）椰林日落漫步", "Mussulo Peninsula Boat & White Beach Sunset", -8.9420, 13.1085, 40, "公共渡艇往返约Kz5,000(约40元)", "返程顺抵贝菲卡码头乘15分钟快艇跨过平静泻湖踏上绵长洁白的穆苏卢棕榈沙岛！海水平静清透如玻璃，看满天紫霞缓缓铺过椰林，惬意得像度假天堂。", "18:15乘末班快艇返回码头由专车安全送回罗安达岛。"),
        blk("19:00-20:45", "meal", "Cais de Quatro海滩露台蒜蓉炭烤鲜鱿鱼与牛排夹包晚餐", "Cais de Quatro Ilha de Luanda", -8.7825, 13.2288, 86, "炭烤鲜鱿鱼+炸鲜虾角+恩戈拉冰啤约86元", "吹着大西洋晚风结束极度充实的罗安达首日，早早打包轻装备战明晨东进非洲第二大瀑布卡兰杜拉！", "把大件冗余行李可免费寄存客栈或随Macon巴士托运。"),
      ]
    ),
    // Day 3
    day(
      "东进马兰热奇岩瀑布带：Macon空调大巴穿行绿野、首探神秘彭戈安东戈黑石阵",
      "马兰热·卡兰杜拉",
      "ao-malanje-kalandula",
      180,
      0,
      "搭乘安哥拉口碑第一的Macon豪华空调长途大巴沿EN230公路一路东进高原省马兰热（380公里），下午包车抢先探秘仿佛外星黑曜石巨舰舰队般拔地而起的“彭戈安东戈黑石山（Pedras Negras）”！",
      "罗安达至马兰热约5.5小时柏油路（Macon早班06:30发车约中午12:00抵达）。彭戈安东戈黑石阵曾是17世纪传奇女皇恩津加（Rainha Nzinga）抗击葡萄牙殖民者的天然石堡圣山，气势极其诡谲磅礴！",
      "连住马兰热老牌稳健酒店或卡兰杜拉瀑布村绿荫客舍。",
      [
        blk("06:00-12:00", "transit", "搭乘Macon豪华空调巴士东行380公里穿越北宽扎直抵马兰热省府", "Luanda to Malanje Macon Coach (380km)", -9.5405, 16.3412, 95, "Macon空调对号大巴约Kz11,500(约95元)", "迎着晨曦离开拥堵首都，沿EN230经过恩达拉坦多云雾山谷与翠绿棕榈蕉林，约5.5小时平稳舒爽抵达马兰热！", "中途服务区可买热炸甜芭蕉与新鲜菠萝解馋。", tg("Macon豪华空调城际大巴", "罗安达Macon东行总站 → 恩达拉坦多(N'dalatando) → 马兰热(Malanje，380km)", "提前1天在罗安达Macon营业点持护照购早班06:30空调对号座", "每日多班，06:30早班约12:00抵马兰热", "Kz10,500-Kz12,500", 95, "罗安达Viana/市区指定Macon候车厅发车，直达马兰热中心Macon客运站", "安哥拉全境最准点、安全、有空调与行李签的国民长途巴士品牌。", "车厢冷气较足备一件长袖卫衣，随身小包放好护照原件与相机。")),
        blk("12:15-13:00", "checkin", "马兰热酒店安顿并敲定可靠本地包车司机联游黑石山与大瀑布", "Malanje Hotel Check-in & Local Driver", -9.5405, 16.3412, 0, "住宿已计入酒店预算", "安顿好行李，通过酒店前台敲定熟悉路况的本地包车司机（今天下午去彭戈安东戈黑石山，明天全天深度玩卡兰杜拉上下双视角！）。", "带齐饮水、广角镜头与防晒帽立即出发！"),
        blk("13:10-14:00", "meal", "Palanca Negra省府老牌馆红酒炖嫩山羊午餐", "Restaurante Palanca Negra Malanje", -9.5405, 16.3412, 74, "马兰热红酒炖山羊+木薯糊+饮品约74元", "大口品尝马兰热当地招牌红酒慢炖山羊肉，补充充沛体力奔赴奇石秘境！", "14:15准点发车向西110公里直插彭戈安东戈神秘黑石山！"),
        blk("14:15-15:45", "drive", "穿行卡库索稀树草原远眺黑石巨兽刺破天际", "Drive Malanje via Cacuso to Pungo Andongo (110km)", -9.6650, 15.5880, 85, "下午拼包车摊销约85元", "当一望无际的平坦金绿稀树草原正中央骤然耸起绵延数十公里、高达两百米漆黑如炭的巨型砾岩怪峰群时，整车人都会惊呼仿佛闯入外星魔幻电影！", "驶入黑石环绕的古老村落彭戈安东戈中心。"),
        blk("16:00-17:45", "attraction", "彭戈安东戈黑石山（Pedras Negras）奇岩登高、女皇恩津加足印石与夕阳石林", "Black Rocks of Pungo Andongo & Queen Nzinga Footprint", -9.6685, 15.5865, 0, "免费地质奇观(可给本地带路青年小费约20元)", "漫步在亿万年沉积岩风化成的黑褐巨人石峰迷宫之间，探访传为抗葡女英雄恩津加女王留下的神秘岩石足印与17世纪古堡废墟，夕阳把漆黑峭壁镶上一层炽热金边！", "无人机爱好者的天堂（注意避开村落头顶与军事禁区），光影恢弘震撼！"),
        blk("18:00-19:30", "drive", "迎着紫红高原晚霞平稳返抵马兰热", "Return Drive to Malanje", -9.5405, 16.3412, 0, "已含下午包车", "日落前后平稳回到马兰热城区，彻底被安哥拉毫无游客拥挤感的纯粹荒野奇观圈粉！", "明天全天将献给全非洲最被低估的世界级飞瀑——卡兰杜拉大瀑布！"),
        blk("19:45-21:00", "meal", "马兰热烤肉馆传统Calulu干鱼炖菜与恩戈拉冰啤晚餐", "Malanje Dinner Grill", -9.5442, 16.3485, 68, "传统Calulu/烤鸡+恩戈拉啤酒约68元", "吃顿热饭早早休眠，把防水相机袋与防滑涉水鞋备好，明天我们要徒步下到105米雷鸣瀑布正谷底拥抱漫天双彩虹！", "核对明早07:30发车时间。"),
      ]
    ),
    // Day 4
    day(
      "非洲第二大飞瀑震撼全览：卡兰杜拉百米宽瀑悬崖上帝视角 + 谷底彩虹雨林徒步",
      "马兰热·卡兰杜拉",
      "ao-malanje-kalandula",
      135,
      30,
      "安哥拉核心7日自然大高潮！驱车85公里直扑马蹄形宽逾400米、高105米的非洲水量第二大瀑布——卡兰杜拉大瀑布（Quedas de Kalandula）！上午先占绝壁高台拍满幅雷鸣水帘，下午沿热带雨林石径下切谷底仰望漫天彩虹与腾空雾浪！",
      "比维多利亚瀑布少了九成九游客，却拥有几乎同样令人腿软的百米万马奔腾气势！最妙的是既能免费站在悬崖边缘平视水墙，又能花十几元请村里向导带路沿着湿滑雨林野径一路下抵谷底乱石滩近距离仰拍瀑布雨幕！",
      "夜宿卡兰杜拉瀑布村绿荫客舍（或Pousada悬崖观瀑酒店），独享清晨无人瀑布薄雾。",
      [
        blk("07:00-07:45", "meal", "Pastelaria Malanje现烤热吐司、肉馅角与浓缩咖啡启程", "Pastelaria Central Malanje", -9.5425, 16.3445, 42, "热吐司+肉角+黑咖啡约42元", "迎着凉爽清朗的高原晨光吃饱早茶，08:00由包车司机直驱85公里东北方卡兰杜拉大瀑布！", "穿防滑速干涉水鞋、带轻便雨衣与手机相机防水罩。"),
        blk("08:00-09:30", "drive", "穿行卢卡拉河谷绿野85公里直抵卡兰杜拉瀑布悬崖", "Drive Malanje to Kalandula Falls (85km)", -9.0758, 16.0025, 135, "全天包车拼摊约135元", "远远在几公里外便看见一道冲霄而起的雪白水雾柱飘浮于翠绿莽原之上，雷鸣般的咆哮声愈发震耳欲聋！", "09:30趁着上午完美顺光抵达正对瀑布主面的观瀑悬崖！"),
        blk("09:30-11:45", "attraction", "卡兰杜拉大瀑布（Quedas de Kalandula）400米宽幅悬崖全景与多重彩虹", "Kalandula Falls Upper Cliff Viewpoints", -9.0748, 16.0032, 0, "瀑布悬崖区免费开放(可支持本地向导小费约30元)", "立于红砂岩悬崖边缘，目睹宽逾400米的卢卡拉河水化作无数条雪白银龙轰然砸落105米深绿幽谷！顺光下的瀑布谷底常同时架起两道饱满硕大的七色彩虹，四周竟几乎没有其他外国游客，震撼到起鸡皮疙瘩！", "从悬崖左侧慢步绕行至瀑布唇口顶缘，亲观大河在脚边瞬间跌落的狂暴力量！"),
        blk("12:00-13:15", "meal", "Pousada Calandula观瀑露台边听瀑布雷鸣边享红棕榈炖鸡午宴", "Restaurante Pousada Calandula", -9.0758, 16.0025, 84, "红棕榈炖鸡/烤河鱼+库卡冰啤约84元", "全非洲最具性价比的顶级瀑布景观午宴：端着冰爽库卡啤酒、听着轰隆水雷声大啖热腾腾安哥拉国菜！", "餐毕休整20分钟，换上防滑凉鞋准备下午最热血的谷底雨林探险！"),
        blk("13:45-16:30", "attraction", "随村落向导穿越热带雨林陡径直下卡兰杜拉谷底仰望百米银瀑水雾", "Kalandula Falls Bottom Gorge Rainforest Hike", -9.0732, 16.0048, 30, "瀑布村当地青年安全向导费约30元", "沿着隐藏于瀑布西侧浓密雨林中的泥石小道小心下切百米深谷！站在水花四溅的巨石滩上仰视如天河倾泻的105米水幕迎面砸来，全身瞬间被清凉彩虹水雾淋透却畅快淋漓到想仰天长啸！", "谷底湿滑青苔极多，务必牵稳向导手并穿防滑抓地鞋、严密包裹相机防进水！"),
        blk("16:45-18:00", "checkin", "卡兰杜拉瀑布村绿荫客舍入住洗热水澡换干衣", "Kalandula Village Guesthouse Check-in", -9.0985, 15.9682, 0, "住宿已计入酒店预算", "冲去满身水雾泥点换上干爽舒适长袖，端杯热茶整理今天拍爆存储卡的百米神级彩虹瀑布大片！", "静谧小镇几乎零商业喧嚣，夜风清爽宜人。"),
        blk("18:30-20:15", "meal", "瀑布村烤鸡铺38元明火炭烤鸡配木薯糊与甜芭蕉晚餐", "Kalandula Village Grill", -9.0985, 15.9682, 54, "明火烤鸡+木薯糊+炸甜芭蕉+百香果汁约54元", "用一顿极其地道烟火气的乡村烤鸡大餐庆祝安哥拉瀑布登顶！明晨返程罗安达途中顺游神秘穆索科峡谷或重返大西洋休整。", "早睡放松今日爬上爬下的双腿。"),
      ]
    ),
    // Day 5
    day(
      "马兰热晨雾归途：卡兰杜拉晨曦告别、恩达拉坦多植物园与重返罗安达休整",
      "罗安达",
      "ao-luanda",
      155,
      15,
      "清晨最后看一眼朝雾蒸腾的卡兰杜拉百米瀑布，返回马兰热搭乘空调大巴一路西归罗安达！中途途经绿意葱郁的北宽扎省府恩达拉坦多（安哥拉唯一百年热带植物园所在），傍晚顺利回到罗安达准备次日南下优雅海岸本格拉！",
      "这一天顺畅完成马兰热东线往返闭环，回罗安达当晚既能好好洗净瀑布湿鞋，又可提前确认明后日奔赴南部双子海滨城本格拉/洛比托与卢班戈发卡天路的完美衔接。",
      "夜宿罗安达老城/海滨安全客栈。",
      [
        blk("07:00-07:45", "walk", "卡兰杜拉瀑布最后一次晨曦水雾告别与村口早饭", "Kalandula Dawn Mist Farewell", -9.0758, 16.0025, 36, "简早与咖啡约36元", "清晨阳光初升，瀑布腾起的白色水雾宛如巨龙云海在绿色莽原上翻涌，按完最后几张晨曦剪影即启程返抵马兰热！", "1小时车程平稳回到马兰热城中心Macon巴士总站。"),
        blk("08:30-10:00", "drive", "卡兰杜拉返回马兰热总站补给热面包与水果", "Drive Kalandula to Malanje Station", -9.5405, 16.3412, 60, "拼车返马兰热约60元", "抵达马兰热Macon总站办妥午班空调大巴登车手续，顺手在街角买几只热肉馅角与一串甜小芭蕉当路上零食。", "大巴发车准点，提前30分钟到站候车。"),
        blk("10:30-16:30", "transit", "Macon空调大巴沿EN230西返罗安达途经恩达拉坦多苍翠山林", "Malanje via N'dalatando to Luanda Macon Coach (380km)", -8.8295, 13.2368, 95, "Macon豪华空调大巴约Kz11,500(约95元)", "沿着翠绿起伏的北宽扎咖啡山谷与云雾森林一路西归，经过盛产甘蔗与热带鲜果的恩达拉坦多，约16:30平稳返回首都罗安达！", "下车直接用Yango 15分钟回安全绿区客栈入住洗尘。", tg("Macon豪华空调大巴", "马兰热总站 → EN230国道 → 恩达拉坦多 → 罗安达东站(380km)", "前一日抵马兰热时即提前买妥今日10:30返程对号票确保有座", "约5.5-6小时全白昼平稳行驶，傍晚前回到罗安达", "Kz10,500-Kz12,500", 95, "马兰热中心Macon客运大厅检票登车，安检行李规范有序", "避免走夜路的最优午间返都班次。", "如希望省去次日再坐巴士去本格拉，亦可今晚直接查询明日罗安达飞本格拉(BUG)/卡通贝拉(CBT)的TAAG早班机！")),
        blk("16:45-17:45", "checkin", "罗安达安全区客栈回住洗去瀑布湿尘与整理行李", "Luanda Repack & Laundry", -8.8295, 13.2368, 0, "住宿已计入酒店预算", "洗个舒服热水澡把湿泥徒步鞋晾干，核对明日南下本格拉的Macon早班空调车（或TAAG短飞卡通贝拉1小时机票）凭证。", "顺便给手机Unitel/Africell流量余额查查余量。"),
        blk("18:00-18:45", "walk", "罗安达老城Kero超市补货与漫步海滨大道灯火初上", "Luanda Marginal Dusk Stroll", -8.8115, 13.2305, 15, "超市补买大瓶水与饼干约15元", "在现代明亮的Kero大超市采购明日南行路粮，感受黄昏时分海滨大道微咸凉爽的大西洋海风。", "注意日落后即刻叫Yango前往晚餐厅。"),
        blk("19:00-20:45", "meal", "Churrasqueira Baía明火炭烤猪肋排与黑豆饭能量大餐", "Churrasqueira da Baía Luanda", -8.8148, 13.2345, 78, "明火猪肋排+黑豆饭+库卡冰啤约78元", "大口啃香喷喷炭火猪肋排回满体力，庆祝完成东线卡兰杜拉百米瀑布与黑石山双奇观！", "早睡备战明早一路向南奔赴全安哥拉最温柔迷人的葡式海滨古城——本格拉与洛比托！"),
        blk("21:00-21:30", "free", "检查明日南赴本格拉车票/登机牌并定闹钟", "Benguela Departure Prep", -8.8295, 13.2368, 0, "免费", "带好护照原件与防晒泳装，迎接未来两天的果冻蓝湾与殖民海滨慢生活！", "安稳入眠。"),
      ]
    ),
    // Day 6
    day(
      "南赴大西洋温柔古城：罗安达短飞/高速直抵本格拉、百年粉墙街区与莫雷纳夕阳海滨",
      "本格拉·洛比托",
      "ao-benguela-lobito",
      580,
      0,
      "告别拥堵首都一路南下安哥拉最优雅温婉的海滨度假之城——本格拉（Benguela）！乘TAAG安哥拉航空仅1小时直抵卡通贝拉（或Macon高速南线），下午漫步始建于1617年的粉墙殖民古城与棕榈婆娑的莫雷纳白沙滩！",
      "罗安达至本格拉/卡通贝拉（CBT）乘TAAG内陆航班仅55分钟（提前买常仅480-620元！比陆路8小时省整整一天）；一落地就能切身感受到本格拉治安舒心、微风清凉与满城优雅的老葡萄牙风韵！",
      "连住本格拉莫雷纳海风殖民客栈或洛比托沙嘴阳光民宿。",
      [
        blk("07:15-08:15", "meal", "罗安达早餐退房并乘Yango赴机场国内出发厅", "Luanda Morning Departure to Domestic Terminal", -8.8584, 13.2312, 85, "早餐+Yango赴机场约85元", "轻松吃过热早餐直赴机场办理南飞卡通贝拉（Catumbela, CBT，服务本格拉与洛比托双城）国内登机手续。", "国内段托运23kg充裕，提前90分钟到机场即可。"),
        blk("09:45-10:45", "transit", "TAAG安哥拉航空仅55分钟沿海飞抵卡通贝拉机场直入本格拉古城", "Flight Luanda to Catumbela (CBT) + Transfer to Benguela", -12.4792, 13.4868, 495, "TAAG国内早鸟机票约440元+25分钟出租至本格拉约55元", "沿着碧蓝大西洋与红色海岸峭壁低空飞翔不到一小时即降落整洁现代的卡通贝拉机场（CBT），25分钟出租直抵本格拉海滨！", "预算更紧者亦可改乘Macon 06:00南行大巴（约135元，7.5小时傍晚抵本格拉）。", tg("TAAG安哥拉国内航班 + 25km机场短驳", "罗安达 LAD/NBJ → 卡通贝拉 CBT (55分钟) → 本格拉莫雷纳海滩(22km)", "提前3-6周于taag.com官网预订早鸟特价票，CBT机场门外正规蓝白出租一口价Kz6,500抵本格拉", "每日早晚多班，09:45起飞10:45落地极其轻松", "约Kz55,000机票+Kz6,500出租", 495, "CBT航站楼袖珍有序，出大厅门外即停满通往本格拉与洛比托的正规出租", "用不到五百元换回整整一天宝贵海滨慢时光，彻底告别8小时长途疲惫。", "抵达后顺便确认后天自本格拉南上卢班戈高原的Macon巴士或拼车班次。")),
        blk("11:30-12:30", "checkin", "莫雷纳海风殖民客栈入住与初拥本格拉清爽海风", "Residencial Praia Morena Check-in", -12.5762, 13.3945, 0, "住宿已计入酒店预算", "踏入白墙红瓦、干净清幽的海滨小城瞬间心情大好，换上短袖凉鞋步行直奔古老城心！", "这里空气清爽毫无首都拥堵尾气，步行极安全惬意。"),
        blk("12:45-14:00", "meal", "Sabores de Benguela老街地道黑豆炖肉Feijoada与木薯鸡", "Restaurante Sabores de Benguela", -12.5802, 13.4048, 66, "安哥拉黑豆炖肉饭+青菜+姜饮约66元", "在充满葡式老瓷砖的家庭小馆大快朵颐鲜香浓稠的安哥拉经典黑豆炖肉饭，吃出最纯正的中部港城味道。", "饭后漫步两百米即抵1748年圣母老教堂！"),
        blk("14:15-16:30", "attraction", "本格拉1748年波普洛圣母白教堂、国家考古博物馆与老城粉墙骑楼漫步", "Igreja de Nossa Senhora do Pópulo (1748) & National Archaeology Museum", -12.5782, 13.4042, 15, "博物馆小额门票约15元", "探访安哥拉最古老的18世纪巴洛克洁白教堂与曾作为百年海港海关的考古博物馆（珍藏数万年前石器与大西洋古锚），沿途满是鹅黄、粉红、天蓝的复古葡式老骑楼！", "阳光柔美、游人稀少，宛如私享一座静谧非洲版哈瓦那老城。"),
        blk("16:45-18:15", "walk", "莫雷纳棕榈海滩大道夕阳散步与大西洋冲浪浪花", "Praia Morena Sunset Promenade Benguela", -12.5745, 13.3915, 0, "免费海滩长廊", "沿着宽阔整洁的莫雷纳海滨椰林大道散步，看当地青年在晚霞下踢沙滩足球、红日缓缓坠入湛蓝大西洋海平线！", "整个海滩弥漫着热烈友善的安哥拉生活气息。"),
        blk("18:45-20:30", "meal", "Tudo na Brasa海滨炭火大虎虾与嫩牛臀排狂欢夜宴", "Tudo na Brasa Benguela", -12.5758, 13.3962, 90, "炭烤大虎虾+嫩牛排分享+库卡鲜啤约90元", "大口咬下外焦里弹的本格拉现烤大西洋大虎虾与焦香Picanha牛排，喝一口16元鲜啤简直太幸福了！", "明天全天打卡全安哥拉颜值第一的“蓝湾果冻海”与百年本格拉铁路大西洋起点洛比托！"),
      ]
    ),
    // Day 7
    day(
      "安哥拉颜值第一碧海双珠：蓝湾（Baía Azul）三连月牙果冻海 + 洛比托百年沙嘴铁路终点",
      "本格拉·洛比托",
      "ao-benguela-lobito",
      115,
      0,
      "核心7日舒爽蓝海收官！上午驱车30公里南下令人惊呼媲美地中海的“蓝湾（Baía Azul）”与法尔塔湾三连月牙果冻白沙滩畅泳放空，下午北上邻城洛比托打卡中国承建重建的百年本格拉铁路起点与狭长海滨沙嘴海鲜夜！",
      "蓝湾拥有三弯紧密相连的洁白细沙月牙湾与澄澈绿松石海浪，完全没有过度开发；洛比托的雷斯廷加沙嘴（Restinga）伸入大西洋5公里，一边是大洋怒涛、一边是平静帆港，极其出片。",
      "续住本格拉莫雷纳客栈或换住洛比托雷斯廷加沙嘴民宿。",
      [
        blk("08:00-08:45", "meal", "Pastelaria Morena海滨葡式蛋挞、鲜虾角与冰拿铁早茶", "Pastelaria Praia Morena", -12.5772, 13.3958, 46, "蛋挞+鲜虾角+冰拿铁约46元", "面朝晨光蔚蓝海面享地道葡式早茶，09:00乘预约本地包车南下仅30分钟直达绝美蓝湾！", "带上泳衣、浮潜镜、沙滩巾与防晒霜。"),
        blk("09:30-12:45", "attraction", "蓝湾（Baía Azul）与法尔塔湾（Baía Farta）三连月牙翡翠果冻海滩畅泳放空", "Baía Azul & Baía Farta Turquoise Crescent Bays", -12.7185, 13.2495, 65, "包车拼摊南下往返约65元，海滩免费", "沿着红褐海崖公路一转弯，三弯惊艳到失真的蒂芙尼蓝清澈月牙白滩豁然眼前！海水清冽纯净、白沙细柔无礁石，一头扎进碧波畅游晒太阳彻底洗去所有奔波疲倦！", "顺道登崖顶俯拍整个三连弯月海岸线，颜值毫不输撒丁岛与阿马尔菲！"),
        blk("13:00-14:15", "meal", "Baía Azul海崖露台鲜烤海鱼Mufete与鲜榨芒果汁午宴", "Restaurante Baía Azul Benguela", -12.7185, 13.2495, 84, "蓝湾炭烤鱼拼盘+芒果汁约84元", "吹着清凉印度洋——哦不，南大西洋本格拉海风大啖刚出炉炭烤鲜鱼，核心7日惬意到让人想原地旅居！", "餐毕驱车经本格拉北上35公里直抵双子海港城洛比托！"),
        blk("14:45-16:30", "attraction", "洛比托传奇百年“本格拉铁路”大西洋起点站与大航海海港风情", "Lobito Historic Benguela Railway Terminus & Old Port", -12.3568, 13.5455, 50, "赴洛比托往返车费约50元，参观免费", "站在由中国铁建全新现代化重建的1344公里大西洋铁路总起点（昔日贯通中非铜带的传奇干线！），在站前复古咖啡吧喝杯咖啡感受跨世纪中非铁路纽带的震撼力量！", "随后驶上全长5公里、宛如海上丝带般的雷斯廷加狭长沙嘴（Restinga）！"),
        blk("16:45-18:15", "walk", "洛比托雷斯廷加狭长沙嘴夕阳灯塔与1933年殖民建筑群漫步", "Restinga Sandspit Sunset Walk Lobito", -12.3395, 13.5622, 0, "免费海滨沙嘴", "沙嘴最窄处仅百余米，走几步就能同时把左侧翻腾大西洋红日浪花与右侧平静如镜的红树林海湾装进取景框！", "顺看百年粉白复古Terminus老酒店与彩绘渔舟泊岸。"),
        blk("18:30-20:15", "meal", "Restinga沙嘴水岸海鲜馆蒜蓉炭烤章鱼与海鲜烩饭收官晚宴", "Restaurante Restinga Mar Lobito", -12.3455, 13.5565, 92, "炭烤章鱼+葡式海鲜烩饭分享+冰啤约92元", "大西洋寒流孕育出的弹牙嫩章鱼配浓郁番茄海鲜烩饭，为圆满收官核心7日干杯！", "明日正式迈入延长8日全安哥拉最狂野壮丽的地质天花板——南上威拉高原卢班戈、发卡天路与纳米贝大沙漠！"),
        blk("20:30-21:15", "free", "整理防寒薄羽绒与核对明早发往高原城卢班戈的Macon大巴", "Lubango Highland Prep", -12.5762, 13.3945, 0, "免费", "明天将从海平面0米一路攀升至海拔1760米的凉都卢班戈，取出长袖外套防高原夜晚凉风！", "早睡充电。"),
      ]
    ),
    // Day 8
    day(
      "一路攀升威拉高原：本格拉乘Macon大巴南抵凉都卢班戈、基督山巅全景初见",
      "卢班戈·纳米贝",
      "ao-lubango-namibe",
      115,
      0,
      "正式踏上延长8日史诗地质大戏！上午乘舒适Macon空调大巴从大西洋海平面一路盘山爬升375公里，午后稳抵海拔1760米、气候宛如春城昆明的安哥拉高地明珠——卢班戈（Lubango），傍晚登30米山巅白色基督像俯瞰全城！",
      "本格拉至卢班戈全柏油EN105高原公路沿途地貌剧变：从沿海巨型猴面包树仙人掌带跃升至绿荫起伏的威拉高原牧场（约5小时车程）。傍晚抵达即刻享受到零蚊虫、空气清冽香甜的绝佳高原体感！",
      "连住卢班戈卡斯珀高原花园旅舍或威拉红瓦精品客栈。",
      [
        blk("07:00-07:45", "meal", "本格拉清晨简早与抵Macon车站候车南行", "Benguela Macon Bus Terminal", -12.5825, 13.4085, 38, "早饭咖啡约38元", "提前30分钟抵达本格拉Macon大巴总站办理行李托运，登上干净舒畅的空调大巴向南进发！", "备好几只路上解馋的甜橘子与矿泉水。"),
        blk("08:00-13:15", "transit", "Macon空调巴士沿EN105高原大道攀升1760米直抵凉都卢班戈", "Benguela to Lubango Macon Coach (375km)", -14.9162, 13.4968, 95, "Macon空调对号大巴约Kz11,500(约95元)", "窗外从炎热干旱的猴面包树荒丘节节抬升为翠绿清凉的威拉高山草甸与松柏林带，一踏下车门瞬间被清冽爽朗的22°C春风拥抱！", "下车乘短途出租10分钟入驻口碑第一的卡斯珀高原花园客栈！", tg("Macon豪华空调城际巴士", "本格拉Macon总站 → EN105国道 → 基隆格斯 → 卢班戈总站(375km)", "提前1天在本格拉Macon窗口持护照购08:00空调座票", "每日早班发车，全程约5-5.5小时午后13:15抵卢班戈", "Kz10,500-Kz12,500", 95, "本格拉市区Macon站准点发车，直达卢班戈市中心总站", "沿途大高原爬升风景极其壮观，平稳经济且直达卢班戈市区。", "抵达后第一时间通过Casper客栈敲定明后四天包车串联坦达瓦拉大裂谷、发卡天路、纳米贝沙漠与红泥部落！")),
        blk("13:30-14:30", "checkin", "卢班戈卡斯珀高原花园客栈入住与制定威拉裂谷沙漠四日包车方案", "Casper Lodge Lubango Check-in", -14.9185, 13.4925, 0, "住宿已计入酒店预算", "安顿行李换上清爽薄外套，向口碑极佳的双语前台敲定熟悉山路与沙漠沙丘的持证四驱本地司机！", "卢班戈治安极度安宁温和，白昼在林荫老城漫步非常舒心。"),
        blk("14:35-15:30", "meal", "Kimbo do Soba威拉高原第一顿牧场炭烤嫩牛排午餐", "Kimbo do Soba Lubango", -14.9145, 13.4952, 86, "250g威拉牧场牛排+卢班戈原产恩戈拉冰啤约86元", "在恩戈拉啤酒原产地喝一口最新鲜的冰镇原浆，配汁水四溢的高原草饲嫩牛排，畅快无比！", "饭后叫车15分钟直攀俯瞰全城的地标山巅！"),
        blk("16:00-18:00", "attraction", "卢班戈30米白色山巅基督像（Cristo Rei）俯瞰全盆地夕照全景", "Cristo Rei Statue Lubango (2130m)", -14.9412, 13.5088, 20, "往返出租拼摊约20元，山顶免费", "沿着松林盘山道登上海拔2130米山巅，仰望1957年仿里约建成的30米雪白大理石基督像张开双臂拥抱整座红瓦盆地！山顶咖啡露台喝一杯热卡布奇诺看万家灯火渐次亮起！", "风大微凉务必披好防风夹克。"),
        blk("18:30-20:15", "meal", "O Barril老牌葡式馆羽衣甘蓝香肠热汤与脆皮烤乳猪晚宴", "Restaurante O Barril Lubango", -14.9168, 13.4975, 88, "葡式脆皮烤乳猪+青菜热汤约88元", "海拔近两千米的凉夜里，一碗滚烫鲜香的Caldo Verde青菜香肠汤配酥脆烤乳猪把幸福感直接拉满！", "早早养精蓄锐，明天将迎来全安哥拉最令人腿软惊叹的双重王炸——坦达瓦拉千米绝壁大裂谷+塞拉达莱巴56道发卡天路！"),
        blk("20:30-21:15", "free", "给广角长焦充好电准备明日非洲最美发卡公路大片", "Tundavala & Leba Pass Prep", -14.9185, 13.4925, 0, "免费", "确认明早07:30出发避开午后裂谷起云，抢占坦达瓦拉大裂谷绝壁晨光！", "高原凉夜盖着棉被睡得格外香甜。"),
      ]
    ),
    // Day 9
    day(
      "安哥拉地质巅峰双绝：坦达瓦拉千米裂谷绝壁云海 + 俯冲世界级塞拉达莱巴发卡天路直抵纳米贝",
      "卢班戈·纳米贝",
      "ao-lubango-namibe",
      240,
      0,
      "终极震撼的一天！清晨登上高达2200米的坦达瓦拉大裂谷绝壁（Fenda da Tundavala）俯瞰千米垂直断崖与浩瀚纳米贝沙漠平原，午后驾乘传奇公路——塞拉达莱巴（Serra da Leba）令人屏息的56道绝壁发卡天路一口气俯冲千米直抵大西洋岸纳米贝！",
      "塞拉达莱巴盘山天路印在安哥拉纸币背面，被公认为整个非洲工程最险峻壮美的盘山奇观！走完坦达瓦拉再由天路一气呵成下抵纳米贝（莫萨梅德斯）看大西洋渔港日落，视觉反差强到窒息！",
      "连住纳米贝（莫萨梅德斯）大西洋海滨粉红客栈或奇岩拱门绿洲营地。",
      [
        blk("07:00-07:45", "meal", "卢班戈早市饼屋烤肉包、甜草莓与鲜橙汁启程", "Lubango Market Bakery", -14.9195, 13.4995, 42, "高原烤肉包+草莓+鲜橙汁约42元", "带着刚从早市买的脆甜高原柑橘登上包车四驱，07:45出发仅25分钟直冲海拔2200米绝壁之巅！", "清晨裂谷空气最通透少云，切忌拖到中午大雾封崖！"),
        blk("08:15-10:45", "attraction", "坦达瓦拉大裂谷（Tundavala Gap）千米垂直红砂岩绝壁与史诗云海全景", "Tundavala Fissure & 1000m Escarpment", -14.8235, 13.3812, 0, "免费国家级自然奇观", "踏出车门走近毫无围栏遮挡的2200米垂直大断崖——大地在这里被上帝巨斧骤然劈开一公里深渊！脚下云海翻腾、远处红褐色的纳米贝荒漠与大西洋微光如神迹般铺展数百公里！", "沿平缓巨石崖边小心漫步打卡不同裂缝机位，切记远离悬崖碎石边缘注意安全！"),
        blk("11:15-12:15", "meal", "卢班戈Casper花园早午餐休整并启程西下塞拉达莱巴天路", "Casper Garden Bistro Lubango", -14.9185, 13.4925, 76, "高原牛柳/披萨+手冲约76元", "回城加满油吃饱热餐，装好全部行李沿着EN280景观大道向西仅45公里直扑安哥拉纸币封面奇观！", "提醒司机在塞拉达莱巴崖顶最高观景台（Miradouro da Serra da Leba）预留充足航拍与摄影时间！"),
        blk("12:45-14:30", "attraction", "塞拉达莱巴发卡天路（Serra da Leba Pass）崖顶俯瞰与千米盘山俯冲奇旅", "Serra da Leba Hairpin Pass Viewpoint & Descent", -15.0762, 13.2355, 240, "四驱包车赴纳米贝拼摊日均约240元，公路免费", "立于海拔1845米崖顶俯瞰脚下层层叠叠、如银蛇般在翠绿垂直绝壁间极限折返的数十道发卡弯公路与白色山瀑，震撼到词穷！随即随车沿56道发卡急弯一路盘旋骤降千米进入炽热苍茫的纳米贝沙漠门户！", "半小时内海拔暴降1100米，气温由20°C跃升至28°C，植被瞬间由高山森林变为巨型猴面包树与荒漠！"),
        blk("14:45-16:45", "drive", "穿行奇特红土荒原与百岁兰荒漠直抵大西洋渔港纳米贝（莫萨梅德斯）", "Drive Serra da Leba Base to Namibe (140km)", -15.1945, 12.1485, 0, "含于四驱包车", "笔直丝滑柏油路切过荒凉壮美的纳米贝沙漠平原，路旁渐渐冒出只有纳米布沙漠独有的远古活化石植物——千岁兰（Welwitschia）！傍晚终见蔚蓝大西洋与粉红优雅的葡式古港纳米贝！", "办理海滨客栈入住，瞬间切换回清爽微咸的海洋空气！"),
        blk("17:00-18:15", "checkin", "纳米贝大西洋海滨客栈入住与米拉热斯海湾红岩日落漫步", "Namibe Beachfront & Praia das Miragens Sunset", -15.1925, 12.1462, 0, "入住与海滩漫步免费", "欣赏沙漠与冷流大西洋交汇的奇异清透黄昏光影，海鸥成群盘旋老殖民防波堤与19世纪粉红老教堂！", "在安哥拉这片极少外国旅人踏足的西南海角，彻底享受纯粹原始的世界尽头感！"),
        blk("18:45-20:30", "meal", "Praia das Miragens海滨馆大西洋寒流炭烤肥鲜海鱼与炖海蟹晚宴", "Restaurante Praia das Miragens Namibe", -15.1925, 12.1462, 88, "炭烤鲜海鱼+纳米贝香料海蟹+恩戈拉啤酒约88元", "受南极本格拉寒流恩赐，纳米贝海鲜鲜甜肥美冠绝安哥拉且便宜实在！早睡备战明早深入人迹罕至的纳米贝红沙丘、奇岩拱门绿洲与千年千岁兰荒漠！", "确认明早08:00四驱南下通布瓦与阿科拱门绿洲装备。"),
      ]
    ),
    // Day 10
    day(
      "安哥拉版火星红沙漠：纳米贝阿科奇岩拱门绿洲、百岁兰古植物与通布瓦红沙入海",
      "卢班戈·纳米贝",
      "ao-lubango-namibe",
      240,
      0,
      "深入纳米布古老沙漠最鲜为人知的安哥拉北段！清晨乘四驱车南下探寻荒漠深处匪夷所思的“阿科奇岩红砂岩大拱门与沙漠芦苇绿洲（Lagoa do Arco）”，亲访千岁兰古植物群，下午追寻通布瓦（Tômbwa）绵延巨型红沙丘直抵大西洋！",
      "与游客如织的纳米比亚苏丝斯黎同属一片地球最古老沙漠，安哥拉纳米贝沙漠却几乎空无一人！你甚至可以一整天在赤红巨石拱门与金黄沙海里看不见第二辆旅游车，体验真正探险家式的孤独壮美！",
      "夜宿纳米贝沙漠绿洲生态小屋（Arco Oasis）或返宿纳米贝海滨客栈。",
      [
        blk("07:30-08:15", "meal", "纳米贝海滨客栈早餐并满油备足十升饮水冲入沙漠", "Namibe Morning Desert Departure", -15.1945, 12.1485, 42, "早饭咖啡约42元", "检查四驱备胎、气泵与充足饮水防晒，08:15向东南方荒漠砾石荒原进发！", "带上长焦与广角镜头记录火星般的奇岩荒漠。"),
        blk("08:30-10:30", "attraction", "纳米贝砾石荒漠千岁兰（Welwitschia Mirabilis）千年古植物秘境保护区", "Namibe Desert Ancient Welwitschia Plains", -15.3650, 12.2480, 240, "全天四驱沙漠向导车拼摊约240元", "穿行一望无际的苍茫银灰沙漠，亲眼朝圣仅生长于纳米贝与纳米比亚海岸雾带的地球植物活化石——存活超1500年的巨型千岁兰，两片永不脱落的坚韧长叶随海风盘卷如远古章鱼！", "务必严格只用眼睛看、严禁踩踏脆弱根系或折损叶片！"),
        blk("11:00-13:00", "attraction", "阿科红砂岩巨型天然拱门与荒漠碧波绿洲（Lagoa do Arco）奇观", "Oásis do Arco Red Sandstone Arches Namibe", -15.7285, 12.1180, 0, "免费秘境自然奇观", "就在寸草不生的赤红沙漠谷地深处，一座高逾十米的巨型风蚀红砂岩天然拱门与一汪芦苇环抱的翡翠绿洲湖奇迹般呈现在眼前！宛如美国犹他拱门与摩洛哥绿洲在火星合体！", "徒步穿行千奇百怪的赭红风蚀蘑菇石林，四野寂静得只有沙风轻吟！"),
        blk("13:15-14:30", "meal", "Lagoa do Arco绿洲餐亭沙漠炭烤山羊肉与冰镇甜瓜午饭", "Arco Oasis Desert Kitchen", -15.7285, 12.1180, 74, "沙漠烤山羊肉+绿洲甜瓜+冰饮约74元", "在绿洲大树荫下躲过沙漠正午烈日，啃香嫩烤羊肉吃冰甜西瓜，满满探险仪式感。", "14:45驱动四驱驶向西侧大西洋岸通布瓦渔港与滚滚沙丘带！"),
        blk("15:15-17:45", "attraction", "通布瓦（Tômbwa）海滨绵延沙丘带、沙漠荒村与大西洋孤寂夕阳沙海", "Tômbwa Coastal Dunes & Atlantic Desert Sunset", -15.8025, 11.8450, 0, "免费绝景沙海", "驱车直抵被茫茫流动沙丘半掩的神秘大西洋海滨带——细沙随海风漫过孤寂渔村与枯木，夕阳把起伏百里的沙丘脊线映得像燃烧的丝绸，背后则是湛蓝翻涌的大西洋巨浪！", "日落前依安全沙道稳步返回绿洲小屋或纳米贝海滨城。"),
        blk("18:30-20:15", "meal", "纳米贝大西洋海滨蒜蓉煎鲜鱿鱼与烤鱼晚餐", "Namibe Evening Seafood Grill", -15.1925, 12.1462, 82, "蒜香煎鲜鱿+烤海鱼+冰啤约82元", "满身细沙归来吹着清凉大西洋海风大啖鲜鱿鱼，彻底折服于安哥拉极致的地质多样性！", "明晨顺着塞拉达莱巴盘山天路重返凉都卢班戈，并深入探访极具色彩冲击力的威拉原住民红泥彩珠部落！"),
        blk("20:30-21:15", "free", "清理相机细沙与明早重攀塞拉达莱巴顺光摄影计划", "Camera Dust Clean & Return Prep", -15.1945, 12.1485, 0, "免费", "上午10点顺光拍塞拉达莱巴发卡弯公路比午后背光更剔透翠绿！", "早睡休整。"),
      ]
    ),
    // Day 11
    day(
      "顺光再攀塞拉达莱巴天路重返卢班戈：探访威拉姆维拉（Muila）彩珠部落与高原瀑布",
      "卢班戈·纳米贝",
      "ao-lubango-namibe",
      220,
      90,
      "趁上午绝佳顺光沿着传奇56道发卡天路一路向上重返凉爽卢班戈，午后在尊重原住民礼仪的本地向导陪同下，拜访威拉高原最震撼人心的古老部落——以层叠硕大彩色颈环与泥脂发冠闻名世界的姆维拉族（Mumuhuila / Muila）村落！",
      "姆维拉（Muila）与纳米比亚辛巴族同根同源，却保留着更华丽震撼的传统服饰文化：女子颈间叠戴数公斤色彩斑斓的红黄白珠环、发辫涂抹红泥牛油并镶嵌贝壳饰品！务必经正规向导提前礼貌沟通并公平付村落文化交流礼金，杜绝冒犯偷拍！",
      "连住卢班戈卡斯珀花园旅舍或威拉红瓦客栈。",
      [
        blk("07:30-08:15", "meal", "纳米贝清晨简早告别海风大沙漠", "Namibe Farewell Breakfast", -15.1945, 12.1485, 42, "早饭咖啡约42元", "告别静谧粉红渔港纳米贝，向东驶回横亘天际的巨大谢拉山脉（Serra da Chela）绝壁！", "上午顺光打在陡峭山壁上翠绿清晰，发卡公路细节绝美！"),
        blk("08:30-11:30", "drive", "顺光二度攀越塞拉达莱巴56道发卡天路重抵凉都卢班戈", "Namibe up Serra da Leba Pass to Lubango (185km)", -15.0762, 13.2355, 160, "包车返程卢班戈拼摊约160元", "再次感受从荒漠戈壁盘旋急升一公里直入凉爽高原绿林的魔法体验！在崖顶顺光补拍一张发卡弯史诗明信片大片，中午回到卢班戈休整。", "把大件行李放回熟悉的卢班戈花园客栈。"),
        blk("12:00-13:15", "meal", "O Barril老葡餐馆烤马介休鱼与青菜热汤午餐", "Restaurante O Barril Lubango", -14.9168, 13.4975, 80, "蒜蓉烤鲜鱼+青菜热汤+焦糖布丁约80元", "大口喝完暖心热汤，汇合熟悉姆维拉（Muila）部落村长与当地语言的向导驱车前往城南希比亚（Chibia）绿野村落！", "可顺手在超市买些大米、玉米粉、食用油等实用生活物资作入村伴手礼（比随意塞糖果尊重实用得多！）。"),
        blk("13:45-16:30", "attraction", "希比亚（Chibia）姆维拉红泥彩珠部落人文深度交流探访", "Mumuhuila (Muila) Traditional Village Cultural Visit", -15.1825, 13.6880, 150, "向导交通60元+部落酋长礼金及实用物资约90元(合计150元)", "在向导翻译下礼貌拜会村长并走进用木桩围成的姆维拉牛栏庭院，聆听盛装妇女讲述层叠彩珠颈环（Vilai）如何象征婚姻与人生阶段、红赭泥脂发冠的传承故事！", "始终保持真诚微笑、先征得许可再举相机并当场给她们回看屏幕分享欢笑，这是最温暖尊重的人文深度碰撞！"),
        blk("16:45-18:00", "attraction", "威拉高原胡因帕塔（Humpata）古老布尔人小城与卡斯卡塔瀑布暮色", "Humpata & Cascata da Huíla Waterfall", -15.0085, 13.3685, 0, "免费高原瀑布", "顺路拐入卢班戈西郊绿树葱郁的胡因帕塔山谷，赏清冽双股山瀑跌落深绿水潭，感受19世纪南非布尔人远徙至此留下的历史痕迹。", "傍晚凉爽返抵卢班戈老城。"),
        blk("18:30-20:15", "meal", "Kimbo do Soba二刷红棕榈炖山羊与高原烤香肠晚餐", "Kimbo do Soba Lubango", -14.9145, 13.4952, 84, "红棕榈炖山羊+烤香肠甜芭蕉+恩戈拉啤约84元", "品味高原最地道浓郁的传统风味，回味今天姆维拉部落璀璨动人的古老彩珠文化！", "明早在凉都轻松放慢半天步调并体验非洲最美庄园生态漫步，随后轻松飞返首都！"),
        blk("20:30-21:15", "free", "给亲友分享坦达瓦拉大裂谷与发卡天路震撼九宫格", "Lubango Wi-Fi Photo Share", -14.9185, 13.4925, 0, "免费", "在高速网络下备份好过去几天珍贵的沙漠与部落照片。", "早睡养神。"),
      ]
    ),
    // Day 12
    day(
      "卢班戈高原慢时光：威拉地区博物馆、普卢卢夸斑马湖畔庄园与午后人文咖啡",
      "卢班戈·纳米贝",
      "ao-lubango-namibe",
      75,
      55,
      "在气候全安哥拉最宜人的春城卢班戈彻底放缓脚步！上午逛威拉地区历史博物馆深入解读南部部落风情，午后游览宛如童话般的普卢卢夸湖畔自然庄园与漫步草坪的斑马、长颈鹿和黑貂羚零距离合影！",
      "前十天高强度刷遍了海岸峡谷、百米大瀑布、蓝湾、千米裂谷与红沙漠，在海拔1760米清凉无蚊的卢班戈留出一天舒缓休整，既能深度逛老城建筑市集又能避免旅途透支。",
      "续住卢班戈高原客栈，明早乘TAAG航班90分钟轻松飞返首都罗安达。",
      [
        blk("08:30-09:30", "meal", "Casper高原花园农夫大早餐与安哥拉单品手冲", "Casper Garden Bistro Lubango", -14.9185, 13.4925, 68, "高原大早餐+手冲咖啡约68元", "睡到自然醒享受22°C清凉晨风与斑驳树影，悠闲写几张安哥拉明信片。", "09:45步行漫游卢班戈老城中心百年殖民广场。"),
        blk("09:45-11:30", "attraction", "威拉地区历史博物馆（Museu Regional da Huíla）与圣若泽百年大教堂", "Huíla Regional Museum & Sé Catedral de São José", -14.9178, 13.4945, 15, "博物馆门票约15元", "小巧精美的地区博物馆详尽收藏了姆维拉族、辛巴族、科伊桑族传统发饰珠链与古老狩猎农具，恰好把昨天部落所见串成完整人类学脉络！顺游洁白优雅的圣若泽主教堂。", "在广场绿荫长椅晒太阳看当地老人下棋，彻底沉浸在安哥拉最平和舒缓的城市节奏。"),
        blk("11:45-13:00", "meal", "卢班戈高原早市尝鲜草莓柑橘 + O Barril简餐热汤", "Lubango Market & Downtown Lunch", -14.9195, 13.4995, 58, "烤肉包+热汤+高原甜草莓柑橘约58元", "买一盒清甜爽脆的威拉高原草莓与橙汁，随后打车15分钟前往城西绿意如画的普卢卢夸生态湖畔庄园！", "无须高价住进庄园，花小额日游入园费或喝杯下午茶即可逛遍整片童话动物湖区！"),
        blk("13:30-16:30", "attraction", "普卢卢夸（Pululukwa）高原湖畔保护庄园漫步观长颈鹿、斑马与羚羊", "Pululukwa Eco Reserve & Lakeside Walk", -14.8785, 13.4520, 115, "往返出租75元+庄园日游饮品/入园费约40元", "漫步在波光粼粼的高原人工湖木栈道与翠绿草坡之间，优雅的斑马、长颈鹿、跳羚与孔雀就在离你几米远的花丛中低头啃草，红瓦尖顶木屋倒映碧水宛如瑞士童话！", "夕阳斜照湖面美不胜收，拍一组清新治愈的草原田园写真。"),
        blk("17:00-18:15", "walk", "卢班戈主街手工艺店淘乔奎“思考者”乌木雕与安哥拉咖啡豆", "Lubango Artisan Shops & Coffee", -14.9165, 13.4960, 0, "逛店免费", "安哥拉曾是世界顶级咖啡生产国，在卢班戈买两袋本地烘焙的威拉/北宽扎咖啡豆与一尊标志性乔奎“思考者”小木雕带回武汉极具品位！", "价格远比罗安达机场免税店实惠实在。"),
        blk("18:45-20:30", "meal", "Casper花园黑椒牛柳与窑烤披萨高原告别晚宴", "Casper Garden Bistro Farewell", -14.9185, 13.4925, 90, "黑椒高原牛柳+恩戈拉啤酒约90元", "在绿荫暖灯下向难忘的威拉高原、发卡天路与红沙漠举杯告别！", "确认明早TAAG由卢班戈机场（SDD）直飞首都罗安达（约90分钟）的值机时间。"),
        blk("20:45-21:30", "free", "打包行李并核对明早卢班戈机场送机车", "Lubango Flight Prep", -14.9185, 13.4925, 0, "免费", "将防寒羽绒收进箱底，明天将重返温暖的罗安达海湾并探访世界罕见的基萨马海滨国家公园！", "早睡安眠。"),
      ]
    ),
    // Day 13
    day(
      "高原直飞重返大西洋：卢班戈飞抵罗安达、探秘神秘废船坟场（Cemitério dos Navios）",
      "罗安达",
      "ao-luanda",
      760,
      0,
      "上午从卢班戈（SDD）乘TAAG安哥拉航空仅90分钟飞返首都罗安达（省去15小时千公里拉车！），下午沿着首都北郊大西洋海岸打卡全非洲最诡谲震撼的废土奇观——圣地亚哥海滩“百年巨轮废船坟场”！",
      "距罗安达北郊约45公里的圣地亚哥海滩（Praia de Santiago）绵延数公里，搁浅着数十艘锈迹斑驳、如远古巨兽骨架般的退役巨型远洋轮船与渔船！在夕阳怒涛映衬下宛如科幻末日大片实景，摄影发烧友绝对狂喜！",
      "连住罗安达岛安全海滨客栈，备战明日压轴游览基萨马国家公园或轻松收官。",
      [
        blk("07:15-08:00", "meal", "卢班戈客栈告别早餐与15分钟专车直抵穆坎卡机场", "Lubango Mukanka Airport (SDD) Departure", -14.9247, 13.5750, 75, "早餐40元+送机约35元", "迎着凉爽高原晨曦告别春城卢班戈，15分钟即抵小巧有序的卢班戈机场办国内值机。", "安哥拉国内航班起飞前90分钟办托运极丝滑。"),
        blk("09:30-11:00", "transit", "TAAG安哥拉航空90分钟纵贯飞越中部高原直抵首都罗安达", "Flight Lubango (SDD) to Luanda (LAD/NBJ)", -8.8584, 13.2312, 620, "TAAG国内早鸟单程机票约620元", "省去近1000公里两日公路折腾！90分钟舒适航程从海拔两千米高原顺畅飞回热情的罗安达海湾。", "落地叫Yango返罗安达岛客栈安放行李并吃顿鲜美午饭。", tg("TAAG安哥拉国内干线航班", "卢班戈机场 SDD → 罗安达机场 LAD/NBJ (飞行约1小时30分)", "提前3-6周官网购早鸟票，托运限23kg且常有早晚双班", "09:30起飞约11:00平稳落地罗安达", "约Kz78,000(约620元)", 620, "SDD单层航站楼高效简洁；抵达罗安达后乘Yango直接返城", "高效串联南部高原奇观与首都返程，留出充足双日国际航班缓冲期！", "落地后顺便与靠谱司机确认下午北赴废船坟场45km半日包车。")),
        blk("11:45-12:45", "checkin", "罗安达岛海风客栈回住放妥大箱换轻凉夏装", "Ilha de Luanda Return Check-in", -8.7865, 13.2265, 0, "住宿已计入酒店预算", "重新拥抱温润的海风与熟悉的半岛街景，换上清爽凉鞋准备下午废土航海探秘。", "顺便检查后天国际回程电子机票信息。"),
        blk("13:00-14:00", "meal", "Esplanada Marginal海滨大道葡式牛排盖蛋饭与鲜榨百香果", "Esplanada Marginal Grill Luanda", -8.8115, 13.2305, 78, "葡式Bitoke牛排饭+百香果汁约78元", "在宽阔海滨大道大树荫下享用经典葡式煎牛排盖溏心荷包蛋配香米，迅速补足能量！", "14:15出发沿北岸公路向北45公里直探传奇巨轮废船坟场！"),
        blk("14:30-17:30", "attraction", "圣地亚哥海滩“巨轮废船坟场（Cemitério dos Navios）”末日海岸奇观", "Shipwreck Cemetery (Praia de Santiago) North of Luanda", -8.5625, 13.3820, 65, "半日包车拼摊约65元，海滩免费", "绵延数公里的狂野海岸线上赫然矗立着二十余艘斜倾断裂、满身铁锈巨洞的百米远洋钢壳货轮与拖网渔船，大西洋白色巨浪狠狠拍穿船舱发出轰鸣，宛如《疯狂的麦克斯》末日片场！", "务必与本地向导/司机结伴同行、只站在安全沙滩与外围观景切勿冒险攀爬锈蚀危船内部！"),
        blk("17:45-18:45", "drive", "迎着海滨晚霞安全返回罗安达岛", "Return Drive to Ilha de Luanda", -8.7865, 13.2265, 0, "含于下午包车", "趁天色未暗回到安全热闹的罗安达岛海滨大道，回味今天震撼人心的钢铁残骸美学。", "洗净沙尘准备享用丰盛海鲜晚宴。"),
        blk("19:00-20:45", "meal", "Lookal Mar海滩二刷蒜蓉大西洋虎虾与炭烤鱼晚宴", "Lookal Mar Seafood Supper", -8.7845, 13.2275, 92, "蒜蓉烤大虎虾+库卡冰啤约92元", "在海浪轻拍的白滩边大啖鲜嫩弹牙的炭烤虎虾，明早将探访距罗安达仅75公里的“诺亚方舟”基萨马国家公园！", "早早休整。"),
      ]
    ),
    // Day 14
    day(
      "宽扎河口“诺亚方舟”收官：基萨马国家公园观长颈鹿象群 + 罗安达手工艺与告别晚宴",
      "罗安达",
      "ao-luanda",
      180,
      90,
      "国际返程前的最后整日！南下75公里跨过宏伟的宽扎河大桥深入以“诺亚方舟计划”闻名非洲的基萨马国家公园（Quiçama NP），在巨型猴面包树海滨草原追寻重新繁衍的非洲象、长颈鹿与斑马，傍晚返罗安达逛贝菲卡最大手工艺市场完美收官！",
      "基萨马国家公园距罗安达仅1.5小时平滑柏油车程，早出下午归完全不耽误打包！顺路经过城南著名的贝菲卡露天手工艺大市场（Mercado do Artesanato de Benfica），一站式淘齐正宗安哥拉黑木雕与红棕榈手工布艺！",
      "续住罗安达岛海风客栈，静待明早从容赴机场飞返武汉。",
      [
        blk("07:15-07:55", "meal", "罗安达饼屋现烤牛角包咖啡与出发南下宽扎河", "Luanda Morning Bakery", -8.8288, 13.2375, 42, "牛角包+拿铁约42元", "08:00登上预约向导越野车沿着城南宽敞海岸大道跨过壮阔的宽扎河入海口大桥直入基萨马国家公园！", "带齐望远镜、防晒衣与长焦镜头。"),
        blk("08:00-09:30", "drive", "南驰75公里跨宽扎河抵基萨马国家公园（Parque Nacional da Quiçama）", "Drive Luanda to Kissama National Park (75km)", -9.3585, 13.3420, 180, "基萨马一日拼向导越野车约180元", "刚过宽扎河红树林湿地即进入连绵起伏的巨大猴面包树林海！历史上内战后南非与博茨瓦纳曾空运大象与长颈鹿来此开启“诺亚方舟”物种复兴行动！", "在卡瓦大门口（Kawa Camp）登记入园即刻开启海滨草原追兽！"),
        blk("09:30-13:00", "attraction", "基萨马国家公园猴面包树海滨草原追踪非洲象、长颈鹿、水牛与大羚羊", "Kissama National Park Morning Safari", -9.4250, 13.3850, 90, "公园外籍门票与当地向导费约90元", "穿行于奇特的大西洋海雾与巨型猴面包树交织的稀树草原，近距离邂逅悠闲啃叶的长颈鹿、大群非洲水牛、斑马、伊兰大羚羊以及重获安宁的非洲象群！", "随后可在卡瓦高地俯瞰如绿色巨蟒般蜿蜒注入大西洋的宽扎大河！"),
        blk("13:15-14:30", "meal", "宽扎河口树荫水上餐棚现烤鲜河鱼与炸木薯午餐", "Kwanza River Lodge Terrace Lunch", -9.3465, 13.1620, 76, "炭烤宽扎河鲜鱼+炸木薯+冷饮约76元", "在红树林清凉河岸木棚品尝刚钓起的鲜嫩烤鱼，看当地渔民摇着独木舟穿过宽扎河口，无比舒畅。", "餐毕启程北返罗安达并顺停著名手工艺集市！"),
        blk("15:15-16:45", "walk", "贝菲卡大型露天手工艺市场（Benfica Craft Market）淘安哥拉乔奎雕像与彩画", "Benfica Craft Market Luanda", -8.9655, 13.1565, 0, "免费逛市集(友好议价)", "全安哥拉规模最大、品类最全的手工艺淘宝圣地！百余家木棚汇集精雕乔奎“思考者”木像、赤铜浮雕、鲜艳萨姆卡布与油画，比机场便宜数倍！", "记住礼貌笑着从报价一半起慢慢商议，严格拒买任何象牙、犀牛角或野生兽皮制品！"),
        blk("17:15-18:30", "walk", "返抵罗安达岛整理托运主箱与清点最后宽扎零钞", "Ilha de Luanda Final Pack", -8.7865, 13.2265, 0, "免费", "稳妥包裹木雕手信放进托运行李中心，确认明天送机专车与国际航班起飞机场代码（LAD或NBJ千万别跑错机场！）。", "洗个痛快热水澡准备赴收官晚宴。"),
        blk("19:00-21:00", "meal", "Quintal da Tia Maria外婆院落或Lookal Mar告别海鲜国菜大餐", "Luanda Farewell Dinner", -8.8215, 13.2342, 88, "红棕榈鸡/海鲜鱼拼盘+库卡啤酒约88元", "向这趟免签闯入的神奇葡语非洲巨擘——从月球峡谷、百米卡兰杜拉瀑布、蓝湾果冻海、发卡天路、千米裂谷到红沙漠举杯致敬！", "早睡备战明日国际归航。"),
      ]
    ),
    // Day 15
    day(
      "罗安达大西洋晨风告别、机场稳妥出境经亚的斯亚贝巴/迪拜飞返武汉",
      "罗安达",
      "ao-luanda",
      115,
      0,
      "在罗安达岛最后喝一杯浓醇安哥拉早咖啡与两枚焦糖蛋挞，提前充裕预留交通时间（尤其前往42公里外新国际机场NBJ须避开城郊堵车！），从容办妥联程值机行李直挂武汉天河机场，圆满收官15日免签安哥拉奇观之旅！",
      "安哥拉国际出发边检与海关查验较细致，强烈建议起飞前3.5小时抵达航站楼，并务必提前核清口袋剩余宽扎现钞（安哥拉法律严禁携带超过法定限额的宽扎本币现金出境，花光剩几十元买咖啡最省心！）。",
      "搭乘国际联程航班平安返抵武汉，满载地质神迹与大西洋海风记忆归航。",
      [
        blk("08:00-09:00", "meal", "罗安达海风街角最后两枚葡式蛋挞与安哥拉现磨咖啡", "Luanda Farewell Pastelaria", -8.8288, 13.2375, 44, "蛋挞+热拿铁约44元", "慢悠悠享用安哥拉最后一份地道葡式早餐，核对护照、黄热病疫苗小黄本、联程行程单与随身充电宝锂电池全数就位。", "再三核实回程国际机票标注的精确出发机场（NBJ新机场或LAD旧机场）！"),
        blk("09:15-10:00", "walk", "客栈退房道别与检查严禁出境物品清单", "Luanda Check-out & Customs Check", -8.7865, 13.2265, 0, "免费", "确认行李中绝无任何象牙木饰、天然珊瑚贝壳或超额宽扎本币现钞。", "向友善热情的安哥拉客栈员工道一声“Muito obrigado!”。"),
        blk("10:00-11:15", "transit", "Yango/送机专车提前启程避开堵车直抵罗安达国际机场", "Ilha de Luanda to International Airport (NBJ/LAD)", -8.8584, 13.2312, 115, "送机专车约Kz14,000(约115元)", "预留充足交通余量穿越罗安达城郊大道抵达现代化出发航站楼，心态从容零慌张。", "到达入口处出示护照与行程单截图进入办票大厅。", tg("客栈送机专车 / Yango", "罗安达岛 → 罗安达国际机场(LAD 8km约25分 / NBJ新机场42km约60-75分)", "前晚锁定一口价送机专车，提前至少4小时从市区出发以应对罗安达偶发严重堵车", "10:00准点出发，确保起飞前3-3.5小时到达航站楼", "Kz10,000-Kz18,000", 115, "航站楼出发层标识清晰，设有国际值机专用区与行李打包机", "规避罗安达交通拥堵风险的最稳妥离境安排。", "航站楼内外严禁对着安保军警和海关查验口拍照！")),
        blk("11:25-12:50", "checkin", "罗安达国际值机行李直挂武汉与细致海关边检出境", "Luanda International Check-in & Immigration", -8.8584, 13.2312, 0, "含于国际联程票", "领取全程联程登机牌并确认行李直挂最终目的地武汉（WUH），礼貌配合出境盖章与手提行李安检。", "顺便把最后剩余宽扎零钞在免税小店买两罐安哥拉咖啡或明信片花光。"),
        blk("13:00-13:50", "meal", "国际候机厅葡式热三明治与告别冷饮", "Luanda Airport Departure Cafe", -8.8584, 13.2312, 56, "热三明治+冷饮约56元", "在凉爽明亮的国际候机大厅歇脚吃顿简餐，给国内亲友发送航班动态。", "再次确认全部相机存储卡双份安全备份。"),
        blk("14:00-14:40", "walk", "登机口回味月球峡谷、百米卡兰杜拉瀑布与发卡天路史诗画卷", "Departure Gate Photo Review", -8.8584, 13.2312, 0, "免费", "短短15天竟免签走遍了地球上如此罕见多变的奇观地貌，绝对是朋友圈含金量最高的硬核非洲线路！", "备好颈枕眼罩有序登机。"),
        blk("14:55-20:00", "transit", "登机经亚的斯亚贝巴/迪拜联程飞返武汉天河国际机场", "Luanda International Flight Home to WUH", -8.8584, 13.2312, 0, "国际回程已计入大交通", "宽体客机离开碧蓝罗安达湾腾空飞翔，经亚的斯亚贝巴或迪拜丝滑衔接，次日平安降落武汉天河国际机场！", "若曾按医嘱服抗疟预防药，返汉后切记按时服完回程巩固天数！", tg("国际远程联程航班", "罗安达 LAD/NBJ → 亚的斯亚贝巴 ADD / 迪拜 DXB → 武汉 WUH", "机场值机柜台一次领取全程登机牌，托运行李直挂武汉天河机场", "主流午后或晚间起飞，次日抵汉，总返程约19-24小时", "含于往返联程票", 0, "罗安达国际登机口标识清晰，登机有序", "单向免签闭环大游记圆满收官。", "长途机舱多补温水并定期起身舒展筋骨。")),
      ]
    ),
  ],
  costSummary: {
    wuhanRoundTripRmb: 6800,
    visaRmb: 0,
    simRmb: 68,
    contingencyPerDayRmb: 140,
    note: "享中国护照安哥拉免签（签证费0元！仅须国内提前接种黄热病小黄本约百余元）。按2-4人结伴拼包车估算（含武汉往返、罗安达→卡通贝拉与卢班戈→罗安达两段TAAG国内短飞、Macon空调大巴、卡兰杜拉瀑布与黑石山、坦达瓦拉裂谷、发卡天路+纳米贝沙漠、基萨马国家公园及全段亲民食宿）：15日总预算约16,800-20,600元/人；7日罗安达-卡兰杜拉-本格拉精华段约10,500-12,600元/人。",
  },
};
