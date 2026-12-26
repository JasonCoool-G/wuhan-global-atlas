import { dep, sim, season, hotel, zone, rest, tg, blk, day, toMap } from "../helpers.mjs";

export const cgSpec = {
  slug: "cg-brazzaville-odzala-diosso",
  collection: "global_flagship",
  countryIso2: "CG",
  countryNameZh: "刚果共和国",
  regionLabel: "刚果共和国布拉柴维尔·奥扎拉低地大猩猩与红岩峡谷",
  title: "刚果（布）15日刚果河时尚与秘境雨林：布拉柴维尔绿瓦圣堂与萨佩尔→勒菲尼大猩猩蓝湖→黑角迪奥索红崖→康库阿蒂与北境奥扎拉",
  segmentLabel: "7日布拉柴维尔-刚果河急流-勒菲尼大猩猩蓝湖精华 / 15日含黑角大西洋+迪奥索赤红峡谷+康库阿蒂黑猩猩与奥扎拉雨林",
  intro: "千万别把治安总体平稳的刚果（布）与邻国刚果（金）混淆！站在世界第二大河刚果河狂暴咆哮的急流岸边，邂逅身穿高定复古西装行走街头的传奇“萨佩尔（Sapeurs）”绅士，在勒菲尼蓝湖乘舟平视西部低地大猩猩，再去黑角震撼于大西洋畔赤红如火星的迪奥索大峡谷！",
  details: "刚果共和国（简称刚果布，首都布拉柴维尔）是中非政局平稳、历史文化风貌极为独特的法语宝藏国度！核心7日深度沉浸布拉柴维尔百年法式绿瓦圣安妮大教堂、震撼人心的刚果河利文斯通急流与举世闻名的萨佩尔优雅街头时尚文化，再北上200公里直抵蓝宝石火山湖与勒菲尼保护区近距守望放归野化的西部低地大猩猩！延长8日短飞大西洋经济海港黑角（Pointe-Noire），探访气势堪比美国布莱斯峡谷的赤红迪奥索大峡谷、古奴隶贸易码头洛安戈与康库阿蒂-杜利国家公园孤岛黑猩猩，并详述北进中非顶级雨林奥扎拉-科库阿盐渍滩观森林象大猩猩的衔接方案！",
  score: {
    overall: 8.7,
    scenery: 9.2,
    culture: 8.8,
    value: 7.3,
    food: 8.2,
    transitEase: 6.7,
  },
  archetype: "风景与人文兼备",
  isSelfDriveRecommended: false,
  peakMonths: [6, 7, 8, 9],
  lowMonths: [3, 4, 10, 11],
  currency: { code: "XAF", symbol: "FCFA", rmbRate: 0.0119 },
  heroPhotos: [
    { title: "布拉柴维尔绿色瓷瓦圣安妮大教堂与热带棕榈", searchQuery: "Basilique Sainte-Anne du Congo Brazzaville green roof" },
    { title: "黑角迪奥索赤红风蚀大峡谷与大西洋绿林", searchQuery: "Gorges de Diosso Pointe-Noire Republic of Congo" },
    { title: "勒菲尼保护区西部低地大猩猩与阿比利蓝湖", searchQuery: "Lesio-Louna Lefini gorilla sanctuary Blue Lake Congo" },
    { title: "刚果河咆哮急流与优雅的布拉柴维尔萨佩尔绅士", searchQuery: "Congo River rapids Brazzaville Sapeurs" },
  ],
  wuhanDeparture: {
    intro: "武汉无直飞，最免签省心首选经广州/成都转埃塞俄比亚航空经亚的斯亚贝巴（ADD）直抵布拉柴维尔马亚-马亚国际机场（BZV），亦可买【布拉柴维尔BZV进、黑角PNR出】单向开口票！",
    details: "埃塞航空同时运营亚的斯亚贝巴直达布拉柴维尔（BZV）与大西洋海港黑角（PNR）双航线，买BZV进PNR出（或经布拉柴往返配合45分钟国内短飞）极为丝滑！中转免签、淡季往返约6,800-9,400元，也可经伊斯坦布尔（土航）或巴黎（法航）转机。",
    options: [
      dep(
        "埃塞航空亚的斯亚贝巴直抵布拉柴维尔/黑角（免过境签首选）",
        "武汉 WUH → 广州 CAN / 成都 TFU → 亚的斯亚贝巴 ADD → 布拉柴维尔 BZV（可选黑角 PNR 出）",
        "埃塞俄比亚航空（ET）联程",
        "总耗时约18-24小时（含中转3-6小时）",
        7000,
        "无需欧洲申根过境签且含两件23kg托运；国内布拉柴维尔↔黑角乘Trans Air Congo仅45分钟约620元极快捷！"
      ),
      dep(
        "土耳其航空经伊斯坦布尔联程线",
        "武汉 WUH → 广州/上海/北京 → 伊斯坦布尔 IST → 布拉柴维尔 BZV / 黑角 PNR",
        "土耳其航空（TK）联程",
        "总耗时约19-25小时",
        7600,
        "伊斯坦布尔免过境签且转机设施现代舒适，连接中非班次稳健。"
      ),
      dep(
        "法航巴黎直飞布拉柴维尔/黑角（已有申根签备选）",
        "武汉 WUH → 北京/上海/香港 → 巴黎 CDG → 布拉柴维尔 BZV / 黑角 PNR",
        "法国航空（AF）联程",
        "总耗时约20-26小时",
        8400,
        "航班历史悠久且直飞黑角班次多，出行前须核实戴高乐中转政策。"
      ),
    ],
  },
  foreignerRestrictions: {
    intro: "赴刚果共和国（刚果布）须**提前向驻华使馆办妥贴纸旅游签证**（需当地正规酒店出具官方邀请担保函并预留2-3周审批！），入境**强制查验国际黄热病疫苗证书（小黄本）**！同时高度警惕刚果（布）**极为严格的街头禁拍军警与官署铁律**以及全境恶性疟疾防蚊用药。",
    details: "刚果（布）首都布拉柴维尔与大西洋港黑角治安远优于隔河相望的金沙萨，街面优雅整洁、法语气息浓厚（提前装好 **Google Translate 法语离线包** 非常关键！）。当地人热情幽默，尤其在巴孔戈区（Bacongo）与波托波托区（Poto-Poto）的萨佩尔（Sapeurs）时尚绅士与画派极具国际知名度，拜访交流请通过正规本地文化向导礼貌预约并尊重拍摄礼仪！",
    visaPolicy: "中国普通护照赴刚果共和国旅游无免签或落地签，必须**行前向刚果（布）驻华大使馆递交贴纸旅游签证申请**：常规需提交有效期6个月以上护照、照片、在职/银行流水、往返电子机票、**由刚果（布）正规酒店或持证旅行社出具并经市政认证的官方邀请函（Lettre d'Invitation）**以及**国际黄热病疫苗证书复印件**，审理常规约10-15个工作日（费用约750-950元，务必提前1个月启动办理！）。入境必查纸质**黄热病小黄本原件**！",
    drivingLicensePolicy: "本方案强烈不推荐普通游客自驾（`isSelfDriveRecommended: false`）：刚果（布）公路警查繁琐且进入勒菲尼蓝湖、康库阿蒂雨林及北境奥扎拉需高底盘四驱与专业向导。利用【布拉柴维尔↔黑角45分钟国内短飞（Trans Air Congo / Canadian Airways Congo）或崭新RN1高速公路Ocean du Nord豪华空调大巴 + 当地靠谱包车向导】，省心安全十倍！",
    paymentAndCash: "中非法郎（XAF，1 EUR ≈ 655.96 XAF）为绝对现金主导！布拉柴维尔与黑角高星酒店、大型法资超市（Casino / Park'n Shop）与航司官网可刷Visa卡，但街头出租、小馆烤鱼Maboke、市场与保护区向导95%仅收中非法郎现金！务必携带**足额全新欧元现钞**在正规换汇所兑换，或在Ecobank、BGFI Bank、UBA、Société Générale银行ATM取现（优先带Visa芯片卡）。",
    localAppBarriers: "布拉柴维尔与黑角暂无主流Uber，市区全靠满街奔跑的标志性**绿色正规本地出租车（布拉柴维尔绿的）与蓝白出租（黑角）**——市中心短程一口价仅1,000-2,000 XAF（约12-24元，上车前务必先法语敲定“Course（整包）”总价！），亦可用本地新兴叫车软件 **Yango / Gozem试点**；城际高速大巴选口碑极佳的 **Océan du Nord** 提前1天在总站凭护照购票；离线地图必备 **Maps.me / Organic Maps**。",
    permitsAndSafetyTips: [
      "【头号铁律·绝对禁拍敏感目标】刚果（布）安保部门对拍照极其敏感！**严禁对着总统府、政府部委、警察局、军警检查站、机场跑道、刚果河口渡口边检以及任何穿制服人员举起相机或手机！** 哪怕在河滨拍对岸金沙萨天际线，也请先确认身旁无执勤士兵与警戒牌。",
      "【强制黄热病小黄本与严防疟疾】无国际黄热病疫苗本将无法登机或入境；刚果河谷与大西洋沿海全年高发恶性疟疾，务必遵医嘱服预防药并每晚挂严蚊帐喷30%+DEET驱蚊液。",
      "【证件随身携带与夜间安全】街头与公路警察常礼貌查验外国访客护照签证页，务必随身带护照复印件（长途出城带护照原件）；布拉柴维尔市中心与黑角海滨白天治安温和，但天黑后避免独自在无人河岸与老市场步行，一律整包打绿色出租点对点往返。",
      "【萨佩尔（Sapeurs）尊重交流礼仪】巴孔戈区的时尚萨佩尔绅士多为普通工薪阶层却省吃俭用购置顶级高定西装致敬优雅人生，切忌未经允许直接举镜头贴脸偷拍！请由当地文化向导提前引荐并在愉悦互动中礼貌请喝一杯饮料或付合理文化肖像费。",
      "【北境奥扎拉（Odzala-Kokoua）预算实话】若想亲赴最北端世界级原始雨林奥扎拉国家公园盐渍滩看百头森林象与习惯化大猩猩，需提前2-4个月通过包机/持证探险队（或经布拉柴北上RN2公路700km+四驱接驳）深度预订，本线在延长段提供高性价比康库阿蒂黑猩猩+黑角红崖主线，并完整附注北线奥扎拉升级接驳！",
    ],
  },
  simOptions: [
    sim(
      "布拉柴维尔/黑角机场及市区门店（全国覆盖最广王者）",
      "MTN Congo",
      58,
      "30天 / 12GB-15GB 4G高速流量 + 本地语音（支持MoMo）",
      30,
      2,
      true,
      "刚果（布）信号最稳、基站最密的第一巨头，布拉柴维尔、勒菲尼北线与黑角迪奥索全线稳健4G！",
      "落地BZV机场出口或市区醒目黄色MTN门店持护照原件拍照实名开卡（约10分钟），花4,800 XAF（约58元）即享12GB+月度高速流量包。",
      "https://www.mtn.cg/"
    ),
    sim(
      "并列国民高速龙头备选（黑角与沿河网速出众）",
      "Airtel Congo",
      55,
      "30天 / 15GB 4G数据套餐",
      30,
      2,
      true,
      "红色Airtel在布拉柴维尔中心商圈、黑角港口与RN1公路沿线网速飞快、资费实惠。",
      "持护照现场拍照实名注册激活；双人同行强烈建议一人办MTN、一人办Airtel双网无死角覆盖！",
      "https://www.airtel.cg/"
    ),
    sim(
      "国有通信固定/数据备选",
      "Congo Telecom",
      60,
      "30天 / 10GB 预付数据服务",
      30,
      3,
      true,
      "刚果（布）本土国有电信运营商，主要覆盖布拉柴维尔与黑角两大核心城市商圈。",
      "在偏远国家公园和公路段弱于MTN/Airtel，适合作为双城期间备用热点。",
      "https://www.congotelecom.cg/"
    ),
    sim(
      "国际数字eSIM与国内漫游备份（免换卡收短信）",
      "Airalo / Nomad 刚果（布）eSIM 或中国移动无忧行漫游包",
      178,
      "15天 / 3GB-5GB 漫游流量（接MTN/Airtel基站）",
      15,
      1,
      false,
      "滑行落地即刻联网联络接机司机，主卡保持国内号免费接收银行验证与航班消息。",
      "注意进入勒菲尼保护区腹地与康库阿蒂红树林后无基站，行前下载Maps.me离线地图必备。",
      "https://www.airalo.com/congo-esim"
    ),
  ],
  seasons: {
    bestSeason: "6-9月（南半球大旱季：干爽凉快22-27°C、滴雨不落、迪奥索红崖澄澈且蚊虫最少！）",
    intro: "刚果（布）大部位于赤道以南，受南大西洋本格拉寒流润泽，**6-9月大旱季**奇迹般凉爽干爽（布拉柴维尔与黑角白昼仅24-27°C、几乎零降雨），无论是漫步时尚街头、乘舟探大猩猩蓝湖还是驰骋黑角红岩峡谷与康库阿蒂黑猩猩岛都堪称全年巅峰！",
    spring: season(
      "（9月下旬-11月小雨季）雨水渐归但白昼依然明媚晴朗居多，草木重新泛出鲜亮翡翠色！",
      "10-11月午后偶有短促阵雨，刚果河水量逐步丰盈奔腾壮观，尚无大雨季泥泞困扰且机酒价格回落。",
      "23-31°C",
      "中低（错峰清静）",
      "温和均衡（0.92x-1.05x）",
      "绿意盎然的迪奥索红崖、水量充沛的刚果河急流、亲民错峰住宿。"
    ),
    summer: season(
      "（12-2月小旱季窗口）温暖晴朗、黑角大西洋海水暖和宜游泳，1-2月有绝佳短旱晴空！",
      "12月底至2月中旬迎来第二干爽窗（小旱季），气温较6-8月温暖湿润，白滩游泳与康库阿蒂海龟产卵季（11-2月）极具看点！",
      "24-32°C",
      "中高（新年探亲与海滨度假）",
      "偏高（1.08x-1.22x）",
      "康库阿蒂大西洋海龟夜产、暖水黑角海滨浴场、热闹新年萨佩尔街头盛装！"
    ),
    autumn: season(
      "（3-5月大雨季）全境降雨峰值，土路泥泞闷热且疟蚊活跃，但酒店价格触底。",
      "3-4月雷阵雨频密，通往勒菲尼保护区与康库阿蒂的沙土路段较颠簸泥泞；建议多安排布拉柴人文与黑角近郊，避开偏远雨林土路。",
      "24-32°C（潮湿）",
      "低（雨季淡季）",
      "全年最低（0.78x-0.88x）",
      "狂暴惊天的满水期刚果河利文斯通急流、低价淡季酒店。"
    ),
    winter: season(
      "（6-8月大旱季巅峰）全年天气冠军！几乎滴雨不落、白昼25°C凉爽无酷暑、蚊虫最少！",
      "赤道非洲最令人惊喜的干凉完美气候！白昼云淡风轻、夜间微凉不闷热，道路干硬畅行无阻，勒菲尼大猩猩蓝湖、迪奥索红岩与康库阿蒂/奥扎拉全面进入年度最佳观兽与摄影期！",
      "19-26°C（极度舒爽）",
      "高（探险与国际商务旺季）",
      "全年最高（1.15x-1.30x）",
      "全天候凉爽不流汗漫步布拉柴、清晰无霾迪奥索红崖、最佳雨林追大猩猩与黑猩猩！"
    ),
  },
  stayZones: toMap([
    zone(
      "cg-brazzaville",
      "布拉柴维尔",
      "Brazzaville",
      "刚果河畔海滨大道与中心使馆安全绿区（Centre-Ville / Corniche / Poto-Poto）",
      "与对岸千万人口巨城金沙萨仅隔三公里宽阔刚果河相望！法式绿树大道幽雅整洁、治安温和，出门步行赏绿瓦大教堂与传奇萨佩尔时尚街区！",
      "布拉柴维尔中心区（Centre-Ville）与刚果河滨大道（Corniche）安全有序且餐厅林立，选择口碑稳健的平价法式客栈与天主教修道院旅舍（175-295元），既安心舒适又省下高昂商务溢价！",
      [
        hotel("cg-h-bzv-1", "布拉柴维尔丽笙刚果河景酒店", "Radisson Blu M'Bamou Palace Hotel Brazzaville", "独立双人间", 1380, 2180, 4.5, 1840, -4.2745, 15.2845, "坐落刚果河畔、推窗直望对岸金沙萨灯火天际线的首都顶级五星地标酒店！", "泳池大露台俯瞰雄浑刚果河水，安保与餐饮均属顶配。", { fallback: true, fallbackNote: "河畔顶级五星商务地标远高于300元档，列为高品质备选；控费请优先选以下市中心高分客栈与花园旅舍。" }),
        hotel("cg-h-bzv-2", "希波坎普市中心花园平价酒店", "Hôtel Hippocampe / Hôtel Saphir Brazzaville", "独立双人间", 245, 360, 4.4, 520, -4.2685, 15.2765, "位于安全便利的市中心绿荫街区，洁净空调房、稳定不断电发电机与友善法英双语前台，步行即达多处法非烤鱼餐馆！", "往返马亚-马亚国际机场仅15分钟车程，极方便衔接勒菲尼北线包车。"),
        hotel("cg-h-bzv-3", "波托波托艺术区精品旅舍", "Auberge Saint-Paul / Résidence Poto-Poto Brazzaville", "独立双人间", 195, 295, 4.5, 340, -4.2625, 15.2695, "紧邻举世闻名的绿瓦圣安妮大教堂与波托波托绘画学校的清幽安全庭院客栈！满满法式殖民老韵味与温馨家常早茶。", "性价比冠绝布拉柴维尔，出门5分钟感受最原汁原味的刚果当代艺术氛围！"),
        hotel("cg-h-bzv-4", "巴孔戈刚果河急流观景民宿", "Résidence Corniche / Bacongo Guest House", "特色民宿", 215, 315, 4.5, 290, -4.2895, 15.2495, "坐落传奇时尚萨佩尔绅士大本营巴孔戈区边缘、靠近奔腾刚果河急流的雅致独院民宿！", "老板热心帮忙引荐可靠的巴孔戈本地萨佩尔文化向导与刚果河烤鱼秘店。"),
        hotel("cg-h-bzv-5", "市中心米卡洛机场便捷客栈", "Hôtel Mikhael's Budget / Résidence Maya-Maya", "独立双人间", 265, 385, 4.3, 410, -4.2585, 15.2585, "紧邻马亚-马亚国际机场仅8分钟车程的现代化整洁安全酒店，落地首晚与离境前夜过渡完全零赶路焦虑！", "自带清静餐厅与可靠机场专车接送。"),
      ]
    ),
    zone(
      "cg-lefini-louloum",
      "勒菲尼保护区·蓝湖",
      "Lésio-Louna / Léfini Reserve",
      "阿比利蓝宝石秘湖与西部低地大猩猩放归保护区（Lésio-Louna / Lac Bleu）",
      "距布拉柴维尔仅2.5-3小时北上柏油大道即可一头扎进如世外仙境的巴泰凯起伏高原！在梦幻的阿比利蓝湖（Lac Bleu）畔醒来，乘独木舟近距守望成功野化放归的西部低地大猩猩家族！",
      "勒菲尼—莱西奥卢纳自然保护区（Réserve de Lésio-Louna）由英国阿斯皮纳尔基金会与刚果政府合力建设，是预算旅人在中非以不到万元顶奢团五分之一成本亲眼零距离守望西部低地大猩猩与梦幻蓝湖的超级宝藏！",
      [
        hotel("cg-h-lef-1", "伊博奥大猩猩保护区生态营地", "Iboubikro Gorilla Camp (Lésio-Louna Reserve)", "特色民宿", 235, 355, 4.7, 360, -3.2685, 15.4725, "直接驻扎在莱西奥卢纳西部低地大猩猩保护区核心河畔！由专业保育团队管护的洁净木屋与露营台，清晨乘舟10分钟即抵大猩猩岛！", "所有宿费与门票100%投入孤儿大猩猩野化与反盗猎事业，原始静谧令人震撼！"),
        hotel("cg-h-lef-2", "阿比利蓝宝石火山湖崖营地", "Campement du Lac Bleu (Abio / Lésio-Louna)", "特色民宿", 185, 290, 4.7, 290, -3.2245, 15.4585, "俯瞰一汪藏身苍翠巴泰凯峡谷底、蓝到不可思议的天然地下泉水湖——阿比利蓝湖（Lac Bleu）！营地木屋简朴洁净，清晨推窗即见蓝湖云雾！", "四野绝无商业喧嚣，夜空银河如瀑倾泻！"),
        hotel("cg-h-lef-3", "因加拉巴泰凯高原驿站客栈", "Auberge d'Inga / Ngo Highland Guesthouse", "独立双人间", 165, 265, 4.3, 190, -2.4925, 15.7525, "沿RN2北上通往勒菲尼保护区与北境奥扎拉必经的高原清凉小镇整洁旅舍，补给加油极便利。", "适合轻装中转休整并品尝当地高原鲜烤山羊排。"),
        hotel("cg-h-lef-4", "马哈巴河畔生态农庄小屋", "Léfini River Eco-Huts", "特色民宿", 195, 298, 4.5, 240, -2.9525, 15.6215, "坐落清澈冰凉的勒菲尼河水岸绿荫树林间，可体验静谧赤道河谷皮划艇与观彩鸟、森林羚羊！", "价格亲民质朴，是避开都市酷热的周末天然氧吧。"),
        hotel("cg-h-lef-5", "奥扎拉姆博科雨林顶奢营(北境升级参考)", "Mboko Camp / Lango Camp Odzala-Kokoua", "独立双人间", 2400, 3800, 4.9, 260, 0.6185, 14.8965, "中非雨林终极皇冠——北境奥扎拉-科库阿国家公园（Odzala-Kokoua）传奇盐渍滩营地，可徒步齐腰趟水追森林象与西部低地大猩猩！", "须从布拉柴维尔搭专包小飞机或2天长途陆路进入，列为高端深度探险升级参考。", { fallback: true, fallbackNote: "北境奥扎拉全包顶级生态飞营远高于300元档，列为发烧友升级备选；常规预算强烈推荐以上勒菲尼大猩猩蓝湖营地！" }),
      ]
    ),
    zone(
      "cg-pointenoire-diosso",
      "黑角·迪奥索红崖",
      "Pointe-Noire / Diosso / Conkouati",
      "大西洋冲浪白滩、迪奥索赤红大峡谷与康库阿蒂黑猩猩雨林（Côte Sauvage / Diosso / Conkouati）",
      "刚果（布）最具活力的海滨明珠！沿着狂野大西洋白滩吃遍鲜活烤龙虾海鱼，驱车30分钟即震撼于赤红陡峭如外星峡谷的迪奥索绝壁，更可北探康库阿蒂国家公园孤岛黑猩猩与海滩海牛！",
      "黑角（Pointe-Noire）海风习习、治安友好、法式海滨餐吧云集！选住“野性海岸（Côte Sauvage）”附近安全高分小旅馆（195-298元），半小时轻松刷完迪奥索红崖与古洛安戈王国遗址！",
      [
        hotel("cg-h-pnr-1", "黑角大西洋棕榈海滨酒店", "Palm Beach Hotel / Atlantic Palace Pointe-Noire", "独立双人间", 1180, 1850, 4.5, 1420, -4.7985, 11.8495, "坐落黑角野性海岸大西洋白浪正对面的老牌五星海滨酒店，配大花园泳池与顶级海鲜餐台。", "能源港商旅与度假标杆。", { fallback: true, fallbackNote: "黑角一线海滨五星酒店远高于300元档，列为高品质备选；野性海岸后街与迪奥索有众多两百元高分客栈。" }),
        hotel("cg-h-pnr-2", "野性海岸冲浪者花园客栈", "Hôtel Elais Budget / Résidence Côte Sauvage Pointe-Noire", "独立双人间", 245, 360, 4.5, 490, -4.8025, 11.8525, "步行5分钟即踩上黑角细沙滚浪的野性海岸（Côte Sauvage）！洁净空调房、24小时保安、出门满街海鲜炭烤吧！", "老板热心帮忙联系包车半天串游迪奥索红崖大峡谷与洛安戈百年纪念馆。"),
        hotel("cg-h-pnr-3", "黑角百年老火车站法式精品旅社", "Hôtel de la Gare / Villa Pointe-Noire Guesthouse", "独立双人间", 215, 315, 4.4, 380, -4.7895, 11.8612, "毗邻1934年复古大西洋—刚果铁路终点站的清幽法式庭院客栈，带小泳池与现烤可颂早餐，性价比极赞！", "距黑角机场（PNR）仅12分钟车程，出行衔接极顺畅。"),
        hotel("cg-h-pnr-4", "迪奥索海崖生态木屋村", "Auberge de Diosso / Loango Coast Cabins", "特色民宿", 185, 290, 4.6, 260, -4.6185, 11.7725, "紧邻壮阔迪奥索赤红大峡谷与大西洋无人金沙滩的幽静热带绿荫小屋！清晨趁朝阳斜射独步拍下火焰红崖大片！", "远离港口喧嚣、吹着大西洋海风听浪安眠，性价比超群。"),
        hotel("cg-h-pnr-5", "康库阿蒂—杜利国家公园泻湖生态营", "Conkouati-Douli NP Community Camp (HELP Congo Edge)", "特色民宿", 195, 298, 4.7, 290, -3.9985, 11.2485, "紧贴黑角以北150公里处刚果与加蓬交界的原始海滨国家公园泻湖岸！由黑猩猩保育组织（HELP Congo）与社区协同管护，乘舟直抵孤岛探望获救野化黑猩猩！", "海滩、红树林泻湖与原始雨林三景合一，宛如平价私藏版洛安戈！"),
      ]
    ),
  ]),
  restaurants: toMap([
    // Brazzaville (10)
    rest("cg-r-bzv-1", "Mami Wata 刚果河畔观金沙萨天际线传奇烤鱼馆", "Mami Wata Restaurant Brazzaville", "布拉柴维尔", ["lunch", "dinner"], "一线刚果河景国菜与鲜烤河鱼", 4.6, 1980, -4.2795, 15.2805, "布拉柴维尔排名第一的传奇河景露台！直面三公里宽浩瀚刚果河与对岸金沙萨璀璨高楼，必尝芭蕉叶炭火慢焖刚果河鲜鱼（Maboke）与棕榈酱炖鸡Moambe！", "傍晚坐河风木台点一盘鲜嫩无刺Maboke配冰镇国民Ngok鳄鱼啤酒人均75-92元，视野无敌且极其安全！", "Iconic terrace right on the mighty Congo River facing Kinshasa—sublime banana-leaf maboke fish and cold Ngok beers.", [["刚果河芭蕉叶炭火焖鲜鱼(Maboke)", "Maboke de Capitaine du Congo", "1份", 76], ["刚果第一国菜棕榈果酱炖鸡(Poulet Moambe)", "Poulet à la Moambe & Manioc", "1份", 72], ["炭烤大河鲜鱼配炸甜芭蕉", "Poisson du Fleuve Braisé", "1条", 68], ["刚果国民鳄鱼标冰啤(Ngok)", "Ngok Beer 650ml", "1大瓶", 16]]),
    rest("cg-r-bzv-2", "Chez Gaspard 波托波托国民木薯叶炖熏鱼与烤山羊馆", "Chez Gaspard / Maquis Poto-Poto Brazzaville", "布拉柴维尔", ["lunch", "dinner"], "地道布拉柴市井国菜大排档", 4.6, 1120, -4.2635, 15.2712, "逛完绿瓦圣安妮大教堂步行5分钟即达的超高人气本土Maquis！45元吃撑鲜香浓稠的Saka-Saka（花生木薯叶炖熏鱼）、炭烤嫩山羊排（Ntaba）与蒸木薯条Chikwangue！", "满院热情洋溢的刚果伦巴音乐（Congolese Rumba，已被列入联合国人类非物质文化遗产！），氛围欢快绝伦！", "Lively Poto-Poto maquis pumping classic Congolese rumba—smoky grilled goat (ntaba) and rich peanut saka-saka.", [["炭火香烤刚果嫩山羊排(Ntaba)", "Ntaba (Chèvre Braisée aux Épices)", "1份", 58], ["传统花生酱木薯叶炖熏鱼(Saka-Saka)", "Saka-Saka au Poisson Fumé", "1份", 42], ["芭蕉叶蒸软糯木薯条(Chikwangue)", "Chikwangue Traditionnel", "2条", 12], ["国民普里姆斯大瓶冰啤", "Primus Beer 720ml", "1大瓶", 16]]),
    rest("cg-r-bzv-3", "La Mandarine / Paul Centre-Ville 市中心法式烘焙早午餐", "Boulangerie La Mandarine Brazzaville", "布拉柴维尔", ["breakfast", "lunch"], "法式现烤可颂、咸派与咖啡", 4.5, 1280, -4.2712, 15.2775, "前法属赤道非洲首府的顶级法式烘焙遗产！清晨7点出炉香气四溢的牛油可颂、金枪鱼法棍与浓香咖啡，空调明亮干净且支持刷卡！", "出发北上勒菲尼保护区探大猩猩蓝湖前必来打包两只热鸡肉法棍当路餐。", "Authentic French bakery in central Brazzaville—flaky butter croissants, crisp baguettes, and strong espresso.", [["法式现烤黄油可颂与葡萄干卷", "Croissant & Pain aux Raisins", "2个", 22], ["热压火腿奶酪法式三明治", "Croque-Monsieur Maison", "1份", 42], ["金枪鱼鸡蛋沙拉长法棍", "Baguette Thon Oeuf", "1份", 38], ["现磨浓香法式拿铁", "Café Crème Chaud", "1杯", 18]]),
    rest("cg-r-bzv-4", "Le Jardin des Saveurs 巴孔戈萨佩尔风情庭院烤肉吧", "Le Jardin Bacongo Brazzaville", "布拉柴维尔", ["lunch", "dinner"], "时尚区绿荫法非融合烧烤", 4.5, 740, -4.2865, 15.2525, "坐落萨佩尔时尚绅士大本营巴孔戈区树荫庭院里的雅致小馆！极易在周末午后邂逅穿着鲜黄/粉红三件套西装、叼着雪茄优雅喝香槟的传奇萨佩尔大叔们！", "主打香烤刚果河鱼排、辣烤鸡腿与红豆芭蕉饭，人均60-80元风情满分！", "Stylish shaded garden in Bacongo—savour grilled river fillets where dapper Sapeurs often gather on weekends.", [["明火香草烤刚果走地半鸡", "Demi-Poulet Braisé de Bacongo", "半只", 56], ["传统盐渍咸鱼茄子烩(Makayabu)", "Makayabu aux Aubergines & Plantain", "1份", 58], ["炭烤蒜香牛肉串配薯条", "Brochettes de Boeuf & Frites", "1份", 48], ["自制冰镇洛神花姜饮(Bissap)", "Jus de Bissap Gingembre", "1杯", 14]]),
    rest("cg-r-bzv-5", "Les Rapides du Djoué 刚果河利文斯通急流悬崖烤鱼台", "Terrasse des Rapides du Djoué Brazzaville", "布拉柴维尔", ["lunch"], "狂暴刚果河巨浪急流正对面烤鱼", 4.6, 890, -4.3125, 15.2245, "就建在刚果河骤然收缩翻起三米白浪咆哮奔腾的著名利文斯通急流（Les Rapides）绝壁岩石旁！听着非洲第一流量大河如万马奔腾的巨响啃芭蕉叶焖鱼Maboke与炸芭蕉，豪气冲天！", "切记仅在允许观景露台拍照，远离岸边急流安全护栏外且勿拍对面检查哨。", "Thrilling lunch perch directly overlooking the thunderous white-water rapids of the mighty Congo River.", [["急流岸现焖芭蕉叶鲜鱼(Maboke)", "Maboke des Rapides", "1份", 72], ["炭火烤大河鲜鱼块配木薯条", "Poisson Braisé & Chikwangue", "1份", 58], ["金黄油炸甜芭蕉拼烤玉米", "Makemba Frits & Maïs", "1份", 18], ["冰镇刚果鳄鱼啤酒(Ngok)", "Ngok Beer 650ml", "1大瓶", 16]]),
    rest("cg-r-bzv-6", "Chez Tantine Total 托塔尔大市场国民35元热饭食堂", "Maquis Marché Total Bacongo", "布拉柴维尔", ["breakfast", "lunch"], "巴孔戈最大市集超实惠本土菜", 4.4, 480, -4.2855, 15.2585, "逛完充满色彩张力的巴孔戈托塔尔大集市（Marché Total，满眼炫目蜡染花布！），顺步吃一顿当地阿姨现炖的38元咸鱼茄子Makayabu、烤牛肉串与甜木瓜！", "烟火气浓郁到溢出来，记得白昼结伴逛市集收紧拉链背包。", "Colourful Bacongo market flavours—rich salted makayabu fish, hot plantains, and spicy brochettes for pennies.", [["刚果咸鱼烩番茄茄子配米饭", "Makayabu Sauce Tomate & Riz", "1份", 40], ["花生碎慢炖木薯嫩叶", "Saka-Saka Traditionnel", "1份", 24], ["炭烤街头辣椒牛肉串", "Brochettes de Viande Pimentées", "4串", 22], ["现切冰甜刚果红心木瓜", "Papaye Rouge Fraîche", "1盘", 12]]),
    rest("cg-r-bzv-7", "O'Sympathique 市中心伦巴音乐露天烤肉庭院", "O'Sympathique Brazzaville", "布拉柴维尔", ["lunch", "dinner"], "经典伦巴乐韵炭烤与鸡肉料理", 4.5, 920, -4.2705, 15.2745, "布拉柴维尔老牌口碑热闹露台！炭烤蒜香整鸡、黑椒牛排串配现炸红薯条水准极稳，入夜不时响起温柔摇曳的刚果吉他现场弹唱，安全又浪漫！", "价格公道、服务爽朗，适合和同行旅伴畅聊刚果河两岸风云。", "Warm live-rumba courtyard in downtown Brazzaville serving tender grilled chicken and smoky beef skewers.", [["炭火大蒜柠檬烤全鸡半份", "Demi-Poulet Citron Ail Braisé", "半只", 58], ["刚果风味黑椒牛肉串配红薯条", "Brochettes Poivre & Patates Douces", "1份", 54], ["慢炖红豆番茄配蒸木薯", "Haricots Mijotés & Manioc", "1份", 26], ["普里姆斯冰镇大瓶啤酒", "Primus 720ml", "1大瓶", 16]]),
    rest("cg-r-bzv-8", "Le Café de la Corniche 刚果河滨大道清晨手冲咖啡吧", "Café de la Corniche Brazzaville", "布拉柴维尔", ["breakfast", "lunch"], "河风晨光西式轻食早午餐", 4.5, 680, -4.2765, 15.2815, "紧邻整修一新的宽阔刚果河滨散步长廊与8月15日广场斜拉大桥观景点！清晨喝着热拿铁啃火腿芝士煎蛋卷，凝望刚果河晨雾与对岸金沙萨天际线苏醒，格外惬意！", "空调洁净、Wi-Fi流畅查航班和地图超方便。", "Breezy Corniche café looking right across the Congo River—strong morning coffee, omelettes, and crisp salads.", [["河畔火腿芝士三蛋卷配法棍", "Omelette Jambon Fromage", "1份", 46], ["烤鸡牛油果法式开放吐司", "Tartine Poulet Avocat", "1份", 54], ["现烤巧克力牛角包", "Pain au Chocolat", "1个", 16], ["双份冰美式咖啡", "Café Glacé Double", "1杯", 18]]),
    rest("cg-r-bzv-9", "Mami's Maboke 河港烟火芭蕉叶焖鱼秘店", "Coin Maboke Centre-Ville Brazzaville", "布拉柴维尔", ["lunch", "dinner"], "专攻刚果河芭蕉叶炭火焖鱼", 4.6, 510, -4.2735, 15.2795, "把刚果河野生鲜嫩大鲶鱼或石首鱼拌上新鲜罗勒、西红柿、洋葱与野生辣椒，用三层翠绿香蕉叶严密包裹直接埋进炭火灰烬慢焖半小时——拆开瞬间鲜香扑面，汤汁拌饭一绝！", "一道绝对值得专程打卡的中非灵魂河鲜名菜，人均仅60元！", "Dedicated to Congo's signature dish: fresh river fish steamed inside fragrant banana leaves over hot coals.", [["招牌芭蕉叶焖无刺大鲶鱼(Maboke)", "Maboke de Silure Frais", "1大包", 64], ["芭蕉叶焖刚果河石首鱼", "Maboke de Capitaine", "1大包", 68], ["香脆油炸黄金甜芭蕉", "Bananes Plantains Frites", "1份", 16], ["冰镇鲜榨甘蔗青柠饮", "Jus de Canne Citron", "1杯", 12]]),
    rest("cg-r-bzv-10", "Bistro Maya-Maya 机场周边法式舒心简餐吧", "Le Relais Maya-Maya Brazzaville", "布拉柴维尔", ["breakfast", "lunch", "dinner"], "机场短途便捷法非简餐", 4.3, 460, -4.2585, 15.2585, "飞赴黑角或最后一天飞返武汉前最省心的整洁餐馆，出餐极快且靠近马亚-马亚机场，现煎牛排三明治与冰饮料稳定不踩雷。", "避免赶早班国内机时饿肚子折腾。", "Clean, punctual bistro near Maya-Maya Airport—great steak sandwiches and espresso before domestic or international flights.", [["现煎蒜蓉牛排法棍三明治", "Baguette Steak Grillé", "1份", 52], ["炭烤香草鸡肉沙拉", "Salade Poulet Grillé", "1份", 48], ["法式清晨可颂热咖啡套", "Formule Petit-Déjeuner", "1套", 36], ["冰镇雷加布或刚果鳄鱼啤", "Ngok Cold Beer", "1瓶", 16]]),

    // Lésio-Louna / Léfini Reserve (5)
    rest("cg-r-lef-1", "Iboubikro Gorilla Camp Kitchen 勒菲尼大猩猩营地生态厨房", "Iboubikro Sanctuary Dining Deck", "勒菲尼保护区·蓝湖", ["breakfast", "lunch", "dinner"], "大猩猩保护区河畔家常刚果菜", 4.7, 320, -3.2685, 15.4725, "隐于莱西奥卢纳大猩猩保护区清澈溪流边的开放木亭厨房！营地大厨用高原新鲜蔬菜与刚果河鲜烹制滚烫芭蕉叶焖鱼、花生炖鸡与现炸热芭蕉，吃完就能登独木舟去看野生大猩猩！", "食材天然无添加，伴着赤道鸟鸣蝉吟用餐体验满分。", "Wholesome forest-camp dining right beside the gorilla sanctuary—steaming maboke, grilled chicken, and fresh fruit.", [["保护区芭蕉叶焖鲜溪鱼(Maboke)", "Maboke de la Rivière Louna", "1份", 64], ["刚果传统棕榈酱慢炖走地鸡", "Poulet Moambe du Camp", "1份", 66], ["高原清晨煎蛋甜芭蕉与咖啡", "Petit-Déjeuner de la Réserve", "1份", 40], ["冰镇野生洛神花茶", "Jus de Bissap Frais", "1杯", 14]]),
    rest("cg-r-lef-2", "Lac Bleu Cliffside Picnic 阿比利蓝宝石湖绝壁野餐台", "Lac Bleu Abio Overlook Picnic", "勒菲尼保护区·蓝湖", ["lunch"], "蓝宝石火山湖崖顶荒野野餐", 4.8, 240, -3.2245, 15.4585, "俯瞰镶嵌于翠绿巴泰凯深谷里蓝得摄人心魄的阿比利蓝湖（Lac Bleu）！在观景草亭打开布拉柴带上的法棍烤鸡三明治、熟木瓜与冰水，面对非洲最美秘湖野餐无比浪漫！", "切记带走所有垃圾，零痕守护蓝湖净土！", "Spectacular lunch picnic overlooking the electric-blue waters of Lac Bleu nestled in emerald Bateke canyons.", [["打包法式香草烤鸡法棍", "Baguette Poulet Rôti Lac Bleu", "1份", 46], ["现切冰甜刚果木瓜与小香蕉", "Fruits Tropicaux Frais", "1份", 16], ["香烤咸脆花生能量袋", "Arachides Grillées", "1袋", 12], ["冰镇矿泉水与百香果汁", "Eau & Jus de Passion", "1套", 16]]),
    rest("cg-r-lef-3", "Mah / Ngo Plateaux Grill 巴泰凯高原驿站烤山羊馆", "Maquis des Plateaux Batéké", "勒菲尼保护区·蓝湖", ["breakfast", "lunch", "dinner"], "RN2北线巴泰凯高原平价炭烤", 4.3, 210, -3.3850, 15.5620, "离开布拉柴维尔沿RN2一路北上巴泰凯草原必经的清爽公路驿站！花45元就能吃上现烤带骨高原山羊排配金黄炸木薯条与新鲜烤玉米，补水休整极佳。", "巴泰凯牧场草原海拔较高、空气清甜凉爽。", "Welcoming highway grill on the Bateke Plateaux—tender grilled goat chops and crispy cassava sticks.", [["巴泰凯高原炭烤山羊排(Ntaba)", "Ntaba des Plateaux Batéké", "1份", 54], ["金黄香酥炸木薯条配辣酱", "Frites de Manioc & Piment", "1份", 16], ["传统热煎蛋洋葱夹法棍", "Omelette Baguette Route", "1份", 28], ["冰镇鳄鱼啤酒或姜汁饮", "Ngok / Jus Gingembre", "1份", 14]]),
    rest("cg-r-lef-4", "Léfini Riverbank Eco Grill 勒菲尼河畔烤鲜鱼与花生叶", "Léfini Camp Riverside Grill", "勒菲尼保护区·蓝湖", ["breakfast", "lunch", "dinner"], "清澈大河岸原生态炭烤", 4.5, 195, -2.9525, 15.6215, "紧靠蜿蜒澄澈的勒菲尼大河绿荫树下，渔夫清晨刚钓起的野生河鱼刷姜蒜炭火现烤，配一盘软香花生木薯叶Saka-Saka与烤甜芭蕉鲜美无比！", "极度清幽的原生态午晚餐点。", "Peaceful riverside grill along the crystal Léfini River—charcoal river fish and savoury peanut cassava greens.", [["勒菲尼河明火现烤整鱼", "Poisson Frais de la Léfini Braisé", "1条", 58], ["传统花生木薯叶炖菜(Saka-Saka)", "Saka-Saka aux Arachides", "1份", 26], ["现烤甜芭蕉与木薯条", "Plantain & Chikwangue", "1份", 16], ["冰镇百香果汁", "Jus de Passion Glacé", "1杯", 14]]),
    rest("cg-r-lef-5", "Odzala Mboko Bush Table 北境奥扎拉雨林盐渍滩餐桌(升级参考)", "Mboko Camp Dining Odzala-Kokoua", "勒菲尼保护区·蓝湖", ["breakfast", "lunch", "dinner"], "北境原始雨林生态探险餐", 4.9, 180, 0.6185, 14.8965, "为选择延伸深入北境奥扎拉-科库阿国家公园的深度探险客标注的荒野餐台：在原始稀树草原河岸边享用新鲜法非融合炖肉、烤河鱼与现烘单品手冲，眼前就是森林象与水牛过河奇景！", "注：奥扎拉核心区餐饮常规已打包进生态飞营全包价，此处单点餐标供沿线对比参考。", "Refined forest-camp table overlooking Odzala's grassy savannas—fresh breads, braised meats, and rich coffee.", [["奥扎拉香草慢炖森林风味牛肉", "Boeuf Mijoté aux Herbes d'Odzala", "1份", 82], ["炭烤曼贝利河鲜鱼柳", "Filet de Poisson de la Mambili", "1份", 76], ["现烤荒野香蕉核桃蛋糕早餐", "Gâteau Banane & Café", "1份", 38], ["冰镇柠檬薄荷特调", "Citronnade Fraîche", "1杯", 16]]),

    // Pointe-Noire, Diosso & Conkouati (11)
    rest("cg-r-pnr-1", "Chez Gaspard Côte Sauvage 黑角野性海岸大西洋炭烤海鲜王", "Le Beach / Maquis Côte Sauvage Pointe-Noire", "黑角·迪奥索红崖", ["lunch", "dinner"], "一线白滩浪花海鲜大排档", 4.6, 1520, -4.7995, 11.8485, "坐落黑角最迷人的“野性海岸（Côte Sauvage）”细白沙滩边！听着大西洋排浪轰鸣大口撸蒜蓉烤海虾、整条烤梭鱼与金黄炸芭蕉，人均仅65-88元直冲海鲜天堂！", "傍晚全城最热闹安全、满滩冲浪客与本地食客欢笑不断！", "Right on Pointe-Noire's breezy Côte Sauvage—giant garlic prawns, chargrilled barracuda, and icy Ngok beers.", [["大西洋蒜蓉辣椒炭烤巨虾", "Gambas Grillées de Pointe-Noire", "1份", 84], ["炭烤当日大西洋鲜红鲷/梭鱼", "Barracuda / Carpe Rouge Braisée", "1条", 66], ["金黄酥炸鱿鱼圈配柠檬蛋黄酱", "Calamars Frits Citron", "1份", 60], ["冰镇刚果鳄鱼啤酒(Ngok)", "Ngok 650ml", "1大瓶", 16]]),
    rest("cg-r-pnr-2", "La Véranda Pointe-Noire 黑角法式海鲜烩饭与红酒炖章鱼小馆", "La Véranda / Le Phare Pointe-Noire", "黑角·迪奥索红崖", ["lunch", "dinner"], "港城口碑第一法非海鲜酒馆", 4.6, 1180, -4.7945, 11.8545, "黑角国际海事与工程外派人员最爱的宝藏法式小馆！招牌香煎大西洋石斑鱼排、橄榄油烤嫩章鱼与浓汤海鲜意面地道极了，单点午晚餐主菜75-92元极具诚意！", "冷气凉爽舒适、服务专业细致，支持刷Visa卡。", "Top French-Congolese bistro in Pointe-Noire—tender grilled octopus, silky grouper fillets, and seafood pasta.", [["香煎柠檬黄油大西洋石斑鱼柳", "Filet de Mérou Beurre Citron", "1份", 78], ["大蒜橄榄油炭烤嫩章鱼", "Poulpe Grillé à l'Ail", "1份", 84], ["印度洋——大西洋鲜虾海鲜意面", "Linguine aux Fruits de Mer", "1份", 74], ["冰镇百香果薄荷特调", "Jus de Passion Menthe", "1杯", 18]]),
    rest("cg-r-pnr-3", "Boulangerie Le Fournil 黑角老火车站旁现烤法式早午餐", "Le Fournil / Pâtisserie Centre Pointe-Noire", "黑角·迪奥索红崖", ["breakfast", "lunch"], "海滨港城法式烘焙与手冲早茶", 4.5, 960, -4.7892, 11.8608, "早晨06:30飘香街区的正宗法式烘焙坊！出发去迪奥索红岩峡谷或北探康库阿蒂黑猩猩岛前必买两只牛油可颂、金枪鱼法棍与浓香冰拿铁！", "现烤苹果酥派与咸派水准堪比法国本土。", "Crisp morning croissants, savoury quiches, and filled baguettes right near Pointe-Noire's historic station.", [["现烤牛油可颂与苹果酥派", "Croissant & Chausson Pommes", "2个", 22], ["烟熏金枪鱼牛油果法棍三明治", "Baguette Thon Avocat", "1份", 42], ["法式芝士培根咸派", "Quiche Lorraine Chaude", "1块", 34], ["现磨双份冰拿铁", "Café Glacé Double", "1杯", 18]]),
    rest("cg-r-pnr-4", "Gorges de Diosso Cliff Bar 迪奥索火星红崖绝壁海风餐棚", "Terrasse des Gorges de Diosso", "黑角·迪奥索红崖", ["breakfast", "lunch"], "赤红大峡谷崖顶观景简餐", 4.6, 640, -4.6165, 11.7745, "就搭在令人震撼的赤红迪奥索风蚀大峡谷崖顶绿树荫下！逛完绝壁红崖步道热汗淋漓时坐下喝14元新鲜冰椰青、吃炭烤海鱼串配烤甜芭蕉，满眼皆是火星红岩撞碧绿森林！", "热情本地摊主现点现烤，价格质朴实在。", "Shady overlook terrace right by the fiery red cliffs of Diosso Gorge—chilled coconuts and smoky grilled fish.", [["迪奥索崖顶炭烤鲜海鱼配芭蕉", "Poisson Braisé de Diosso", "1条", 62], ["炭火现烤大西洋海虾串", "Brochettes de Crevettes", "1份", 72], ["现炸金黄甜芭蕉配辣洋葱", "Makemba Frits & Piment", "1份", 16], ["新鲜冰镇大椰青", "Coco Frais Glacé", "1只", 14]]),
    rest("cg-r-pnr-5", "Loango Beach Fishermen's Grill 洛安戈古港白滩炭烤大虾", "Plage de Loango Grillades", "黑角·迪奥索红崖", ["lunch"], "千年洛安戈古王国海滩渔民现烤", 4.5, 420, -4.6525, 11.7985, "参观完沉重而发人深省的洛安戈古奴隶贸易码头遗址与博物馆后，沿海滩漫步至渔民椰树棚享一盘刚离网的鲜烤红鲷与冰果汁，听温柔大西洋浪花抚平心情。", "绝无商业喧嚣，纯净原始的海岸烟火。", "Quiet seaside grill near historic Loango Bay—freshly caught red snapper grilled right beneath the palms.", [["洛安戈渔民现烤鲜红鲷", "Rouge Frais de Loango Braisé", "1条", 60], ["蒜香柠檬煎鲜鱿鱼配米饭", "Calamars Sautés & Riz", "1份", 64], ["本地鲜切甜凤梨木瓜盘", "Assiette Ananas Papaye", "1盘", 16], ["冰镇刚果啤酒或汽水", "Ngok / Soda Frais", "1瓶", 16]]),
    rest("cg-r-pnr-6", "Conkouati Lagoon Eco Kitchen 康库阿蒂黑猩猩泻湖社区厨房", "Conkouati-Douli Community Dining", "黑角·迪奥索红崖", ["breakfast", "lunch", "dinner"], "原始海滨国家公园社区鲜鱼料理", 4.7, 290, -3.9985, 11.2485, "紧贴康库阿蒂碧绿泻湖与大西洋白沙长嘴！社区厨房由当地渔妇主理，用当天刚钓起的巨型泻湖鱼与新鲜椰浆木薯叶炖出无比鲜甜的原生态热饭，消费直接反哺黑猩猩保育村落！", "在满天繁星的无人泻湖岸边大啖鲜鱼，原始浪漫值拉满。", "Community-run kitchen on the wild Conkouati lagoon—fresh lagoon fish, coconut rice, and warm Congolese smiles.", [["康库阿蒂泻湖炭烤当日鲜海鲈", "Bar de Conkouati Braisé", "1条", 66], ["椰浆香料炖鲜海虾配香米", "Crevettes au Coco & Riz", "1份", 76], ["清晨泻湖煎蛋热法棍与咖啡", "Petit-Déjeuner de la Lagune", "1份", 42], ["冰镇洛神花姜汁饮", "Jus de Bissap Maison", "1杯", 14]]),
    rest("cg-r-pnr-7", "Chez Maman Antoinette 黑角地道传统国菜Moambe小馆", "Chez Maman Antoinette Pointe-Noire", "黑角·迪奥索红崖", ["lunch", "dinner"], "黑角本地人私藏国菜食堂", 4.5, 580, -4.7845, 11.8645, "躲开外派西餐区深入黑角市井老街！花45-60元就能大快朵颐全城最正宗的棕榈酱炖鸡Moambe、烟熏鱼花生木薯叶Saka-Saka与软嫩炖羊排！", "阿姨手艺稳健、份量超大，吃出黑角最滚烫亲民的人情味。", "Local favourite in downtown Pointe-Noire serving soulful palm-oil chicken, saka-saka, and stewed goat for pennies.", [["黑角招牌红棕榈炖鸡配木薯糊", "Poulet Moambe & Fufu", "1份", 56], ["花生碎木薯叶炖大西洋熏鱼", "Saka-Saka au Poisson Fumé", "1份", 42], ["五香慢炖黑角嫩山羊肉", "Chèvre Mijotée aux Épices", "1份", 60], ["冰镇普里姆斯啤酒", "Primus 720ml", "1大瓶", 16]]),
    rest("cg-r-pnr-8", "Kiosk de la Plage Mondaine 蒙代纳沙滩日落海鲜烤吧", "Plage Mondaine Sunset Bar Pointe-Noire", "黑角·迪奥索红崖", ["lunch", "dinner"], "白沙滩落日烧烤与音乐小吧", 4.5, 760, -4.8125, 11.8445, "黑角南端比中心野性海岸更舒朗开阔的白滩彩亭！傍晚点一盘炭烤蒜蓉海虾或鸡肉串配冰镇Ngok啤酒，看大西洋红日坠入海平线、冲浪少年踏浪归来！", "周末气氛极欢脱，治安友善放松。", "Laid-back beach kiosks along Plage Mondaine—cold beers, smoky skewers, and front-row Atlantic sunsets.", [["蒙代纳沙滩蒜蓉烤大虾", "Crevettes Grillées Plage Mondaine", "1份", 80], ["明火炭烤半只香草辣鸡", "Demi-Poulet Braisé Piment", "半只", 54], ["香脆炸红薯条配蒜蓉酱", "Frites de Patate Douce", "1份", 20], ["冰镇鳄鱼啤酒", "Ngok Lager", "1瓶", 16]]),
    rest("cg-r-pnr-9", "Marché Central Pointe-Noire Fruit & Grill 黑角大集市鲜果烤串", "Marché Central Pointe-Noire Food Stalls", "黑角·迪奥索红崖", ["breakfast", "lunch"], "热气腾腾港城菜场早午餐", 4.3, 390, -4.7865, 11.8595, "体验大西洋港城清晨最生机勃勃的集市脉动！不到25元就能吃上现炸热甜面球、热红豆玉米粥配现烤牛肉串，顺手抱回一大兜10块钱的极甜热带芒果与大牛油果！", "白昼前往逛完买水果带去迪奥索红崖野餐极爽！", "Vibrant morning market stalls offering hot beignets, spiced beans, beef skewers, and mountains of sweet mangoes.", [["集市现炸甜面球配热五香红豆", "Beignets Chauds & Haricots", "1份", 16], ["街头炭火花生粉牛肉串", "Brochettes Soya du Marché", "4串", 22], ["现切热带大芒果凤梨拼盒", "Mangues & Ananas Frais", "1大盒", 14], ["新鲜现榨冰凉甘蔗汁", "Jus de Canne Frais", "1杯", 12]]),
    rest("cg-r-pnr-10", "Le Petit Bistro du Port 黑角老港海鲜披萨屋", "Pizzeria du Port Pointe-Noire", "黑角·迪奥索红崖", ["lunch", "dinner"], "窑烤海鲜薄披萨与意面", 4.4, 680, -4.7925, 11.8555, "吃腻本地木薯想换换松脆窑烤披萨？黑角高分法意薄底披萨屋的鲜虾金枪鱼披萨与蒜香芝士面包酥香拉丝，两人均摊不到70元！", "离野性海岸旅舍区步行仅6分钟，安全明亮。", "Crisp wood-fired seafood pizzas and warm garlic bread right near the Côte Sauvage guesthouse strip.", [["大西洋鲜虾金枪鱼薄底披萨", "Pizza Fruits de Mer Pointe-Noire", "1张", 74], ["经典帕尔马火腿芝麻菜披萨", "Pizza Parme & Roquette", "1张", 72], ["蒜香黄油烤法棍芝士片", "Pain à l'Ail Gratiné", "1份", 24], ["冰镇鲜榨百香果苏打", "Passion Soda Glacé", "1杯", 16]]),
    rest("cg-r-pnr-11", "Matombi Fishing Bay Grill 马通比古渔湾海岸烤鱼棚", "Baie de Matombi Local Grill", "黑角·迪奥索红崖", ["lunch"], "隐秘小众悬崖渔湾现烤鲜鱼", 4.6, 230, -4.5525, 11.7325, "从迪奥索红岩大峡谷再向北驱车20分钟即抵几乎零游客涉足的马通比幽静弧形渔湾！数十条古木独木舟泊在椰林金滩上，渔民阿姨现烤刚出海的肥美石斑配木薯条只要48元！", "碧蓝静湾宛如世外海盗港，极其出片治愈！", "Secluded crescent fishing bay north of Diosso—authentic charcoal grouper served under swaying palms.", [["马通比渔湾炭烤当日石斑鱼", "Mérou Frais de Matombi Braisé", "1条", 56], ["金黄油炸甜芭蕉与木薯棒", "Plantains Frits & Manioc", "1份", 16], ["鲜剖冰凉青椰子", "Coco Frais", "1只", 12], ["冰镇本地姜汁饮", "Jus de Gingembre", "1杯", 12]]),
  ]),
  days: [
    // Day 1
    day(
      "武汉飞抵优雅刚果河畔布拉柴维尔：小黄本核验通关、办MTN卡与Mami Wata河景首宴",
      "布拉柴维尔",
      "cg-brazzaville",
      85,
      0,
      "经亚的斯亚贝巴顺利降落法语中非最从容优雅的首都——布拉柴维尔（BZV）！凭提前办妥的贴纸签与强制黄热病小黄本丝滑入境，办58元15GB MTN卡，傍晚直奔刚果河岸传奇餐厅Mami Wata，隔三公里浩瀚大河遥望对岸金沙萨璀璨灯火大啖芭蕉叶焖鱼！",
      "马亚-马亚国际机场就坐落在市区边缘（仅12-15分钟车程！），相比许多非洲首都堵到绝望的机场路简直天使般丝滑！记住全市严禁对着军警与政府建筑拍照铁律。",
      "连住布拉柴维尔市中心安全花园客栈或波托波托艺术区旅舍。",
      [
        blk("13:00-14:30", "transit", "BZV机场核验贴纸签与小黄本入境、办MTN卡并15分钟进城", "Maya-Maya International Airport (BZV) to Centre-Ville", -4.2517, 15.2530, 85, "机场正规绿色出租约7,000 XAF(约85元)", "出示护照有效贴纸签、酒店邀请单与**国际黄热病小黄本**顺畅入境！出关即办MTN实名卡、欧元换中非法郎，谈妥价乘招牌绿色出租仅15分钟进市中心！", "注意切勿在航站楼内外拍照，礼貌配合边检即可。", tg("机场正规绿色出租 / 客栈接机", "马亚-马亚机场 BZV → 市中心/波托波托区(6km)", "到达厅外与正规绿色出租先谈妥一口价(常规5,000-7,000 XAF)或请客栈举牌接机", "车程仅12-18分钟平坦大道直入城心", "5,000-7,000 XAF", 85, "BZV现代化新航站楼宽敞整洁，出门即见MTN/Airtel摊位与整齐绿色出租车队", "全中非进城最省时轻松的国际机场之一！", "顺手把护照首页与贴纸签证清晰拍存在手机并留好纸质复印件随身备查。")),
        blk("14:45-15:45", "checkin", "市中心花园客栈入住安顿与锁妥护照原件", "Brazzaville Centre-Ville Check-in", -4.2685, 15.2765, 0, "住宿已计入酒店预算", "安顿行李、换轻便透气夏装、涂足30%+DEET驱蚊液，向前台敲定明天巴孔戈萨佩尔文化向导与后天北上勒菲尼大猩猩蓝湖的四驱车！", "街角超市先备两大瓶密封矿泉水（Mayo / Oki）。"),
        blk("16:00-17:30", "walk", "布拉柴维尔刚果河滨大道（Corniche）与8月15日斜拉大桥夕阳漫步", "Corniche Promenade & August 15th Cable-Stayed Bridge Brazzaville", -4.2765, 15.2815, 0, "免费河滨大道", "漫步于宽阔整洁、中国企业参建的刚果河滨悬崖大道！俯瞰脚下非洲第二大河浩瀚东流，隔江清楚看见3公里外全球最大法语城市金沙萨（刚果金）摩天楼群——全球最近的两国首都隔河对望奇观！", "拍对岸风景务必先留神身旁无军警哨位与禁拍标牌。"),
        blk("17:45-19:30", "meal", "Mami Wata刚果河畔传奇露台首尝芭蕉叶焖鱼Maboke与国民鳄鱼啤", "Mami Wata Restaurant Brazzaville", -4.2795, 15.2805, 92, "芭蕉叶焖刚果河鱼Maboke+大瓶Ngok冰啤约92元", "拆开滚烫焦香的三层香蕉叶瞬间鲜味炸裂——肥嫩无刺的刚果河石首鱼融满罗勒番茄香汁，配大瓶冰爽Ngok国民鳄鱼啤酒，直面暮色刚果河幸福值爆表！", "餐毕直接请门口正规绿色出租送回安全客栈门禁内。"),
        blk("19:45-20:45", "free", "整理法语沟通短语与核对防疟疾每日打卡", "French Phrases & Malaria Prep", -4.2685, 15.2765, 0, "免费", "记好礼貌法语问候：Bonjour（你好）、Merci（谢谢）、Combien la course?（整包多少钱？）。", "早睡倒清时差，明天沉浸布拉柴维尔最震撼的建筑、狂暴急流与传奇萨佩尔高定街头文化！"),
        blk("21:00-21:30", "free", "检查相机存储卡与明日文化向导会合时间", "Brazzaville Day 2 Prep", -4.2685, 15.2765, 0, "免费", "准备尊重得体的日常轻便服装拜访圣安妮大教堂与巴孔戈社区。", "拉严蚊帐安眠。"),
        blk("21:30-22:00", "walk", "庭院清风小憩入梦", "Brazzaville Quiet Night", -4.2685, 15.2765, 0, "免费", "远离喧嚣的布拉柴夜色温柔宜人。", "定好07:45起床闹钟。"),
      ]
    ),
    // Day 2
    day(
      "绿瓦圣堂、狂暴大河急流与街头高定绅士：圣安妮大教堂、波托波托画派与巴孔戈萨佩尔奇遇！",
      "布拉柴维尔",
      "cg-brazzaville",
      80,
      145,
      "今天全心解码布拉柴维尔独步全非洲的三大传奇名片！上午朝圣1949年惊艳建筑史的翠绿瓷瓦尖拱圣安妮大教堂与波托波托艺术画派，午后感受刚果河利文斯通急流卷起三米白浪的惊涛雷鸣，傍晚在本地文化向导引荐下步入巴孔戈区邂逅举世闻名的优雅“萨佩尔（Sapeurs）”绅士！",
      "刚果（布）的萨佩尔协会（La SAPE，优雅人士与生活情调协会）堪称世界人类学奇观——即便生活简朴，他们仍以一尘不染的顶级撞色高定西装、皮鞋、手杖与温和绅士风度对抗逆境、拥抱和平！",
      "续住布拉柴维尔市中心安全客栈。",
      [
        blk("08:00-08:45", "meal", "La Mandarine法式现烤牛油可颂与热拿铁早茶", "Boulangerie La Mandarine Brazzaville", -4.2712, 15.2775, 48, "双可颂+法式三明治+热拿铁约48元", "享受浓郁醇正的法式赤道早晨，09:00乘绿色出租5分钟直抵布拉柴维尔最具辨识度的建筑杰作！", "备好广角镜头捕捉翠绿琉璃瓦在蓝天下的奇幻色泽。"),
        blk("09:00-10:45", "attraction", "圣安妮绿瓦大教堂（Basilique Sainte-Anne du Congo, 1949）与波托波托绘画学校", "Basilique Sainte-Anne & École de Peinture de Poto-Poto", -4.2618, 15.2715, 35, "教堂免费参观，画派工作室小额文化支持约35元", "仰望法国建筑师用刚果传统茅屋矛尖线条与哥特拱顶混血打造、覆满翠绿釉面琉璃瓦的旷世教堂！步行5分钟走进1951年创立的传奇波托波托画派院落，欣赏修长灵动、色彩浓烈的刚果现代派手绘原画！", "顺道可花百元左右直接向画师收购一张独一无二的A4小幅手绘帆布原画！"),
        blk("11:00-12:15", "attraction", "布拉柴探险家纪念堂（Mémorial Pierre Savorgnan de Brazza）与刚果国家博物馆", "Pierre Savorgnan de Brazza Memorial", -4.2775, 15.2785, 25, "纪念堂门票与法语讲解约2,000 XAF(约25元)", "步入洁白大理石新古典宏伟穹顶殿堂，细观19世纪末布拉柴与巴泰凯国王马科科和平签约建城的珍贵浮雕与历史文物，直观读懂布拉柴维尔名字的来历！", "广场洁白庄严极出片（注意只拍纪念堂本体勿拍临近官署）。"),
        blk("12:30-13:45", "meal", "刚果河利文斯通急流悬崖露台（Les Rapides）现焖芭蕉叶鱼Maboke午宴", "Terrasse des Rapides du Djoué Brazzaville", -4.3125, 15.2245, 86, "急流岸芭蕉叶焖鱼+炸甜芭蕉+冰啤约86元", "乘出租15分钟抵城西刚果河与朱埃河交汇断崖！眼前全球第二大流量大河被千块巨岩骤然收窄，掀起漫江白沫怒浪雷鸣翻滚——正对着惊世大河奇观啃热乎焖鱼，爽到灵魂战栗！", "饭后由预约好的本地文化向导陪伴走入充满色彩与自豪感的巴孔戈街区！"),
        blk("14:30-17:30", "attraction", "巴孔戈区（Bacongo）传奇“萨佩尔（Sapeurs）”优雅时尚绅士深度文化交流与托塔尔花布集市", "Bacongo Sapeurs Cultural Encounter & Marché Total Walk", -4.2865, 15.2525, 165, "全天包车与文化向导80元+萨佩尔社区交流及请饮礼金约85元", "在本地向导热情引荐下走进巴孔戈院落，亲眼见证享誉国际纪录片的萨佩尔绅士身着亮黄、绛紫与苏格兰格纹三件套高定西装、礼帽手杖一丝不苟地演示标志性“优雅猫步（Danse de la SAPE）”，聆听他们拒绝暴力、用美与尊严装点生活的哲思！顺游满眼非洲彩布的托塔尔市集！", "记住保持发自内心的平等欣赏与礼貌互动，收获一生最酷的人文大片！"),
        blk("18:30-20:30", "meal", "Chez Gaspard波托波托伦巴音乐庭院炭烤山羊排Ntaba与木薯叶Saka-Saka晚宴", "Chez Gaspard Poto-Poto Brazzaville", -4.2635, 15.2712, 78, "炭烤嫩山羊排+木薯叶熏鱼+普里姆斯大瓶啤约78元", "在世界非物质文化遗产“刚果伦巴”摇曳吉他声中大啃滋滋冒油的炭烤嫩山羊排配木薯条！", "明晨打包轻装向北驰入连绵翠绿的巴泰凯高原，奔赴蓝宝石秘湖与西部低地大猩猩保护区！"),
        blk("20:45-21:30", "free", "收拾三日轻装进勒菲尼保护区与大猩猩追踪行囊", "Lésio-Louna Pack", -4.2685, 15.2765, 0, "免费", "把大行李寄存在布拉柴客栈，带好驱蚊液、防晒帽、泳衣（看蓝湖）、长焦与全新口罩！", "早睡备战明晨07:30出发！"),
      ]
    ),
    // Day 3
    day(
      "北驰巴泰凯起伏草原：布拉柴维尔直抵阿比利蓝宝石火山湖与莱西奥卢纳大猩猩营地",
      "勒菲尼保护区·蓝湖",
      "cg-lefini-louloum",
      240,
      145,
      "告别都市喧嚣！沿着崭新笔直的RN2北行高速一路向北150公里穿越雄浑起伏的巴泰凯绿色高原（Plateaux Batéké），午间震撼直面隐于翡翠深谷底如蓝宝石液化般的“阿比利蓝湖（Lac Bleu）”，傍晚入住莱西奥卢纳西部低地大猩猩保护区溪畔营地！",
      "勒菲尼—莱西奥卢纳（Lésio-Louna）距首都仅约3小时车程（其中140公里为丝滑柏油RN2，最后25公里红沙草原支道须四驱车平稳驶入），堪称整个刚果盆地交通最便捷、性价比最高的大猩猩与蓝湖生态天堂！",
      "连住伊博奥大猩猩保护区生态营地或阿比利蓝湖崖顶木屋。",
      [
        blk("07:00-07:40", "meal", "布拉柴维尔法式饼屋热三明治咖啡并打包蓝湖野餐法棍出发", "Brazzaville Dawn Bakery & Picnic Pack", -4.2712, 15.2775, 58, "早饭+打包法棍野餐约58元", "07:45登上提前约好的高底盘四驱车与本地法语向导，沿RN2向北驶出首都爬上连绵无际的翠绿巴泰凯高原！", "记住带妥护照原件与防晒长袖长裤。"),
        blk("08:00-11:30", "transit", "四驱专车沿RN2巴泰凯草原北上165公里直抵阿比利蓝湖保护区大门", "4x4 Drive Brazzaville to Lac Bleu & Lésio-Louna Reserve (165km)", -3.2245, 15.4585, 240, "3天2夜四驱包拼车与向导日均分摊约240元", "穿行漫山起伏如绿绒波浪般的巴泰凯赤道草原！转下红沙支道驶过翠绿峡谷，眼前骤然陷落出一处四面绝壁葱翠、湖水呈现极致梦幻宝石蓝的奇迹天池——阿比利蓝湖（Lac Bleu）！", "在检查站办妥莱西奥卢纳自然保护区保育许可正式入园！", tg("四驱越野专车拼车", "布拉柴维尔市区 → RN2北上高原高速 → 因加岔口 → 阿比利蓝湖与伊博奥营地(165km)", "提前请布拉柴旅舍/阿斯皮纳尔合作旅行社约四驱向导车拼摊（最后25公里松沙坡必须4×4！）", "08:00出城，约11:30抵阿比利蓝湖观景崖", "3日拼车交通向导分摊约240元/人/天", 240, "布拉柴客栈门口直接发车，省去在高原公路无接驳车干等的困境", "把传统难以触达的刚果盆地大猩猩与蓝湖囊括进3小时轻松生活圈！", "确保车内备足至少6升矿泉水与驱蚊喷雾。")),
        blk("11:45-14:00", "attraction", "阿比利蓝宝石秘湖（Lac Bleu）绝壁全景俯瞰 + 徒步下切翡翠峡谷秘湖岸野餐", "Lac Bleu (Blue Lake) Canyon Hike & Picnic", -3.2245, 15.4585, 145, "莱西奥卢纳自然保护区入园与生态许可约12,000 XAF(约145元)", "站在悬崖高台被眼底宛如滴入高浓度蓝墨水般的天然涌泉秘湖美得失声！随护林员沿陡峭绿林小道下抵清澈凉爽的蓝湖岸边打开热烤鸡法棍野餐，静静看蓝蜻蜓掠过宝石水面！", "切记仅在护林员确认安全区域活动，不乱留一片垃圾。"),
        blk("14:30-16:00", "drive", "穿越葱郁巴泰凯河谷沙道抵达伊博奥大猩猩保护区总部营地", "Drive Lac Bleu to Iboubikro Gorilla Camp (25km)", -3.2685, 15.4725, 0, "含于四驱车程", "一路偶见赤红草原巨型白蚁丘与优雅森林小羚羊，午后安顿在清澈卢纳河岸树荫环抱的伊博奥营地！", "立刻在保育站听科学家详述明晨乘舟近观西部低地大猩猩的安全与防疫守则！"),
        blk("16:15-17:45", "walk", "卢纳河畔原始画廊林轻步观珍奇森林彩鸟与夕阳河雾", "Louna River Gallery Forest Sunset Walk", -3.2695, 15.4745, 0, "住客免费周边漫步", "河水清澈到能看清水底洁白石英沙，两岸浓密热带画廊林里响起成百种赤道珍禽的清脆欢鸣，偶见黑白疣猴跃过河梢！", "彻底告别都市信号噪音，沉浸于亿年刚果盆地的原始吐纳。"),
        blk("18:30-20:30", "meal", "伊博奥营地木亭芭蕉叶焖卢纳溪鱼与棕榈炖鸡晚宴", "Iboubikro Gorilla Camp Kitchen", -3.2685, 15.4725, 78, "芭蕉叶焖溪鱼+棕榈炖鸡+洛神花茶约78元", "在星光璀璨的赤道高原营地大啖鲜嫩焖河鱼，满怀激动期待明天一生难忘的大猩猩近距离守望！", "备好长焦镜头、全新医用口罩与防水袋早睡蓄力。"),
        blk("20:45-21:30", "free", "高原暗夜仰望赤道银河与确认明早07:00登船时间", "Louna Starlight Night", -3.2685, 15.4725, 0, "免费", "记住不可穿鲜红大白衣服以免刺激野生大猩猩，选自然大地绿/灰/棕色上衣最佳。", "安然入梦。"),
      ]
    ),
    // Day 4
    day(
      "生命震撼之约：莱西奥卢纳乘独木舟近观西部低地大猩猩家族 + 勒菲尼清澈溪谷漂流",
      "勒菲尼保护区·蓝湖",
      "cg-lefini-louloum",
      0,
      390,
      "刚果（布）核心7日最催泪动人的高光奇迹！清晨乘静谧木船顺澄澈见底的卢纳河滑行，在阿斯皮纳尔保育员陪伴下隔岸平视在无人原始林岛自由生活的西部低地大猩猩（Western Lowland Gorillas）——看威严银背捶胸进食、幼年大猩猩好奇歪头打量人类，下午探索清澈如玉的勒菲尼大河湿地！",
      "与卢旺达高达1500美元的山大猩猩门票相比，刚果（布）莱西奥卢纳保护区以亲民得多的保育费用（约350-450元）让旅行者在不破坏野化进程的前提下，隔着天然清澈水道极其安全地近距离观察珍稀西部低地大猩猩并100%资助其野化回归森林！",
      "续住伊博奥大猩猩营地或勒菲尼河畔生态小屋。",
      [
        blk("06:30-07:10", "meal", "伊博奥营地清晨煎蛋甜芭蕉与现煮热咖啡抢早出发", "Iboubikro Dawn Breakfast", -3.2685, 15.4725, 42, "营地早餐+咖啡约42元", "迎着漂浮卢纳河面的金色晨雾吃完早饭，戴好全新防护口罩随保育团队步行至河畔小码头登舟！", "确保手机调静音、关掉相机对焦滴声与所有闪光灯！"),
        blk("07:15-11:00", "attraction", "莱西奥卢纳大猩猩岛生态守望：零围栏清澈河岸近距凝望西部低地大猩猩与银背家族！", "Lésio-Louna Western Lowland Gorilla River Boat Observation", -3.2525, 15.4685, 390, "大猩猩保育观察许可+乘舟与保育员讲解合计约32,500 XAF(约390元)", "小艇悄然滑过玻璃般澄澈的卢纳河贴近葱郁林岛岸边：骤然间枝叶拨开，身躯雄壮、脊背泛银的西部低地大猩猩漫步而出坐在河畔大嚼野果嫩枝，温润深邃的琥珀色双眸静静与你隔水对望！保育员低声讲述每只孤儿大猩猩被从盗猎者手中救下、重新学会筑巢野化的动人生命史诗！", "隔水观察既杜绝人类与灵长类交叉感染风险，又让你无需数小时泥泞苦战即可拍出清晰入微的大猩猩特写！"),
        blk("11:30-13:00", "meal", "伊博奥营地树荫棕榈炖鸡与冰镇鲜榨果汁庆功午饭", "Iboubikro Camp Lunch", -3.2685, 15.4725, 76, "棕榈炖鸡+甜芭蕉+洛神饮约76元", "激动得回放上百张大猩猩凝望眼神高清特写，趁正午酷热在绿荫吊床舒心小憩一小时！", "14:00驱动四驱前往保护区北缘壮阔清凉的勒菲尼河谷！"),
        blk("14:15-17:30", "attraction", "勒菲尼河（Léfini River）高原峡谷清澈白沙河道生态巡游与寻觅森林红水牛河马", "Léfini River Canyon & Savanna Wildlife Afternoon Tour", -2.9525, 15.6215, 0, "含于3日向导包车行程", "沿着陡峭壮美的巴泰凯大草原红土崖坡下探宽阔澄澈的勒菲尼大河！漫步洁白河滩观优雅的水羚、罕见非洲林河马与成群缤纷蜂虎鸟巢壁，感受刚果盆地原生态水陆苍茫之美！", "夕阳把河岸洁白沙滩与碧绿深林映成童话画卷。"),
        blk("18:00-19:00", "walk", "勒菲尼河畔树荫落日小憩与听大河潺潺夜语", "Léfini Riverbank Sunset", -2.9525, 15.6215, 0, "免费", "在毫无商业痕迹的静谧非洲大河边喝杯冰饮，珍惜这份纯粹难得的原野自由。", "明晨将循原路南返布拉柴维尔休整，准备搭乘45分钟短飞跨越大森林直扑大西洋海港黑角！"),
        blk("19:15-20:45", "meal", "勒菲尼河畔炭烤鲜河鱼与花生木薯叶Saka-Saka星空晚宴", "Léfini Riverbank Eco Grill", -2.9525, 15.6215, 76, "明火现烤勒菲尼整鱼+花生木薯叶+饮品约76元", "刚从清澈大河捞起的鲜鱼炭烤焦香四溢，举杯向大猩猩与蓝湖深深致敬！", "早睡整理行装。"),
        blk("21:00-21:30", "free", "整理大猩猩特写高清大片与核对明后日飞黑角航班", "Brazzaville Return Prep", -2.9525, 15.6215, 0, "免费", "记住提前确认后天布拉柴维尔（BZV）直飞黑角（PNR）的Trans Air Congo / Canadian Airways Congo航班时刻！", "安稳好眠。"),
      ]
    ),
    // Day 5
    day(
      "重返布拉柴维尔深度人文日：巴泰凯高原归途、卢富拉卡里（Loufoulakari）大瀑布与河畔伦巴夜",
      "布拉柴维尔",
      "cg-brazzaville",
      125,
      30,
      "上午沐浴着巴泰凯草原清风一路平稳返回布拉柴维尔，下午不走寻常路探访城西南55公里处雷鸣奔涌的卢富拉卡里大瀑布（Chutes de Loufoulakari，刚果河支流飞瀑奇观！），夜晚回到首都沉浸于正宗非遗刚果伦巴音乐烤肉之夜！",
      "留出一天从容回到首都，既能打卡鲜少人知的卢富拉卡里宽幅飞瀑与老城古桥，又能轻松洗净高原红尘、取回寄存主箱并购妥次日45分钟飞抵黑角的完美登机衔接！",
      "夜宿布拉柴维尔市中心花园客栈或机场便捷客栈。",
      [
        blk("07:30-08:15", "meal", "勒菲尼河畔告别热早饭并启程南返布拉柴维尔", "Léfini Farewell Breakfast", -2.9525, 15.6215, 42, "早饭热茶约42元", "向静谧清澈的大猩猩森林与巴泰凯大草原挥手告别，驱车沿RN2高速南归首都！", "中途在巴泰凯高原驿站短停买热玉米与烤山羊串垫腹。"),
        blk("08:30-11:45", "transit", "四驱车沿RN2南返165公里平稳抵布拉柴维尔市区休整", "Léfini Reserve to Brazzaville Return Drive (165km)", -4.2685, 15.2765, 125, "返程交通与下午瀑布拼摊约125元", "上午一路平坦顺畅回到优雅葱郁的布拉柴维尔市区，放回大件行李冲个凉爽热水澡！", "中午打卡布拉柴市井人气Maboke芭蕉叶焖鱼秘店！", tg("保护区返程四驱车", "勒菲尼/伊博奥营地 → RN2高原高速 → 布拉柴维尔市中心(165km)", "与去程同车队往返打包最省心划算", "08:30出发约11:45平稳进城", "含于3日拼车或单返约125元", 125, "营地直发直抵布拉柴维尔客栈大院门口", "丝滑结束北线大猩猩蓝湖生态闭环。", "进城检查站微笑配合出示护照复印件即可快速放行。")),
        blk("12:00-13:15", "meal", "市中心Mami's Maboke专卖店芭蕉叶焖无刺鲶鱼与炸甜芭蕉午宴", "Coin Maboke Centre-Ville Brazzaville", -4.2735, 15.2795, 76, "芭蕉叶焖鲶鱼+炸芭蕉+甘蔗柠檬汁约76元", "热腾腾拆叶瞬间香气冲天，鲜嫩软滑的刚果河大鲶鱼让人连吃两大碗白饭！", "餐毕乘车沿西南绿荫乡道赴著名的卢富拉卡里瀑布奇观！"),
        blk("13:45-17:15", "attraction", "卢富拉卡里大瀑布（Chutes de Loufoulakari）宽幅梯级飞瀑与贝拉红岩溪谷", "Loufoulakari Waterfalls & Congo Valley Scenic Excursion", -4.5345, 14.9685, 30, "社区瀑布保育门票与向导约2,500 XAF(约30元)", "距首都仅约一小时车程竟藏着一片奔腾喧嚣、宽达近百米如银丝层层跌入翠绿深谷的壮美大瀑布！站在巨石观景坡上吹着清凉瀑布水雾，近观支流狂奔汇入雄壮的刚果大河！", "日落前平稳返回布拉柴维尔，避开夜行乡道。"),
        blk("17:30-18:30", "checkin", "回到布拉柴市中心客栈洗漱理箱并确认明早45分钟飞黑角航班", "Brazzaville Repack for Pointe-Noire Flight", -4.2685, 15.2765, 0, "住宿已计入酒店预算", "把全部泳衣、海滩凉鞋与防晒霜调到箱子最上层，准备明日一举空降大西洋岸绝美红岩港城黑角！", "顺路超市备好明天国内飞行路粮。"),
        blk("18:45-20:45", "meal", "O'Sympathique露天伦巴音乐庭院蒜香炭烤半鸡与现场吉他之夜", "O'Sympathique Brazzaville", -4.2705, 15.2745, 84, "炭烤蒜香半鸡+红薯条+普里姆斯冰啤约84元", "沉醉于温柔如水又极具摇摆魔力的正宗刚果伦巴现场吉他弹唱，为布拉柴维尔完美篇章画上优雅休止符！", "早睡备战明早飞越大森林直扑大西洋海岸！"),
        blk("21:00-21:30", "free", "核对明早马亚-马亚机场国内厅送机车与电子机票", "PNR Domestic Flight Check", -4.2685, 15.2765, 0, "免费", "确认提前90分钟抵达BZV国内航站楼轻松托运。", "晚安刚果河！"),
      ]
    ),
    // Day 6
    day(
      "飞越马永贝大森林空降大西洋：布拉柴45分钟直飞黑角、复古铁路终点与野性海岸海鲜夜",
      "黑角·迪奥索红崖",
      "cg-pointenoire-diosso",
      710,
      0,
      "清晨仅45分钟空中飞越险峻葱翠的马永贝原始热带雨林（Mayombe Forest）空降刚果（布）充满活力的大西洋海港明珠——黑角（Pointe-Noire）！下午打卡1934年传奇大西洋—刚果铁路终点站，傍晚赤脚冲上“野性海岸”白沙滩狂炫大西洋炭烤巨虾！",
      "布拉柴维尔至黑角约510公里，若预算极紧亦可乘崭新RN1高速公路Océan du Nord豪华空调大巴（约135元，7.5小时穿马永贝雨林）；本线选用45分钟国内直飞（约620元）把整整一天省下来献给蔚蓝大西洋与火星红崖！",
      "连住黑角野性海岸冲浪者花园客栈或老火车站法式客栈。",
      [
        blk("07:15-08:00", "meal", "布拉柴维尔机场旁Bistro Maya-Maya法式可颂牛排包早茶", "Le Relais Maya-Maya Brazzaville", -4.2585, 15.2585, 48, "早茶套+出租赴机场约48元", "提前90分钟抵达明亮整洁的马亚-马亚国内出发厅办理飞往黑角（PNR）的值机与行李托运。", "选靠窗位高空俯瞰连绵百公里的马永贝原始云雾林海！"),
        blk("09:30-10:20", "transit", "Trans Air Congo仅45分钟飞越马永贝雨林降落大西洋海港黑角（PNR）", "Flight Brazzaville (BZV) to Pointe-Noire (PNR)", -4.8160, 11.8866, 665, "国内单程机票约620元+12分钟出租入城约45元", "不到一小时航程便从内陆刚果河瞬间空降碧浪滚滚、棕榈婆娑的南大西洋热带海港黑角！", "机场出大厅谈妥蓝白正规出租45元仅12分钟直抵野性海岸安全客栈！", tg("刚果（布）国内快线(Trans Air Congo / Canadian Airways)", "布拉柴维尔 BZV → 黑角 PNR (飞行45分钟；另有RN1高速公路大巴约7.5小时135元备选)", "提前2-4周官网或经布拉柴旅行社购早班机票，每日多班对飞极频密", "09:30起飞约10:15稳落黑角国际机场", "约52,000 XAF(约620元)", 665, "PNR航站楼紧凑有序，出口蓝白出租车直达市区与野性海岸各客栈", "高效节省一天拉车时间，午间即刻踏上海滩开吃大西洋鲜海鲜！", "记住机场停机坪与军警同样严禁拍照！")),
        blk("11:00-12:00", "checkin", "黑角野性海岸花园客栈入住换上清爽海滩装", "Côte Sauvage Pointe-Noire Check-in", -4.8025, 11.8525, 0, "住宿已计入酒店预算", "一推窗便是扑面而来的大西洋清新海风与明媚阳光！换上拖鞋短裤，向旅舍预订明天半天包车串游迪奥索火星红崖与古洛安戈遗址！", "步行5分钟去老火车站旁品尝鲜嫩法非海鲜午饭。"),
        blk("12:15-13:30", "meal", "La Véranda法式海鲜馆橄榄油烤嫩章鱼与柠檬石斑鱼午宴", "La Véranda Pointe-Noire", -4.7945, 11.8545, 88, "香煎石斑鱼柳/烤章鱼+百香果特饮约88元", "大西洋本格拉冷暖洋流交汇带来的顶配海产在法式厨艺下鲜甜无比，空调舒适极了！", "午后漫步黑角最具百年韵味的大航海与铁路建筑地标。"),
        blk("14:00-16:15", "walk", "1934年传奇大西洋—刚果铁路终点老火车站、圣母大教堂与黑角大集市采风", "Pointe-Noire 1934 Historic Railway Station & Grand Marché", -4.7895, 11.8612, 0, "免费城市漫步", "惊叹于法式新摩尔拱廊风格、气派典雅的1934年黑角老火车站（当年历时十余年凿穿马永贝雨林贯通大海与刚果河的世纪工程起点！），顺逛充满热带果香的大集市买袋甜芒果！", "16:30漫步走向绵延数公里的野性海岸白滩迎候大西洋落日！"),
        blk("16:45-18:15", "walk", "野性海岸（Côte Sauvage）与蒙代纳细沙长滩追浪日落摄影", "Côte Sauvage & Plage Mondaine Sunset Walk", -4.7995, 11.8485, 0, "免费白沙滩", "大西洋雪白长浪一层层扑向柔软宽阔的海滩，冲浪少年踩着火红晚霞迎风飞驰，充满生机与松弛感！", "顺步入座海风排档开启大西洋烤巨虾狂欢夜！"),
        blk("18:30-20:30", "meal", "野性海岸海鲜排档蒜蓉炭烤大西洋巨虾与整条梭鱼晚宴", "Maquis Côte Sauvage Pointe-Noire", -4.7995, 11.8485, 90, "蒜蓉炭烤巨虾+鲜红鲷分享+大瓶鳄鱼啤约90元", "刚离海的硕大虎虾与焦香海鱼配冰爽Ngok啤酒，核心7日尾声彻底沉醉在海风烧烤香气里！", "明早向北仅30分钟直扑全刚果（布）颜值天花板——赤红如火星的迪奥索大峡谷！"),
      ]
    ),
    // Day 7
    day(
      "非洲版火星布莱斯大峡谷：黑角北探迪奥索赤红侵蚀绝壁、洛安戈古王国遗址与马通比隐秘渔湾",
      "黑角·迪奥索红崖",
      "cg-pointenoire-diosso",
      145,
      35,
      "核心7日终极视觉震撼压轴！向北仅驱车25公里直抵令人尖叫连连的“迪奥索大峡谷（Gorges de Diosso）”——百万年热带暴雨把赤红高原砂岩切割成如燃烧火焰般层叠峭立的剧场绝壁，底端紧接翠绿热带密林与湛蓝大西洋！顺访百年洛安戈古港与无人马通比渔湾！",
      "迪奥索红崖（Gorges de Diosso）拥有毫不逊色于美国布莱斯峡谷或马达加斯加红石林的强烈色彩对比：炽烈赭红 + 翡翠雨林 + 宝石蓝海同框！傍晚住进崖顶幽静生态木屋或返回黑角，完美收官核心7日！",
      "夜宿迪奥索海崖生态木屋村（次日继续顺畅北上康库阿蒂黑猩猩国家公园！）。",
      [
        blk("08:00-08:45", "meal", "黑角Le Fournil现烤牛油可颂、金枪鱼法棍与冰拿铁启程", "Le Fournil Bakery Pointe-Noire", -4.7892, 11.8608, 52, "双可颂+金枪鱼法棍+冰拿铁约52元", "09:00登上包车向北沿着大西洋海岸林荫大道仅半小时直抵炽热赤红的迪奥索大峡谷！", "穿防滑徒步鞋准备下探红土峡谷底端与走近红岩绝壁！"),
        blk("09:30-12:15", "attraction", "迪奥索赤红大峡谷（Gorges de Diosso）崖顶全景俯瞰 + 谷底火星红岩柱轻徒步！", "Gorges de Diosso Red Sandstone Canyons Rim & Floor Walk", -4.6165, 11.7745, 145, "全天北岸包车拼摊约145元，社区峡谷引导小费约20元", "一走上悬崖绿草边缘瞬间震撼失语——一座高达50米、通体炽烈铁锈红与亮橙色的巨型风蚀圆弧峡谷陡然裂开在绿海中央！沿安全小径下切谷底仰望万千红岩尖柱刺破蓝天，每一帧皆是星球级科幻封面！", "记得给广角镜头换上偏振镜，红崖蓝天绿树色彩饱和度直接爆表！"),
        blk("12:30-13:45", "meal", "迪奥索崖顶海风餐棚现烤鲜海鱼配冰镇绿椰青午宴", "Terrasse des Gorges de Diosso", -4.6165, 11.7745, 76, "崖顶炭烤鲜海鱼+甜芭蕉+冰椰青约76元", "面对火焰般璀璨的赤红大峡谷喝着清甜大椰青啃炭烤鲜鱼，核心7日震撼感与惬意感同步封顶！", "餐毕仅车程10分钟探访承载四百年沧桑的古洛安戈王国圣地！"),
        blk("14:00-15:45", "attraction", "洛安戈古王国遗址博物馆（Musée de Diosso）与千年大西洋奴隶贸易码头纪念碑", "Loango Royal Museum & Historic Slave Trade Embarkation Point", -4.6485, 11.8015, 15, "博物馆小额门票约15元", "探访15-19世纪显赫一时的古洛安戈王国王室旧址与海滨纪念碑群——两百余万非洲先民曾在此跨过“不归路”被迫登船远渡美洲，百年巨大芒果树静立海风中诉说着令人唏嘘的历史记忆。", "极富历史厚度的人文一站，参观完毕向北20分钟切换回绝美治愈无人渔湾！"),
        blk("16:00-17:45", "walk", "马通比（Matombi）隐秘月牙椰林渔湾踩浪与观古木独木舟归航", "Matombi Crescent Fishing Bay Sunset", -4.5525, 11.7325, 0, "免费海滩渔湾", "毫无游客打扰的弧形金黄私密小海湾，红崖绝壁温柔环抱着满滩彩绘独木舟，渔民热情挥手邀请看当日肥美渔获，夕阳余晖美如画卷！", "18:00返回迪奥索崖顶生态木屋村入住听浪。"),
        blk("18:15-19:00", "checkin", "迪奥索海崖绿荫生态木屋入住与核对明早北进康库阿蒂四驱行程", "Diosso Cliff Cabins Check-in", -4.6185, 11.7725, 0, "住宿已计入酒店预算", "安顿在绿荫环抱的安静木屋，把大件非必要行李留存黑角或随四驱带妥，明早正式迈入延长8日大重头戏——北进康库阿蒂—杜利国家公园原始海滨雨林追踪野生黑猩猩！", "备好驱蚊液、高筒防湿凉鞋与双筒望远镜！"),
        blk("19:15-20:45", "meal", "马通比/迪奥索炭烤大西洋鲜石斑与炸木薯星光晚餐", "Diosso Evening Fish Grill", -4.6185, 11.7725, 74, "炭烤石斑鱼+木薯甜芭蕉+冰啤约74元", "伴着大西洋浪声安然甜睡，恭喜核心7日圆满大满贯！", "早睡备战明晨四驱挺进康库阿蒂雨林海滩！"),
      ]
    ),
    // Day 8
    day(
      "挺进原始海岸雨林处女地：迪奥索北驰130公里闯入康库阿蒂—杜利国家公园碧绿泻湖",
      "黑角·迪奥索红崖",
      "cg-pointenoire-diosso",
      240,
      145,
      "延长8日狂野雨林海岸开篇！搭乘四驱越野车一路向北沿着几乎杳无人烟的大西洋海岸荒野土道穿行130公里，直插紧邻加蓬国界的生态净土——康库阿蒂—杜利国家公园（Conkouati-Douli NP）！傍晚泛舟镜面红树林大泻湖邂逅森林象与海牛踪迹！",
      "康库阿蒂—杜利国家公园是刚果（布）生物多样性最高的国家公园：集合了绵延无人的大西洋白沙滩（11-2月巨型棱皮龟产卵地！）、广阔碧绿大泻湖与原始红树林雨林，更栖息着由传奇保育组织HELP Congo成功野化放归的孤岛野生黑猩猩家族！",
      "连住康库阿蒂—杜利国家公园泻湖社区生态营地。",
      [
        blk("07:15-07:55", "meal", "迪奥索清晨简早并检查四驱车备胎与十升饮水北进", "Diosso Morning Departure", -4.6185, 11.7725, 38, "早饭咖啡约38元", "08:00登上高底盘四驱越野车向北驶离柏油路，正式切入绵延绿野与沙道交错的康库阿蒂自然海岸走廊！", "带足防晒、长袖防蚊装、望远镜与防水包。"),
        blk("08:00-12:00", "transit", "四驱车沿海岸荒野红土与棕榈林道北进130公里直抵康库阿蒂国家公园大门", "4x4 Drive Diosso to Conkouati-Douli National Park (130km)", -3.9985, 11.2485, 240, "3天2夜康库阿蒂四驱拼车交通向导日均摊销约240元", "穿行高耸的原始热带红木林、零星散落的宁静渔村与成片野生菠萝丛，经四小时颠簸野趣车程豁然望见碧绿无垠的康库阿蒂大泻湖与蔚蓝大西洋海口！", "在公园总部办妥外籍生态入园证并入住水岸社区生态营！", tg("公园向导四驱越野拼车", "黑角/迪奥索 → 恩宗比 → 康库阿蒂—杜利国家公园大泻湖(130km砂土道)", "提前通过黑角旅行社或HELP Congo生态保育网络约高底盘四驱向导车（旱季通畅，雨季极泥泞务必核路况！）", "08:00出发约12:00抵达大泻湖营地", "3日拼车向导分摊约240元/人/天", 240, "迪奥索木屋门口直接发车，无缝直达大泻湖登舟码头", "避开昂贵包机即可深入刚果盆地滨海原始国家公园的最佳路线！", "途经偏僻林道无信号，提前缓存Maps.me全线离线地图。")),
        blk("12:15-13:15", "checkin", "康库阿蒂大泻湖生态营地入住与海风树荫小憩", "Conkouati Lagoon Community Camp Check-in", -3.9985, 11.2485, 0, "住宿已计入酒店预算", "简朴洁净的树荫木屋直接推窗见镜面翡翠泻湖，空气清甜纯粹、零一丝工业污染！", "13:15在社区厨房享刚刚钓上来的泻湖鲜海鲈午宴！"),
        blk("13:15-14:30", "meal", "康库阿蒂社区厨房炭烤当日鲜海鲈与椰浆海虾饭午宴", "Conkouati Lagoon Eco Kitchen", -3.9985, 11.2485, 78, "炭烤泻湖海鲈+椰浆饭+洛神饮约78元", "渔妇现烤的大海鲈鲜嫩爆汁，吃饱喝足涂满防蚊液准备首场泻湖红树林生态泛舟！", "15:00登生态机动独木舟深入红树林水迷宫！"),
        blk("15:00-18:00", "attraction", "康库阿蒂大泻湖红树林秘道夕阳舟游：寻觅非洲海牛踪影、水岸红水牛与百鸟归林", "Conkouati Lagoon Mangrove Sunset Wildlife Boat", -3.9825, 11.2365, 145, "国家公园生态门票与首次游船向导约145元", "小艇轻滑过宛如翡翠镜像的广袤大泻湖，探入遮天蔽日的原始红树林拱门水道！这里是极为罕见的西非海牛（West African Manatee）庇护所，岸边沙洲常现野生森林红水牛、水獭、非洲鱼鹰与绚丽红喉蜂虎！", "夕阳将泻湖与无人海口白沙洲染作惊艳的流金玫瑰紫！"),
        blk("18:30-20:30", "meal", "康库阿蒂水岸星光椰浆海虾与热木薯晚宴", "Conkouati Community Supper", -3.9985, 11.2485, 82, "椰浆海虾香米饭+烤甜芭蕉约82元", "在漫天银河照耀下的无人泻湖岸享温馨农家海鲜大餐，听护林员娓娓道来明天孤岛黑猩猩家族的奇妙故事！", "早睡备战明晨深入孤岛探望野化黑猩猩！"),
        blk("20:45-21:30", "free", "备好全新口罩、长焦镜头与防雨袋迎接黑猩猩孤岛探险", "Chimp Island Prep", -3.9985, 11.2485, 0, "免费", "遵守严格灵长类防疫距离与静音准则，守护珍贵野生伙伴。", "枕着海湖双涛安眠。"),
      ]
    ),
    // Day 9
    day(
      "孤岛黑猩猩与无人大西洋白沙嘴：乘舟探访HELP Congo黑猩猩孤岛 + 原始滨海雨林徒步",
      "黑角·迪奥索红崖",
      "cg-pointenoire-diosso",
      0,
      360,
      "康库阿蒂—杜利国家公园的终极灵魂高光！清晨乘独木舟跨越清澈泻湖直抵由传奇保育项目HELP Congo守护的原始无人三角洲林岛，隔岸屏息观察数十只聪明灵动的获救野化黑猩猩（Chimpanzees）在树冠欢跃互动！下午漫步杳无人烟的大西洋白沙嘴与海滨森林追踪森林象足迹！",
      "全天沉浸于“泻湖 + 原始雨林 + 大西洋海滩”三重生态叠加奇迹！如果赶在11月至次年2月小旱季到访，傍晚更有机会随公园巡护员步行夜滩见证濒危巨型棱皮龟与榄蠵龟上岸筑巢产卵！",
      "续住康库阿蒂泻湖生态营地。",
      [
        blk("06:30-07:10", "meal", "康库阿蒂水岸清晨煎蛋法棍与热咖啡抢早启航", "Conkouati Dawn Breakfast", -3.9985, 11.2485, 42, "早饭咖啡约42元", "迎着第一缕柔和晨光穿好防晒长袖、戴妥医用口罩步入码头登舟驶往黑猩猩保护林岛！", "检查长焦连拍模式随时准备抓拍灵动树冠瞬间！"),
        blk("07:15-11:30", "attraction", "康库阿蒂黑猩猩保护孤岛（HELP Congo Triangle Islands）隔水生态观测与野化科普", "Conkouati-Douli Chimpanzee Sanctuary Islands Boat Safari", -3.9685, 11.2625, 360, "次日入园费+黑猩猩保育船游与向导约30,000 XAF(约360元)", "电动/轻声船艇缓缓靠近被百年巨树严密遮覆的泻湖孤岛！一群生龙活虎的黑猩猩好奇奔至水际树干，或灵巧用木棍撬坚果、或抱着幼崽在高枝荡秋千，欢呼声回荡整个碧绿湖湾！保育员动情讲述数十年来将黑猩猩孤儿成功放归原始野林的全球标杆成就！", "零栅栏纯天然生态岛屿，让人由衷赞叹生命韧性与保育力量！"),
        blk("12:00-13:15", "meal", "泻湖生态厨房烤鲜海鲈与热带果蔬午宴", "Conkouati Lagoon Lunch", -3.9985, 11.2485, 76, "炭烤海鲈鱼+鲜果+冷饮约76元", "午间避开烈日在大树荫吊床小憩1小时，翻看满卡灵动黑猩猩与彩鸟大片！", "14:30换上徒步鞋与泳装探访公园最壮阔的大西洋原始长白沙嘴！"),
        blk("14:30-17:45", "attraction", "康库阿蒂无人大西洋百里白沙嘴与滨海雨林生态徒步：寻森林象、红河猪与海龟产卵踪迹", "Conkouati Deserted Atlantic Sandspit & Coastal Forest Walk", -4.0185, 11.2245, 0, "含于入园及社区向导行程", "乘舟5分钟跨过泻湖口便踏上绵延几十公里杳无人烟的洁白细沙长嘴！一侧是波涛汹涌的碧蓝大西洋、另一侧是平静翠绿大泻湖，林缘细沙上赫然印着昨夜野生森林象与红河猪漫步海滩留下的巨大脚印！", "坐在海天一线的纯净无人白滩迎接落日红霞，宛如独霸整颗星球！"),
        blk("18:00-18:45", "walk", "返营冲凉与向公园护林员交流中非雨林保育心得", "Conkouati Camp Dusk", -3.9985, 11.2485, 0, "免费", "把最后剩余的防晒与湿装整理妥当，明晨挥别原始海滨雨林南返繁华黑角！", "注：若硬核发烧友欲以本段升级北境奥扎拉盐渍滩大猩猩飞营，则可于第8-11天由布拉柴包机北飞Odzala再南飞黑角衔接！"),
        blk("19:00-20:45", "meal", "康库阿蒂泻湖告别海鲜烤鱼与冰镇洛神花晚宴", "Conkouati Farewell Supper", -3.9985, 11.2485, 82, "炭烤海鱼+椰浆海虾+洛神饮约82元", "在满天星斗下向纯真友善的康库阿蒂守林人与渔民深深致敬！", "早睡备战明早四驱南返黑角。"),
        blk("21:00-21:30", "free", "打包全套雨林器材与早睡休养", "Conkouati Return Prep", -3.9985, 11.2485, 0, "免费", "记住给相机存储卡做好备份，明午即回归现代海滨都市黑角吹空调洗尘！", "好梦。"),
      ]
    ),
    // Day 10
    day(
      "挥别海滨荒野重返黑角：康库阿蒂四驱南归、马永贝森林边缘湿地与蒙代纳夕阳海滩",
      "黑角·迪奥索红崖",
      "cg-pointenoire-diosso",
      180,
      0,
      "上午告别纯净无垢的康库阿蒂原始泻湖与黑猩猩孤岛，驱车沿葱翠海岸林道南返黑角市！下午舒舒服服泡澡洗衣、漫步白浪柔缓的蒙代纳沙滩（Plage Mondaine），晚上用一盘窑烤海鲜披萨与大西洋巨虾彻底抚慰肠胃！",
      "经过三天原始营地探险回归现代海港黑角，热水淋浴、强劲空调、高速4G与琳琅满目的法式海鲜小馆瞬间带来无与伦比的舒爽反差！",
      "连住黑角野性海岸花园客栈或老火车站法式客栈。",
      [
        blk("07:15-07:55", "meal", "康库阿蒂水岸告别早茶与登四驱车启程南返", "Conkouati Morning Departure", -3.9985, 11.2485, 40, "早饭咖啡约40元", "向静谧翡翠泻湖与护林员挥手道别，08:00启程沿着苍翠原始林道稳健南下返回黑角！", "一路偶遇路边摊极便宜的刚摘热带菠萝与野生大香蕉，顺买解渴。"),
        blk("08:00-12:15", "transit", "四驱车穿越海岸原始林道150公里平稳返抵黑角市区", "4x4 Drive Conkouati-Douli to Pointe-Noire (150km)", -4.8025, 11.8525, 180, "返程四驱车拼摊约180元", "约4小时顺利重返现代柏油文明，中午12:15平稳驶回熟悉的黑角野性海岸客栈！", "先卸行李痛快洗去三天雨林沙尘！", tg("公园返程四驱车", "康库阿蒂大泻湖 → 迪奥索 → 黑角野性海岸(150km)", "与去程同向导四驱车包干往返最省心安全", "08:00发车约12:15稳抵黑角市区", "含于3日包车或单返约180元", 180, "营地直接发车点对点送抵黑角客栈门禁院内", "安全高效结束原始公园闭环回归舒适海港。", "进黑角前检查站礼貌出示护照与签证复印件即可。")),
        blk("12:30-13:30", "checkin", "黑角野性海岸花园客栈洗尘换装并送洗全部荒野衣物", "Pointe-Noire Return Laundry & Rest", -4.8025, 11.8525, 0, "住宿已计入酒店预算", "彻底把涉水鞋与满是泥星的速干衣清洗干净，换上轻快亚麻衣瞬间变身海滨度假客！", "步行5分钟去吃顿想念已久的香脆薄底海鲜窑烤披萨！"),
        blk("13:45-15:00", "meal", "Le Petit Bistro老港海鲜披萨屋鲜虾金枪鱼薄披萨午宴", "Pizzeria du Port Pointe-Noire", -4.7925, 11.8555, 84, "鲜虾金枪鱼披萨+蒜蓉芝士面包+冰饮约84元", "拉丝香脆的窑烤海鲜披萨配冰爽百香果苏打瞬间把味蕾唤醒，连上高速Wi-Fi猛传康库阿蒂黑猩猩与红崖大片！", "下午轻松游览黑角南郊宁静的白沙滩！"),
        blk("15:30-17:45", "walk", "蒙代纳白沙滩（Plage Mondaine）椰林慢步、观海滩冲浪与大西洋金红落日", "Plage Mondaine Relaxed Beach Afternoon", -4.8125, 11.8445, 0, "免费海滩", "相比前几天硬核探险，彻底给自己放半天纯度假假！租把沙滩遮阳伞听涛看书、看冲浪少年逐浪飞起，惬意无比！", "傍晚顺坐蒙代纳白滩彩亭啃蒜蓉大虾看夕阳沉海！"),
        blk("18:30-20:30", "meal", "蒙代纳白滩海鲜烤吧蒜蓉大虾、辣鸡与鳄鱼冰啤晚宴", "Plage Mondaine Sunset Bar Pointe-Noire", -4.8125, 11.8445, 86, "蒜蓉烤大虾+辣半鸡分享+冰镇Ngok约86元", "在大西洋晚风与轻快非洲雷鬼节拍中大快朵颐！", "明天留给马永贝森林边缘奇特的“大西洋—刚果铁路山谷”或黑角慢人文深度一日游！"),
        blk("20:45-21:30", "free", "检查黑角海滨慢生活次日休闲与返都安排", "Pointe-Noire Day 11 Prep", -4.8025, 11.8525, 0, "免费", "明天轻松探访黑角城东神秘的甘博马/马永贝雨林边缘或大西洋垂钓老港，张弛有度！", "早睡养神。"),
      ]
    ),
    // Day 11
    day(
      "马永贝云雾森林门户探秘：黑角东探钦蓬达湿地湖泊、马永贝古林边缘与港城法非慢生活",
      "黑角·迪奥索红崖",
      "cg-pointenoire-diosso",
      115,
      45,
      "黑角绝不止有红崖和海滩！上午驱车深入城东45公里处幽深清幽的马永贝原始热带雨林西麓（Mayombe Foothills）与翡翠般的南博（Nanga）秘境湿地湖泊，体验原始林间溪谷与大西洋—刚果百年铁路穿山奇景，傍晚返港城品尝最地道市井国菜Moambe！",
      "马永贝森林绵延覆盖刚果沿海山脊，巨木参天云雾缭绕，半日轻探即可安全领略中非原始低地密林的苍翠壮丽且傍晚舒舒服服回到海港享空调海鲜！",
      "续住黑角野性海岸客栈，明早乘45分钟国内短飞轻松返回布拉柴维尔（或由黑角机场直飞返程！）",
      [
        blk("08:00-08:45", "meal", "黑角大集市鲜甜热带芒果与热甜面球红豆市井早茶", "Marché Central Pointe-Noire Breakfast", -4.7865, 11.8595, 38, "热面球红豆+鲜芒果+甘蔗汁约38元", "早起体验黑角最具烟火气的本土集市早饭，顺手买两只超甜菠萝带上车！", "09:00乘预约包车向东驶上RN1现代大道直插壮阔苍翠的马永贝山林门户！"),
        blk("09:15-12:15", "attraction", "马永贝原始热带雨林西麓门户（Mayombe Forest）百年铁路峡谷与南博碧湖生态轻步", "Mayombe Rainforest Foothills & Lake Nanga Scenic Excursion", -4.6425, 12.1485, 160, "半日包车115元+林区向导小费约45元", "随着RN1公路蜿蜒攀入郁郁葱葱的马永贝山脉，高达五十米的热带红木巨冠直遮天日！停驻俯瞰传奇大西洋—刚果铁路穿过崇山峻岭的百年石桥奇观，再漫步清幽碧绿的南博湖（Lac Nanga）观彩鸟与水莲！", "空气湿润甘甜，与西侧大西洋红崖海滩形成绝妙地理对比！"),
        blk("12:45-14:00", "meal", "Chez Maman Antoinette黑角市井老店45元正宗棕榈炖鸡与熏鱼木薯叶午宴", "Chez Maman Antoinette Pointe-Noire", -4.7845, 11.8645, 68, "红棕榈鸡Moambe+木薯叶熏鱼+普里姆斯大瓶啤约68元", "午间回到黑角市区大饱本土口碑国菜，感受质朴真诚的港城人情味！", "下午轻松淘黑角手工艺木雕与在野性海岸慢饮告别大西洋！"),
        blk("14:30-16:30", "walk", "黑角手工艺市集（Marché Artisanal）淘刚果乌木雕、手工蜡染布与老城建筑漫游", "Pointe-Noire Artisan Market & Colonial Waterfront", -4.7915, 11.8565, 0, "免费逛览", "比布拉柴更清静的港城手工艺集市！细选威利族（Vili）海滨传统木雕小件、艳丽蜡染桌布与天然棕榈草编篮，价格公道友善。", "顺便在超市把大西洋海盐、刚果胡椒与黑巧装进手信袋。"),
        blk("16:45-18:15", "walk", "野性海岸防波堤最后一场大西洋白浪落日告别礼", "Côte Sauvage Final Sunset Farewell", -4.7995, 11.8485, 0, "免费", "赤脚踩着温热细沙最后看一眼浩瀚碧蓝的南大西洋夕阳，满心珍藏迪奥索火焰红崖与康库阿蒂黑猩猩孤岛的绝美回忆！", "确认明早黑角（PNR）45分钟短飞返回布拉柴维尔（BZV）的早班机信息！"),
        blk("18:45-20:45", "meal", "La Véranda法式海鲜馆二刷炭烤嫩章鱼与鲜虾海鲜意面告别黑角晚宴", "La Véranda Pointe-Noire Farewell", -4.7945, 11.8545, 92, "炭烤嫩章鱼+海鲜意面分享+饮品约92元", "向热情迷人的大西洋海港黑角深深干杯告别！", "早睡理妥明早登机主箱。"),
        blk("21:00-21:30", "free", "打包全套海滨手信与预约明早12分钟机场送机车", "PNR Flight Prep", -4.8025, 11.8525, 0, "免费", "确认无任何海滩违禁珊瑚贝壳装入行李箱。", "安心甜睡。"),
      ]
    ),
    // Day 12
    day(
      "重返刚果河畔优雅首都：黑角45分钟飞返布拉柴维尔、伊莱姆巴穆河心岛与北境奥扎拉科普沙龙",
      "布拉柴维尔",
      "cg-brazzaville",
      710,
      95,
      "上午从黑角机场（PNR）轻松45分钟飞返首都布拉柴维尔（BZV）！午后乘刚果河生态木船探访横卧于刚果河最宽阔处（马莱博水潭Malebo Pool）的巨型无车河心秘岛——姆巴穆岛（Île Mbamou），领略浩瀚如海的大河渔村慢世界！",
      "姆巴穆岛坐落于刚果河中流、面积高达180平方公里，被碧波环抱却完全没有汽车喧嚣！短短30分钟渡舟即可远离现代都市，看渔民织网晒鱼、遥望两岸两大首都隔水辉映的奇妙景象！",
      "连住布拉柴维尔市中心安全花园客栈或巴孔戈静谧民宿。",
      [
        blk("07:30-08:15", "meal", "黑角客栈告别可颂咖啡并12分钟赴PNR机场办国内值机", "Pointe-Noire Airport (PNR) Departure", -4.8160, 11.8866, 80, "早餐35元+出租送机约45元", "提前90分钟抵达小巧高效的黑角机场，顺畅托运登机飞回首都布拉柴维尔！", "如持有BZV进PNR出国际开口票，亦可把后3日节奏微调提前飞返武汉。"),
        blk("09:45-10:35", "transit", "Trans Air Congo 45分钟空中飞越马永贝绿海返抵布拉柴维尔（BZV）", "Flight Pointe-Noire (PNR) to Brazzaville (BZV)", -4.2517, 15.2530, 630, "国内单程机票约620元(另接机约60元)", "45分钟丝滑航程重返大河怀抱！15分钟绿色出租回到熟悉安全的布拉柴维尔市中心客栈安放行李！", "轻松无疲劳，留出整整两日深度慢游首都河心岛、艺术坊与预留国际缓冲。", tg("刚果（布）国内短飞", "黑角 PNR → 布拉柴维尔 BZV (飞行45分钟)", "提前预订早班对飞航班，每日频密准点", "09:45起飞约10:30平稳抵达马亚-马亚机场", "约52,000 XAF", 630, "BZV国内到达大厅步行2分钟即见绿色出租上客区", "完美闭环大西洋海港与内陆刚果河大环线。", "若另选择公路体验RN1穿马永贝雨林，可乘Océan du Nord早班大巴约135元傍晚抵布拉柴。")),
        blk("11:15-12:15", "checkin", "布拉柴维尔中心客栈回住放妥主箱换轻凉夏装", "Brazzaville Return Check-in", -4.2685, 15.2765, 0, "住宿已计入酒店预算", "安顿妥当后，由本地靠谱向导陪同赴马莱博水潭游艇小码头乘生态木舟探秘刚果河心大岛！", "先吃一顿爽口的河岸法非午餐。"),
        blk("12:30-13:30", "meal", "刚果河滨大道咖啡馆牛油果烤鸡开放吐司与冰美式午餐", "Café de la Corniche Brazzaville", -4.2765, 15.2815, 72, "烤鸡牛油果吐司+冰美式约72元", "在宽敞凉爽的河畔咖啡馆能量满格，13:45步入合法休闲码头登舟闯入宽逾二十公里的马莱博水潭！", "务必确认乘带救生衣的正规旅游木船，严格远离禁拍客运跨国海关渡口！"),
        blk("14:00-17:15", "attraction", "马莱博水潭（Malebo Pool）乘舟登无车河心大岛姆巴穆岛（Île Mbamou）渔村生态漫游", "Île Mbamou Congo River Island Boat & Village Walk", -4.2385, 15.3825, 95, "正规旅游拼船与岛上社区向导约8,000 XAF(约95元)", "乘木艇驶入宽阔如内海的刚果河马莱博水潭，登临面积媲美整座城市的绿洲河心大岛姆巴穆！岛上满是参天芒果林、传统渔网晾晒场与欢快微笑的孩童，回首远远同时望见布拉柴维尔与金沙萨两座大国首都高楼剪影，震撼无比！", "17:15迎着刚果河金色暮霞平稳返航归岸。"),
        blk("18:30-20:30", "meal", "巴孔戈庭院Le Jardin刚果咸鱼茄子Makayabu与烤鸡晚宴", "Le Jardin Bacongo Brazzaville", -4.2865, 15.2525, 78, "咸鱼茄子烩+烤半鸡分享+洛神姜饮约78元", "品味一道咸鲜醇厚的传统刚果家常咸鱼烩茄子配炸甜芭蕉，满嘴中非大河烟火！", "明日为深度探索首都法式艺术遗韵与手信采买日。"),
        blk("20:45-21:30", "free", "整理康库阿蒂黑猩猩与姆巴穆河心岛高清美照", "Brazzaville Photo Sort", -4.2685, 15.2765, 0, "免费", "给硬盘和云端做一次完整照片双备份。", "早睡好梦。"),
      ]
    ),
    // Day 13
    day(
      "布拉柴维尔法非建筑与文化深潜：戴高乐百年行宫外览、法国文化中心艺展与河畔手信慢游",
      "布拉柴维尔",
      "cg-brazzaville",
      65,
      25,
      "在“二战自由法国象征之都”布拉柴维尔静静品读百年历史建筑与当代非洲艺术！上午打卡1894年红砖哥特圣心大教堂、远眺1942年戴高乐将军二战旧官邸（Case de Gaulle）与刚果手工艺中心，午后在绿荫如画的布拉柴法国文化中心（IFC）看当代摄影展与听原声音乐！",
      "1940-1943年二战期间，布拉柴维尔曾是戴高乐领导的“自由法国”首都！整座城市沉淀着独步中非的厚重现代史与优雅艺术气息，用一整天不紧不慢步行与短驳深度品味再恰当不过！",
      "续住布拉柴维尔市中心安全客栈。",
      [
        blk("08:30-09:30", "meal", "La Mandarine法式热压三明治与双份卡布奇诺慢早餐", "Boulangerie La Mandarine Brazzaville", -4.2712, 15.2775, 58, "热压三明治+可颂+拿铁约58元", "睡到自然醒享受悠长法式早茶，09:45乘绿色出租开启布拉柴百年建筑与艺术漫游！", "牢记市区拍照礼仪——严禁拍摄现役大使馆围墙与政府哨卡！"),
        blk("09:45-11:30", "attraction", "1894年圣心红砖大教堂（Cathédrale du Sacré-Cœur）与自由法国历史街区慢步", "Cathédrale du Sacré-Cœur (1894) & Free France Historic Quarter", -4.2755, 15.2725, 0, "教堂免费参观", "探访中非地区现存最古老的1894年红砖拱顶大教堂，感受1944年改变整个法语非洲命运的“布拉柴维尔会议”历史余韵，沿老树成荫的红砖殖民绿街静静散步！", "树影婆娑、安宁优雅，宛如步入一本泛黄的中非大历史画册。"),
        blk("11:45-13:00", "walk", "布拉柴维尔国立手工艺中心（Village Artisanal / Poto-Poto）淘波托波托原画与泰凯铜饰", "Brazzaville Artisan Village & Poto-Poto Art Market", -4.2645, 15.2705, 0, "免费逛艺廊", "精挑细选心仪的波托波托画派小幅手绘油画、泰凯族传统圆盘面具木雕、复古彩绘萨佩尔明信片与手工木鼓挂坠！", "礼貌协商价格，切记坚决拒买任何象牙、河马牙或野生兽皮制品！"),
        blk("13:15-14:30", "meal", "Chez Tantine巴孔戈或市中心二刷炭烤嫩山羊排与新鲜木瓜午饭", "Downtown Brazzaville Local Grill", -4.2705, 15.2745, 68, "炭烤山羊排+木薯条+鲜木瓜约68元", "大口享鲜香微辣的刚果炭烤嫩山羊，吃饱后步行前往中非文化客厅——法国文化中心！", "绿树成荫的大院凉风习习。"),
        blk("14:45-17:15", "attraction", "布拉柴维尔法国文化中心（Institut Français du Congo）当代非洲艺术展与花园书店", "Institut Français du Congo (IFC) Exhibitions & Gardens", -4.2725, 15.2755, 25, "常规展览免费/演出门票约25元", "全中非最负盛名的开放艺术殿堂！常年免费展出刚果先锋摄影师（尤其令人惊叹的萨佩尔时尚专题与刚果河生态摄影）、当代雕塑与非洲法语电影沙龙，院内热带书店更是淘绝版非洲画册宝库！", "点一杯冰咖啡在安静庭院里写完给武汉亲友的明信片。"),
        blk("17:30-18:45", "walk", "刚果河滨大道最后一次吹风看晚霞与大超市采买密封手信", "Corniche Sunset & Casino Supermarket", -4.2745, 15.2795, 65, "全天市内绿色出租摊销约65元", "在市中心法资大超市采购刚果野生黑胡椒、天然辣酱（密封瓶装放托运！）与热带黑巧克力，顺便盘算明日清空剩余中非法郎现钞。", "早早回客栈舒舒服服整理主行李箱。"),
        blk("19:00-21:00", "meal", "Mami Wata刚果河景露台二刷芭蕉叶焖石首鱼与棕榈炖鸡压轴晚宴", "Mami Wata Farewell River Dinner", -4.2795, 15.2805, 92, "芭蕉叶焖鱼+棕榈鸡分享+冰镇Ngok啤酒约92元", "在刚果河滚滚水声与对岸金沙萨璀璨夜火映衬下举杯告别——十五天刚果（布）的时尚绅士、蓝湖大猩猩、火星红崖与孤岛黑猩猩早已化作终生难忘的传奇勋章！", "早睡备战明日舒心返程缓冲与离境。"),
      ]
    ),
    // Day 14
    day(
      "布拉柴维尔从容收官缓冲日：绿荫咖啡慢写游记、萨佩尔彩布裁缝街与最后清箱准备",
      "布拉柴维尔",
      "cg-brazzaville",
      55,
      0,
      "为中非长途跨洲线留出极度明智的一天松弛缓冲与城市生活深度漫游！上午走进波托波托手工裁缝铺定制一件几小时立等可取的炫酷非洲花布衬衣/环保袋，下午喝咖啡逛画廊清零多余中非法郎并提前线上值机，确保明早百分百从容飞返武汉！",
      "在基础设施偶有波动的中非，多留一天在起飞首都绝非浪费，而是让整个15天探险以零慌乱、满格优雅体面收官的顶级老玩家智慧！",
      "续住布拉柴维尔机场便捷客栈或市中心客栈。",
      [
        blk("08:30-09:30", "meal", "Café de la Corniche刚果河晨雾煎蛋卷与香醇热拿铁慢早餐", "Café de la Corniche Brazzaville", -4.2765, 15.2815, 60, "火腿芝士蛋卷+热拿铁约60元", "不慌不忙慢饮晨咖，凝望三公里宽阔刚果河上往来穿梭的货运驳船，享受彻底松弛的旅行尾声。", "09:45乘绿色出租赴布拉柴最具色彩活力的花布裁缝街！"),
        blk("10:00-12:00", "walk", "波托波托蜡染彩布与极速手艺裁缝铺体验（定制专属刚果花布衬衣/方巾！）", "Poto-Poto Wax Fabric & Express Tailors Street", -4.2625, 15.2685, 0, "逛布料街免费(定制花布衫约80-120元丰俭由人)", "中非裁缝大师手艺惊为天人——在布铺选两米艳丽浓郁的刚果几何蜡染花布，交给街边微笑老裁缝量体裁衣，下午四点就能拿到一件全球独一无二的合身刚果潮服！", "这比任何景区流水纪念品都酷上一万倍！"),
        blk("12:15-13:30", "meal", "市中心O'Sympathique炭烤黑椒牛肉串与红薯条舒心午饭", "O'Sympathique Brazzaville Lunch", -4.2705, 15.2745, 74, "黑椒牛肉串+红薯条+鲜果汁约74元", "在熟悉树荫庭院吃顿喷香烤肉，饭后回客栈凉爽空调房午休片刻彻底恢复精力。", "顺便完成明天国际回程航班的24小时在线选座值机！"),
        blk("14:30-16:30", "walk", "回裁缝铺试穿取定制刚果花布潮衣 + 整理封箱全部手信并称重", "Tailor Pickup & Final Luggage Pack", -4.2685, 15.2765, 55, "全天市内短途绿色出租约55元", "美滋滋换上刚出炉的刚果花布潮衣拍组帅气大片！回到客栈用厚衣物仔细裹妥波托波托画作、木雕与香料罐放进托运行李并确认不超重。", "留好明天机场早饭与打车现金，其余中非法郎全在超市花清！"),
        blk("17:00-18:15", "walk", "圣安妮绿瓦大教堂广场黄昏最后巡礼与市井笑脸道别", "Sainte-Anne Square Final Dusk Stroll", -4.2618, 15.2715, 0, "免费", "在斜阳镀金的绿色琉璃瓦尖顶前最后驻足，把布拉柴维尔优雅、骄傲而炽热的赤道灵魂珍藏心底。", "步行至近机场或市中心餐馆享用最后一顿刚果晚宴。"),
        blk("18:45-20:30", "meal", "Bistro Maya-Maya或市中心烤鱼馆牛排与鲜鱼告别晚宴", "Brazzaville Final Night Dinner", -4.2585, 15.2585, 86, "炭烤鲜鱼/蒜香牛排+冰啤约86元", "为十五天平安顺畅、零踩坑刷爆刚果共和国山海河林的非凡远征碰杯！", "早睡备战明早10分钟直抵机场启程归汉。"),
        blk("20:45-21:30", "free", "三检护照、贴纸签页、国际黄热病小黄本与电子机票打印件", "BZV Departure Document Check", -4.2585, 15.2585, 0, "免费", "确保所有充电宝锂电池全入随身登机包，严禁托运。", "安心好眠。"),
      ]
    ),
    // Day 15
    day(
      "布拉柴维尔马亚-马亚国际机场丝滑离境经亚的斯亚贝巴/伊斯坦布尔联程飞返武汉",
      "布拉柴维尔",
      "cg-brazzaville",
      75,
      0,
      "在距离机场仅十分钟的优雅首都慢享最后一杯法式热咖啡与可颂，提前3小时从容抵达现代化的马亚-马亚国际机场（BZV），办理托运行李直挂武汉天河国际机场，圆满收官15日刚果（布）刚果河时尚与秘境雨林奇旅！",
      "马亚-马亚国际机场全新航站楼由中资承建、高挑整洁，距市区仅6公里，离境边检偶有细致核查，留足3小时办手续丝滑零紧张。",
      "搭乘国际联程航班平安返抵武汉，满载刚果河急流、大猩猩蓝湖与迪奥索红崖记忆凯旋。",
      [
        blk("08:00-09:00", "meal", "客栈/机场旁咖啡馆最后一杯热拿铁与现烤可颂告别早餐", "Brazzaville Farewell Morning Coffee", -4.2585, 15.2585, 44, "早饭咖啡约44元", "从容吃完最后一餐法非早餐，核验托运箱锁牢与随身证件包完好无缺。", "礼貌向热情服务多日的刚果（布）客栈团队挥手致谢“Merci beaucoup!”。"),
        blk("09:15-09:45", "walk", "客栈退房最后复核严禁出境物品并叫正规绿色出租赴机场", "Brazzaville Check-out", -4.2585, 15.2585, 0, "免费", "再次确认箱中无任何野生象牙制品、穿山甲鳞片或未检疫动植物违禁品。", "09:50准点出发仅10-15分钟即抵航站楼！"),
        blk("09:50-10:15", "transit", "绿色出租12分钟直抵中资承建现代明亮的马亚-马亚国际机场出发厅", "Centre-Ville to Maya-Maya International Airport (BZV)", -4.2517, 15.2530, 75, "送机绿色出租约6,000 XAF(约75元)", "轻松平稳抵达BZV国际航站楼，牢记机场内外严禁举相机或手机拍摄航站楼警卫与停机坪！", "出示护照与电子机票顺畅步入值机大厅。", tg("正规绿色出租 / 客栈送机", "布拉柴维尔市区 → 马亚-马亚国际机场(BZV，约6km)", "提前请客栈约固定一口价绿色出租车5,000-6,500 XAF", "车程仅10-15分钟，起飞前3小时抵达最从容", "5,000-6,500 XAF", 75, "BZV全新现代国际出发大厅标识清晰、秩序井然", "省去大城堵车焦虑的丝滑离境接驳。", "值机托运时仔细确认行李牌直挂最终目的地武汉（WUH）！")),
        blk("10:25-11:55", "checkin", "BZV国际值机行李直挂武汉与礼貌配合海关出境边检", "BZV International Check-in & Immigration", -4.2517, 15.2530, 0, "含于国际联程票", "领取全程联程登机牌并确认两件23kg托运行李直挂武汉天河机场，有序通过出境查验与安检。", "把口袋最后剩余中非法郎零钞在免税小店买水、巧克力或明信片花光。"),
        blk("12:05-12:55", "meal", "BZV国际候机区法式热三明治与最后一杯冰镇饮料", "BZV Departure Lounge Café", -4.2517, 15.2530, 56, "法棍三明治+冷饮约56元", "在凉爽现代的国际候机大厅歇脚吃轻食，给国内家人发报平安起飞消息。", "检查全部硬盘与相机卡数据安全无误。"),
        blk("13:10-13:50", "walk", "登机口回味15天绿瓦圣堂、萨佩尔西装绅士、蓝湖大猩猩与迪奥索红崖大片", "BZV Gate Photo Review", -4.2517, 15.2530, 0, "免费", "把绝大多数人从未区分清楚的优雅国度刚果（布）活生生走成了人生独家高光档案！", "备好颈枕眼罩有序排队登机。"),
        blk("14:05-19:30", "transit", "登机经亚的斯亚贝巴/伊斯坦布尔联程飞返武汉天河国际机场", "BZV International Flight Home to WUH", -4.2517, 15.2530, 0, "国际回程已计入大交通", "客机告别蜿蜒宽阔的刚果大河腾空飞向祖国，次日平安降落武汉天河国际机场，15日刚果共和国大河时尚与原始雨林秘境圆满落幕！", "返汉后务必遵医嘱服完回程抗疟预防尾程药，妥善珍藏国际黄热病小黄本！", tg("国际远程联程航班", "布拉柴维尔 BZV → 亚的斯亚贝巴 ADD / 伊斯坦布尔 IST → 武汉 WUH", "BZV值机领取全程联程登机牌，托运行李直挂武汉天河机场", "主流午后至傍晚起飞，次日晚抵汉，总耗时约19-25小时", "含于往返联程票", 0, "BZV全新国际指廊登机口宽敞明亮、登机有序", "单向完美闭环，无折返疲劳。", "长途机舱多喝温水，按时起身活动，祝归途平安顺风！")),
      ]
    ),
  ],
  costSummary: {
    wuhanRoundTripRmb: 7000,
    visaRmb: 880,
    simRmb: 58,
    contingencyPerDayRmb: 145,
    note: "按2-4人结伴拼四驱向导车估算（含武汉往返机票、刚果布使馆贴纸签、布拉柴↔黑角两段45分钟国内短飞、勒菲尼大猩猩与蓝湖3日、迪奥索红崖、康库阿蒂黑猩猩3日、姆巴穆河心岛及全程高分客栈地道食宿）：15日总预算约19,800-23,800元/人（若改乘RN1高速大巴往返黑角可再省约1,000元；若升级北境奥扎拉顶奢飞营则另加预算）；7日布拉柴-勒菲尼大猩猩蓝湖核心段约12,200-14,500元/人！",
  },
};
