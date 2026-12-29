# 寰宇行迹 · Wuhan Global Travel Atlas

> **以中国武汉（天河机场 WUH / 武汉站 / 汉口站）为统一出发点的全球旅行规划三位一体系统**  
> 全球 **206 个国家/地区**交互式图谱 · **205/206 国覆盖 · 228 套精雕 7~15 天小时级深度方案（含东南亚 11 国 26 条多线路）** · **全栈 Web 应用** · **原生 Kotlin/Compose Gemini Android App** · **Antigravity Skill**

[![Release v2.0.0](https://img.shields.io/badge/Release-v2.0.0-0f766e.svg)](https://github.com/JasonCoool-G/wuhan-global-atlas/releases/tag/v2.0.0)
[![Countries](https://img.shields.io/badge/Countries-205%2F206-1d4ed8.svg)](#数据规模一览)
[![Curated Plans](https://img.shields.io/badge/Curated_Plans-228_(35+81+112)-c2410c.svg)](#首批-45-套核心旗舰方案目录v100-精选)
[![Android APK](https://img.shields.io/badge/Android-Kotlin%20%2B%20Compose-3ddc84.svg)](#android-app-安装与源码构建)

---

## 版本管理（Releases）

| 版本 | 状态 | 说明 | 入口 |
| :--- | :--- | :--- | :--- |
| **v2.0.0** | 当前最新（`main`） | 全球 **205 / 206** 国（除朝鲜 `KP`）深度覆盖、**228** 套 7~15 天小时级方案、东南亚 11 国 26 条多线路，附预构建离线 Debug APK（`wuhan-global-atlas-debug.apk`） | [`v2.0.0` Release](https://github.com/JasonCoool-G/wuhan-global-atlas/releases/tag/v2.0.0) |
| **v1.0.0** | 历史首发 | 初始首发版，206 国图谱（36 国挂载深度方案）与首批 45 套核心精选方案 | [`v1.0.0` Release](https://github.com/JasonCoool-G/wuhan-global-atlas/releases/tag/v1.0.0) |

> 原独立仓库 `wuhan-global-atlas-v2` 已合并至本仓库统一维护，可通过 GitHub Releases / Git Tags 随时切换查看历史版本。

---

## 项目简介

**寰宇行迹（Wuhan Global Travel Atlas）** 是一套面向中国武汉出发自由行与自驾玩家的开源全球旅行规划平台，将「国家/地区筛选 → 交通签证摸底 → 住宿比价 → 餐馆点菜 → 小时级导航 → 离线随身应用 → AI 持续扩充」打通为三位一体的完整工作流：

1. **全栈 Web 应用（`apps/web` + `apps/server`）**：React 19 + MapLibre GL + Recharts + Express/TypeScript，提供全球交互式图谱、国家/地区抽屉、模块化行程工作室、实时天气风险引擎、Wikimedia 图片画廊、KML 2.2 导出与 AI 副驾驶/行程生成器。
2. **原生 Android App（`apps/android`）**：Kotlin + Jetpack Compose + Material 3 + OSMDroid，离线内置全部 **206 个国家/地区** 与 **228 套深度方案 JSON**（无需联网或 API Key 即可完整浏览），并内置 **Gemini 三合一 AI 中心（含拍照多模态识图）**。
3. **Antigravity Skill（`skills/wuhan-global-travel-planner/`）**：遵循严格 Schema 校验的旅行规划技能与 `upsert_plan.mjs` 工具脚本，可让 AI 一键生成、校验、入库、建立索引、导出 KML 并同步至 Android 离线资源。

### 数据规模一览

| 维度 | 数量 | 说明 |
| :--- | ---: | :--- |
| 覆盖国家/地区 | **206** | 亚洲 48 · 欧洲 45 · 非洲 55 · 北美 28 · 大洋洲 17 · 南美 12 · 南极洲 1（其中 **205** 国已挂载深度方案，仅排除朝鲜 `KP`） |
| 精雕深度方案 | **228** | 三大合集全覆盖（`asia_wuhan` 35 + `budget_paradise` 81 + `global_flagship` 112），含东南亚 11 国 26 条线路及 **11** 套自驾双模式指南 |
| 模块化行程总天数 | **3,420 天** | 每套方案严格 15 天（Day 1–7 `core` 核心环线 + Day 8–15 `extension` 延伸段） |
| 小时级活动卡片 | **24,064 个** | 每天 ≥ 7 个时段，含精确坐标、费用备注、交通指南与 Google Maps 直达导航 |
| 住宿片区 / 精选酒店 | **1,099 区 / 5,807 家** | 每晚片区优先精选 50–300 RMB 高评分住宿，配四平台 12 个月参考走势 |
| 当地特色餐馆 | **6,590 家** | 均价 ≤ 100 RMB/人，内置 1~4 人分档点菜方案与评价来源 |

---

## 核心特性

- **`intro` + `details` 全层级双层文案**：从方案总览、武汉出发交通、自驾指南、四季建议、住宿片区、每家酒店/餐馆、每天行程到每个小时级时间块和公交指南，统一提供「一句话速览（`intro`）」+「实操避坑详述（`details`）」。
- **7~15 天滑块动态算费**：前 7 天为独立闭环 `core` 核心段，后 8 天为 `extension` 模块化延长段；拖动天数滑块实时重算住宿、餐饮、交通、门票与总预算。
- **高性价比住宿与四平台 12 个月参考走势**：每片区 ≤ 8 家（目标 5~8 家），按评分降序排列，优先 **50–300 RMB/晚**高分青旅/民宿/精品酒店（高物价目的地允许至多 2 家 `isOverBudgetFallback` 超预算备选并附原因说明）；内置 **Trip.com / 携程 / 飞猪 / Agoda** 四平台 12 个月参考价格走势图与直达比价搜索链接。
- **当地美食与 1~4 人智能点菜**：每餐（早/午/晚）≥ 5 家候选且人均 **≤ 100 RMB**，提供 Google Maps 评分、评论摘录、多来源参考，以及 **1 人 / 2 人 / 3 人 / 4 人**切换后动态更新的菜品组合与人均总价。
- **公共交通精确指南（`transitGuide`）**：每个 `transit` 时段均含交通方式、线路名称、购票方法、时刻表规律、当地票价与折合 RMB，以及精确到出口/站台/巴士湾的上车点指引（`boardingSpotFinder`）。
- **国内 6 大 + 海外 5 大自驾双模式对比**：6 条中国自驾环线（川藏 G318、北疆大环线、青甘大环线+甘南、南疆人文线、云南滇西北、贵州黔东南+桂林）及冰岛/新西兰/加拿大/澳大利亚/美西 5 条海外自驾线均内置 `selfDriveGuide`，对比「武汉飞/高铁至枢纽城当地租车」与「武汉直接自驾出发」的里程、天数、过路费、油费与推荐结论。
- **多渠道电话卡/eSIM 比价（`simOptions`）**：对比国内运营商漫游、eSIM App、淘宝/支付宝预购、机场实体卡、便利店卡等 ≥ 4 种渠道，标注办理难度（1–5 级）、实名要求、流量有效期、参考价与购买链接。
- **Open-Meteo 实时天气与风险应对**：调用 Open-Meteo 获取实时预报或同期气候均值，结合海拔、自驾标记输出低/中/高风险等级与每日应对建议，离线时自动优雅降级。
- **Wikimedia 实时图片与参考链接**：免费拉取 Wikimedia Commons / Wikipedia 实拍图与版权署名（服务端 `data/.media-cache/` 缓存 7 天），可按需填入 Google Places API Key 升级高清图与实时评分。
- **Google Maps 逐段导航与 KML 2.2 导出**：每个时间块均附地点与路径直达链接；服务端 `/api/export/kml/:slug?days=7..15` 与 Skill 脚本均可导出按天分 `<Folder>` 的 KML 文件，直接导入 Google My Maps / 奥维互动地图等应用。
- **Gemini 三合一 AI 能力（含 Android 拍照多模态识图）**：
  - Web 端：旅行副驾驶问答（含一键生成大字高对比度双语沟通卡）+ 任意国家 7~15 天完整 JSON 行程生成器（自动 Schema 校验）。
  - Android 端：**按需生成** + **旅行副驾驶** + **拍照识图**（支持「识别菜单并按 1~4 人点菜」「识别站牌或车票」「自由翻译」三种视觉模式）。

---

## 仓库结构

```text
wuhan-global-atlas/
├── apps/
│   ├── web/            # React 19 + Vite + MapLibre GL + Recharts 前端
│   ├── server/         # Express + TypeScript API 与静态前端托管服务
│   └── android/        # 原生 Kotlin + Jetpack Compose + OSMDroid + Gemini App
├── data/
│   ├── world-countries.json   # 全球 206 个国家/地区图谱与方案关联索引
│   ├── world-parts/           # 东西半球原始分区数据
│   └── plans/                 # 228 套精雕 15 天方案 JSON 与 index.json
├── packages/
│   └── schema/         # TypeScript 类型、校验器、索引构建、KML 与天气风险引擎 + 单测
├── scripts/
│   ├── sync-android-assets.mjs  # 同步图谱与 228 套方案至 Android assets/data/
│   ├── generators/              # 自动化方案生成工具链（含东南亚多线路扩充脚本）
│   └── audit/                   # 全量方案独立审核脚本
├── skills/
│   └── wuhan-global-travel-planner/  # Antigravity Skill 与 upsert_plan.mjs 脚本
└── package.json        # npm workspaces 根配置
```

---

## 首批 45 套核心旗舰方案目录（v1.0.0 精选）

> 参考价为**单人武汉往返起步估算**（`estimated7DayTotalRmb` / `estimated15DayTotalRmb`，均基于方案内 50–300 RMB 住宿带与 ≤ 100 RMB/餐预算计算），随出发季节与实时机票波动。
>
> **v2.0.0 说明**：自 `v2.0.0` 起已扩展至 **228 套**方案（含东南亚 11 国 26 条多线路，覆盖 **205 / 206** 国），完整列表见 `data/plans/index.json` 及 [`v2.0.0` Release Notes](https://github.com/JasonCoool-G/wuhan-global-atlas/releases/tag/v2.0.0)。

### 合集一：亚洲与武汉高频精选（`asia_wuhan`，15 套）

| # | Slug | 方案标题 | 国家/地区 | 评分 | 类型 | 交通/自驾 | 7天参考价 | 15天参考价 |
| :-: | :--- | :--- | :--- | :-: | :---: | :---: | ---: | ---: |
| 1 | `cn-sichuan-tibet-g318` | 川西稻城亚丁+G318川藏南线入藏15日自驾 | 中国 · 川藏南线 · G318高原公路 | 9.8 | 风景与人文兼备 | 🚗 自驾推荐 | ¥4,642 | ¥8,056 |
| 2 | `cn-north-xinjiang` | 北疆喀纳斯+禾木+赛里木湖+那拉提+独库公路15日大环线 | 中国 · 北疆大环线 · 喀纳斯+伊犁+独库+吐鲁番 | 9.7 | 风景与体验兼备 | 🚗 自驾推荐 | ¥5,104 | ¥8,174 |
| 3 | `cn-qinggan-gannan` | 中国自驾⑤：青甘大环线+甘南仙境 | 中国 · 青海·甘肃 | 9.7 | 风景与人文兼备 | 🚗 自驾推荐 | ¥5,378 | ¥10,213 |
| 4 | `cn-south-xinjiang` | 南疆喀什帕米尔+盘龙古道+和田沙漠公路+库车温宿15日人文自驾 | 中国 · 南疆人文线 · 帕米尔高原+古龟兹大峡谷 | 9.6 | 风景与人文兼备 | 🚗 自驾推荐 | ¥4,640 | ¥7,473 |
| 5 | `cn-yunnan-loop` | 中国自驾④：云南大理-丽江-香格里拉-雨崩环线 | 中国 · 云南·滇西北 | 9.6 | 风景与人文兼备 | 🚗 自驾推荐 | ¥4,383 | ¥7,924 |
| 6 | `jp-hokkaido-tohoku` | 日本③：北海道粉雪海港与东北浪漫秘境（札幌·小樽·旭川美瑛富良野·登别洞爷湖·函馆·青森·仙台松岛银山温泉） | 日本 · 北海道 + 东北 | 9.6 | 风景与人文兼备 | 🚆 公共交通 | ¥7,176 | ¥12,528 |
| 7 | `cn-guizhou-guilin` | 中国自驾⑥：贵州黔东南+桂林喀斯特 | 中国 · 贵州·广西 | 9.5 | 风景与人文兼备 | 🚗 自驾推荐 | ¥4,207 | ¥7,726 |
| 8 | `jp-kanto-chubu` | 日本②：关东都市与中部北陆山岳（东京·镰仓江之岛·富士山箱根·松本·高山·白川乡·金泽·轻井泽日光） | 日本 · 关东 + 中部北陆 | 9.5 | 风景与人文兼备 | 🚆 公共交通 | ¥6,560 | ¥11,714 |
| 9 | `id-bali-java` | 印尼巴厘岛+爪哇火山15日：日惹古迹→布罗莫与宜珍蓝火→乌布/佩妮达/水明漾/罗威纳 | 印度尼西亚 · 爪哇双火山与巴厘岛全境 | 9.4 | 风景与人文兼备 | 🚆 公共交通 | ¥6,227 | ¥9,766 |
| 10 | `jp-kansai-sanyo` | 日本①：关西与山阳铁道美学（大阪·京都·奈良·宇治·神户·姬路·冈山仓敷·尾道·广岛宫岛） | 日本 · 关西 + 山阳 | 9.4 | 风景与人文兼备 | 🚆 公共交通 | ¥5,750 | ¥9,985 |
| 11 | `sg-johor-crossborder` | 新加坡+柔佛跨国15日：狮城滨海湾/乌敏岛→新柔长堤新山乐高/迪沙鲁/龟咯渔村 | 新加坡 · 新加坡都会奇观与马来西亚柔佛跨国联游 | 9.3 | 人文与体验兼备 | 🚆 公共交通 | ¥6,186 | ¥9,623 |
| 12 | `my-west-sabah` | 马来西亚西马+沙巴15日：吉隆坡→马六甲→怡保→槟城→兰卡威→亚庇神山与仙本那 | 马来西亚 · 西马文化遗产与东马沙巴山海 | 9.2 | 风景与人文兼备 | 🚆 公共交通 | ¥3,719 | ¥7,602 |
| 13 | `th-bangkok-north` | 泰国①：曼谷与泰北人文佛国环线 | 泰国 · 曼谷 · 大城 · 清迈 · 拜县 · 清莱 · 素可泰 | 9.2 | 人文与体验兼备 | 🚆 公共交通 | ¥4,186 | ¥6,593 |
| 14 | `th-south-islands` | 泰国②：泰南双海跳岛与果冻玻璃海环线 | 泰国 · 普吉 · 皮皮岛 · 甲米莱利/奥南 · 兰塔岛 · 丽贝岛 · 苏梅/涛岛 | 9.1 | 风景与体验兼备 | 🚆 公共交通 | ¥4,878 | ¥8,558 |
| 15 | `kr-seoul-busan-jeju` | 韩国：首尔古宫潮流、庆州釜山与济州岛纵贯线 | 韩国 · 首尔 · 庆州 · 釜山 · 济州岛 | 8.7 | 人文与体验兼备 | 🚆 公共交通 | ¥5,810 | ¥9,218 |

### 合集二：全球穷游高性价比天堂（`budget_paradise`，15 套）

| # | Slug | 方案标题 | 国家/地区 | 评分 | 类型 | 交通/自驾 | 7天参考价 | 15天参考价 |
| :-: | :--- | :--- | :--- | :-: | :---: | :---: | ---: | ---: |
| 1 | `pe-lima-cusco-machupicchu` | 秘鲁全景：利马美食绿洲、阿雷基帕白城与马丘比丘15日 | 秘鲁 · 南美 · 安第斯印加文明与美食 | 9.4 | 风景与人文兼备 | 🚆 公共交通 | ¥12,633 | ¥17,985 |
| 2 | `ma-imperial-sahara` | 摩洛哥15日穷游全览：卡萨布兰卡、拉巴特、舍夫沙万蓝城、非斯麦地那、梅尔祖卡撒哈拉、瓦尔扎扎特与马拉喀什索维拉 | 摩洛哥 · 北非 · 皇城蓝城与撒哈拉 | 9.3 | 风景与人文兼备 | 🚆 公共交通 | ¥9,182 | ¥13,019 |
| 3 | `mx-cdmx-oaxaca-yucatan` | 墨西哥全景：墨城瓜纳华托、瓦哈卡美食与尤卡坦七色湖15日 | 墨西哥 · 北美 · 亡灵节彩城与玛雅天然井 | 9.3 | 人文与体验兼备 | 🚆 公共交通 | ¥10,737 | ¥15,454 |
| 4 | `eg-cairo-luxor-redsea` | 埃及15日穷游全览：吉萨金字塔大埃及博物馆、黑白沙漠星空、阿斯旺阿布辛贝、卢克索热气球与红海潜水 | 埃及 · 北非 · 尼罗河与红海 | 9.2 | 风景与人文兼备 | 🚆 公共交通 | ¥8,560 | ¥12,486 |
| 5 | `tr-istanbul-cappa-d400` | 土耳其15日免签全景高性价比：伊斯坦布尔→卡帕多奇亚→D400滑翔伞→以弗所 | 土耳其 · 欧亚双洲 · 卡帕热气球 · D400蓝海海岸 · 爱琴海遗迹 | 9.2 | 风景与人文兼备 | 🚆 公共交通 | ¥8,706 | ¥12,479 |
| 6 | `al-me-adriatic` | 亚得里亚海双国：阿尔巴尼亚免签秘境与黑山峡湾15日 | 阿尔巴尼亚 · 巴尔干 · 亚得里亚海双国 | 9.1 | 风景与人文兼备 | 🚆 公共交通 | ¥8,415 | ¥12,053 |
| 7 | `rs-ba-balkans` | 免签巴尔干双国15日穷游：塞尔维亚贝尔格莱德、泽蒙、诺维萨德、苏博蒂察、木头村与波黑萨拉热窝莫斯塔尔 | 塞尔维亚 · 巴尔干免签双国 · 塞尔维亚与波黑 | 9.1 | 风景与人文兼备 | 🚆 公共交通 | ¥7,478 | ¥10,693 |
| 8 | `uz-silk-road` | 乌兹别克斯坦琉璃丝路与咸海15日 | 乌兹别克斯坦 · 中亚丝绸之路核心 · 琉璃蓝瓷古城与高铁环线 | 9.0 | 人文为主 | 🚆 公共交通 | ¥5,393 | ¥8,584 |
| 9 | `vn-north-central-south` | 越南纵贯：北越山水、古城灯笼与南部海风15日 | 越南 · 北越→中越→南越纵贯 | 9.0 | 风景与人文兼备 | 🚆 公共交通 | ¥4,219 | ¥6,669 |
| 10 | `ge-am-caucasus` | 高加索双国15日深度穷游：格鲁吉亚雪山红酒黑海+亚美尼亚修道院 | 格鲁吉亚（+亚美尼亚） · 南高加索雪山 · 红酒摇篮 · 黑海与古修道院 | 8.9 | 风景与人文兼备 | 🚆 公共交通 | ¥6,391 | ¥9,509 |
| 11 | `lk-tea-coast` | 斯里兰卡茶山蓝火车与高跷渔夫海岸15日 | 斯里兰卡 · 南亚印度洋岛国 · 茶园铁道与西南海岸 | 8.9 | 风景与人文兼备 | 🚆 公共交通 | ¥5,366 | ¥8,147 |
| 12 | `la-railway-luangprabang` | 老挝中老铁路：琅勃拉邦晨光、万荣山水与南老四千美岛15日 | 老挝 · 西双版纳/磨憨→北老→中老→南老 | 8.8 | 人文与体验兼备 | 🚆 公共交通 | ¥4,000 | ¥6,616 |
| 13 | `np-kathmandu-pokhara` | 尼泊尔谷地古国与Poon Hill雪山15日 | 尼泊尔 · 喜马拉雅南麓 · 谷地遗产与安纳普尔纳徒步 | 8.8 | 风景与人文兼备 | 🚆 公共交通 | ¥5,511 | ¥8,504 |
| 14 | `kh-angkor-kohrong` | 柬埔寨：吴哥千年微笑、金边近代记忆与高龙岛玻璃海15日 | 柬埔寨 · 暹粒→金边→贡布/白马→高龙岛→马德望 | 8.6 | 人文为主 | 🚆 公共交通 | ¥5,641 | ¥8,620 |
| 15 | `kz-almaty-astana` | 哈萨克斯坦15日高性价比全景：阿拉木图雪山峡谷→突厥斯坦→阿斯塔纳 | 哈萨克斯坦 · 中亚天山 · 丝路圣城 · 未来草原 | 8.5 | 风景与人文兼备 | 🚆 公共交通 | ¥5,661 | ¥8,694 |

### 合集三：全球旗舰人文自然大线（`global_flagship`，15 套）

| # | Slug | 方案标题 | 国家/地区 | 评分 | 类型 | 交通/自驾 | 7天参考价 | 15天参考价 |
| :-: | :--- | :--- | :--- | :-: | :---: | :---: | ---: | ---: |
| 1 | `es-andalusia-bcn` | 西班牙：巴塞罗那→马德里→托莱多→塞维利亚→隆达→格拉纳达→科尔多瓦/瓦伦西亚 | 西班牙 · 巴塞罗那·马德里·安达卢西亚 | 9.6 | 人文与体验兼备 | 🚆 公共交通 | ¥10,710 | ¥15,193 |
| 2 | `it-north-central` | 意大利①：罗马→佛罗伦萨→锡耶纳→五渔村→威尼斯→多洛米蒂/米兰 | 意大利 · 北中意经典·多洛米蒂 | 9.6 | 风景与人文兼备 | 🚆 公共交通 | ¥11,161 | ¥16,894 |
| 3 | `fr-paris-provence-riviera` | 法国巴黎、普罗旺斯与蔚蓝海岸15日 | 法国 · 法式人文与地中海蓝岸 | 9.5 | 风景与人文兼备 | 🚆 公共交通 | ¥12,164 | ¥16,849 |
| 4 | `is-ring-road` | 冰岛1号公路环岛双模式：雷克雅未克→黄金圈→南岸黑沙滩→冰河湖→东峡湾→米湖阿克雷里→斯奈山半岛延长 | 冰岛 · 一号公路全环岛 + 斯奈山半岛 | 9.5 | 风景为主 | 🚗 自驾推荐 | ¥13,299 | ¥19,001 |
| 5 | `it-south-sicily` | 意大利②：那不勒斯→庞贝→阿马尔菲→马泰拉→巴勒莫→切法卢→陶尔米纳/卡塔尼亚 | 意大利 · 南意阿马尔菲·西西里 | 9.5 | 风景与人文兼备 | 🚆 公共交通 | ¥10,548 | ¥14,386 |
| 6 | `nz-south-island` | 新西兰南岛双模式终极环线15日：基督城→蒂卡波星空→库克山→皇后镇峡湾→瓦纳卡→西海岸延长 | 新西兰 · 基督城·蒂卡波星空·库克山冰川·皇后镇峡湾·瓦纳卡·西海岸 | 9.5 | 风景与体验兼备 | 🚗 自驾推荐 | ¥14,288 | ¥20,110 |
| 7 | `ca-rockies-vancouver` | 加拿大落基山脉与温哥华15日：温哥华→维多利亚→惠斯勒海天公路→贾斯珀→冰原大道→露易丝湖/梦莲湖→班夫→卡尔加里 | 加拿大 · 温哥华与落基山脉冰原大道 | 9.4 | 风景为主 | 🚗 自驾推荐 | ¥12,111 | ¥17,177 |
| 8 | `ch-alps-budget-rail` | 瑞士阿尔卑斯火车穷游示范：苏黎世→卢塞恩→少女峰区→采尔马特→日内瓦湖区(伯尔尼/圣莫里茨延长) | 瑞士 · 阿尔卑斯山脉 / 德法语区全景铁路 | 9.4 | 风景为主 | 🚆 公共交通 | ¥12,136 | ¥18,754 |
| 9 | `gr-athens-cyclades-peloponnese` | 希腊雅典、爱琴海三岛与天空之城15日 | 希腊 · 爱琴海与古希腊文明摇篮 | 9.4 | 风景与人文兼备 | 🚆 公共交通 | ¥11,800 | ¥17,070 |
| 10 | `no-fjords-lofoten` | 挪威：奥斯陆→弗洛姆高山火车→松恩峡湾/卑尔根→布道石→特罗姆瑟极光→罗弗敦群岛延长 | 挪威 · 西海岸峡湾 + 北极圈特罗姆瑟 + 罗弗敦群岛 | 9.4 | 风景为主 | 🚆 公共交通 | ¥12,634 | ¥19,894 |
| 11 | `au-east-great-ocean` | 澳大利亚东海岸与大洋路15日：悉尼蓝山→墨尔本十二门徒自驾→黄金海岸→大堡礁延长 | 澳大利亚 · 悉尼蓝山·墨尔本大洋路·布里斯班黄金海岸·凯恩斯大堡礁 | 9.3 | 风景为主 | 🚗 自驾推荐 | ¥11,618 | ¥18,335 |
| 12 | `pt-lisbon-porto-algarve` | 葡萄牙双城与阿尔加维海岸15日 | 葡萄牙 · 伊比利亚大西洋海岸 | 9.3 | 风景与人文兼备 | 🚆 公共交通 | ¥10,939 | ¥16,017 |
| 13 | `us-west-parks-hwy1` | 美西一号公路与国家公园15日：旧金山→大苏尔→洛杉矶→赌城→大峡谷/羚羊谷/锡安/布莱斯→优胜美地 | 美国 · 美西海岸与国家公园环线 | 9.3 | 风景与体验兼备 | 🚗 自驾推荐 | ¥12,965 | ¥20,972 |
| 14 | `cl-atacama-patagonia` | 智利极致地貌15日：圣地亚哥→瓦尔帕莱索→阿塔卡马火星沙漠/星空→巴塔哥尼亚百内W线经典段 | 智利 · 圣地亚哥·阿塔卡马沙漠·百内巴塔哥尼亚 | 9.2 | 风景为主 | 🚆 公共交通 | ¥15,482 | ¥21,573 |
| 15 | `uk-london-scotland` | 英国双城记与高地荒原15日：伦敦博物馆群→牛津巴斯→爱丁堡天空岛（约克/湖区延长） | 英国 · 伦敦·牛津巴斯·爱丁堡·苏格兰高地·约克湖区 | 9.2 | 风景与人文兼备 | 🚆 公共交通 | ¥12,270 | ¥19,072 |

---

## 本地运行 Web 应用

环境要求：**Node.js ≥ 20**。

```bash
git clone https://github.com/JasonCoool-G/wuhan-global-atlas.git
cd wuhan-global-atlas
npm install
npm run build
npm run start --workspace=apps/server
```

启动后在浏览器打开 **`http://localhost:3456`** 即可使用（后端 Express 会自动托管 `apps/web/dist` 构建产物与全部 `/api/*` 接口；如需自定义端口可传入 `PORT=8080`）。

### 开发模式与数据校验命令

```bash
npm run dev            # 同时启动前后端热重载开发服务（Web: 5173, Server: 3456）
npm run validate       # 校验 206 个国家与全部 228 套方案 Schema
npm run build-index    # 重新生成 data/plans/index.json 并回填 world-countries.json 的 planSlugs
npm run test-engines   # 运行校验、KML 导出、天气风险与索引引擎测试
```

---

## Android App 安装与源码构建

### 方式一：从源码构建 Debug APK（推荐）

仓库默认不提交重复的 Android 离线 JSON（约 20 MB），构建前请先执行资源同步：

```bash
npm run sync-android
cd apps/android
gradle assembleDebug
```

输出文件位于 `apps/android/app/build/outputs/apk/debug/app-debug.apk`（约 40 MB，Android 8.0 / API 26+，`targetSdk 35`；也可直接用 Android Studio 打开 `apps/android` 构建，命令行构建需准备 JDK 17+ 与 Android SDK `compileSdk 35`）：

- 构建时自动打包全部 **206 个国家/地区** 与 **228 套 7~15 天小时级深度方案**（无网络也可完整浏览与算费）。
- 内置 OSMDroid 交互地图免 Key 开箱即用，所有景点/酒店/餐厅可一键唤起 Google Maps 导航。
- 在「设置」页填入 Gemini API Key（或 OpenAI / DeepSeek 兼容 Key）即可解锁按需生成、旅行副驾驶与拍照多模态识图。

### 方式二：GitHub Release 页面

最新版本与预构建离线 Debug APK（`wuhan-global-atlas-debug.apk`，约 40 MB）请前往 [GitHub Releases `v2.0.0`](https://github.com/JasonCoool-G/wuhan-global-atlas/releases/tag/v2.0.0) 下载；历史首发版见 [`v1.0.0` Release](https://github.com/JasonCoool-G/wuhan-global-atlas/releases/tag/v1.0.0)。

---

## 可选 API Key 配置说明

核心地图浏览、228 套深度方案、预算滑块、酒店比价走势、餐馆点菜方案、KML 导出与 Wikimedia 图库均**无需任何 API Key**即可使用。如需开启 AI 对话/生成/识图或实时增强检索，可在 Web / Android「设置」页填写（仅保存于本地浏览器 `localStorage` 或 Android 应用私有目录，不会上传至第三方服务器）：

| 配置项 | Web 环境变量（可选） | 默认值 / 说明 |
| :--- | :--- | :--- |
| **Gemini API Key** | `GEMINI_API_KEY` | 默认模型 `gemini-2.5-flash`（可选 `gemini-2.5-pro`），支持原生拍照多模态识图 |
| **Gemini 自定义代理 Base URL** | `GEMINI_BASE_URL` | 留空默认 `https://generativelanguage.googleapis.com`；国内网络可填入反代地址 |
| **OpenAI / DeepSeek 兼容接口** | `OPENAI_API_KEY` / `DEEPSEEK_API_KEY`、`OPENAI_BASE_URL` | 默认 `https://api.openai.com/v1`（Android 默认预置 `https://api.deepseek.com/v1` / `deepseek-chat`） |
| **Google Places API Key** | 通过 Web 设置页传入（`x-google-places-key`） | 可选；留空默认使用 Wikimedia Commons / Wikipedia 与方案离线评分 |
| **SerpApi Key** | 通过 Web 设置页传入 | 可选；供 AI 生成新国家行程时做辅助检索 |
| **Google Maps SDK Key** | 仅 Android 设置页备存 | 可选；Android 默认内置免 Key OSMDroid 地图与 Google Maps App 外链导航 |

---

## 配套 Antigravity Skill

仓库内置 [`skills/wuhan-global-travel-planner/`](skills/wuhan-global-travel-planner/SKILL.md) 技能，用于按统一规范生成、校验、入库新的武汉出发 15 天模块化旅行方案。

将 `skills/wuhan-global-travel-planner/` 链接或复制到 Antigravity 技能目录后，只需向 AI 提出“帮我规划一个武汉出发去 XX 的 15 天深度方案”，即可自动调用：

```bash
# 仅校验不落盘
node skills/wuhan-global-travel-planner/scripts/upsert_plan.mjs \
  --input /tmp/<slug>.json \
  --dry-run

# 保存到 data/generated/<slug>.json 并导出 7 天 KML
node skills/wuhan-global-travel-planner/scripts/upsert_plan.mjs \
  --input /tmp/<slug>.json \
  --kml-days 7 \
  --kml-out /tmp/<slug>-7d.kml

# 保存到精选库 data/plans/<slug>.json、重建索引、导出 15 天 KML 并同步 Android 离线资产
node skills/wuhan-global-travel-planner/scripts/upsert_plan.mjs \
  --input /tmp/<slug>.json \
  --curated \
  --kml-days 15 \
  --kml-out /tmp/<slug>-15d.kml \
  --sync-android
```

---

## 数据边界与免责声明

1. **酒店四平台价格走势**：`priceTrends12M`（Trip.com / 携程 / 飞猪 / Agoda 12 个月均价）为结合目的地淡旺季与汇率特征构建的**季节性参考模型**，非实时抓取的房源挂牌价。每家酒店均附预填检索词的四平台直达查价链接，预订前请以各平台实时价格与退改条款为准。
2. **天气与风险提示**：天气接口优先调用 **Open-Meteo** 近期实时预报，超出预报窗口的日期采用同期历史气候均值；离线或受限时自动回退为估算数据并标注来源。高海拔、火山、极端海岸及冬春山路出行请以当地气象与交通部门实时公告为准。
3. **图文与参考链接**：景点/酒店/餐厅图片默认从 Wikimedia Commons 与 Wikipedia 实时检索并保留作者/协议署名，实际外景与营业状态可能随时间变化。
4. **签证、票价与自驾法规**：各方案依据整理时点（2026 年）公开信息编写；出发前请务必核实最新使领馆签证政策、国家公园预约、铁路/轮渡时刻表、驾驶证翻译/公证/IDP 要求与入境规定。
