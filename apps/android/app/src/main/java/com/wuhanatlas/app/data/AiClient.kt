package com.wuhanatlas.app.data

import android.util.Base64
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.buildJsonArray
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.put
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import java.util.concurrent.TimeUnit

/**
 * Unified 3-in-1 AI client supporting Gemini REST API (primary, multimodal)
 * and OpenAI/DeepSeek compatible /chat/completions endpoint.
 */
class AiClient(
    private val settingsStore: SettingsStore,
    private val repository: AtlasRepository,
) {
    private val json = Json {
        ignoreUnknownKeys = true
        coerceInputValues = true
        isLenient = true
    }

    private val client = OkHttpClient.Builder()
        .connectTimeout(20, TimeUnit.SECONDS)
        .readTimeout(110, TimeUnit.SECONDS)
        .writeTimeout(30, TimeUnit.SECONDS)
        .build()

    private val jsonMediaType = "application/json; charset=utf-8".toMediaType()

    private fun currentSettings(): AppSettings = settingsStore.settings.value

    private fun activeApiKey(settings: AppSettings): String {
        return when (settings.provider) {
            AiProvider.GEMINI -> settings.geminiApiKey
            AiProvider.OPENAI_COMPAT -> settings.openaiApiKey
        }
    }

    fun isConfigured(): Boolean = activeApiKey(currentSettings()).isNotBlank()

    fun isVisionSupported(settings: AppSettings = currentSettings()): Boolean {
        return when (settings.provider) {
            AiProvider.GEMINI -> settings.geminiModel.lowercase().contains("gemini")
            AiProvider.OPENAI_COMPAT -> {
                val m = settings.openaiModel.lowercase()
                m.contains("vision") || m.contains("gpt-4o") || m.contains("gpt-4.1") ||
                    m.contains("gemini") || m.contains("claude-3") || m.contains("vl")
            }
        }
    }

    suspend fun generatePlan(
        countryName: String,
        daysHint: Int,
        focus: String,
    ): Result<TravelPlan> = withContext(Dispatchers.IO) {
        runCatching {
            val s = currentSettings()
            requireConfigured(s)
            val safeDays = daysHint.coerceIn(7, 15)
            val systemPrompt = "你是「寰宇行迹」全球旅行架构师，擅长为中国武汉出发的自由行旅行者设计高性价比、可执行度极高的完整 JSON 行程。"
            val userPrompt = """
请为目的地「$countryName」生成一份从中国武汉（WUH/武汉站）出发的完整旅行方案 JSON（目标 $safeDays 天，如可请给出 15 天且 1..7 天 tier="core"，8..15 天 tier="extension"；偏好：$focus）。
要求：
1. 只输出纯 JSON 对象，不要包含 Markdown 代码块或多余文字。
2. 所有文案用精炼中文，包含 localName 原文。
3. 必须符合如下字段结构：
{
  "slug": "gen-english-slug",
  "collection": "global_flagship",
  "countryIso2": "XX",
  "countryNameZh": "$countryName",
  "regionLabel": "具体区域名称",
  "title": "吸引人的行程标题",
  "segmentLabel": "武汉出发方式与交通特色",
  "intro": "一句话总述",
  "details": "2-4句展开介绍",
  "score": { "overall": 8.8, "scenery": 9.0, "culture": 8.5, "value": 8.6, "food": 8.4, "transitEase": 8.2 },
  "archetype": "风景与人文兼备",
  "isSelfDriveRecommended": false,
  "currency": { "code": "XXX", "symbol": "$", "rmbRate": 7.0 },
  "heroPhotos": [{ "title": "地标名", "searchQuery": "English Wikimedia landmark query", "referenceUrl": "https://zh.wikivoyage.org/wiki/" }],
  "wuhanDeparture": {
    "intro": "...", "details": "...",
    "options": [{ "mode": "飞机", "route": "WUH -> ...", "carriers": "...", "duration": "...", "roundTripRmb": 3000, "tips": "..." }]
  },
  "foreignerRestrictions": {
    "intro": "...", "details": "...", "visaPolicy": "...", "drivingLicensePolicy": "...",
    "paymentAndCash": "...", "localAppBarriers": "...", "permitsAndSafetyTips": ["..."]
  },
  "simOptions": [{
    "channel": "eSIM", "provider": "...", "priceRmb": 50, "dataPlan": "10GB",
    "validityDays": 15, "difficulty": 2, "realNameRequired": false,
    "intro": "...", "details": "...", "purchaseLink": "https://www.airalo.com"
  }],
  "seasons": {
    "bestSeason": "...", "intro": "...",
    "spring": { "intro": "...", "details": "...", "tempRangeC": "...", "crowdLevel": "中", "priceIndex": "平季", "highlights": "..." },
    "summer": { "intro": "...", "details": "...", "tempRangeC": "...", "crowdLevel": "中", "priceIndex": "平季", "highlights": "..." },
    "autumn": { "intro": "...", "details": "...", "tempRangeC": "...", "crowdLevel": "高", "priceIndex": "旺季", "highlights": "..." },
    "winter": { "intro": "...", "details": "...", "tempRangeC": "...", "crowdLevel": "低", "priceIndex": "淡季", "highlights": "..." }
  },
  "stayZones": {
    "zone-1": {
      "id": "zone-1", "cityZh": "...", "cityLocal": "...", "areaName": "...", "intro": "...", "details": "...",
      "hotels": [{
        "id": "h1", "name": "...", "localName": "...", "roomType": "独立双人间",
        "minPriceRmb": 180, "maxPriceRmb": 260, "isOverBudgetFallback": false,
        "rating": 4.5, "reviewCount": 300, "intro": "...", "details": "...",
        "lat": 0.0, "lng": 0.0, "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=0,0",
        "photos": [{ "title": "...", "searchQuery": "...", "referenceUrl": "" }],
        "priceTrends12M": {
          "sourceNote": "12个月参考走势(RMB/晚)",
          "trip": [200,200,210,220,240,260,280,270,230,210,200,210],
          "ctrip": [195,195,205,215,235,255,275,265,225,205,195,205],
          "fliggy": [190,190,200,210,230,250,270,260,220,200,190,200],
          "agoda": [205,205,215,225,245,265,285,275,235,215,205,215]
        },
        "bookingLinks": {
          "trip": "https://www.trip.com", "ctrip": "https://hotels.ctrip.com",
          "fliggy": "https://www.fliggy.com", "agoda": "https://www.agoda.com"
        }
      }]
    }
  },
  "restaurants": {
    "r1": {
      "id": "r1", "name": "...", "localName": "...", "cityZh": "...", "mealTypes": ["breakfast","lunch","dinner"],
      "avgPriceRmb": 45, "cuisineType": "...", "intro": "...", "details": "...",
      "googleRating": 4.5, "googleReviewCount": 200, "googleReviewExcerpt": "...", "reviewSources": ["Google Maps"],
      "lat": 0.0, "lng": 0.0, "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=0,0",
      "photos": [{ "title": "...", "searchQuery": "...", "referenceUrl": "" }],
      "orderingPlans": {
        "1": { "dishes": [{ "nameZh": "...", "localName": "...", "portion": "1份", "priceRmb": 40 }], "totalRmb": 40, "perPersonRmb": 40, "orderingTip": "..." },
        "2": { "dishes": [{ "nameZh": "...", "localName": "...", "portion": "2份", "priceRmb": 80 }], "totalRmb": 80, "perPersonRmb": 40, "orderingTip": "..." },
        "3": { "dishes": [{ "nameZh": "...", "localName": "...", "portion": "3份", "priceRmb": 120 }], "totalRmb": 120, "perPersonRmb": 40, "orderingTip": "..." },
        "4": { "dishes": [{ "nameZh": "...", "localName": "...", "portion": "4份", "priceRmb": 160 }], "totalRmb": 160, "perPersonRmb": 40, "orderingTip": "..." }
      }
    }
  },
  "days": [
    {
      "dayNumber": 1, "tier": "core", "title": "...", "cityZh": "...", "intro": "...", "details": "...",
      "stayZoneId": "zone-1", "nightStayIntro": "...",
      "meals": { "breakfast": ["r1"], "lunch": ["r1"], "dinner": ["r1"] },
      "dailyBaseTransportRmb": 40, "dailyTicketsRmb": 60,
      "hourlyBlocks": [{
        "timeRange": "09:00-11:00", "type": "attraction", "title": "...", "localName": "...",
        "intro": "...", "details": "...", "lat": 0.0, "lng": 0.0,
        "estimatedCostRmb": 60, "costNote": "门票",
        "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=0,0",
        "googleMapsDirUrl": "https://www.google.com/maps/dir/?api=1&destination=0,0",
        "photos": [{ "title": "...", "searchQuery": "...", "referenceUrl": "" }]
      }]
    }
  ],
  "costSummary": { "wuhanRoundTripRmb": 3000, "visaRmb": 0, "simRmb": 50, "contingencyPerDayRmb": 60, "note": "..." }
}
尽可能提供丰富的每日逐时节点（每天至少4-6个）、至少2-4个住宿片区和5-8家当地真实平价餐厅（人均<=100元），酒店优选50-300元（贵价城市标明 isOverBudgetFallback=true）。所有经纬度要真实准确。
            """.trimIndent()

            val rawText = callTextModel(
                settings = s,
                systemPrompt = systemPrompt,
                messages = listOf(ChatMessage("gen", "user", userPrompt)),
                jsonMode = true,
                temperature = 0.4,
            )

            val cleanedJson = extractJsonObject(rawText)
            val parsed = json.decodeFromString<TravelPlan>(cleanedJson)
            if (parsed.days.isEmpty()) {
                throw IllegalStateException("模型生成的行程缺少 days 日程数据，请重试或切换 gemini-2.5-pro")
            }
            val finalPlan = parsed.copy(
                slug = repository.sanitizeSlug(
                    if (parsed.slug.isNotBlank() && parsed.slug != "gen-english-slug") {
                        parsed.slug
                    } else {
                        "gen-${System.currentTimeMillis() / 1000}"
                    }
                ),
                countryNameZh = parsed.countryNameZh.ifBlank { countryName },
            )
            repository.saveGeneratedPlan(finalPlan)
        }
    }

    suspend fun chatCopilot(
        messages: List<ChatMessage>,
        contextSummary: String,
        mode: String = "assistant",
    ): Result<String> = withContext(Dispatchers.IO) {
        runCatching {
            val s = currentSettings()
            requireConfigured(s)
            val systemPrompt = """
你是「寰宇行迹」随身旅行副驾驶，专为武汉出发的中国自由行用户服务。
当前上下文：
$contextSummary

模式：$mode
请用简洁、实用、条理清晰的中文回答。给出具体价格区间（换算成人民币）、避坑建议与可直接执行的下一步动作。
            """.trimIndent()

            callTextModel(
                settings = s,
                systemPrompt = systemPrompt,
                messages = messages.takeLast(12),
                jsonMode = false,
                temperature = 0.6,
            )
        }
    }

    suspend fun generateBilingualCard(
        intentText: String,
        contextSummary: String,
    ): Result<BilingualCard> = withContext(Dispatchers.IO) {
        runCatching {
            val s = currentSettings()
            requireConfigured(s)
            val systemPrompt = "你是旅行双语沟通卡助手，输出纯 JSON 对象帮助中国游客直接把大字屏幕展示给当地司机、服务员或站务员。"
            val prompt = """
根据以下上下文与用户需求，生成一张清晰礼貌的双语沟通卡 JSON：
上下文：$contextSummary
需求：$intentText

只输出如下 JSON：
{
  "zhText": "清晰简洁的中文意思",
  "localLanguage": "目的地常用语言名称（如 日语 / 泰语 / 格鲁吉亚语 / 意大利语）",
  "localText": "当地人一眼能看懂的地道礼貌大字表达",
  "pronunciation": "中文谐音或拉丁拼读提示",
  "usageTip": "展示时的注意事项（如核对表价/过敏提示）"
}
            """.trimIndent()
            val raw = callTextModel(
                settings = s,
                systemPrompt = systemPrompt,
                messages = listOf(ChatMessage("card", "user", prompt)),
                jsonMode = true,
                temperature = 0.3,
            )
            json.decodeFromString<BilingualCard>(extractJsonObject(raw))
        }
    }

    suspend fun analyzeImage(
        imageBytes: ByteArray,
        modeLabel: String,
        extraPrompt: String,
        partySize: Int,
        contextSummary: String,
        mimeType: String = "image/jpeg",
    ): Result<String> = withContext(Dispatchers.IO) {
        runCatching {
            val s = currentSettings()
            requireConfigured(s)
            if (!isVisionSupported(s)) {
                throw IllegalStateException(
                    "当前模型（${if (s.provider == AiProvider.GEMINI) s.geminiModel else s.openaiModel}）为纯文本模式，不支持拍照识图。" +
                        "请在「设置」中切换至 Gemini（如 gemini-2.5-flash）或支持视觉的 OpenAI 兼容模型（如 gpt-4o）。"
                )
            }

            val promptText = """
你是「寰宇行迹」视觉旅行翻译与参谋助手。
任务模式：$modeLabel
同行人数：${partySize}人
当前旅行上下文：${contextSummary.ifBlank { "无特定国家（请自动识别图中语言）" }}
用户补充要求：${extraPrompt.ifBlank { "无" }}

请按清晰结构输出中文结果：
- 若为菜单：列出识别到的菜品（原文 + 中文 + 预估人民币价格）、避坑/辣度/忌口提示，并直接给出适合 ${partySize} 人且人均 ≤100 元的点菜组合与一句可直接给服务员看的当地语言下单话术。
- 若为站牌/车票：准确翻译出发地、目的地、车次/站台/发车时间、检票与购票注意事项，以及一句问路用语。
- 若为自由翻译：完整翻译文字并补充实用文化/消费提醒。
            """.trimIndent()

            val base64 = Base64.encodeToString(imageBytes, Base64.NO_WRAP)

            when (s.provider) {
                AiProvider.GEMINI -> callGeminiVision(s, promptText, base64, mimeType)
                AiProvider.OPENAI_COMPAT -> callOpenAiVision(s, promptText, base64, mimeType)
            }
        }
    }

    private fun callTextModel(
        settings: AppSettings,
        systemPrompt: String,
        messages: List<ChatMessage>,
        jsonMode: Boolean,
        temperature: Double,
    ): String {
        return when (settings.provider) {
            AiProvider.GEMINI -> callGeminiText(settings, systemPrompt, messages, jsonMode, temperature)
            AiProvider.OPENAI_COMPAT -> callOpenAiText(settings, systemPrompt, messages, jsonMode, temperature)
        }
    }

    private fun callGeminiText(
        s: AppSettings,
        systemPrompt: String,
        messages: List<ChatMessage>,
        jsonMode: Boolean,
        temperature: Double,
    ): String {
        val base = s.geminiBaseUrl.ifBlank { "https://generativelanguage.googleapis.com" }.trimEnd('/')
        val url = "$base/v1beta/models/${s.geminiModel}:generateContent?key=${s.geminiApiKey}"

        val bodyObj = buildJsonObject {
            put("systemInstruction", buildJsonObject {
                put("parts", buildJsonArray {
                    add(buildJsonObject { put("text", systemPrompt) })
                })
            })
            put("contents", buildJsonArray {
                messages.forEach { msg ->
                    val role = if (msg.role == "assistant") "model" else "user"
                    add(buildJsonObject {
                        put("role", role)
                        put("parts", buildJsonArray {
                            add(buildJsonObject { put("text", msg.text) })
                        })
                    })
                }
            })
            put("generationConfig", buildJsonObject {
                put("temperature", temperature)
                if (jsonMode) {
                    put("responseMimeType", "application/json")
                }
            })
        }

        val req = Request.Builder()
            .url(url)
            .post(bodyObj.toString().toRequestBody(jsonMediaType))
            .build()

        client.newCall(req).execute().use { resp ->
            val raw = resp.body?.string().orEmpty()
            if (!resp.isSuccessful) {
                throw IllegalStateException("Gemini API 错误 (${resp.code}): ${extractErrorMessage(raw)}")
            }
            return parseGeminiText(raw)
        }
    }

    private fun callGeminiVision(
        s: AppSettings,
        promptText: String,
        base64: String,
        mimeType: String,
    ): String {
        val base = s.geminiBaseUrl.ifBlank { "https://generativelanguage.googleapis.com" }.trimEnd('/')
        val url = "$base/v1beta/models/${s.geminiModel}:generateContent?key=${s.geminiApiKey}"

        val bodyObj = buildJsonObject {
            put("contents", buildJsonArray {
                add(buildJsonObject {
                    put("role", "user")
                    put("parts", buildJsonArray {
                        add(buildJsonObject { put("text", promptText) })
                        add(buildJsonObject {
                            put("inline_data", buildJsonObject {
                                put("mime_type", mimeType)
                                put("data", base64)
                            })
                        })
                    })
                })
            })
            put("generationConfig", buildJsonObject {
                put("temperature", 0.3)
            })
        }

        val req = Request.Builder()
            .url(url)
            .post(bodyObj.toString().toRequestBody(jsonMediaType))
            .build()

        client.newCall(req).execute().use { resp ->
            val raw = resp.body?.string().orEmpty()
            if (!resp.isSuccessful) {
                throw IllegalStateException("Gemini 视觉识图失败 (${resp.code}): ${extractErrorMessage(raw)}")
            }
            return parseGeminiText(raw)
        }
    }

    private fun callOpenAiText(
        s: AppSettings,
        systemPrompt: String,
        messages: List<ChatMessage>,
        jsonMode: Boolean,
        temperature: Double,
    ): String {
        val base = s.openaiBaseUrl.trimEnd('/')
        val url = if (base.endsWith("/chat/completions")) base else "$base/chat/completions"

        val bodyObj = buildJsonObject {
            put("model", s.openaiModel)
            put("temperature", temperature)
            if (jsonMode && !s.openaiModel.lowercase().contains("reasoner")) {
                put("response_format", buildJsonObject { put("type", "json_object") })
            }
            put("messages", buildJsonArray {
                add(buildJsonObject {
                    put("role", "system")
                    put("content", systemPrompt)
                })
                messages.forEach { msg ->
                    add(buildJsonObject {
                        put("role", msg.role)
                        put("content", msg.text)
                    })
                }
            })
        }

        val req = Request.Builder()
            .url(url)
            .header("Authorization", "Bearer ${s.openaiApiKey}")
            .post(bodyObj.toString().toRequestBody(jsonMediaType))
            .build()

        client.newCall(req).execute().use { resp ->
            val raw = resp.body?.string().orEmpty()
            if (!resp.isSuccessful) {
                throw IllegalStateException("兼容 API 错误 (${resp.code}): ${extractErrorMessage(raw)}")
            }
            return parseOpenAiText(raw)
        }
    }

    private fun callOpenAiVision(
        s: AppSettings,
        promptText: String,
        base64: String,
        mimeType: String,
    ): String {
        val base = s.openaiBaseUrl.trimEnd('/')
        val url = if (base.endsWith("/chat/completions")) base else "$base/chat/completions"

        val bodyObj = buildJsonObject {
            put("model", s.openaiModel)
            put("temperature", 0.3)
            put("messages", buildJsonArray {
                add(buildJsonObject {
                    put("role", "user")
                    put("content", buildJsonArray {
                        add(buildJsonObject {
                            put("type", "text")
                            put("text", promptText)
                        })
                        add(buildJsonObject {
                            put("type", "image_url")
                            put("image_url", buildJsonObject {
                                put("url", "data:$mimeType;base64,$base64")
                            })
                        })
                    })
                })
            })
        }

        val req = Request.Builder()
            .url(url)
            .header("Authorization", "Bearer ${s.openaiApiKey}")
            .post(bodyObj.toString().toRequestBody(jsonMediaType))
            .build()

        client.newCall(req).execute().use { resp ->
            val raw = resp.body?.string().orEmpty()
            if (!resp.isSuccessful) {
                throw IllegalStateException("视觉识图 API 错误 (${resp.code}): ${extractErrorMessage(raw)}")
            }
            return parseOpenAiText(raw)
        }
    }

    private fun parseGeminiText(raw: String): String {
        val root = json.parseToJsonElement(raw).jsonObject
        val parts = root["candidates"]?.jsonArray
            ?.firstOrNull()?.jsonObject
            ?.get("content")?.jsonObject
            ?.get("parts")?.jsonArray
            ?: throw IllegalStateException("Gemini 未返回有效内容")
        return parts.mapNotNull { it.jsonObject["text"]?.jsonPrimitive?.contentOrNull }
            .joinToString("\n")
            .trim()
    }

    private fun parseOpenAiText(raw: String): String {
        val root = json.parseToJsonElement(raw).jsonObject
        return root["choices"]?.jsonArray
            ?.firstOrNull()?.jsonObject
            ?.get("message")?.jsonObject
            ?.get("content")?.jsonPrimitive?.contentOrNull
            ?.trim()
            ?: throw IllegalStateException("兼容 API 未返回有效内容")
    }

    private fun extractErrorMessage(raw: String): String {
        return runCatching {
            val root = json.parseToJsonElement(raw).jsonObject
            root["error"]?.jsonObject?.get("message")?.jsonPrimitive?.contentOrNull
                ?: root["message"]?.jsonPrimitive?.contentOrNull
                ?: raw.take(200)
        }.getOrElse { raw.take(200) }
    }

    private fun extractJsonObject(raw: String): String {
        val stripped = raw.trim()
            .removePrefix("```json")
            .removePrefix("```JSON")
            .removePrefix("```")
            .removeSuffix("```")
            .trim()
        val start = stripped.indexOf('{')
        val end = stripped.lastIndexOf('}')
        if (start >= 0 && end > start) {
            return stripped.substring(start, end + 1)
        }
        return stripped
    }

    private fun requireConfigured(s: AppSettings) {
        if (activeApiKey(s).isBlank()) {
            val label = if (s.provider == AiProvider.GEMINI) "Gemini API Key" else "OpenAI/DeepSeek API Key"
            throw IllegalStateException("请先在「设置」页填写 $label 后再使用 AI 功能。")
        }
    }
}
