/**
 * Programmatically builds and verifies scripts/lib/target-manifest.json
 * covering all 169 currently uncovered countries (strictly excluding KP)
 * plus 14 Southeast Asia multi-route expansions = 183 exact target plans.
 *
 * Zero external dependencies. Does NOT edit world-countries.json or data/plans/.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");

const VALID_COLLECTIONS = new Set([
  "asia_wuhan",
  "budget_paradise",
  "global_flagship",
]);

const EXPECTED_WORKER_COUNTS = {
  "sea-id-ph": 8,
  "sea-mainland": 10,
  "asia-south-central": 13,
  "asia-mideast": 14,
  "europe-west-north": 16,
  "europe-east-balkans": 18,
  "americas-central-north": 15,
  "americas-carib-south": 21,
  oceania: 15,
  "africa-north-east": 19,
  "africa-west": 16,
  "africa-central-south": 18,
};

const EXPECTED_SEA_TOTALS = {
  ID: 4,
  PH: 3,
  VN: 3,
  TH: 3,
  MY: 3,
  MM: 2,
  KH: 2,
  LA: 2,
  SG: 2,
  BN: 1,
  TL: 1,
};

const TARGET_SPECS = [
  // ===================== sea-id-ph (8) =====================
  {
    worker: "sea-id-ph",
    slug: "id-java-grand-rail",
    countryIso2: "ID",
    collection: "asia_wuhan",
    regionLabel: "爪哇全岛铁路纵贯（雅加达·万隆·日惹·梭罗·玛琅·泗水）",
    routeFocus:
      "核心7日（雅加达老城-茂物植物园-万隆火山茶园-日惹文化深度）+ 延长8日（梭罗王城-三宝垄红顶老街-玛琅彩村-泗水港城与马都拉岛），专注爪哇国铁KAI全景纵贯，与既有巴厘火山线零重复",
  },
  {
    worker: "sea-id-ph",
    slug: "id-eastern-islands-komodo-rajaampat",
    countryIso2: "ID",
    collection: "asia_wuhan",
    regionLabel: "印尼东部群岛（龙目岛·吉利群岛·科莫多·弗洛勒斯·四王群岛）",
    routeFocus:
      "核心7日（龙目岛圣吉吉与萨萨克古村-吉利三岛追海龟-拉布安巴焦科莫多粉红沙滩/帕达尔岛/科莫多巨蜥跳岛）+ 延长8日（弗洛勒斯瓦埃雷博云端古村与克里穆图三色火山湖-索龙跨海四王群岛珊瑚天堂）",
  },
  {
    worker: "sea-id-ph",
    slug: "id-northern-sumatra-sulawesi-kalimantan",
    countryIso2: "ID",
    collection: "asia_wuhan",
    regionLabel: "印尼秘境三岛（苏门答腊多巴湖·加里曼丹红毛猩猩·苏拉威西托拉查）",
    routeFocus:
      "核心7日（棉兰-武吉拉旺雨林追踪野生红毛猩猩-世界最大火山湖多巴湖沙摩西岛-贝拉斯塔吉火山高原）+ 延长8日（中加里曼丹丹戎布丁木船雨林探访-望加锡-塔纳托拉查悬棺部落与美娜多布纳肯潜海）",
  },
  {
    worker: "sea-id-ph",
    slug: "ph-palawan-coron-elnido",
    countryIso2: "PH",
    collection: "asia_wuhan",
    regionLabel: "菲律宾巴拉望（科隆沉船泻湖·爱妮岛跳岛·公主港地下河）",
    routeFocus:
      "核心7日（马尼拉转飞科隆凯央根镜湖/双子泻湖/二战沉船浮潜-快船南下爱妮岛A线与C线泻湖跳岛）+ 延长8日（爱妮岛蛇岛与那帕岸长滩-圣维森特14公里白沙滩-公主港世界遗产地下河与萤火虫红树林）",
  },
  {
    worker: "sea-id-ph",
    slug: "ph-visayas-cebu-bohol-siargao",
    countryIso2: "PH",
    collection: "asia_wuhan",
    regionLabel: "菲律宾米沙鄢（宿务·薄荷岛·杜马盖地锡基霍尔·锡亚高冲浪）",
    routeFocus:
      "核心7日（宿务古迹-墨宝沙丁鱼风暴与嘉华山溯溪-薄荷岛巧克力山/眼镜猴/巴里卡萨大断层潜海）+ 延长8日（杜马盖地阿波岛海龟浮潜-锡基霍尔果冻海与牛奶瀑布-锡亚高云九浪点/苏格巴泻湖与三岛跳岛）",
  },
  {
    worker: "sea-id-ph",
    slug: "ph-luzon-cordillera-batanes",
    countryIso2: "PH",
    collection: "asia_wuhan",
    regionLabel: "菲律宾吕宋北线（马尼拉·巴拿威梯田·维甘古城·巴丹群岛）",
    routeFocus:
      "核心7日（马尼拉西班牙王城与大雅台火山湖-碧瑶避暑山城-萨加达悬棺溶洞-巴拿威与巴塔德世界遗产千年梯田）+ 延长8日（维甘世界遗产西班牙马车古城-佬沃帕奥艾教堂与沙丘-飞抵吕宋最北巴丹群岛灯塔绿崖石屋）",
  },
  {
    worker: "sea-id-ph",
    slug: "bn-bandar-ulu-temburong",
    countryIso2: "BN",
    collection: "asia_wuhan",
    regionLabel: "文莱和平之邦（斯里巴加湾·水村·淡布隆国家公园·马来奕）",
    routeFocus:
      "核心7日（斯里巴加湾奥玛尔阿里与杰米金顶清真寺-百年甘榜亚逸水村木舟游-红树林寻长鼻猴-加东夜市与帝国海滨日落）+ 延长8日（跨苏丹奥玛尔大桥入乌鲁淡布隆原始雨林空中树冠步栈道-都东塔塞克梅林本湿地-诗里亚石油城与婆罗洲海岸慢游）",
  },
  {
    worker: "sea-id-ph",
    slug: "tl-dili-atauro-jaco",
    countryIso2: "TL",
    collection: "asia_wuhan",
    regionLabel: "东帝汶山海秘境（帝力·阿陶罗岛潜水·拉梅劳山·包考·雅科岛）",
    routeFocus:
      "核心7日（帝力耶稣山观海/抗战博物馆/塔伊斯织布市集-渡轮登全球珊瑚物种最丰富的阿陶罗岛浮潜生态村-利基萨海岸旧垒）+ 延长8日（毛比西咖啡山镇与攀登东帝汶最高峰拉梅劳山日出-包考葡式古城-洛斯帕洛斯高脚屋与最东端圣岛雅科无人白沙滩）",
  },

  // ===================== sea-mainland (10) =====================
  {
    worker: "sea-mainland",
    slug: "mm-classic-bagan-inle-mandalay",
    countryIso2: "MM",
    collection: "budget_paradise",
    regionLabel: "缅甸经典佛国环线（仰光·蒲甘千塔·曼德勒·茵莱湖）",
    routeFocus:
      "核心7日（仰光瑞光大金塔/昂山市场/环城小火车-蒲甘两千佛塔日出日落与波巴山火山修道院）+ 延长8日（曼德勒皇城/乌本柚木桥日落/敏贡与实皆山-格劳山城轻徒步-茵莱湖单脚划船渔夫与卡古佛塔林，含最新局势与安全核查提示）",
  },
  {
    worker: "sea-mainland",
    slug: "mm-south-mon-ngapali",
    countryIso2: "MM",
    collection: "budget_paradise",
    regionLabel: "缅甸南部与西海岸（勃固·吉谛瑜大金石·帕安喀斯特·毛淡棉·额布里海滩）",
    routeFocus:
      "核心7日（仰光出发-勃固古都卧佛与大塔-吉谛瑜山巅悬空大金石朝圣-帕安佐卡宾山峰林溶洞与稻田水塔）+ 延长8日（毛淡棉殖民山港与世界最大卧佛-比卢岛手工烟斗村-西海岸丹兑额布里椰林白沙滩慢度假，含区域出行安全提示）",
  },
  {
    worker: "sea-mainland",
    slug: "vn-north-loop-hagiang-sapa",
    countryIso2: "VN",
    collection: "budget_paradise",
    regionLabel: "越北高山环线（河内·河江马皮岭·同文高原·高平板约瀑布·沙巴番西邦）",
    routeFocus:
      "核心7日（河内北上河江环线官坝双乳山/安明松林/同文世界地质公园/马皮岭深峡儒桂河划船-苗旺民族市集）+ 延长8日（高平三海湖与板约中越跨国瀑布-老街北河周末大集-沙巴梯田民族徒步与番西邦峰中南半岛最高云海）",
  },
  {
    worker: "sea-mainland",
    slug: "vn-south-central-phuquoc",
    countryIso2: "VN",
    collection: "budget_paradise",
    regionLabel: "越南中南高原与富国岛（胡志明·大叻花城·邦美蜀·归仁·湄公河·富国岛）",
    routeFocus:
      "核心7日（胡志明市深度街区与古芝地道-大叻法式避暑花城/疯狂屋/咖啡庄园-邦美蜀大象瀑布-归仁与富安玄武岩海蚀崖小众海岸）+ 延长8日（芹苴盖兰水上市场与槟椥椰林河网-迪石乘快船登免签富国岛南岛四岛浮潜/海星沙滩与珍珠海岸）",
  },
  {
    worker: "sea-mainland",
    slug: "th-isan-east-gulf",
    countryIso2: "TH",
    collection: "asia_wuhan",
    regionLabel: "泰国东北部伊桑与东泰国湾（考艾·呵叻高棉古迹·乌隆红莲海·廊开·象岛/阁骨岛）",
    routeFocus:
      "核心7日（曼谷东北出城探考艾世界遗产雨林酒庄-呵叻披迈与武里南帕侬蓝火山高棉石寺-乌隆红莲湖早舟与廊开湄公河雕塑园）+ 延长8日（尖竹汶法式天主堂与宝石老街-达叻乘船探象岛雨林瀑布与小众秘境阁骨岛果冻玻璃海）",
  },
  {
    worker: "sea-mainland",
    slug: "my-sarawak-borneo-rainforest",
    countryIso2: "MY",
    collection: "asia_wuhan",
    regionLabel: "东马砂拉越婆罗洲雨林（古晋·巴哥国家公园·姆鲁溶洞·美里·尼亚石洞）",
    routeFocus:
      "核心7日（古晋猫城河滨/婆罗洲文化博物馆/实蒙谷红毛猩猩保护区-巴哥国家公园海崖寻长鼻猴-砂拉越长屋与诗巫福州味老城）+ 延长8日（飞抵姆鲁国家公园世界遗产鹿洞百万蝙蝠出洞/清水洞/风洞与刀锋石林-美里尼亚史前洞穴与珊瑚海潜点）",
  },
  {
    worker: "sea-mainland",
    slug: "my-east-coast-islands-taman-negara",
    countryIso2: "MY",
    collection: "asia_wuhan",
    regionLabel: "西马东海岸玻璃海与国家公园（吉隆坡·金马仑·大汉山雨林·停泊岛·热浪岛·刁曼岛）",
    routeFocus:
      "核心7日（吉隆坡出发-金马仑高原翠绿茶山与苔藓森林-大汉山国家公园1.3亿年雨林树冠吊桥与木舟急流-哥打巴鲁传统马来文化）+ 延长8日（停泊岛海龟鲨鱼浮潜-热浪岛白沙滩-登嘉楼水晶清真寺-关丹与刁曼岛雨林珊瑚海）",
  },
  {
    worker: "sea-mainland",
    slug: "kh-mekong-cardamom-battambang",
    countryIso2: "KH",
    collection: "budget_paradise",
    regionLabel: "柬埔寨湄公河与豆蔻山秘境（柏威夏古寺·桔井淡水豚·蒙多基里·马德望·豆蔻山）",
    routeFocus:
      "核心7日（暹粒东北探贡开金字塔与柏威夏悬崖世遗神庙-上丁湿林与桔井乘舟追踪湄公河伊洛瓦底江豚-蒙多基里大象保护谷与布斯拉瀑布）+ 延长8日（金边中转西进马德望竹火车与万千蝙蝠溶洞-豆蔻山脉奇帕生态河谷雨林木屋与皮划艇）",
  },
  {
    worker: "sea-mainland",
    slug: "la-south-pakse-bolaven-si-phan-don",
    countryIso2: "LA",
    collection: "budget_paradise",
    regionLabel: "老挝南部秘境（万象·他曲喀斯特孔洛洞·巴色·波罗芬高原·瓦普寺·四千美岛）",
    routeFocus:
      "核心7日（万象南下他曲喀斯特环线乘舟穿越7.5公里孔洛地下暗河溶洞-沙湾拿吉恐龙馆与法式老街-巴色古城与波罗芬高原双子瀑布及咖啡庄园）+ 延长8日（占巴塞世界遗产瓦普山高棉神庙-湄公河最宽处四千美岛东德/东孔岛骑行观孔帕蓬亚洲最大瀑布与日落慢游）",
  },
  {
    worker: "sea-mainland",
    slug: "sg-urban-islands-bintan",
    countryIso2: "SG",
    collection: "asia_wuhan",
    regionLabel: "新加坡建筑美学与外岛+民丹岛跨海双境（狮城深度人文·南部山脊·外岛·印尼民丹岛）",
    routeFocus:
      "核心7日（星耀樟宜-中峇鲁/加东如切娘惹建筑与组屋市井美食-南部山脊/麦里芝树梢吊桥与双溪布洛湿地-圣约翰/拉扎鲁斯白滩/龟屿外岛跳岛）+ 延长8日（丹那美拉渡轮55分钟跨海印尼民丹岛蓝湖黄金沙丘/红树林萤火虫/丹戎槟榔旧城海鲜与巴淡慢海岛）",
  },

  // ===================== asia-south-central (13, NO KP!) =====================
  {
    worker: "asia-south-central",
    slug: "in-golden-triangle-rajasthan-varanasi",
    countryIso2: "IN",
    collection: "budget_paradise",
    regionLabel: "印度金三角·拉贾斯坦四彩之城与瓦拉纳西恒河",
    routeFocus:
      "核心7日（德里红堡/胡马雍陵/阿克萨达姆-阿格拉泰姬陵日出与阿格拉堡-斋浦尔粉红城琥珀堡风之宫-焦特布尔蓝城梅兰加尔堡）+ 延长8日（乌代布尔白城皮丘拉湖-杰伊瑟尔梅尔金色古堡塔尔沙漠-瓦拉纳西恒河晨舟夜祭与鹿野苑）",
  },
  {
    worker: "asia-south-central",
    slug: "pk-karakoram-hunza-lahore",
    countryIso2: "PK",
    collection: "budget_paradise",
    regionLabel: "巴基斯坦喀喇昆仑中巴天路与拉合尔人文",
    routeFocus:
      "核心7日（伊斯兰堡费萨尔清真寺与塔克西拉犍陀罗遗址-沿喀喇昆仑公路北上南迦帕尔巴特峰-罕萨山谷巴尔蒂特古堡/阿塔巴德蓝湖/帕苏冰川尖峰）+ 延长8日（斯卡都香格里拉湖与冷沙漠-白沙瓦老城巴扎-拉合尔古堡/巴德夏希清真寺与印巴瓦嘎降旗仪式）",
  },
  {
    worker: "asia-south-central",
    slug: "bd-dhaka-sundarbans-sylhet",
    countryIso2: "BD",
    collection: "budget_paradise",
    regionLabel: "孟加拉国三角洲人文·红树林湿地与锡尔赫特茶山",
    routeFocus:
      "核心7日（达卡老城拉尔巴格堡/阿赫桑曼济勒粉红宫/萨达尔加特百船渡口-巴盖尔哈德历史清真寺城-库尔纳乘生态木船深入世界遗产孙德尔本斯红树林）+ 延长8日（帕哈普尔世界遗产佛教遗址-锡尔赫特斯里曼加尔翠绿茶园与拉塔古尔水上森林-科克斯巴扎尔绵长海岸）",
  },
  {
    worker: "asia-south-central",
    slug: "bt-paro-thimphu-punakha-bumthang",
    countryIso2: "BT",
    collection: "asia_wuhan",
    regionLabel: "不丹喜马拉雅雷龙之国（帕罗虎穴寺·廷布·普纳卡·布姆唐）",
    routeFocus:
      "核心7日（帕罗宗与海拔3120米悬崖虎穴寺朝圣徒步-廷布大佛/扎西确宗/传统造纸与射箭-多雄拉山口108佛塔遥望雪山与普纳卡宗双河古堡）+ 延长8日（富毕卡冰川湿地黑颈鹤谷-通萨宗要塞-布姆唐圣谷古老佛寺与传统松针热石浴）",
  },
  {
    worker: "asia-south-central",
    slug: "mv-male-local-islands-atolls",
    countryIso2: "MV",
    collection: "asia_wuhan",
    regionLabel: "马尔代夫居民岛跳岛控费与环礁浮潜（马累·马富士·迪古拉·芭环礁）",
    routeFocus:
      "核心7日（马累与胡鲁马累中转-公渡/快艇登马富士岛与古莉岛出海追护士鲨/魔鬼鱼/沉船浮潜-拉斯杜环礁珊瑚墙与拖尾白沙洲）+ 延长8日（南阿里环礁迪古拉岛追鲸鲨-乌库拉斯生态岛与托杜果园岛-搭配1日度假村日游体验水屋与玻璃海）",
  },
  {
    worker: "asia-south-central",
    slug: "mn-ulaanbaatar-gobi-khuvsgul",
    countryIso2: "MN",
    collection: "asia_wuhan",
    regionLabel: "蒙古国大草原·南戈壁沙漠与库苏古尔蓝湖",
    routeFocus:
      "核心7日（乌兰巴托甘丹寺/成吉思汗巨像/特勒吉国家公园乌龟石-哈拉和林古都额尔德尼召寺-鄂尔浑峡谷瀑布入住草原牧民蒙古包）+ 延长8日（南戈壁洪果尔大沙丘/巴彦扎格火焰崖恐龙遗迹/尤林冰峡-北上西伯利亚明珠库苏古尔湖骑马访查坦驯鹿营地）",
  },
  {
    worker: "asia-south-central",
    slug: "kg-issyk-kul-ala-archa-song-kul",
    countryIso2: "KG",
    collection: "budget_paradise",
    regionLabel: "吉尔吉斯斯坦天山蓝湖与游牧毡房（比什凯克·伊塞克湖·卡拉科尔·松湖）",
    routeFocus:
      "核心7日（比什凯克奥什大巴扎-阿拉阿查雪峰峡谷徒步-托克马克碎叶城布拉纳古塔-伊塞克湖南岸童话红岩峡谷与猎鹰表演）+ 延长8日（卡拉科尔东干木清真寺/七牛红岩/阿尔金阿拉善雪山温泉-海拔3016米松湖草原骑马住游牧毡房-奥什圣山巴扎）",
  },
  {
    worker: "asia-south-central",
    slug: "tj-pamir-highway-fann-mountains",
    countryIso2: "TJ",
    collection: "budget_paradise",
    regionLabel: "塔吉克斯坦帕米尔天路与范恩高山七湖",
    routeFocus:
      "核心7日（杜尚别鲁达基公园/国家博物馆/希萨尔古堡-北进范恩山脉彭吉肯特七彩高山湖与伊斯坎德尔翡翠湖徒步-苦盏丝路古城巴扎）+ 延长8日（越野挑战M41帕米尔公路霍罗格-喷赤河瓦罕走廊远望兴都库什与古堡温泉-穆尔加布高原与卡拉库里雪山蓝湖）",
  },
  {
    worker: "asia-south-central",
    slug: "tm-ashgabat-darvaza-merv",
    countryIso2: "TM",
    collection: "global_flagship",
    regionLabel: "土库曼斯坦白色大理石之都与地狱之门",
    routeFocus:
      "核心7日（阿什哈巴德白色大理石建筑群/尼萨帕提亚世界遗产/地毯馆与汗血宝马场-卡拉库姆沙漠达瓦扎燃烧天然气坑“地狱之门”星空蒙古包露营）+ 延长8日（库尼亚乌尔根奇中世纪尖塔群-马雷丝路重镇梅尔夫古城-诺胡尔山地古村与土库曼巴什扬吉卡拉五彩大峡谷）",
  },
  {
    worker: "asia-south-central",
    slug: "af-kabul-bamiyan-herat-reference",
    countryIso2: "AF",
    collection: "budget_paradise",
    regionLabel: "阿富汗丝路文明与班达米尔蓝湖文化参考志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部最高级安全提醒与通行许可合规说明；人文地理参考串联喀布尔巴布尔花园/国家博物馆-巴米扬千年佛龛峡谷与红城-班达米尔国家公园宝石蓝堰塞湖群）+ 延长8日（马扎里沙里夫蓝色圣寺-丝路之母巴尔赫古城-赫拉特星期五清真寺与宣礼塔，附安全替代行程建议）",
  },
  {
    worker: "asia-south-central",
    slug: "am-yerevan-sevan-tatev-dilijan",
    countryIso2: "AM",
    collection: "budget_paradise",
    regionLabel: "亚美尼亚雪山修道院与粉红之城全景",
    routeFocus:
      "核心7日（埃里温粉红凝灰岩阶梯/白兰地厂/周末跳蚤市场-加尼希腊式神庙与格加尔德石窟修道院-霍尔维拉普凝望亚拉腊圣山-埃奇米阿津大教堂）+ 延长8日（高原塞凡湖半岛-迪利然森林与哈格帕特世界遗产修道院-阿雷尼酒村、诺拉万克红岩峡谷与塔特夫世界最长空中缆车）",
  },
  {
    worker: "asia-south-central",
    slug: "az-baku-gobustan-sheki-quba",
    countryIso2: "AZ",
    collection: "budget_paradise",
    regionLabel: "阿塞拜疆里海火焰之都与高加索古镇",
    routeFocus:
      "核心7日（巴库世界遗产内城少女塔/火焰塔夜景/扎哈阿利耶夫中心-戈布斯坦史前岩画与沸腾泥火山-巴库近郊拜火神庙与长明火神山）+ 延长8日（沙马基-拉希季石板铜匠山村-舍基汗王宫琉璃彩窗与丝路古驿站-库巴与高加索云端克纳利克千年石村）",
  },
  {
    worker: "asia-south-central",
    slug: "cy-larnaca-paphos-troodos-nicosia",
    countryIso2: "CY",
    collection: "global_flagship",
    regionLabel: "塞浦路斯爱神之岛与东西分裂古城",
    routeFocus:
      "核心7日（拉纳卡盐湖火烈鸟与海滨棕榈道-利马索尔老港与库里翁临海古剧场-帕福斯世界遗产马赛克与阿佛洛狄忒爱神巨岩日落）+ 延长8日（阿卡马斯半岛蓝泻湖与爱神浴池-特罗多斯山世界遗产彩绘教堂村落与酒庄-尼科西亚绿线双城跨越及阿依纳帕海蚀拱门）",
  },

  // ===================== asia-mideast (14) =====================
  {
    worker: "asia-mideast",
    slug: "ae-dubai-abudhabi-hatta",
    countryIso2: "AE",
    collection: "asia_wuhan",
    regionLabel: "阿联酋双城奇迹与哈塔绿洲（迪拜·阿布扎比·沙迦·哈塔）",
    routeFocus:
      "核心7日（迪拜阿法迪老城/黄金香料市集水上的士-哈利法塔/未来博物馆/朱美拉棕榈岛-红沙冲沙-阿布扎比谢赫扎耶德大清真寺与海上卢浮宫）+ 延长8日（阿布扎比总统府/萨迪亚特海滩-阿莱茵世界遗产椰枣绿洲-沙迦文化区-哈塔山区蓝湖皮划艇与富查伊拉阿曼湾浮潜）",
  },
  {
    worker: "asia-mideast",
    slug: "sa-riyadh-alula-jeddah-abha",
    countryIso2: "SA",
    collection: "asia_wuhan",
    regionLabel: "沙特阿拉伯火星奇岩与红海古城（利雅得·埃尔奥拉·吉达·艾卜哈）",
    routeFocus:
      "核心7日（利雅得德拉伊耶土城世遗/王国中心天空桥/世界之崖百米悬崖-飞抵埃尔奥拉黑格拉纳巴泰巨岩古墓/大象岩星空/马拉亚世界最大镜面建筑）+ 延长8日（吉达巴拉德珊瑚石老城木窗与红海浮潜-塔伊夫玫瑰山路-南部高原艾卜哈云雾梯田与里贾尔阿尔马彩石古村）",
  },
  {
    worker: "asia-mideast",
    slug: "om-muscat-nizwa-wahiba-salalah",
    countryIso2: "OM",
    collection: "asia_wuhan",
    regionLabel: "阿曼一千零一夜峡谷沙漠与乳香海岸（马斯喀特·尼兹瓦·瓦希巴·塞拉莱）",
    routeFocus:
      "核心7日（马斯喀特苏丹卡布斯大清真寺/马特拉老市集/皇家歌剧院-比马天坑与瓦迪沙卜碧水泳峡-苏尔造船厂与拉斯金兹海龟滩-瓦希巴沙海星空营地）+ 延长8日（尼兹瓦古堡周五羊市与世界遗产阿夫拉贾水渠-绿山玫瑰梯田与太阳山阿拉伯大峡谷-南部飞抵塞拉莱乳香古港与喷泉海崖）",
  },
  {
    worker: "asia-mideast",
    slug: "qa-doha-inland-sea-al-zubarah",
    countryIso2: "QA",
    collection: "asia_wuhan",
    regionLabel: "卡塔尔多哈建筑美学与沙漠内海",
    routeFocus:
      "核心7日（多哈贝聿铭伊斯兰艺术博物馆与努维尔“沙漠玫瑰”国家博物馆-瓦其夫百年老市集/猎鹰医院-卡塔拉文化村与珍珠岛-四驱冲沙赴豪尔艾阿代德沙漠内海奇景）+ 延长8日（北部祖巴拉古堡世界遗产-阿尔塔基拉红树林紫岛皮划艇-卢赛尔新城/教育城清真寺与西岸沙漠巨碑雕塑）",
  },
  {
    worker: "asia-mideast",
    slug: "bh-manama-muharraq-hawar",
    countryIso2: "BH",
    collection: "asia_wuhan",
    regionLabel: "巴林珍珠之路与波斯湾古堡群岛",
    routeFocus:
      "核心7日（麦纳麦巴林国家博物馆/法塔赫大清真寺/巴布巴林香料集市-世界遗产巴林堡日落与迪尔蒙千年古墓群-穆哈拉格世遗采珠之路古宅）+ 延长8日（沙漠孤树生命之树与巴林国际F1赛道-阿迈利传统陶艺村与皇家骆驼农场-阿尔达尔岛与哈瓦尔群岛蓝海观海牛鸟类慢游）",
  },
  {
    worker: "asia-mideast",
    slug: "kw-kuwait-city-failaka-mutla",
    countryIso2: "KW",
    collection: "global_flagship",
    regionLabel: "科威特海湾地标与法拉卡岛古迹",
    routeFocus:
      "核心7日（科威特塔海湾观景-大清真寺与穆巴拉基亚百年阿拉伯老集市-谢赫贾比尔文化中心/萨杜贝都因织锦馆与阿卜杜拉萨利姆文化区）+ 延长8日（乘渡轮登法拉卡岛探古希腊神庙遗迹与海岛旧村-塔里克·拉贾卜伊斯兰艺术馆-穆特拉沙漠悬崖观星与萨米亚海滨慢游）",
  },
  {
    worker: "asia-mideast",
    slug: "jo-amman-petra-wadirum-deadsea",
    countryIso2: "JO",
    collection: "global_flagship",
    regionLabel: "约旦玫瑰古城佩特拉·火星沙漠与死海",
    routeFocus:
      "核心7日（安曼城堡山罗马剧场-杰拉什“中东庞贝”古罗马城-马达巴圣地马赛克与尼泊山-佩特拉玫瑰古城日出蛇道/卡兹尼神殿/代尔修道院与佩特拉之夜）+ 延长8日（瓦迪拉姆月亮谷红沙吉普与星空营地-红海亚喀巴沉船珊瑚浮潜-死海零重力漂浮与瓦迪穆吉布峡谷溯溪）",
  },
  {
    worker: "asia-mideast",
    slug: "il-jerusalem-telaviv-galilee-eilat",
    countryIso2: "IL",
    collection: "global_flagship",
    regionLabel: "以色列圣城文明·特拉维夫白城与红海（含局势安全核查预警）",
    routeFocus:
      "核心7日（前置安全局势与航线核查；特拉维夫包豪斯白城/雅法千年石港/卡梅尔市集-凯撒利亚海滨剧场/海法巴哈伊空中花园/阿卡十字军地下城-耶路撒冷老城四大区哭墙、圣墓教堂与橄榄山）+ 延长8日（加利利湖与拿撒勒-马萨达要塞日出与死海恩戈地绿洲-内盖夫大陨石坑与红海埃拉特）",
  },
  {
    worker: "asia-mideast",
    slug: "ps-bethlehem-ramallah-jericho-hebron",
    countryIso2: "PS",
    collection: "budget_paradise",
    regionLabel: "巴勒斯坦圣地古镇与橄榄山谷文化志（含高安全与口岸预警）",
    routeFocus:
      "核心7日（严格前置口岸通行与局势安全预警；约旦河西岸伯利恒圣诞大教堂/隔离墙艺术街区-巴蒂尔世界遗产古梯田-拉姆安拉文化街区与泰伊贝精酿古村）+ 延长8日（万年古城杰里科与希沙姆宫生命之树马赛克-瓦迪凯尔特荒漠悬崖圣乔治修道院-纳布卢斯橄榄皂老城与希伯伦琉璃作坊）",
  },
  {
    worker: "asia-mideast",
    slug: "lb-beirut-baalbek-byblos-kadisha",
    countryIso2: "LB",
    collection: "budget_paradise",
    regionLabel: "黎巴嫩腓尼基古港与雪松圣谷文化志（含局势安全核查预警）",
    routeFocus:
      "核心7日（前置安全局势核查与区域提醒；贝鲁特国家博物馆/劳舍鸽子岩/杰塔绝美喀斯特溶洞-七千年港口比布鲁斯石城-巴特伦腓尼基海墙柠檬水街）+ 延长8日（卡迪沙圣谷修道院与黎巴嫩雪松林-巴勒贝克震撼罗马太阳神巨柱神庙与贝卡酒庄-赛达海堡与提尔古罗马遗迹）",
  },
  {
    worker: "asia-mideast",
    slug: "ir-tehran-isfahan-shiraz-yazd",
    countryIso2: "IR",
    collection: "budget_paradise",
    regionLabel: "伊朗波斯帝国纵贯（德黑兰·卡尚·伊斯法罕·亚兹德·设拉子·霍尔木兹）",
    routeFocus:
      "核心7日（德黑兰古列斯坦镜宫/大巴扎-卡尚塔巴塔巴依豪宅与阿卜亚内红土村-伊斯法罕伊玛目广场清真寺、聚礼清真寺与三十三孔桥夜韵）+ 延长8日（亚兹德世界遗产风塔泥城与拜火圣殿-设拉子粉红清真寺、波斯波利斯阿契美尼德帝国废墟-波斯湾格什姆与霍尔木兹七彩地质岛）",
  },
  {
    worker: "asia-mideast",
    slug: "iq-baghdad-babylon-erbil-marshes",
    countryIso2: "IQ",
    collection: "budget_paradise",
    regionLabel: "伊拉克两河文明摇篮与库尔德山城（含区域安全合规提示）",
    routeFocus:
      "核心7日（前置签证与安全合规指引；巴格达伊拉克国家博物馆/穆塔纳比千年书街/泰西封萨珊大拱门-巴比伦遗址与卡尔巴拉/纳杰夫圣殿-乌尔塔庙与奇巴伊什美索不达米亚芦苇沼泽摇舟）+ 延长8日（巴士拉老港-飞抵库尔德自治区埃尔比勒六千年山丘城堡-拉旺杜兹峡谷与雅兹迪圣地拉莱什）",
  },
  {
    worker: "asia-mideast",
    slug: "sy-damascus-palmyra-aleppo-krak",
    countryIso2: "SY",
    collection: "budget_paradise",
    regionLabel: "叙利亚黎凡特古文明参考志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部高风险与局势变动预警；人文地理志梳理大马士革倭马亚大清真寺、直街与老城大巴扎-马卢拉阿拉姆语山崖古镇-布斯拉玄武岩罗马大剧场）+ 延长8日（世界遗产骑士堡十字军要塞-哈马奥龙特斯河巨型木水车-阿勒颇古堡与帕尔米拉沙漠古城人文档案，附约旦安全替代线）",
  },
  {
    worker: "asia-mideast",
    slug: "ye-socotra-dragonblood-lagoon",
    countryIso2: "YE",
    collection: "global_flagship",
    regionLabel: "也门索科特拉外星植物群岛秘境（严格避开本土冲突区）",
    routeFocus:
      "核心7日（经阿布扎比包机直飞索科特拉岛哈迪布，严格强调切勿前往也门本土；德特瓦白沙嘴泻湖-舒瓦布海豚湾-迪克萨姆高原外星龙血树林与菲尔米欣露营）+ 延长8日（霍姆希尔天然悬崖无边碧池-阿赫尔百米临海巨沙丘-霍克石灰岩巨洞-迪哈姆里珊瑚保护区与南部诺格德沙滩星空）",
  },

  // ===================== europe-west-north (16) =====================
  {
    worker: "europe-west-north",
    slug: "de-bavaria-rhine-berlin-rail",
    countryIso2: "DE",
    collection: "global_flagship",
    regionLabel: "德国浪漫之路·巴伐利亚阿尔卑斯与柏林铁路全景",
    routeFocus:
      "核心7日（慕尼黑玛利亚广场/宁芬堡与HB啤酒馆-新天鹅堡/楚格峰齿轮火车-贝希特斯加登国王湖与魔法森林-纽伦堡与罗滕堡中世纪城墙）+ 延长8日（海德堡古堡与莱茵河谷左岸游船列车-科隆大教堂-柏林博物馆岛/勃兰登堡门/东边画廊与德累斯顿易北河巴洛克）",
  },
  {
    worker: "europe-west-north",
    slug: "at-vienna-salzburg-hallstatt-tyrol",
    countryIso2: "AT",
    collection: "global_flagship",
    regionLabel: "奥地利音乐皇城·萨尔茨卡默古特湖区与蒂罗尔雪山",
    routeFocus:
      "核心7日（维也纳美泉宫/艺术史博物馆/金色大厅/百年咖啡馆-瓦豪河谷梅尔克修道院-萨尔茨堡要塞与莫扎特老城-哈尔施塔特与圣沃尔夫冈高山湖区）+ 延长8日（采尔湖与大钟山冰川风光-因斯布鲁克北链山缆车与蒂罗尔木屋山谷-格拉茨红顶老城ÖBB国铁环线）",
  },
  {
    worker: "europe-west-north",
    slug: "nl-amsterdam-giethoorn-randstad",
    countryIso2: "NL",
    collection: "global_flagship",
    regionLabel: "荷兰运河黄金时代·羊角村与风车花海铁路线",
    routeFocus:
      "核心7日（阿姆斯特丹运河带/国立博物馆/梵高美术馆-赞瑟斯汉斯风车村与福伦丹渔村-哈勒姆/库肯霍夫花田-乌得勒支下沉式运河码头）+ 延长8日（北方水乡羊角村电动小船慢游-代尔夫特蓝陶与海牙莫瑞泰斯美术馆-鹿特丹方块屋与小孩堤防风车群-马斯特里赫特天堂书店）",
  },
  {
    worker: "europe-west-north",
    slug: "be-brussels-bruges-ghent-ardennes",
    countryIso2: "BE",
    collection: "global_flagship",
    regionLabel: "比利时中世纪钟楼·巧克力精酿与阿登森林",
    routeFocus:
      "核心7日（布鲁塞尔世界遗产大广场/漫画墙/原子球塔-根特香草河岸与《神秘羔羊》祭坛画-布鲁日爱之湖/钟楼与运河-安特卫普中央车站与鲁本斯故居）+ 延长8日（鲁汶百年学府与梅赫伦钟楼-迪南默兹河绝壁萨克斯城-阿登森林布永城堡与特拉普修道院精酿巡礼）",
  },
  {
    worker: "europe-west-north",
    slug: "lu-luxembourg-vianden-mullerthal",
    countryIso2: "LU",
    collection: "global_flagship",
    regionLabel: "卢森堡全国免费公交·悬崖城堡与小瑞士徒步",
    routeFocus:
      "核心7日（卢森堡市悬崖要塞/博克炮台/格伦德峡谷老城-全程免费国铁公交直达维安登童话古堡与雨果故居-埃希特纳赫修道院古镇）+ 延长8日（穆勒塔尔“小瑞士”巨岩瀑布步道-摩泽尔河谷申根协定纪念地与雷米希酒乡-北部克莱沃摄影展与布尔沙伊德城堡全景）",
  },
  {
    worker: "europe-west-north",
    slug: "ie-dublin-wild-atlantic-ring",
    countryIso2: "IE",
    collection: "global_flagship",
    regionLabel: "爱尔兰翡翠岛野性大西洋之路与都柏林文学城",
    routeFocus:
      "核心7日（都柏林圣三一学院凯尔经/健力士酒厂/圣殿酒吧音乐与威克洛冰川修道院谷-高威海港-阿伦群岛骑行与百米莫赫悬崖断岸）+ 延长8日（丁格尔半岛大西洋悬崖公路-凯里环线与基拉尼国家公园-科克英语市场/布拉尼城堡与北部多尼戈尔斯利夫里格绝壁）",
  },
  {
    worker: "europe-west-north",
    slug: "dk-copenhagen-aarhus-skagen-bornholm",
    countryIso2: "DK",
    collection: "global_flagship",
    regionLabel: "丹麦童话设计王国·日德兰双海交汇与波恩霍尔姆岛",
    routeFocus:
      "核心7日（哥本哈根新港彩屋/小美人鱼/路易斯安那滨海现代美术馆-北西兰腓特烈水堡与哈姆雷特克伦堡-欧登塞安徒生故里与里伯千年维京小镇）+ 延长8日（奥胡斯彩虹环美术馆与露天老城-斯卡恩北海波罗的海双海交汇沙嘴与流沙灯塔-波恩霍尔姆阳光悬崖岛骑行）",
  },
  {
    worker: "europe-west-north",
    slug: "se-stockholm-gotland-abisko",
    countryIso2: "SE",
    collection: "global_flagship",
    regionLabel: "瑞典千岛之都·维斯比古城与拉普兰极光纵贯",
    routeFocus:
      "核心7日（斯德哥尔摩老城/瓦萨沉船博物馆/地铁地下艺术画廊/群岛蒸汽船-乌普萨拉古都-乘船登哥特兰岛维斯比世界遗产玫瑰古城墙）+ 延长8日（哥德堡西海岸花岗岩群岛渔村-乘SJ夜火车北上北极圈基律纳-阿比斯库极光蓝洞国家公园与国王小径峡谷徒步）",
  },
  {
    worker: "europe-west-north",
    slug: "fi-helsinki-lakeland-lapland",
    countryIso2: "FI",
    collection: "global_flagship",
    regionLabel: "芬兰设计海港·千湖桑拿与罗瓦涅米极光北极圈",
    routeFocus:
      "核心7日（赫尔辛基芬兰堡海上要塞/岩石教堂/颂歌图书馆与海滨木烟桑拿-波尔沃红木河镇-图尔库群岛老城与坦佩雷工业湖城）+ 延长8日（萨翁林纳奥拉维水中城堡与塞马湖环抱森林-VR双层夜火车北抵罗瓦涅米圣诞老人村-伊纳里湖萨米文化与萨里塞尔卡极光森林）",
  },
  {
    worker: "europe-west-north",
    slug: "fo-torshavn-vagar-kalsoy-mykines",
    countryIso2: "FO",
    collection: "global_flagship",
    regionLabel: "法罗群岛北大西洋海上悬崖湖与海鹦秘境",
    routeFocus:
      "核心7日（沃格岛“海上悬湖”Sørvágsvatn与加萨达鲁悬崖瀑布-乘渡轮登米基内斯岛寻海鹦灯塔-托尔斯港红屋老议会区与基尔丘伯黑木草顶屋）+ 延长8日（斯特莱默岛萨克森黑沙峡湾与蒂约努维克双巨石-卡尔斯岛Kallur刀锋灯塔-杰格夫峡谷村与南岛苏德岛绝壁）",
  },
  {
    worker: "europe-west-north",
    slug: "ad-pyrenees-valleys-caldea-trails",
    countryIso2: "AD",
    collection: "global_flagship",
    regionLabel: "安道尔比利牛斯高山湖谷·罗马石屋与温泉公国",
    routeFocus:
      "核心7日（巴塞罗那直达大巴入山，强调须持多次申根签；安道尔城山谷石屋老区与Caldea未来感玻璃温泉-奥尔迪诺文化谷与特里斯泰纳三座冰川高山湖徒步）+ 延长8日（世界遗产马德里乌冰川山谷-卡尼略悬崖观景台与藏族桥-帕斯德拉卡萨山口与罗马式石教堂深度漫游）",
  },
  {
    worker: "europe-west-north",
    slug: "li-vaduz-malbun-alpine-trail",
    countryIso2: "LI",
    collection: "global_flagship",
    regionLabel: "列支敦士登邮票王国·阿尔卑斯鹰道与莱茵河谷",
    routeFocus:
      "核心7日（苏黎世火车接驳LIEmobil公交入国-瓦杜兹城堡盘山步道/国家邮票美术馆/旧莱茵木桥与王室葡萄园-特里森贝格瓦尔瑟高山木屋村）+ 延长8日（马尔邦高山避暑滑雪谷乘缆车走鹰隼步道-分段徒步75公里“列支敦士登之路”精华段串起11市镇与古腾堡古堡）",
  },
  {
    worker: "europe-west-north",
    slug: "mc-monaco-riviera-villages",
    countryIso2: "MC",
    collection: "global_flagship",
    regionLabel: "摩纳哥蔚蓝海岸袖珍公国与周边山海明珠",
    routeFocus:
      "核心7日（尼斯铁路公交直达，住宿善用邻城控费；摩纳哥岩亲王宫换岗/海洋博物馆/圣尼古拉大教堂-蒙特卡洛赌场花园/F1发卡弯与日本庭园）+ 延长8日（丰维耶玫瑰园与亲王老爷车馆-悬崖异域仙人掌园-无缝短途串游芒通柠檬城/埃兹鹰巢村/卡普费拉海岸步道）",
  },
  {
    worker: "europe-west-north",
    slug: "sm-guaita-titano-romagna-hills",
    countryIso2: "SM",
    collection: "global_flagship",
    regionLabel: "圣马力诺蒂塔诺山巅三塔共和国与亚平宁古城",
    routeFocus:
      "核心7日（里米尼直达大巴盘山登国-蒂塔诺山世界遗产瓜伊塔第一塔/切斯塔第二塔/蒙塔莱第三塔女巫岭步道-自由广场换岗与邮票钱币馆）+ 延长8日（博尔戈马焦雷缆车与中世纪九堡村落环形徒步-顺游周边圣莱奥悬崖堡、文艺复兴乌尔比诺古城与里米尼亚得里亚海岸）",
  },
  {
    worker: "europe-west-north",
    slug: "va-vatican-museums-pilgrim-rome",
    countryIso2: "VA",
    collection: "global_flagship",
    regionLabel: "梵蒂冈城国艺术圣殿与罗马台伯河深度人文",
    routeFocus:
      "核心7日（深度聚焦梵蒂冈城国与教廷艺术：梵蒂冈博物馆拉斐尔画室与西斯廷天顶画、圣彼得大教堂米开朗基罗圣殇/登穹顶/地下教皇墓与瑞士卫队、梵蒂冈花园预约与圣天使堡秘密走廊）+ 延长8日（罗马教廷治外法权四大宗座圣殿、冈道尔夫堡教皇夏宫火山湖、特拉斯提弗列与奥斯提亚古港艺术慢旅）",
  },
  {
    worker: "europe-west-north",
    slug: "mt-valletta-mdina-gozo-comino",
    countryIso2: "MT",
    collection: "global_flagship",
    regionLabel: "马耳他骑士团蜜色古城·蓝湖与戈佐巨石神庙",
    routeFocus:
      "核心7日（瓦莱塔世界遗产骑士团圣约翰大教堂/上下巴拉卡花园与三姐妹城传统摇橹船-姆迪纳寂静古城-马尔萨什洛克彩船渔市与蓝洞海蚀悬崖）+ 延长8日（哈扎伊姆五千年史前巨石神庙-早班船登科米诺岛蓝泻湖避人潮-戈佐岛维多利亚城堡/盐田/拉姆拉红沙滩与内陆海）",
  },

  // ===================== europe-east-balkans (18) =====================
  {
    worker: "europe-east-balkans",
    slug: "cz-prague-ck-moravia-bohemia",
    countryIso2: "CZ",
    collection: "budget_paradise",
    regionLabel: "捷克波希米亚童话古城与摩拉维亚酒乡",
    routeFocus:
      "核心7日（布拉格城堡/查理大桥晨雾/天文钟与伏尔塔瓦河-库特纳霍拉人骨教堂与圣芭芭拉教堂-捷克克鲁姆洛夫CK小镇红顶河湾）+ 延长8日（卡罗维发利温泉回廊-波希米亚瑞士天然砂岩石拱-布尔诺与莱德尼采世遗城堡酒庄-奥洛穆茨巴洛克之城）",
  },
  {
    worker: "europe-east-balkans",
    slug: "pl-krakow-zakopane-warsaw-gdansk",
    countryIso2: "PL",
    collection: "budget_paradise",
    regionLabel: "波兰皇城克拉科夫·塔特拉雪山与琥珀海港",
    routeFocus:
      "核心7日（华沙重生老城/肖邦公园与牛奶吧-克拉科夫瓦维尔城堡/维利奇卡地下盐矿教堂/奥斯威辛纪念馆-扎科帕内塔特拉山海洋之眼徒步）+ 延长8日（弗罗茨瓦夫寻百尊小矮人彩城-托伦哥白尼红砖古城-马尔堡世界最大砖堡与格但斯克琥珀海港）",
  },
  {
    worker: "europe-east-balkans",
    slug: "hu-budapest-danube-balaton-tokaj",
    countryIso2: "HU",
    collection: "budget_paradise",
    regionLabel: "匈牙利多瑙明珠布达佩斯·温泉与托卡伊酒乡",
    routeFocus:
      "核心7日（布达佩斯国会大厦夜景/渔人堡/塞切尼百年温泉/废墟酒吧与中央大市场-多瑙河湾圣安德烈艺术镇/维谢格拉德要塞/埃斯泰尔戈姆大教堂）+ 延长8日（巴拉顿湖蒂豪尼薰衣草半岛与黑维兹天然温泉湖-佩奇彩陶老城-埃格尔公牛血酒窖与托卡伊世界遗产贵腐酒乡）",
  },
  {
    worker: "europe-east-balkans",
    slug: "sk-bratislava-high-tatras-spis",
    countryIso2: "SK",
    collection: "budget_paradise",
    regionLabel: "斯洛伐克高塔特拉高山湖与中世纪古堡纵贯",
    routeFocus:
      "核心7日（布拉迪斯拉发多瑙河老城/蓝教堂/德温悬崖古堡-班斯卡什佳夫尼察银矿世遗山城-弗尔科利内茨彩木屋村与博伊尼采童话城堡）+ 延长8日（高塔特拉山斯特尔布斯凯高山湖与洛姆尼茨基雪峰缆车-斯洛伐克天堂铁梯瀑布峡谷-中欧最大斯皮什城堡与科希策老城）",
  },
  {
    worker: "europe-east-balkans",
    slug: "si-ljubljana-bled-soca-piran",
    countryIso2: "SI",
    collection: "budget_paradise",
    regionLabel: "斯洛文尼亚布莱德湖·翡翠索查河与皮兰海岸",
    routeFocus:
      "核心7日（卢布尔雅那龙桥城堡-布莱德湖心钟楼与温特加翡翠木栈峡谷-博希尼冰川湖与沃格尔山缆车-什科茨扬世界遗产地下大峡谷溶洞）+ 延长8日（特里格拉夫国家公园索查翡翠河谷与维尔希奇山口-普利雅玛洞穴古堡-亚得里亚海皮兰威尼斯红顶半岛与马里博尔千年老藤酒庄）",
  },
  {
    worker: "europe-east-balkans",
    slug: "hr-zagreb-plitvice-split-dubrovnik",
    countryIso2: "HR",
    collection: "global_flagship",
    regionLabel: "克罗地亚十六湖翡翠瀑布与达尔马提亚古城海岛",
    routeFocus:
      "核心7日（萨格勒布老城/失恋博物馆-普利特维采十六湖世界遗产翡翠瀑布-扎达尔海风琴日落-斯普利特戴克里先皇宫与特罗吉尔石城）+ 延长8日（渡轮跳岛赫瓦尔与科尔丘拉古城-杜布罗夫尼克君临城墙与洛克鲁姆岛-伊斯特拉半岛罗维尼海湾与普拉古罗马竞技场）",
  },
  {
    worker: "europe-east-balkans",
    slug: "ba-sarajevo-mostar-jajce-una",
    countryIso2: "BA",
    collection: "budget_paradise",
    regionLabel: "波黑免签东西文明交汇·莫斯塔尔古桥与翡翠峡谷",
    routeFocus:
      "核心7日（全境专注波黑深度免签体验：萨拉热窝拉丁桥/巴什察尔希亚铜器街/缆车与黄堡日落-乘最美峡谷列车抵莫斯塔尔世遗古桥/布拉加伊悬崖修道院与克拉维采瀑布）+ 延长8日（特雷比涅古桥酒乡-波奇泰利石城-亚伊采城中大瀑布与水车-特拉夫尼克古堡与乌纳国家公园翡翠飞瀑）",
  },
  {
    worker: "europe-east-balkans",
    slug: "me-kotor-durmitor-skadar-budva",
    countryIso2: "ME",
    collection: "budget_paradise",
    regionLabel: "黑山南欧最美科托尔峡湾与杜米托尔雪山",
    routeFocus:
      "核心7日（专注黑山全境深度：科托尔世界遗产古城登千级城墙-佩拉斯特湖心双岛-洛夫琴山25道发卡弯与采蒂涅旧都-布德瓦老城与圣斯特凡岛）+ 延长8日（斯库台湖马蹄湾泛舟观鸟-奥斯特罗格悬崖白修道院-杜米托尔国家公园黑湖/塔拉河大峡谷桥与普罗克莱蒂耶秘境山谷）",
  },
  {
    worker: "europe-east-balkans",
    slug: "mk-skopje-ohrid-matka-bitola",
    countryIso2: "MK",
    collection: "budget_paradise",
    regionLabel: "北马其顿奥赫里德古湖修道院与马特卡峡谷",
    routeFocus:
      "核心7日（斯科普里石桥老巴扎/要塞与千禧十字缆车-马特卡翡翠峡谷划舟探弗雷洛溶洞-泰托沃彩绘清真寺-马夫罗沃水下圣尼古拉教堂）+ 延长8日（奥赫里德世界双遗古湖卡内奥悬崖教堂/圣瑙姆清泉修道院与古剧场-比托拉老街与佩利斯特山-普里莱普巨岩古堡与蒂克韦什酒乡）",
  },
  {
    worker: "europe-east-balkans",
    slug: "bg-sofia-rila-plovdiv-veliko-tarnovo",
    countryIso2: "BG",
    collection: "budget_paradise",
    regionLabel: "保加利亚里拉修道院·玫瑰谷与黑海古镇",
    routeFocus:
      "核心7日（索非亚涅夫斯基大教堂与维托沙山-世界遗产里拉彩绘修道院与里拉七高山湖徒步-普罗夫迪夫六千年古城与罗马剧场）+ 延长8日（卡赞勒克玫瑰谷与希普卡山口-大特尔诺沃山城要塞与巴尔干古村-内塞伯尔黑海半岛古城与贝洛格拉奇克奇石要塞）",
  },
  {
    worker: "europe-east-balkans",
    slug: "ro-transylvania-bucharest-maramures",
    countryIso2: "RO",
    collection: "budget_paradise",
    regionLabel: "罗马尼亚特兰西瓦尼亚城堡·锡吉什瓦拉与彩绘修道院",
    routeFocus:
      "核心7日（布加勒斯特老城与议会宫-锡纳亚佩莱什王宫与布兰吸血鬼堡-布拉索夫黑教堂-世界遗产锡吉什瓦拉中世纪彩城与锡比乌眼睛屋顶）+ 延长8日（图尔达赛博地下盐矿-穿越特兰斯法格拉桑盘山天路-布科维纳外墙湿壁画修道院-马拉穆列什木教堂与欢乐墓园）",
  },
  {
    worker: "europe-east-balkans",
    slug: "ee-tallinn-lahemaa-tartu-saaremaa",
    countryIso2: "EE",
    collection: "budget_paradise",
    regionLabel: "爱沙尼亚中世纪塔林·沼泽栈道与萨雷马风车岛",
    routeFocus:
      "核心7日（塔林世界遗产红顶老城/托姆比亚观景台/特利斯基维创意街区-拉赫马国家公园维鲁高位沼泽木栈道与百年庄园-帕尔努波罗的海松林白滩）+ 延长8日（渡轮赴萨雷马岛库雷萨雷古堡/安格拉风车与陨石坑湖-塔尔图百年大学城-佩普西湖洋葱古村落）",
  },
  {
    worker: "europe-east-balkans",
    slug: "lv-riga-sigulda-rundale-kuldiga",
    countryIso2: "LV",
    collection: "budget_paradise",
    regionLabel: "拉脱维亚里加新艺术之都·高亚城堡谷与欧洲最宽瀑布",
    routeFocus:
      "核心7日（里加汉萨老城/阿尔伯特街新艺术建筑群/飞艇棚中央市场-尤尔马拉白沙滩木别墅-高亚国家公园锡古尔达缆车与采西斯中世纪城堡）+ 延长8日（伦达莱巴洛克黄金夏宫-库尔迪加欧洲最宽天然瀑布与红砖桥-科尔卡双海交汇角与利耶帕亚波罗的海旧炮台）",
  },
  {
    worker: "europe-east-balkans",
    slug: "lt-vilnius-trakai-curonian-spit",
    countryIso2: "LT",
    collection: "budget_paradise",
    regionLabel: "立陶宛巴洛克维尔纽斯·湖中红堡与库尔斯沙嘴",
    routeFocus:
      "核心7日（维尔纽斯巴洛克老城/乌祖皮斯艺术区/格季米纳斯塔-特拉凯湖心红砖水堡-考纳斯现代主义双河老城与帕扎伊斯利斯修道院）+ 延长8日（希奥利艾十万十字架山-克莱佩达乘渡轮登世界遗产库尔斯沙嘴尼达大沙丘与女巫木雕山-德鲁斯基宁凯松林温泉）",
  },
  {
    worker: "europe-east-balkans",
    slug: "md-chisinau-orheiul-vechi-cricova",
    countryIso2: "MD",
    collection: "budget_paradise",
    regionLabel: "摩尔多瓦地下酒城·悬崖修道院与德涅斯特风情",
    routeFocus:
      "核心7日（基希讷乌凯旋门与中央集市-克里科瓦120公里地下汽车通行葡萄酒城-旧奥尔海伊河湾悬崖洞穴修道院与布图切尼农庄）+ 延长8日（吉尼斯世界最大酒窖米列什蒂米奇-索罗卡中世纪圆堡与茨波瓦峡谷瀑布-普尔卡里名庄与蒂拉斯波尔苏联时光胶囊日游）",
  },
  {
    worker: "europe-east-balkans",
    slug: "ua-kyiv-lviv-carpathians-reference",
    countryIso2: "UA",
    collection: "budget_paradise",
    regionLabel: "乌克兰金顶基辅·利沃夫咖啡老城与喀尔巴阡文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部战时安全提醒与暂勿前往警告；地理人文志梳理基辅圣索菲亚金顶大教堂/佩乔尔斯克洞窟修道院/安德烈斜坡-利沃夫世界遗产咖啡与歌剧老城）+ 延长8日（喀尔巴阡山木教堂与雅列姆切峡谷-卡缅涅茨峡谷堡垒-切尔诺夫策世遗大学与敖德萨黑海阶梯文化档案）",
  },
  {
    worker: "europe-east-balkans",
    slug: "by-minsk-mir-nesvizh-brest",
    countryIso2: "BY",
    collection: "budget_paradise",
    regionLabel: "白俄罗斯免签古堡·欧洲野牛森林与明斯克",
    routeFocus:
      "核心7日（明斯克胜利广场/泪岛/国家图书馆钻石大厦与杜杜特基民俗庄园-世界遗产米尔湖畔红白古堡-涅斯维日拉济维乌王宫花园）+ 延长8日（布列斯特英雄要塞与街灯点亮仪式-别洛韦日世界遗产原始森林寻欧洲野牛-格罗德诺欧洲老城与维捷布斯克夏加尔故乡）",
  },
  {
    worker: "europe-east-balkans",
    slug: "ru-moscow-stpetersburg-goldenring-baikal",
    countryIso2: "RU",
    collection: "budget_paradise",
    regionLabel: "俄罗斯双都艺术殿堂·金环古镇与贝加尔湖纵贯",
    routeFocus:
      "核心7日（莫斯科红场克里姆林宫/地下宫殿地铁/特列季亚科夫画廊-金环谢尔盖耶夫与苏兹达尔洋葱头古镇-游隼高铁赴圣彼得堡冬宫/夏宫/滴血大教堂）+ 延长8日（飞抵伊尔库茨克木刻花窗老城-利斯特维扬卡与奥利洪岛萨满岩南北线追蓝冰/草原-环湖观光小火车与乌兰乌德）",
  },

  // ===================== americas-central-north (15) =====================
  {
    worker: "americas-central-north",
    slug: "gl-ilulissat-nuuk-south-fjords",
    countryIso2: "GL",
    collection: "global_flagship",
    regionLabel: "格陵兰巨型冰山峡湾·伊卢利萨特与努克北极圈",
    routeFocus:
      "核心7日（经丹麦/冰岛飞抵伊卢利萨特世界遗产冰峡湾-木栈道与帆船近绕巨型冰山-埃琪冰川冰崩观景与奥卡特苏特因纽特彩屋渔村）+ 延长8日（西西缪特极圈苔原-首都努克峡湾观鲸与因纽特木乃伊馆-南格陵兰维京绿谷与纳尔萨苏阿克冰盖徒步）",
  },
  {
    worker: "americas-central-north",
    slug: "bm-hamilton-stgeorge-pink-beaches",
    countryIso2: "BM",
    collection: "global_flagship",
    regionLabel: "百慕大粉红沙滩·圣乔治世遗古镇与水晶溶洞",
    routeFocus:
      "核心7日（汉密尔顿粉彩港城与海上渡轮网-马蹄湾粉红沙滩与南岸连环隐秘海湾步道-吉布斯山铸铁灯塔与水晶奇幻蓝池钟乳洞）+ 延长8日（圣乔治世界遗产四百年英伦古镇与未完成教堂-皇家海军造船厂海豚堡-蓝洞保护区浮潜与百慕大旧铁路海景步道骑行）",
  },
  {
    worker: "americas-central-north",
    slug: "bz-ambergris-bluehole-sanignacio",
    countryIso2: "BZ",
    collection: "global_flagship",
    regionLabel: "伯利兹世界大蓝洞·加勒比小岛与玛雅洞穴",
    routeFocus:
      "核心7日（伯利兹城快船赴库克岛赤脚慢生活-霍尔陈海洋保护区与护士鲨鳐鱼同游-安伯格里斯岛与世界自然奇迹大蓝洞航拍/深潜）+ 延长8日（圣伊格纳西奥雨林-ATM玛雅祭祀水洞探秘-苏南图尼奇神庙俯瞰危地马拉边境-普拉森西亚椰林半岛与拉马奈河舟遗迹）",
  },
  {
    worker: "americas-central-north",
    slug: "gt-antigua-atitlan-tikal-semuc",
    countryIso2: "GT",
    collection: "budget_paradise",
    regionLabel: "危地马拉火山古城安提瓜·阿蒂特兰湖与蒂卡尔玛雅金字塔",
    routeFocus:
      "核心7日（安提瓜世界遗产殖民彩城与拱门-夜宿阿卡特南戈火山营地震撼直击富埃戈活火山喷发-阿蒂特兰火山湖环湖玛雅船游与奇奇卡斯特南戈大市集）+ 延长8日（塞穆克钱佩翠绿天然石灰岩梯池-佛洛雷斯湖心彩城与蒂卡尔雨林日出玛雅高塔-利文斯顿加勒比河谷）",
  },
  {
    worker: "americas-central-north",
    slug: "sv-santa-ana-ruta-flores-el-tunco",
    countryIso2: "SV",
    collection: "budget_paradise",
    regionLabel: "萨尔瓦多火山翡翠口·鲜花咖啡之路与黑沙冲浪",
    routeFocus:
      "核心7日（圣萨尔瓦多老城彩虹教堂与国家图书馆-圣安娜活火山登顶俯瞰翡翠硫磺口-科阿特佩克火山湖与世界遗产霍亚德塞伦“美洲庞贝”）+ 延长8日（鲜花之路华尤阿七瀑布/阿塔科壁画咖啡镇-苏奇托托殖民湖镇-埃尔通科与埃尔宗特太平洋黑沙滩日落冲浪）",
  },
  {
    worker: "americas-central-north",
    slug: "hn-copan-roatan-pico-bonito",
    countryIso2: "HN",
    collection: "budget_paradise",
    regionLabel: "洪都拉斯科潘玛雅石雕与罗阿坦珊瑚海",
    routeFocus:
      "核心7日（圣佩德罗苏拉西进科潘世界遗产玛雅高浮雕石碑与金刚鹦鹉林-格拉西亚斯殖民古镇与温泉-约霍阿湖观鸟与普尔哈潘萨克瀑布）+ 延长8日（拉塞瓦皮科博尼托雨林吊桥漂流-乘船登乌蒂拉岛高性价比潜水考证追鲸鲨-罗阿坦西湾果冻海珊瑚礁）",
  },
  {
    worker: "americas-central-north",
    slug: "ni-granada-ometepe-leon-cornislands",
    countryIso2: "NI",
    collection: "budget_paradise",
    regionLabel: "尼加拉瓜双火山湖岛·火山滑沙与加勒比玉米岛",
    routeFocus:
      "核心7日（格拉纳达糖果色殖民老城与湖中三百小岛划舟-马萨亚火山口夜望沸腾熔岩-奥梅特佩双火山湖心岛骑行与天然泉池）+ 延长8日（莱昂白色世遗大教堂登顶与塞罗内格罗黑火山滑沙-圣胡安德尔苏尔海湾日落-飞抵无车加勒比秘境小玉米岛玻璃海）",
  },
  {
    worker: "americas-central-north",
    slug: "cr-arenal-monteverde-manuelantonio",
    countryIso2: "CR",
    collection: "global_flagship",
    regionLabel: "哥斯达黎加云雾雨林·树懒火山与双海生态天堂",
    routeFocus:
      "核心7日（圣何塞咖啡山谷-阿雷纳尔火山天然温泉与拉福图纳瀑布-里奥塞莱斯特天蓝河-蒙特维德云雾森林吊桥索道追踪凤尾绿咬鹃）+ 延长8日（曼努埃尔安东尼奥海滨雨林看树懒与金刚鹦鹉-奥萨半岛生态探秘-加勒比侧托尔图格罗海龟水道与别霍港慢海滩）",
  },
  {
    worker: "americas-central-north",
    slug: "pa-panamacity-canal-sanblas-boquete",
    countryIso2: "PA",
    collection: "global_flagship",
    regionLabel: "巴拿马运河奇迹·圣布拉斯原住民群岛与波克特云雾咖啡",
    routeFocus:
      "核心7日（巴拿马城卡斯科世遗老城与米拉弗洛雷斯运河船闸观巨轮过闸-运河观光铁路与加通湖猴岛-圣布拉斯库纳原住民365白沙小岛跳岛）+ 延长8日（巴鲁火山山麓波克特艺伎咖啡原乡云雾徒步-加勒比博卡斯德尔托罗水上彩屋群岛与海星红蛙海滩）",
  },
  {
    worker: "americas-central-north",
    slug: "cu-havana-vinales-trinidad-varadero",
    countryIso2: "CU",
    collection: "budget_paradise",
    regionLabel: "古巴免签老爷车时光城·烟草山谷与加勒比粉白海滩",
    routeFocus:
      "核心7日（哈瓦那世遗老城四大广场/老爷车马雷贡海堤/莫罗古堡九点礼炮-比尼亚莱斯喀斯特雪茄种植谷骑马-西恩富戈斯法式港湾）+ 延长8日（特立尼达世界遗产彩屋鹅卵石城与安孔海滩-圣克拉拉切格瓦拉纪念碑-巴拉德罗或圣玛丽亚岛二十公里白沙滩）",
  },
  {
    worker: "americas-central-north",
    slug: "jm-kingston-bluemountains-negril",
    countryIso2: "JM",
    collection: "global_flagship",
    regionLabel: "牙买加免签蓝山咖啡·雷鬼之魂与七英里日落海滩",
    routeFocus:
      "核心7日（金斯敦鲍勃马利博物馆与德文府冰淇淋-蓝山国家公园登顶日出与原产庄园品咖啡-安东尼奥港蓝泻湖与竹筏漂流）+ 延长8日（奥乔里奥斯邓斯河海滨阶梯瀑布-法尔茅斯荧光泻湖夜游-内格里尔七英里白沙滩与里克悬崖跳水落日）",
  },
  {
    worker: "americas-central-north",
    slug: "do-santodomingo-samana-puntacana",
    countryIso2: "DO",
    collection: "global_flagship",
    regionLabel: "多米尼加新大陆首城·萨马纳观鲸与加勒比海岸",
    routeFocus:
      "核心7日（圣多明各世界遗产美洲最老殖民城与三眼蓝洞-巴亚希贝出海绍纳岛海星浅滩-蓬塔卡纳白沙滩与土著眼天然翡翠池）+ 延长8日（拉斯特雷纳斯与萨马纳半岛冬春观座头鲸/柠檬瀑布-洛斯海蒂斯红树林溶洞-普拉塔港27级天然瀑布滑道与哈拉瓦科阿咖啡山城）",
  },
  {
    worker: "americas-central-north",
    slug: "ht-cap-haitien-citadelle-jacmel-reference",
    countryIso2: "HT",
    collection: "budget_paradise",
    regionLabel: "海地世界遗产山巅巨堡与加勒比艺术城文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部极高安全预警与严禁涉险首都太子港提醒；地理人文志梳理北部海地角法式阳台老城-世界遗产拉费里埃山巅巨堡与无忧宫-拉巴迪绿湾）+ 延长8日（巴斯布鲁瀑布蓝潭-雅克梅勒纸塑狂欢艺术海岸-加勒比首位黑人共和国史档案，附多米尼加安全替代线）",
  },
  {
    worker: "americas-central-north",
    slug: "pr-sanjuan-elyunque-vieques-rincon",
    countryIso2: "PR",
    collection: "global_flagship",
    regionLabel: "波多黎各老圣胡安要塞·荧光海湾与热带雨林",
    routeFocus:
      "核心7日（老圣胡安五百年蓝色鹅卵石巷/莫罗临海要塞与圣克里斯托瓦尔堡-云雀热带雨林瀑布栈道-法哈多夜间划透明舟探荧光海湾）+ 延长8日（乘渡轮跳库莱布拉岛弗拉门戈白滩与别克斯岛世界最亮蚊子湾荧光海-庞塞南岸彩城与林孔西海岸灯塔冲浪日落）",
  },
  {
    worker: "americas-central-north",
    slug: "bs-nassau-exuma-eleuthera-harbour",
    countryIso2: "BS",
    collection: "global_flagship",
    regionLabel: "巴哈马免签玻璃海猪岛·哈伯粉红沙滩与埃克苏马群岛",
    routeFocus:
      "核心7日（拿骚老城女王阶梯/朗姆酒庄/鱼市海螺沙拉与天堂岛海岸-埃克苏马群岛出海大少校礁游泳小猪/护士鲨/雷球洞浮潜与拖尾白沙洲）+ 延长8日（伊柳塞拉岛玻璃窗桥双色大洋与女王浴池-哈伯岛三英里粉红沙滩高尔夫车慢游-安德罗斯蓝洞或大巴哈马湿地）",
  },

  // ===================== americas-carib-south (21) =====================
  {
    worker: "americas-carib-south",
    slug: "ag-antigua-nelson-barbuda",
    countryIso2: "AG",
    collection: "global_flagship",
    regionLabel: "安提瓜和巴布达免签365海滩·纳尔逊船坞与巴布达粉沙",
    routeFocus:
      "核心7日（圣约翰彩屋港市与大教堂-英吉利港世界遗产纳尔逊船坞与雪莉高地周日钢鼓日落-魔鬼桥海蚀岩与半月湾/迪肯森白沙滩）+ 延长8日（乘快渡登巴布达岛十七英里无人粉白沙滩与军舰鸟保护区-凯德斯礁双体船浮潜与无花果树雨林公路）",
  },
  {
    worker: "americas-carib-south",
    slug: "aw-oranjestad-eaglebeach-arikok",
    countryIso2: "AW",
    collection: "global_flagship",
    regionLabel: "阿鲁巴飓风带外幸福岛·鹰海滩与仙人掌红崖",
    routeFocus:
      "核心7日（奥拉涅斯塔德糖果荷式运河街与免费有轨电车-全球顶级鹰海滩风吹树与棕榈滩日落-加利福尼亚灯塔与安蒂拉沉船浮潜）+ 延长8日（阿里科克国家公园仙人掌荒原/天然火山岩泳池/岩画溶洞-圣尼古拉斯街头壁画与婴儿海滩-火烈鸟沙滩体验攻略）",
  },
  {
    worker: "americas-carib-south",
    slug: "bb-bridgetown-bathsheba-harrison",
    countryIso2: "BB",
    collection: "global_flagship",
    regionLabel: "巴巴多斯免签朗姆发源地·海龟湾与巴斯希巴巨岩",
    routeFocus:
      "核心7日（布里奇敦世界遗产英式老城与蒙特盖三百年朗姆酒庄-卡莱尔湾与野生玳瑁海龟沉船浮潜-奥伊斯廷斯周五飞鱼海鲜夜市）+ 延长8日（哈里森钟乳溶洞小火车与北部动物花洞悬崖-大西洋东岸巴斯希巴蘑菇岩惊涛-圣尼古拉斯古庄园蒸汽小火车与斯佩茨敦）",
  },
  {
    worker: "americas-carib-south",
    slug: "cw-willemstad-klein-christoffel",
    countryIso2: "CW",
    collection: "global_flagship",
    regionLabel: "库拉索世界遗产彩岸威廉斯塔德与小库拉索玻璃海",
    routeFocus:
      "核心7日（威廉斯塔德埃玛女王浮桥/糖果色荷式河岸/正宗蓝色库拉索酒庄-西岸格罗特克尼普与卡斯阿包果冻海湾-皮斯卡德拉与野生绿海龟浮潜）+ 延长8日（出海小库拉索无人白沙岛沉船灯塔-克里斯托费尔山日出登顶-谢特博卡海浪喷泉岩洞与哈托钟乳石洞）",
  },
  {
    worker: "americas-carib-south",
    slug: "dm-roseau-boilinglake-spermwhale",
    countryIso2: "DM",
    collection: "global_flagship",
    regionLabel: "多米尼克免签加勒比自然之岛·沸腾湖与抹香鲸海域",
    routeFocus:
      "核心7日（罗索老港植物园与特拉法加双瀑布-蒂图峡谷泳渡与三峰山世界遗产翡翠池-挑战全球第二大沸腾湖荒芜火山谷徒步）+ 延长8日（乘证船追踪常驻抹香鲸群-香槟礁海底火山气泡浮潜-朴茨茅斯印度河划舟与卡利纳戈原住民文化区）",
  },
  {
    worker: "americas-carib-south",
    slug: "gd-stgeorges-underwater-carriacou",
    countryIso2: "GD",
    collection: "global_flagship",
    regionLabel: "格林纳达免签香料之岛·海底雕塑公园与卡里亚库岛",
    routeFocus:
      "核心7日（圣乔治马蹄彩港与肉豆蔻香料集市-莫利内尔全球首个海底雕塑公园浮潜-大安斯白沙滩与安南代尔雨林瀑布）+ 延长8日（大埃唐火山湖与七姐妹瀑布-贝尔蒙特可可巧克力庄园与水车朗姆酒厂-快船跳岛卡里亚库天堂白沙滩与无人沙洲）",
  },
  {
    worker: "americas-carib-south",
    slug: "kn-basseterre-brimstone-nevis",
    countryIso2: "KN",
    collection: "global_flagship",
    regionLabel: "圣基茨和尼维斯加勒比双岛·糖厂观光火车与硫磺山要塞",
    routeFocus:
      "核心7日（巴斯特尔独立广场与甘蔗园复古双层观光火车-世界遗产布里姆史东山“西印度直布罗陀”巨堡-提摩太山双海观景与黑岩熔岩崖）+ 延长8日（利亚穆伊加休眠火山口雨林登顶-渡轮45分钟赴尼维斯岛查尔斯敦-汉密尔顿故居/天然温泉池与平尼椰林海滩）",
  },
  {
    worker: "americas-carib-south",
    slug: "lc-castries-pitons-soufriere",
    countryIso2: "LC",
    collection: "global_flagship",
    regionLabel: "圣卢西亚免签双子火山峰·可可庄园与热带硫磺泥浴",
    routeFocus:
      "核心7日（卡斯特里集市与鸽子岛炮台海湾-罗德尼湾与马里戈特碧水港-苏弗里耶尔世界遗产双子皮通峰与可驾车进入的硫磺泉泥浴）+ 延长8日（登大皮通峰俯瞰全岛-金刚石瀑布植物园-可可庄园手工制巧克力-安斯查斯塔内珊瑚浮潜与大安斯夜寻棱皮龟）",
  },
  {
    worker: "americas-carib-south",
    slug: "tt-portofspain-asawright-tobago",
    countryIso2: "TT",
    collection: "global_flagship",
    regionLabel: "特立尼达和多巴哥狂欢钢鼓·红鹮湿地与多巴哥珊瑚礁",
    routeFocus:
      "核心7日（西班牙港大草坪/钢鼓工坊与马拉卡斯湾鲨鱼饼-卡罗尼沼泽日落舟观千只猩红鹮归巢-阿萨赖特热带观鸟中心与世界最大天然沥青湖）+ 延长8日（渡轮/短飞抵多巴哥岛鸽子角白沙滩-布科珊瑚礁与尼龙浅滩海中泳池-世界最古老主山脊雨林与英格兰人湾）",
  },
  {
    worker: "americas-carib-south",
    slug: "vc-kingstown-bequia-tobago-cays",
    countryIso2: "VC",
    collection: "global_flagship",
    regionLabel: "圣文森特和格林纳丁斯帆船跳岛·贝基亚与多巴哥礁海龟海",
    routeFocus:
      "核心7日（金斯敦西半球最老植物园与夏洛特堡-苏弗里耶尔活火山登顶与暗景瀑布-圣文森特黑沙滩与《加勒比海盗》沃拉布湾）+ 延长8日（渡轮跳贝基亚岛渔港与海龟保育中心-梅罗岛盐哨湾-帆船驶入多巴哥礁海洋公园马蹄礁与成群野生绿海龟同游）",
  },
  {
    worker: "americas-carib-south",
    slug: "ar-buenosaires-patagonia-iguazu",
    countryIso2: "AR",
    collection: "global_flagship",
    regionLabel: "阿根廷探戈之都·莫雷诺冰川·巴塔哥尼亚与伊瓜苏瀑布",
    routeFocus:
      "核心7日（布宜诺斯艾利斯博卡彩街/雅典人书店/雷科莱塔与探戈秀-伊瓜苏瀑布阿根廷侧魔鬼咽喉栈道-飞抵埃尔卡拉法特莫雷诺万年冰川步冰）+ 延长8日（埃尔查腾菲茨罗伊峰与三湖史诗徒步-世界尽头乌斯怀亚火地岛与比格尔海峡企鹅-巴里洛切七湖之路或萨尔塔彩山）",
  },
  {
    worker: "americas-carib-south",
    slug: "bo-lapaz-uyuni-sucre-titicaca",
    countryIso2: "BO",
    collection: "budget_paradise",
    regionLabel: "玻利维亚乌尤尼天空之镜·拉巴斯空中缆车与白城",
    routeFocus:
      "核心7日（拉巴斯世界最高都市缆车网/女巫市场/月亮谷-的喀喀湖太阳岛印加遗址-赴乌尤尼盐湖打卡火车墓地、仙人掌岛与天空之镜日出银河）+ 延长8日（3天2夜西南安第斯高原越野红湖火烈鸟/绿湖/地热泉-波托西银矿城-世界遗产白城苏克雷与萨马伊帕塔红岩）",
  },
  {
    worker: "americas-carib-south",
    slug: "br-rio-iguazu-salvador-lencois",
    countryIso2: "BR",
    collection: "budget_paradise",
    regionLabel: "巴西里约耶稣山·伊瓜苏全景·萨尔瓦多与千湖沙漠",
    routeFocus:
      "核心7日（里约热内卢基督山/面包山日落/科帕卡巴纳海滩/塞勒隆彩梯-帕拉蒂世遗殖民港与大岛雨林海滩-伊瓜苏瀑布巴西侧全景栈道与热带鸟园）+ 延长8日（萨尔瓦多佩洛里尼奥巴洛克彩城-圣路易斯与伦索伊斯马拉赫塞斯千湖沙漠白沙碧池-奥鲁普雷图金矿山城或亚马逊玛瑙斯）",
  },
  {
    worker: "americas-carib-south",
    slug: "co-bogota-medellin-coffee-cartagena",
    countryIso2: "CO",
    collection: "budget_paradise",
    regionLabel: "哥伦比亚咖啡轴心蜡棕谷·麦德林彩村与卡塔赫纳古城",
    routeFocus:
      "核心7日（波哥大黄金博物馆/蒙塞拉特山/锡帕基拉地下盐教堂-咖啡轴心萨伦托科科拉百米蜡棕榈山谷与精品庄园-麦德林13区涂鸦与瓜塔佩巨岩湖）+ 延长8日（卡塔赫纳世界遗产海滨城墙彩巷与罗萨里奥蓝海群岛-圣玛尔塔泰罗纳海滨雨林公园-巴里查拉石头古镇）",
  },
  {
    worker: "americas-carib-south",
    slug: "ec-quito-cotopaxi-banos-galapagos",
    countryIso2: "EC",
    collection: "budget_paradise",
    regionLabel: "厄瓜多尔赤道古城·安第斯火山大道与加拉帕戈斯群岛",
    routeFocus:
      "核心7日（基多世界遗产老城与赤道纪念碑-奥塔瓦洛安第斯大集市-科托帕希雪顶火山与基洛托阿翡翠火山湖-巴尼奥斯云端秋千与魔鬼大锅瀑布）+ 延长8日（昆卡红顶教堂古城-飞抵加拉帕戈斯群岛圣克鲁斯/伊萨贝拉/圣克里斯托瓦尔自助跳岛观巨龟、蓝脚鲣鸟与海鬣蜥）",
  },
  {
    worker: "americas-carib-south",
    slug: "gy-georgetown-kaieteur-rupununi",
    countryIso2: "GY",
    collection: "global_flagship",
    regionLabel: "圭亚那凯厄图尔世界最大单级瀑布与亚马逊原始雨林",
    routeFocus:
      "核心7日（乔治敦圣乔治百年木教堂/斯塔布鲁克铁市集与德梅拉拉河-包机直击凯厄图尔瀑布226米磅礴单级飞瀑-埃塞奎博河殖民古岛）+ 延长8日（伊沃克拉马原始雨林空中树冠吊桥寻金刚鹦鹉与美洲豹-鲁普努尼草原原住民生态村-苏鲁马山观鸡冠伞鸟）",
  },
  {
    worker: "americas-carib-south",
    slug: "py-asuncion-encarnacion-chaco",
    countryIso2: "PY",
    collection: "budget_paradise",
    regionLabel: "巴拉圭瓜拉尼耶稣会遗迹·亚松森与大查科荒野",
    routeFocus:
      "核心7日（亚松森洛佩斯宫/河滨大道与陶瓷湖镇阿雷瓜-伊帕卡拉伊湖-特立尼达与赫苏斯世界遗产红石瓜拉尼耶稣会传教区）+ 延长8日（恩卡纳西翁河滩与东方市衔接伊泰普巨型水电站/星期一瀑布-伊比库伊森林瀑布-大查科盐湖火烈鸟与门诺派小镇）",
  },
  {
    worker: "americas-carib-south",
    slug: "sr-paramaribo-commewijne-brownsberg",
    countryIso2: "SR",
    collection: "budget_paradise",
    regionLabel: "苏里南免签荷式木城·客家人印记与亚马逊上游",
    routeFocus:
      "核心7日（帕拉马里博世界遗产白色木屋老城/泽兰迪亚古堡/客家人百年会馆与清真寺犹太教堂比邻-科默韦讷河单车探旧种植园与海豚湾）+ 延长8日（布朗斯伯格雨林高原瀑布俯瞰巨湖-加利比海滩夜观棱皮龟产卵-苏里南河上游马龙人木舟村落生态营地）",
  },
  {
    worker: "americas-carib-south",
    slug: "uy-montevideo-colonia-puntadeleste",
    countryIso2: "UY",
    collection: "global_flagship",
    regionLabel: "乌拉圭南美瑞士·科洛尼亚葡式古城与大西洋海岸",
    routeFocus:
      "核心7日（蒙得维的亚老城港口炭烤市场/拉姆布拉滨海长廊-科洛尼亚世界遗产鹅卵石灯塔古城-卡梅洛精品酒庄品丹娜红酒）+ 延长8日（埃斯特角城沙滩巨手与鲸鱼角白色迷宫建筑-何塞伊格纳西奥灯塔-卡沃波洛尼奥无电沙丘海狮保护区与圣特雷莎海滨古堡）",
  },
  {
    worker: "americas-carib-south",
    slug: "ve-canaima-angelfalls-losroques",
    countryIso2: "VE",
    collection: "global_flagship",
    regionLabel: "委内瑞拉天使瀑布平顶山与罗克斯群岛玻璃海（含安全合规提示）",
    routeFocus:
      "核心7日（前置安全与换汇合规指引；经加拉加斯转飞世界遗产卡奈马国家公园-乘独木舟逆流丘伦河直击世界最高979米安赫尔天使瀑布与萨波水帘洞）+ 延长8日（大萨瓦纳红岩瀑布群与罗赖马平顶山边缘风光-飞抵洛斯罗克斯珊瑚礁国家公园白沙浅海浮潜与梅里达安第斯缆车）",
  },
  {
    worker: "americas-carib-south",
    slug: "aq-antarctic-peninsula-ushuaia",
    countryIso2: "AQ",
    collection: "global_flagship",
    regionLabel: "南极半岛史诗探险（乌斯怀亚登船·德雷克海峡·天堂湾与企鹅王国）",
    routeFocus:
      "核心7日（武汉经布市抵阿根廷乌斯怀亚预留缓冲并备极地装备-登IAATO小型抗冰探险船南渡德雷克海峡-南设得兰群岛欺骗岛火山湾与半月岛帽带企鹅首登）+ 延长8日（深入南极半岛库佛维尔岛/尼科港冰崩/天堂湾与勒梅尔冰山水道冲锋舟巡航-洛克罗伊港企鹅邮局与北返乌斯怀亚）",
  },

  // ===================== oceania (15) =====================
  {
    worker: "oceania",
    slug: "fj-viti-levu-mamanuca-yasawa",
    countryIso2: "FJ",
    collection: "global_flagship",
    regionLabel: "斐济免签南太群岛（主岛·玛玛努卡·亚萨瓦群岛跳岛）",
    routeFocus:
      "核心7日（楠迪沉睡巨人兰花园/泥浆温泉-丹娜努港乘船跳玛玛努卡群岛漂浮酒吧与珊瑚浅滩-珊瑚海岸河舟卡瓦仪式与贝卡礁）+ 延长8日（亚萨瓦群岛北上蓝泻湖海洞/与野生魔鬼鱼同游-塔韦乌尼花园岛国际日期变更线与布马三叠瀑布-苏瓦斐济博物馆）",
  },
  {
    worker: "oceania",
    slug: "pf-tahiti-moorea-borabora-rangiroa",
    countryIso2: "PF",
    collection: "global_flagship",
    regionLabel: "法属波利尼西亚大溪地·茉莉雅与波拉波拉玻璃泻湖",
    routeFocus:
      "核心7日（帕皮提黑沙滩集市与大溪地环岛瀑布-渡轮30分钟登茉莉雅岛与魔鬼鱼鲨鱼浮潜及菠萝山谷-胡阿希内古神庙泻湖岛）+ 延长8日（飞抵波拉波拉岛奥特马努山泻湖选控费精品民宿玩转马蒂拉白沙滩-伦吉拉环礁潜流观海豚粉沙滩与提克豪环礁）",
  },
  {
    worker: "oceania",
    slug: "ck-rarotonga-aitutaki-lagoon",
    countryIso2: "CK",
    collection: "global_flagship",
    regionLabel: "库克群岛免签拉罗汤加与艾图塔基“一脚岛”天国泻湖",
    routeFocus:
      "核心7日（拉罗汤加岛环岛巴士玩转穆里泻湖夜市与海鲜-跨岛步道攀尖针峰-阿罗阿海洋保护区浮潜与原住民海岛歌舞盛宴）+ 延长8日（短飞艾图塔基岛乘舟畅游全球最美蓝绿泻湖-“一脚岛”护照盖章与无人白沙洲浮潜-阿蒂乌石灰岩溶洞咖啡生态村）",
  },
  {
    worker: "oceania",
    slug: "nc-noumea-isleofpines-lifou",
    countryIso2: "NC",
    collection: "global_flagship",
    regionLabel: "新喀里多尼亚南太小法国·松岛天然泳池与洛亚蒂群岛",
    routeFocus:
      "核心7日（努美阿柠檬湾法棍咖啡/芝巴欧文化中心/阿梅代灯塔环礁-快船/短飞登松岛奥罗湾天然珊瑚泳池与传统独木舟乌皮湾巡航）+ 延长8日（利富岛悬崖白沙滩与香草园-乌韦阿岛25公里新月白沙滩-大主岛西海岸世界著名心形红树林与布拉伊海蚀岩）",
  },
  {
    worker: "oceania",
    slug: "vu-efate-tanna-yasur-santo",
    countryIso2: "VU",
    collection: "global_flagship",
    regionLabel: "瓦努阿图免签伊苏尔活火山与圣埃斯皮里图蓝洞",
    routeFocus:
      "核心7日（维拉港海滨市场/海德威海底邮局潜寄明信片/梅莱瀑布与蓝泻湖-飞抵塔纳岛越野夜登伊苏尔火山口近观震撼岩浆烟花）+ 延长8日（塔纳原始部落树屋-飞抵桑托岛南达与马特乌鲁玻璃蓝洞划舟-香槟白沙滩与百万美元角二战海底遗迹浮潜）",
  },
  {
    worker: "oceania",
    slug: "ws-upolu-tosua-savaii",
    countryIso2: "WS",
    collection: "global_flagship",
    regionLabel: "萨摩亚免签苏阿天然海沟泳池与萨瓦伊火山原始岛",
    routeFocus:
      "核心7日（阿皮亚集市/史蒂文森故居-乌波卢岛苏阿30米翡翠海沟泳池跳水-拉洛马努海滩住传统无墙海风草棚Fale与皮乌拉洞穴清泉）+ 延长8日（渡轮赴原始大岛萨瓦伊-阿洛法加巨型喷水岩孔-萨勒奥拉火山熔岩教堂遗址与法莱卢波树冠吊桥及马诺诺无车岛）",
  },
  {
    worker: "oceania",
    slug: "to-tongatapu-vavau-haapai-whales",
    countryIso2: "TO",
    collection: "global_flagship",
    regionLabel: "汤加免签南太王国·瓦瓦乌群岛座头鲸共游与哈派环礁",
    routeFocus:
      "核心7日（汤加塔布岛努库阿洛法王宫/数公里喷水岩岸/三石门古遗迹与阿纳胡卢洞穴泳池-艾瓦岛古老雨林绝壁与天然石桥）+ 延长8日（飞抵瓦瓦乌群岛乘持证船下海与座头鲸母子共游/燕子洞浮潜-哈派群岛原生态孤岛白沙滩与卡瓦音乐之夜）",
  },
  {
    worker: "oceania",
    slug: "pw-koror-rockislands-peleliu",
    countryIso2: "PW",
    collection: "global_flagship",
    regionLabel: "帕劳洛克群岛上帝水族箱·牛奶湖与水母湖浮潜",
    routeFocus:
      "核心7日（科罗尔出海世界遗产洛克群岛西线牛奶湖火山泥/鲨鱼城/大断层/德国水道魔鬼鱼-水母湖与干贝城无人长滩沙洲）+ 延长8日（巴伯尔图阿普大岛安德茂瀑布与古代石柱-佩莱利乌二战历史海岛-红树林独木舟探秘与卡扬埃尔北环礁玻璃海）",
  },
  {
    worker: "oceania",
    slug: "fm-pohnpei-nanmadol-chuuk-yap",
    countryIso2: "FM",
    collection: "global_flagship",
    regionLabel: "密克罗尼西亚免签南马都尔海上巨石城与楚克沉船泻湖",
    routeFocus:
      "核心7日（波纳佩岛探世界遗产南马都尔玄武岩海上巨石古城-凯皮罗希瀑布/索克斯岩攀登与安特环礁无人岛珊瑚浮潜）+ 延长8日（联航跳岛飞楚克泻湖探世界级二战沉船水下博物馆-雅浦岛探访巨型石币古村与德国水道魔鬼鱼清洁站）",
  },
  {
    worker: "oceania",
    slug: "mh-majuro-arno-bikini-atolls",
    countryIso2: "MH",
    collection: "global_flagship",
    regionLabel: "马绍尔群岛珍珠环礁·马朱罗与阿尔诺无人白沙",
    routeFocus:
      "核心7日（马朱罗狭长珊瑚环礁从劳拉白沙滩到丽塔角-阿莱莱博物馆探波浪星图导航术-埃内科环礁小岛日游浮潜与传统帆船体验）+ 延长8日（快艇横渡至阿尔诺环礁爱之长滩与传统织席渔村-贾卢伊特环礁历史遗迹与红树林蓝水慢生活）",
  },
  {
    worker: "oceania",
    slug: "pg-portmoresby-mt-hagen-rabaul",
    countryIso2: "PG",
    collection: "global_flagship",
    regionLabel: "巴布亚新几内亚高地部落面具·拉包尔火山与珊瑚海（含安全提示）",
    routeFocus:
      "核心7日（前置治安与本地向导提示；莫尔兹比港自然公园观极乐鸟与议会大厅-飞抵西部高地芒特哈根探访阿萨罗泥人部落与瓦吉谷传统盛装文化）+ 延长8日（塞皮克河独木舟木雕精灵屋-东新不列颠拉包尔活火山湾-图菲峡湾珊瑚悬崖浮潜）",
  },
  {
    worker: "oceania",
    slug: "sb-honiara-gizo-marovo-lagoon",
    countryIso2: "SB",
    collection: "global_flagship",
    regionLabel: "所罗门群岛免签瓜岛历史·马罗沃双环礁与吉佐潜海",
    routeFocus:
      "核心7日（霍尼亚拉瓜达尔卡纳尔二战纪念地/马塔尼科瀑布与博内吉海岸沉船浮潜-沙岛与萨沃火山岛观海豚及地热煮蛋）+ 延长8日（飞抵西部省蒙达与世界最大咸水双环礁马罗沃泻湖木雕村-吉佐岛肯尼迪岛与澄澈珊瑚潜点）",
  },
  {
    worker: "oceania",
    slug: "ki-tarawa-abemama-kiritimati",
    countryIso2: "KI",
    collection: "global_flagship",
    regionLabel: "基里巴斯免签赤道环礁·塔拉瓦与地球最早日出圣诞岛",
    routeFocus:
      "核心7日（南塔拉瓦贝蒂奥二战岸防遗迹与跨礁长堤-乘独木舟北渡北塔拉瓦探访原始茅草渔村、传统Maneaba议事堂与退潮白沙洲）+ 延长8日（短飞阿贝马马环礁静谧白滩与浮潜-或延伸衔接跨国际日期变更线的圣诞岛看百万海鸟与迎接地球第一缕晨光）",
  },
  {
    worker: "oceania",
    slug: "nr-yaren-anibare-buada-ring",
    countryIso2: "NR",
    collection: "global_flagship",
    regionLabel: "瑙鲁世界最小岛国·环岛19公里与磷矿尖峰奇岩",
    routeFocus:
      "核心7日（骑行/步行环岛19公里串联亚伦国会与阿尼巴雷珊瑚礁尖峰海湾-司令脊探二战遗迹与外星般的磷矿尖石林-布阿达内陆泻湖椰林）+ 延长8日（莫夸地下溶洞水井-深海海钓与阿尼巴雷日出-磷酸盐悬臂老码头、岛国集市人文慢游及衔接南太回程）",
  },
  {
    worker: "oceania",
    slug: "tv-funafuti-conservation-atoll",
    countryIso2: "TV",
    collection: "global_flagship",
    regionLabel: "图瓦卢环礁明珠·跑道夜市与富纳富提海洋保护区",
    routeFocus:
      "核心7日（经斐济苏瓦飞抵富纳富提-日落漫步与打球纳凉的机场跑道奇景-乘船深入富纳富提海洋保护区6座无人珊瑚小岛浮潜看海龟与巨蚌）+ 延长8日（图瓦卢集邮局/妇女编织工坊与传统Maneapa歌舞夜-南端二战美军基地遗迹与北端退潮珊瑚沙洲气候人文慢游）",
  },

  // ===================== africa-north-east (19) =====================
  {
    worker: "africa-north-east",
    slug: "tn-tunis-sidibousaid-sahara-djerba",
    countryIso2: "TN",
    collection: "budget_paradise",
    regionLabel: "突尼斯免签蓝白小镇·迦太基遗迹与撒哈拉星战沙海",
    routeFocus:
      "核心7日（突尼斯老城麦地那/巴尔多马赛克馆/迦太基遗址-西迪布赛义德地中海蓝白小镇-凯鲁万大清真寺与世界遗产埃尔杰姆古罗马斗兽场）+ 延长8日（马特马塔地下穴居屋-杜兹撒哈拉驼队与托泽尔盐湖海市蜃楼/星球大战片场-杰尔巴岛街头壁画与海滨）",
  },
  {
    worker: "africa-north-east",
    slug: "dz-algiers-constantine-timgad-tassili",
    countryIso2: "DZ",
    collection: "budget_paradise",
    regionLabel: "阿尔及利亚白色之城·天空悬桥君士坦丁与撒哈拉岩画",
    routeFocus:
      "核心7日（阿尔及尔卡斯巴世界遗产白城与蒂帕萨临海罗马古城-君士坦丁百米峡谷七座悬索桥-蒂姆加德与杰米拉北非最完整古罗马城市）+ 延长8日（姆扎卜河谷五座世界遗产沙漠古城-飞抵贾奈特深入塔西利恩阿耶红石林史前岩画与撒哈拉星海露营）",
  },
  {
    worker: "africa-north-east",
    slug: "ly-tripoli-leptis-ghadames-reference",
    countryIso2: "LY",
    collection: "global_flagship",
    regionLabel: "利比亚地中海罗马巨城与撒哈拉珍珠绿洲文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部高安全风险与许可核查预警；地理人文志梳理的黎波里红堡老城-世界遗产大莱普提斯震撼海滨古罗马遗迹-塞卜拉泰临海剧场）+ 延长8日（沙漠珍珠古达米斯世界遗产白泥迷宫古城-昔兰尼古希腊遗址与阿卡库斯撒哈拉岩画档案，附突尼斯安全替代线）",
  },
  {
    worker: "africa-north-east",
    slug: "sd-khartoum-meroe-nubia-reference",
    countryIso2: "SD",
    collection: "budget_paradise",
    regionLabel: "苏丹黑法老麦罗埃金字塔与努比亚尼罗河文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部战乱极高安全预警与暂勿前往提醒；地理人文志梳理喀土穆青白尼罗河交汇-世界遗产麦罗埃百座沙漠金字塔与穆萨瓦拉特狮神庙）+ 延长8日（卡里马圣山神庙-栋古拉努比亚古镇与红海苏丹港珊瑚礁档案，附埃及阿斯旺安全替代方案）",
  },
  {
    worker: "africa-north-east",
    slug: "ss-juba-mundari-boma-reference",
    countryIso2: "SS",
    collection: "global_flagship",
    regionLabel: "南苏丹白尼罗河牧牛部落与博马旷野文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部极高安全风险预警与摄影许可说明；人文地理志梳理朱巴白尼罗河风貌-蒙达里安科莱巨角牛牧民营地文化-托里特山地村落）+ 延长8日（博马-巴丁吉洛全球第二大哺乳动物大迁徙生态廊道与苏德大沼泽湿地档案，附乌干达/肯尼亚安全替代线）",
  },
  {
    worker: "africa-north-east",
    slug: "et-lalibela-simien-danakil-omo",
    countryIso2: "ET",
    collection: "budget_paradise",
    regionLabel: "埃塞俄比亚岩石教堂·硫磺火山与东非大裂谷人文",
    routeFocus:
      "核心7日（亚的斯亚贝巴露西化石馆与咖啡起源仪式-巴赫达尔塔纳湖岛修道院与青尼罗河瀑布-贡德尔城堡与塞米恩高原断崖观狮尾狒）+ 延长8日（世界遗产拉利贝拉11座整石凿刻地下教堂-达纳吉尔洼地彩色硫磺盐田与熔岩火山-阿克苏姆石碑或奥莫山谷人文探访）",
  },
  {
    worker: "africa-north-east",
    slug: "er-asmara-massawa-dahlak",
    countryIso2: "ER",
    collection: "budget_paradise",
    regionLabel: "厄立特里亚阿斯马拉现代主义建筑之城与红海古港",
    routeFocus:
      "核心7日（阿斯马拉世界遗产意式未来主义电影院与老咖啡馆/复古蒸汽窄轨铁路体验-克伦山城骆驼大集与历史遗迹）+ 延长8日（盘山俯降2400米抵红海马萨瓦珊瑚石奥斯曼古城-绿岛与达赫拉克群岛未开发珊瑚海浮潜-科海托高原古商道遗迹）",
  },
  {
    worker: "africa-north-east",
    slug: "dj-djibouti-lac-assal-whaleshark",
    countryIso2: "DJ",
    collection: "global_flagship",
    regionLabel: "吉布提阿萨勒非洲最低盐湖·阿贝烟囱荒原与鲸鲨海湾",
    routeFocus:
      "核心7日（吉布提市老城市场-塔朱拉湾出海与野生鲸鲨共游-非洲陆地最低点阿萨勒蒂芙尼蓝火山盐湖与东非大裂谷断崖）+ 延长8日（阿贝湖外星石灰岩蒸汽烟囱日出与火烈鸟群-穆沙岛珊瑚浮潜-戈达山黛原始森林与白色海镇塔朱拉）",
  },
  {
    worker: "africa-north-east",
    slug: "so-hargeisa-laasgeel-mogadishu-reference",
    countryIso2: "SO",
    collection: "global_flagship",
    regionLabel: "索马里拉斯盖尔史前岩画与非洲之角海岸文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部极高安全风险与分区域管控预警；人文地理志聚焦相对独立管控的哈尔格萨骆驼市集-拉斯盖尔五千年彩绘洞窟史前岩画-柏培拉红海古港沉船）+ 延长8日（谢赫山隘古道与摩加迪沙丽都海滩及印度洋古商道建筑档案，附吉布提/阿曼安全替代线）",
  },
  {
    worker: "africa-north-east",
    slug: "ke-masaimara-amboseli-naivasha-lamu",
    countryIso2: "KE",
    collection: "global_flagship",
    regionLabel: "肯尼亚马赛马拉大迁徙·乞力马扎罗象群与拉穆古城",
    routeFocus:
      "核心7日（内罗毕国家公园与长颈鹿庄园-安博塞利远眺乞力马扎罗雪顶拍象群-纳瓦沙湖乘舟观河马与地狱之门骑行-纳库鲁湖寻白犀牛）+ 延长8日（马赛马拉草原拼车深度追踪非洲五霸与天河之渡-乘中建蒙内铁路抵蒙巴萨-世界遗产无车斯瓦希里古城拉穆岛）",
  },
  {
    worker: "africa-north-east",
    slug: "tz-serengeti-ngorongoro-zanzibar",
    countryIso2: "TZ",
    collection: "global_flagship",
    regionLabel: "坦桑尼亚塞伦盖蒂大草原·恩戈罗火山口与桑给巴尔香料海",
    routeFocus:
      "核心7日（阿鲁沙集结-塔兰吉雷百年猴面包树象群-恩戈罗恩戈罗火山口伊甸园-塞伦盖蒂草原拼团营地追踪狮群猎豹与大迁徙）+ 延长8日（莫希远望乞力马扎罗与马泰鲁尼咖啡瀑布-飞抵桑给巴尔世界遗产石头城/巨龟岛/帕杰果冻海风筝冲浪与香料园）",
  },
  {
    worker: "africa-north-east",
    slug: "ug-bwindi-gorilla-murchison-jinja",
    countryIso2: "UG",
    collection: "global_flagship",
    regionLabel: "乌干达非洲明珠·山地大猩猩追踪与尼罗河源头",
    routeFocus:
      "核心7日（恩德培/坎帕拉-齐瓦保护区步行观白犀牛-默奇森大瀑布国家公园尼罗河游船与原野追踪-基巴莱热带雨林寻黑猩猩）+ 延长8日（伊丽莎白女王公园卡津加水道与伊沙沙爬树狮-布温迪雨林追踪极危山地大猩猩-布尼奥尼百岛湖与金贾白尼罗河源头）",
  },
  {
    worker: "africa-north-east",
    slug: "rw-kigali-volcanoes-nyungwe-kivu",
    countryIso2: "RW",
    collection: "global_flagship",
    regionLabel: "卢旺达千丘之国·火山国家公园与基伍翡翠湖",
    routeFocus:
      "核心7日（非洲最洁净首都基加利与和平纪念馆-火山国家公园追踪金丝猴/山地大猩猩与布雷拉双子火山湖-吉塞尼基伍湖岸温泉）+ 延长8日（乘船纵览基伍湖卡龙吉千岛翠影-纽格威古老山地雨林高空树冠吊桥与黑猩猩追踪-阿卡盖拉草原湖泊寻非洲五霸）",
  },
  {
    worker: "africa-north-east",
    slug: "bi-bujumbura-tanganyika-gishora",
    countryIso2: "BI",
    collection: "budget_paradise",
    regionLabel: "布隆迪坦噶尼喀最深湖岸·皇家圣鼓与卡雷拉瀑布",
    routeFocus:
      "核心7日（布琼布拉坦噶尼喀湖白沙滩日落/鲁西济三角洲观河马/利文斯通史坦利巨石-尼罗河最南源头纪念碑）+ 延长8日（基特加国家博物馆与吉绍拉人类非遗皇家圣鼓表演-卡雷拉四级翠谷瀑布-基比拉云雾茶山森林与地道湖鱼炭烤体验）",
  },
  {
    worker: "africa-north-east",
    slug: "mg-baobab-tsingy-isalo-nosybe",
    countryIso2: "MG",
    collection: "budget_paradise",
    regionLabel: "马达加斯加猴面包树大道·针状石林与狐猴秘境",
    routeFocus:
      "核心7日（塔那那利佛女王宫-昂达西贝雨林听大狐猴合唱-安齐拉贝与穆龙达瓦千年猴面包树大道日落银河-奇灵地干林寻窝灵猫）+ 延长8日（贝马拉哈世界遗产大针状石林吊桥或南部伊萨卢峡谷国家公园-北飞诺西贝岛跳伊朗贾拖尾白沙滩与环尾狐猴岛）",
  },
  {
    worker: "africa-north-east",
    slug: "mu-portlouis-lemorne-chamarel-rodrigues",
    countryIso2: "MU",
    collection: "global_flagship",
    regionLabel: "毛里求斯免签海底瀑布·七色土与罗德里格斯静岛",
    routeFocus:
      "核心7日（路易港中央市场与庞普勒穆斯大王莲植物园-鹿岛双色泻湖-攀世界遗产莫纳山俯瞰“海底瀑布”视觉奇观与夏玛尔七色土瀑布）+ 延长8日（黑河谷雨林与圣水湖-塔马兰清晨出海追海豚-南部自然桥与蓝湾浮潜-短飞小众罗德里格斯珊瑚岛）",
  },
  {
    worker: "africa-north-east",
    slug: "sc-mahe-praslin-ladigue",
    countryIso2: "SC",
    collection: "global_flagship",
    regionLabel: "塞舌尔免签印度洋伊甸园·海椰子谷与拉迪格花岗岩沙滩",
    routeFocus:
      "核心7日（马埃岛维多利亚小本钟/博瓦隆日落海滩/莫恩山茶园步道-快渡登普拉兰岛世界遗产五月谷双瓣海椰子林与拉齐奥顶级白滩）+ 延长8日（库里厄斯岛与百岁野生陆龟漫步及圣皮埃尔浮潜-骑单车慢游拉迪格岛德阿让银泉花岗岩巨石海滩与大湾三连秘境湾）",
  },
  {
    worker: "africa-north-east",
    slug: "re-piton-fournaise-cirques-lagon",
    countryIso2: "RE",
    collection: "global_flagship",
    regionLabel: "留尼汪免签法属火山冰斗·徒步天堂与印度洋珊瑚岸",
    routeFocus:
      "核心7日（圣但尼克里奥尔老宅-萨拉济冰斗新娘面纱瀑布与地狱堡彩村-西拉奥斯400弯盘山公路与冰斗峰-徒步探无公路秘境马法特冰斗）+ 延长8日（富尔奈斯活火山火星红沙原与火山口登顶-圣吉尔泻湖透明独木舟浮潜与南岸朗姆香草庄园熔岩海崖）",
  },
  {
    worker: "africa-north-east",
    slug: "km-moroni-karthala-moheli",
    countryIso2: "KM",
    collection: "global_flagship",
    regionLabel: "科摩罗印度洋香水群岛·卡塔拉巨火山与莫埃利海龟滩",
    routeFocus:
      "核心7日（大科摩罗岛莫罗尼阿拉伯风老麦地那与星期五清真寺-攀登卡塔拉巨大活火山口-拉库萨尔火山盐湖/巨龙背熔岩崖与伊桑德拉白滩）+ 延长8日（短飞莫埃利岛海洋国家公园在伊萨米亚夜观绿海龟产卵、探巨型果蝠与无人岛浮潜-昂儒昂依兰香水工坊）",
  },

  // ===================== africa-west (16) =====================
  {
    worker: "africa-west",
    slug: "sn-dakar-goree-saintlouis-saloum",
    countryIso2: "SN",
    collection: "global_flagship",
    regionLabel: "塞内加尔玫瑰湖·戈雷世界遗产岛与圣路易爵士古城",
    routeFocus:
      "核心7日（达喀尔非洲复兴巨像/世界遗产戈雷岛彩屋记忆-雷特巴粉红玫瑰湖-隆普尔沙漠星空帐篷-圣路易法式河岛老城与朱杰百万候鸟湿地）+ 延长8日（西纳-萨卢姆三角洲贝壳岛与红树林划舟-班迪亚野生动物保护区-南部卡萨芒斯椰林河网与海滩慢游）",
  },
  {
    worker: "africa-west",
    slug: "gm-banjul-kunta-kinteh-abuko",
    countryIso2: "GM",
    collection: "budget_paradise",
    regionLabel: "冈比亚微笑海岸·河岛世遗与西非观鸟天堂",
    routeFocus:
      "核心7日（班珠尔阿尔伯特大集市与拱门22-巴考卡奇卡利神圣鳄鱼池与塞雷昆达海岸-阿布科雨林保护区与坦吉彩船归港渔市）+ 延长8日（乘木舟溯冈比亚河访世界遗产昆塔金特岛与朱富雷村-瓦苏史前巨石阵与巴邦河岛黑猩猩康复中心湿地观鸟）",
  },
  {
    worker: "africa-west",
    slug: "gw-bissau-bijagos-orango",
    countryIso2: "GW",
    collection: "global_flagship",
    regionLabel: "几内亚比绍比热戈斯秘境群岛与海水河马奇观",
    routeFocus:
      "核心7日（比绍旧城葡式老港与堡垒-乘快船驶入世界生物圈比热戈斯群岛布巴克岛-探访鲁巴内与若昂维埃拉海龟产卵无人白沙环礁）+ 延长8日（奥朗戈国家公园寻全球罕见“海中漫步河马”与母系氏族传统村落-博拉马昔日葡属遗城与巴法塔彩屋河镇）",
  },
  {
    worker: "africa-west",
    slug: "gn-conakry-fouta-djallon-iles-loos",
    countryIso2: "GN",
    collection: "budget_paradise",
    regionLabel: "几内亚富塔贾隆高原瀑布群与洛斯群岛",
    routeFocus:
      "核心7日（科纳克里国家博物馆/大清真寺与快船登洛斯群岛鲁姆与卡萨白沙滩-金迪亚新娘面纱瀑布与草原猴面包树）+ 延长8日（深入“西非水塔”富塔贾隆高原拉贝与达拉巴-徒步坎巴达加三叠飞瀑/迪廷峡谷瀑布与富拉尼山间传统圆屋村）",
  },
  {
    worker: "africa-west",
    slug: "sl-freetown-river2-tiwai-bunce",
    countryIso2: "SL",
    collection: "budget_paradise",
    regionLabel: "塞拉利昂自由城白沙滩·铁瓦伊岛侏儒河马与香蕉群岛",
    routeFocus:
      "核心7日（弗里敦国家铁路博物馆与塔库加黑猩猩山谷保护区-乘舟访邦斯岛历史遗迹-二号河与托克翠山环抱的西非顶级白沙滩）+ 延长8日（乘船登香蕉群岛古迹潜海与鲜烤龙虾-内陆铁瓦伊岛野生动物保护区在莫阿河雨林寻稀有侏儒河马与灵长类）",
  },
  {
    worker: "africa-west",
    slug: "lr-monrovia-robertsport-sapo",
    countryIso2: "LR",
    collection: "global_flagship",
    regionLabel: "利比里亚罗伯茨波特海湾冲浪与萨波古老雨林",
    routeFocus:
      "核心7日（蒙罗维亚普罗维登斯历史起点岛/国家博物馆与西非海风-马歇尔红树林泛舟远观黑猩猩岛-皮索湖畔静谧生态营地）+ 延长8日（罗伯茨波特世界级左跑长浪冲浪海湾与山丘老灯塔-内陆宁巴山云雾徒步或萨波国家公园低地热带雨林生态探访）",
  },
  {
    worker: "africa-west",
    slug: "ci-abidjan-grandbassam-yamoussoukro-man",
    countryIso2: "CI",
    collection: "global_flagship",
    regionLabel: "科特迪瓦大巴萨姆海滨世遗·和平圣母大教堂与曼山瀑布",
    routeFocus:
      "核心7日（阿比让高原区“西非曼哈顿”与班科城中雨林-世界遗产大巴萨姆法式海滨老城-阿西尼泻湖沙滩-亚穆苏克罗全球最大教堂和平圣母大教堂）+ 延长8日（西部山城曼镇登丹特峰/古藤桥与瀑布-科霍戈塞努福布画工艺村与科莫埃生态边缘探访）",
  },
  {
    worker: "africa-west",
    slug: "gh-accra-capecoast-kakum-mole",
    countryIso2: "GH",
    collection: "global_flagship",
    regionLabel: "加纳黄金海岸古堡·卡库姆雨林吊桥与莫莱草原步观象",
    routeFocus:
      "核心7日（阿克拉黑星独立广场/詹姆斯敦灯塔与艺术棺材工坊-海岸角与埃尔米纳世界遗产海滨城堡-卡库姆国家公园40米高空树冠吊桥）+ 延长8日（库马西阿散蒂王宫与肯特彩布织村-北上拉拉班加六百年泥清真寺-莫莱国家公园步行近观野生象群）",
  },
  {
    worker: "africa-west",
    slug: "tg-lome-kpalime-koutammakou",
    countryIso2: "TG",
    collection: "budget_paradise",
    regionLabel: "多哥洛美风物·克帕利梅雨林蝴蝶谷与塔基恩塔泥堡世遗",
    routeFocus:
      "核心7日（洛美大市场/独立纪念碑与多哥湖独木舟抵托戈维尔传统灵性古镇-阿内霍双水交汇海岸-克帕利梅群山徒步沃梅瀑布与蝴蝶谷）+ 延长8日（阿塔克帕梅与卡拉山城-探访世界遗产库塔马库巴塔马里巴人童话般的双层圆锥土堡村落与阿莱乔岩隙）",
  },
  {
    worker: "africa-west",
    slug: "bj-cotonou-ouidah-ganvie-abomey",
    countryIso2: "BJ",
    collection: "budget_paradise",
    regionLabel: "贝宁免签水上威尼斯甘维埃·维达海岸与阿波美古王宫",
    routeFocus:
      "核心7日（科托努丹托克帕大市集与波多诺伏博物馆-乘木舟畅游400年历史“非洲威尼斯”甘维埃水上村庄-维达不归门海滩/巨蟒神庙与伏都文化圣地）+ 延长8日（阿波美世界遗产达荷美古王宫浮雕墙-格朗波波海滨红树林-北上阿塔科拉山探塔塔索姆巴传统泥楼）",
  },
  {
    worker: "africa-west",
    slug: "ng-lagos-abeokuta-abuja-calabar",
    countryIso2: "NG",
    collection: "global_flagship",
    regionLabel: "尼日利亚拉各斯艺术浪潮·奥卢莫巨岩与阿布贾祖玛石",
    routeFocus:
      "核心7日（拉各斯莱基非洲最长树冠吊桥/耐克艺术画廊/巴达格里历史港与塔克瓦海湾-阿贝奥库塔奥卢莫圣岩与奥孙-奥索博世界遗产圣林）+ 延长8日（飞抵阿布贾远观祖玛巨石/阿索岩与古拉拉瀑布-卡拉巴尔克罗斯河雨林灵长类保护区与苏库尔文化景观档案）",
  },
  {
    worker: "africa-west",
    slug: "ne-niamey-agadez-air-reference",
    countryIso2: "NE",
    collection: "global_flagship",
    regionLabel: "尼日尔阿加德兹撒哈拉泥塔与尼日尔河文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部极高安全风险预警；地理人文志梳理尼亚美国家博物馆/尼日尔河独木舟日落-库雷保护区最后一批西非野生长颈鹿）+ 延长8日（W国家公园湿地边界-世界遗产撒哈拉商道明珠阿加德兹大泥砖宣礼塔与艾尔山特内雷荒漠档案，附贝宁/塞内加尔安全替代线）",
  },
  {
    worker: "africa-west",
    slug: "bf-ouagadougou-tiebele-sindou-reference",
    countryIso2: "BF",
    collection: "budget_paradise",
    regionLabel: "布基纳法索彩绘泥屋与辛杜石峰文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部高安全风险预警；人文地理志梳理瓦加杜古非洲电影节之都与拉翁戈露天花岗岩雕塑谷-世界遗产蒂耶贝莱卡塞纳彩绘皇家泥屋群）+ 延长8日（博博迪乌拉索百年泥清真寺-班福拉卡菲格拉瀑布-辛杜尖峰石林与腾格雷拉河马湖档案，附加纳安全替代线）",
  },
  {
    worker: "africa-west",
    slug: "ml-bamako-djenne-dogon-timbuktu-reference",
    countryIso2: "ML",
    collection: "global_flagship",
    regionLabel: "马里杰内大泥清真寺·多贡悬崖与廷巴克图文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部极高安全风险预警；地理人文志梳理巴马科尼日尔河岸与西非科拉琴音乐-世界遗产杰内全球最大泥砖大清真寺与周一集市）+ 延长8日（邦贾加拉多贡悬崖神圣村落-莫普提内陆三角洲-传奇撒哈拉古书城廷巴克图人文档案，附塞内加尔安全替代线）",
  },
  {
    worker: "africa-west",
    slug: "mr-nouakchott-chinguetti-bancdarguin",
    countryIso2: "MR",
    collection: "budget_paradise",
    regionLabel: "毛里塔尼亚沙漠古书城欣盖提·撒哈拉之眼与大西洋候鸟滩",
    routeFocus:
      "核心7日（努瓦克肖特数百彩船归港鱼市-世界遗产阿尔金浅滩国家公园百万候鸟与伊姆拉根古法帆船渔村-努瓦迪布白角半岛）+ 延长8日（阿塔尔阿德拉尔红沙高原与世界遗产欣盖提千年沙漠手稿古书城-瓦丹遗城与太空可见奇观“撒哈拉之眼”理查特结构-铁矿列车合规观察指南）",
  },
  {
    worker: "africa-west",
    slug: "cv-sal-santiago-santoantao-fogo",
    countryIso2: "CV",
    collection: "global_flagship",
    regionLabel: "佛得角免签大西洋音乐群岛·圣安唐绿崖徒步与福古活火山",
    routeFocus:
      "核心7日（萨尔岛圣玛丽亚金沙滩/蓝眼洞与火山盐池漂浮-圣地亚哥岛普拉亚与世界遗产旧城大里贝拉-圣维森特敏德卢莫尔纳爵士之夜）+ 延长8日（渡轮登“大西洋徒步天堂”圣安唐岛保罗绿谷与绝壁海道-短飞福古岛住活火山口村落登峰品火山红酒）",
  },

  // ===================== africa-central-south (18) =====================
  {
    worker: "africa-central-south",
    slug: "za-capetown-gardenroute-kruger",
    countryIso2: "ZA",
    collection: "global_flagship",
    regionLabel: "南非开普敦好望角·花园大道与克鲁格五大兽全景",
    routeFocus:
      "核心7日（开普敦桌山缆车/波卡普彩屋/企鹅滩/好望角双洋悬崖-斯泰伦博斯与弗朗斯胡克酒庄电车-赫尔马努斯海岸观鲸）+ 延长8日（花园大道克尼斯纳泻湖生蚝/齐齐卡马海崖吊桥-飞赴约堡转布莱德河大峡谷全景线-克鲁格国家公园三日追寻非洲五霸）",
  },
  {
    worker: "africa-central-south",
    slug: "na-sossusvlei-swakopmund-etosha",
    countryIso2: "NA",
    collection: "global_flagship",
    regionLabel: "纳米比亚死亡谷红沙丘·倒沙入海与埃托沙盐沼兽群",
    routeFocus:
      "核心7日（温得和克德式风情启程-苏丝斯黎红沙漠45号沙丘日出与死亡谷千年枯树奇观-斯瓦科普蒙德鲸湾巡航海豹火烈鸟与三明治湾倒沙入海）+ 延长8日（十字角十万海豹群与斯皮茨科普花岗岩拱门银河-达马拉兰岩画与辛巴红泥部落-埃托沙国家公园水塘夜观黑犀牛狮群）",
  },
  {
    worker: "africa-central-south",
    slug: "bw-okavango-chobe-makgadikgadi",
    countryIso2: "BW",
    collection: "global_flagship",
    regionLabel: "博茨瓦纳奥卡万戈内陆三角洲·乔贝象群天堂与盐沼星空",
    routeFocus:
      "核心7日（马翁乘传统独木舟Mokoro深入世界遗产奥卡万戈内陆三角洲湿地徒步观兽-莫雷米保护区四驱露营-观光小飞机航拍沙漠绿洲水网）+ 延长8日（马卡迪卡迪广袤盐沼追寻猫鼬家族与千年猴面包树露营-卡萨内乔贝国家公园水岸数千头大象日落游船）",
  },
  {
    worker: "africa-central-south",
    slug: "zw-victoriafalls-hwange-greatzimbabwe",
    countryIso2: "ZW",
    collection: "global_flagship",
    regionLabel: "津巴布韦维多利亚大瀑布·万基象群与大津巴布韦石头城",
    routeFocus:
      "核心7日（维多利亚瀑布津巴布韦侧16观景台全览与赞比西河日落巡航-万基国家公园水塘追踪大象与野犬-马托博山平衡巨岩步行寻白犀牛）+ 延长8日（马斯温戈世界遗产大津巴布韦千年干砌石城-东部高地尼扬加山脉与马纳波尔斯赞比西河谷步行猎游）",
  },
  {
    worker: "africa-central-south",
    slug: "zm-livingstone-southluangwa-kafue",
    countryIso2: "ZM",
    collection: "global_flagship",
    regionLabel: "赞比亚免签雷鸣之雾魔鬼池·南卢安瓜步行猎游与卡富埃",
    routeFocus:
      "核心7日（利文斯通维多利亚瀑布赞比亚侧/旱季利文斯通岛魔鬼池体验与赞比西河泛舟-卢萨卡中转下赞比西河谷独木舟观象）+ 延长8日（全球步行猎游发源地南卢安瓜国家公园昼夜追踪花豹与长颈鹿-卡富埃大草原与巴桑加湿地日出）",
  },
  {
    worker: "africa-central-south",
    slug: "mw-lakemalawi-liwonge-mulanje",
    countryIso2: "MW",
    collection: "budget_paradise",
    regionLabel: "马拉维温暖非洲之心·马拉维淡水潜海与姆兰杰云山",
    routeFocus:
      "核心7日（利隆圭-萨利马与世界遗产马拉维湖国家公园麦克拉角浮潜看千种色彩斑斓慈鲷鱼-姆姆博岛独木舟露营）+ 延长8日（利翁代国家公园希雷河游船观大象河马黑犀牛-宗巴高原云雾观景台-姆兰杰花岗岩茶山徒步与利科马岛百年大教堂）",
  },
  {
    worker: "africa-central-south",
    slug: "mz-maputo-tofo-bazaruto-ilhadomoz",
    countryIso2: "MZ",
    collection: "global_flagship",
    regionLabel: "莫桑比克托福鲸鲨海·巴扎鲁托沙丘群岛与莫桑比克世遗岛",
    routeFocus:
      "核心7日（马普托埃菲尔铁屋与百年车站-伊尼扬巴内与托福海滩全年出海寻鲸鲨及魔鬼鱼-维兰库洛传统三角帆船闯入巴扎鲁托群岛沙丘玻璃海）+ 延长8日（戈龙戈萨国家公园生态复苏-北飞楠普拉登世界遗产莫桑比克岛探南半球最老葡式石堡与斯瓦希里海巷）",
  },
  {
    worker: "africa-central-south",
    slug: "ao-luanda-kalandula-miradouro-tundavala",
    countryIso2: "AO",
    collection: "global_flagship",
    regionLabel: "安哥拉免签卡兰杜拉飞瀑·月球峡谷与坦达瓦拉大裂谷",
    routeFocus:
      "核心7日（罗安达圣米格尔古堡/穆苏卢沙洲与城南米拉杜罗月球海岸峡谷-马兰热彭戈安东戈黑石山与非洲最大瀑布之一卡兰杜拉飞瀑）+ 延长8日（飞抵本格拉/卢班戈基督像-塞拉达莱巴盘山发卡天路-坦达瓦拉千米裂谷绝壁与纳米贝大西洋红沙漠）",
  },
  {
    worker: "africa-central-south",
    slug: "ls-maseru-sani-maletsunyane",
    countryIso2: "LS",
    collection: "budget_paradise",
    regionLabel: "莱索托天空王国·马莱楚尼亚内飞瀑与萨尼山口骑马",
    routeFocus:
      "核心7日（马塞卢入境-塔巴博修巴索托圣山与莫里亚文化古镇-塞蒙孔骑巴索托矮马深入高原峡谷观192米马莱楚尼亚内单级飞瀑）+ 延长8日（卡采高山巨坝与博科恩自然保护区-马莱莱亚峡谷草帽村徒步-塞赫拉巴泰贝世界遗产高原岩石公园与非洲最高酒吧萨尼山口）",
  },
  {
    worker: "africa-central-south",
    slug: "sz-mbabane-mlilwane-hlane-sibebe",
    countryIso2: "SZ",
    collection: "budget_paradise",
    regionLabel: "斯威士兰袖珍王国·徒步犀牛草原与西贝贝全球第二大独石",
    routeFocus:
      "核心7日（姆巴巴纳蜡烛工艺与埃祖尔韦尼山谷-米利瓦内保护区无大型猛兽骑行徒步亲近斑马角马-攀全球第二大花岗岩独石西贝贝巨岩）+ 延长8日（马洛洛贾高山雾林索道瀑布-赫拉内皇家国家公园近距守望白犀牛狮群-姆卡亚保护区与马坦加文化村传统歌舞）",
  },
  {
    worker: "africa-central-south",
    slug: "cm-yaounde-kribi-mountcameroon-waza",
    countryIso2: "CM",
    collection: "budget_paradise",
    regionLabel: "喀麦隆微缩非洲·克里比入海瀑布与西非最高火山",
    routeFocus:
      "核心7日（杜阿拉与雅温得梅福灵长类森林救护地-克里比白沙滩与罕见的洛贝瀑布直接坠入大西洋奇观-洛贝河独木舟探俾格米森林村）+ 延长8日（林贝黑沙滩野生动物园-布埃亚攀登海拔4040米喀麦隆活火山-西部巴富萨姆与丰班苏丹王宫及草地酋长国文化）",
  },
  {
    worker: "africa-central-south",
    slug: "ga-libreville-loango-lope-pongara",
    countryIso2: "GA",
    collection: "global_flagship",
    regionLabel: "加蓬最后伊甸园·洛安戈冲浪河马与洛佩原始雨林",
    routeFocus:
      "核心7日（利伯维尔海岸与乘舟抵蓬加拉国家公园红树林白沙滩-跨加蓬铁路深入世界双遗洛佩国家公园追寻千只山魈群与林象）+ 延长8日（飞抵让蒂尔港乘船入“非洲最后伊甸园”洛安戈国家公园-在白沙滩与泻湖邂逅海边冲浪河马、森林象与低地大猩猩）",
  },
  {
    worker: "africa-central-south",
    slug: "cg-brazzaville-odzala-diosso",
    countryIso2: "CG",
    collection: "global_flagship",
    regionLabel: "刚果共和国布拉柴维尔·奥扎拉低地大猩猩与红岩峡谷",
    routeFocus:
      "核心7日（布拉柴维尔圣安妮绿瓦大教堂/刚果河奔腾急流与时尚萨佩尔文化-勒菲尼自然保护区蓝湖岸近观西部低地大猩猩放归保护区）+ 延长8日（飞赴黑角大西洋岸与迪奥索赤红海崖大峡谷及康库阿蒂黑猩猩-或深入北境奥扎拉-科库阿原始雨林盐渍滩看森林象）",
  },
  {
    worker: "africa-central-south",
    slug: "cd-kinshasa-virunga-nyiragongo-reference",
    countryIso2: "CD",
    collection: "global_flagship",
    regionLabel: "刚果（金）刚果河奔流·维龙加熔岩湖与倭黑猩猩文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置东部边境极高安全预警与安保规则；金沙萨洛拉亚全球唯一倭黑猩猩保护区/刚果河利文斯通瀑布与基桑图百年植物园）+ 延长8日（马塔迪河谷与东部世界遗产生态档案：卡胡兹-比埃加低地大猩猩与维龙加尼拉贡戈熔岩湖，附卢旺达/乌干达安全替代线）",
  },
  {
    worker: "africa-central-south",
    slug: "cf-bangui-dzanga-sangha-reference",
    countryIso2: "CF",
    collection: "global_flagship",
    regionLabel: "中非共和国尚加森林象聚落与乌班吉河文化志（高安全风险预警）",
    routeFocus:
      "核心7日（严格前置外交部极高安全风险预警；地理生态志梳理班吉乌班吉河风貌与博阿里瀑布-西南三边世界遗产赞加-桑加原始雨林保护区）+ 延长8日（著名的赞加盐渍旷野高台守望数十头森林象齐聚、追踪西部低地大猩猩与巴阿卡雨林原住民文化档案，附加蓬安全替代线）",
  },
  {
    worker: "africa-central-south",
    slug: "td-ndjamena-zakouma-ennedi",
    countryIso2: "TD",
    collection: "global_flagship",
    regionLabel: "乍得恩内迪沙漠拱门石林·乌尼昂加蓝湖与扎库马象群（含安全提示）",
    routeFocus:
      "核心7日（前置安全局势与许可核查；恩贾梅纳国家博物馆与大象岩-南赴扎库马国家公园见证非洲最震撼的野生大象群与数万织布鸟遮天蔽日奇景）+ 延长8日（四驱探险北入撒哈拉秘境世界遗产恩内迪高原阿尔巴巨型拱门与盖尔塔鳄鱼泉-乌尼昂加18座撒哈拉碧绿湖群）",
  },
  {
    worker: "africa-central-south",
    slug: "gq-malabo-bioko-pico-basile-bata",
    countryIso2: "GQ",
    collection: "global_flagship",
    regionLabel: "赤道几内亚马拉博火山岛·比奥科云雾峰与大陆海滨",
    routeFocus:
      "核心7日（比奥科岛马拉博西班牙红瓦老城与主教堂-巴塞莱峰海拔3011米云雾山道远眺喀麦隆火山-莫卡高地火山湖与乌雷卡海龟瀑布海滩）+ 延长8日（卢巴火山口雨林寻稀世鬼狒-飞赴大陆滨海城巴塔海滨广场与蒙特阿伦国家公园低地雨林生态探索）",
  },
  {
    worker: "africa-central-south",
    slug: "st-saotome-oca-principe-equator",
    countryIso2: "ST",
    collection: "global_flagship",
    regionLabel: "圣多美和普林西比可可岛国·赤道石碑与针峰雨林",
    routeFocus:
      "核心7日（圣多美城圣塞巴斯蒂安古堡与百年可可庄园Roça-奥博国家公园仰望地球奇观“大狗峰”663米玄武岩巨针-乘舟登罗拉斯岛跨南北半球赤道碑）+ 延长8日（短飞世界生物圈普林西比岛-圣安东尼奥袖珍彩屋港-香蕉海滩翡翠半月湾与可可雨林慢旅行）",
  },
];

function buildAndVerify() {
  const worldPath = path.join(REPO_ROOT, "data", "world-countries.json");
  const plansDir = path.join(REPO_ROOT, "data", "plans");
  const outPath = path.join(REPO_ROOT, "scripts", "lib", "target-manifest.json");

  const countries = JSON.parse(fs.readFileSync(worldPath, "utf8"));
  const countryByIso = new Map(countries.map((c) => [c.iso2, c]));

  const existingPlanFiles = fs
    .readdirSync(plansDir)
    .filter((f) => f.endsWith(".json") && f !== "index.json")
    .sort();
  const existingSlugs = new Set(existingPlanFiles.map((f) => path.basename(f, ".json")));
  const existingCountByIso = new Map();
  for (const file of existingPlanFiles) {
    const p = JSON.parse(fs.readFileSync(path.join(plansDir, file), "utf8"));
    const iso = String(p.countryIso2 || "").toUpperCase();
    existingCountByIso.set(iso, (existingCountByIso.get(iso) || 0) + 1);
  }

  const errors = [];
  const manifest = [];
  const seenSlugs = new Set();
  const workerCounts = {};
  const newCountByIso = new Map();

  for (const spec of TARGET_SPECS) {
    const iso = spec.countryIso2;
    if (iso === "KP") {
      errors.push(`Forbidden ISO2 "KP" found in slug "${spec.slug}"`);
      continue;
    }
    const c = countryByIso.get(iso);
    if (!c) {
      errors.push(`Unknown countryIso2 "${iso}" for slug "${spec.slug}"`);
      continue;
    }
    if (!/^[a-z0-9-]+$/.test(spec.slug)) {
      errors.push(`Invalid slug format: "${spec.slug}"`);
    }
    if (seenSlugs.has(spec.slug)) {
      errors.push(`Duplicate slug in target-manifest: "${spec.slug}"`);
    }
    seenSlugs.add(spec.slug);
    if (existingSlugs.has(spec.slug)) {
      errors.push(`Slug overlaps with existing plan in data/plans/: "${spec.slug}"`);
    }
    if (!VALID_COLLECTIONS.has(spec.collection)) {
      errors.push(`Invalid collection "${spec.collection}" for "${spec.slug}"`);
    }

    workerCounts[spec.worker] = (workerCounts[spec.worker] || 0) + 1;
    newCountByIso.set(iso, (newCountByIso.get(iso) || 0) + 1);

    manifest.push({
      worker: spec.worker,
      slug: spec.slug,
      countryIso2: c.iso2,
      countryNameZh: c.nameZh,
      countryNameEn: c.nameEn,
      continent: c.continent,
      collection: spec.collection,
      regionLabel: spec.regionLabel,
      routeFocus: spec.routeFocus,
      capitalZh: c.capitalZh,
      capitalEn: c.capitalEn,
      lat: c.lat,
      lng: c.lng,
      visaForChinaPassport: c.visaForChinaPassport,
      wuhanAccess: c.wuhanAccess,
      bestSeason: c.seasons?.bestSeason || "",
      avgDailyBudgetRmb: c.avgDailyBudgetRmb,
    });
  }

  // Verification 1: total entries === 183, unique slugs === 183
  if (manifest.length !== 183) {
    errors.push(`Expected 183 total manifest entries, got ${manifest.length}`);
  }
  if (seenSlugs.size !== 183) {
    errors.push(`Expected 183 unique slugs, got ${seenSlugs.size}`);
  }

  // Verification 2: existing plans count sanity
  if (existingSlugs.size !== 45) {
    errors.push(`Expected 45 existing plans in data/plans/, found ${existingSlugs.size}`);
  }

  // Verification 3: Covers ALL 169 uncovered ISO2 codes (excluding KP)
  const uncoveredNonKp = countries
    .filter((c) => (!Array.isArray(c.planSlugs) || c.planSlugs.length === 0) && c.iso2 !== "KP")
    .map((c) => c.iso2);
  if (uncoveredNonKp.length !== 169) {
    errors.push(`Expected 169 uncovered non-KP countries in world-countries.json, found ${uncoveredNonKp.length}`);
  }
  for (const iso of uncoveredNonKp) {
    if (!newCountByIso.has(iso)) {
      errors.push(`Uncovered country ISO2 "${iso}" is missing from target-manifest.json`);
    }
  }

  // Verification 4: KP strictly excluded
  if (manifest.some((m) => m.countryIso2 === "KP")) {
    errors.push(`KP must be strictly excluded from target-manifest.json`);
  }

  // Verification 5: All 11 SEA countries exact multi-route totals (existing + new)
  for (const [iso, expectedTotal] of Object.entries(EXPECTED_SEA_TOTALS)) {
    const existingCnt = existingCountByIso.get(iso) || 0;
    const newCnt = newCountByIso.get(iso) || 0;
    const actualTotal = existingCnt + newCnt;
    if (actualTotal !== expectedTotal) {
      errors.push(
        `SEA country ${iso}: expected total ${expectedTotal} (existing ${existingCnt} + new ${newCnt} = ${actualTotal})`
      );
    }
  }

  // Verification 6: Exact worker counts summing to 183
  const expectedWorkers = Object.keys(EXPECTED_WORKER_COUNTS);
  for (const w of expectedWorkers) {
    const got = workerCounts[w] || 0;
    if (got !== EXPECTED_WORKER_COUNTS[w]) {
      errors.push(`Worker "${w}": expected ${EXPECTED_WORKER_COUNTS[w]}, got ${got}`);
    }
  }
  for (const w of Object.keys(workerCounts)) {
    if (!(w in EXPECTED_WORKER_COUNTS)) {
      errors.push(`Unexpected worker "${w}" with ${workerCounts[w]} entries`);
    }
  }

  // Verification 7: Seed fields non-empty
  for (const entry of manifest) {
    for (const k of [
      "worker",
      "slug",
      "countryIso2",
      "countryNameZh",
      "countryNameEn",
      "continent",
      "collection",
      "regionLabel",
      "routeFocus",
      "capitalZh",
      "capitalEn",
      "bestSeason",
    ]) {
      if (typeof entry[k] !== "string" || entry[k].trim().length === 0) {
        errors.push(`Entry ${entry.slug}.${k}: missing or empty string`);
      }
    }
    if (typeof entry.lat !== "number" || typeof entry.lng !== "number") {
      errors.push(`Entry ${entry.slug}: invalid lat/lng`);
    }
    if (!entry.visaForChinaPassport?.type || !entry.visaForChinaPassport?.summary) {
      errors.push(`Entry ${entry.slug}: missing visaForChinaPassport`);
    }
    if (!entry.wuhanAccess?.intro || !entry.wuhanAccess?.flightHours) {
      errors.push(`Entry ${entry.slug}: missing wuhanAccess`);
    }
    if (typeof entry.avgDailyBudgetRmb !== "number" || entry.avgDailyBudgetRmb <= 0) {
      errors.push(`Entry ${entry.slug}: invalid avgDailyBudgetRmb`);
    }
  }

  if (errors.length > 0) {
    console.error(`[FAIL] Manifest verification failed with ${errors.length} error(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");

  const colCounts = { asia_wuhan: 0, budget_paradise: 0, global_flagship: 0 };
  for (const m of manifest) colCounts[m.collection] += 1;

  console.log(`[PASS] Wrote ${outPath}`);
  console.log(`  Total entries: ${manifest.length} (unique slugs: ${seenSlugs.size})`);
  console.log(`  Existing plans checked (zero overlap): ${existingSlugs.size}`);
  console.log(`  Uncovered non-KP countries covered: ${uncoveredNonKp.length}/169 (KP excluded: true)`);
  console.log(`  Collections: asia_wuhan=${colCounts.asia_wuhan}, budget_paradise=${colCounts.budget_paradise}, global_flagship=${colCounts.global_flagship}`);
  console.log(`  Worker counts (${Object.values(workerCounts).reduce((a, b) => a + b, 0)}):`);
  for (const w of expectedWorkers) {
    console.log(`    - ${w}: ${workerCounts[w]}`);
  }
  console.log(`  SEA totals (existing + new):`);
  for (const [iso, expectedTotal] of Object.entries(EXPECTED_SEA_TOTALS)) {
    const ex = existingCountByIso.get(iso) || 0;
    const nw = newCountByIso.get(iso) || 0;
    console.log(`    - ${iso}: ${ex} + ${nw} = ${expectedTotal}`);
  }
}

buildAndVerify();
