package com.wuhanatlas.app.data

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import okhttp3.OkHttpClient
import okhttp3.Request
import java.net.URLEncoder
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.TimeUnit

/**
 * Live Wikimedia Commons API client for fetching real landmark, hotel, and dining thumbnails.
 */
object MediaClient {
    private val cache = ConcurrentHashMap<String, String>()
    private val json = Json { ignoreUnknownKeys = true }
    private val client = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .readTimeout(12, TimeUnit.SECONDS)
        .build()

    suspend fun resolveImageUrl(photoRef: PhotoRef): String? {
        val direct = photoRef.imageUrl?.trim().orEmpty()
        if (direct.startsWith("http://") || direct.startsWith("https://")) {
            return direct
        }
        val query = photoRef.searchQuery.trim().ifEmpty { photoRef.title.trim() }
        if (query.isEmpty()) return null
        return resolveByQuery(query)
    }

    suspend fun resolveByQuery(rawQuery: String): String? = withContext(Dispatchers.IO) {
        val query = rawQuery.trim()
        if (query.isEmpty()) return@withContext null
        cache[query]?.let { cached ->
            return@withContext cached.ifEmpty { null }
        }

        val url = runCatching {
            val encoded = URLEncoder.encode(query, "UTF-8")
            val apiUrl = "https://commons.wikimedia.org/w/api.php" +
                "?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=6" +
                "&gsrsearch=$encoded&prop=imageinfo&iiprop=url|mime&iiurlwidth=960"
            val req = Request.Builder()
                .url(apiUrl)
                .header("User-Agent", "WuhanGlobalAtlas/1.0 (https://wuhan-global-atlas.local; Android)")
                .build()
            client.newCall(req).execute().use { resp ->
                if (!resp.isSuccessful) return@use null
                val body = resp.body?.string().orEmpty()
                val root = json.parseToJsonElement(body).jsonObject
                val pages = root["query"]?.jsonObject?.get("pages")?.jsonObject ?: return@use null
                val candidates = mutableListOf<String>()
                for ((_, pageEl) in pages) {
                    val pageObj = pageEl.jsonObject
                    val title = pageObj["title"]?.jsonPrimitive?.content.orEmpty().lowercase()
                    if (title.contains("map") || title.contains("logo") || title.contains("flag") || title.contains("icon")) {
                        continue
                    }
                    val rawInfo = pageObj["imageinfo"] ?: continue
                    val first = when (rawInfo) {
                        is kotlinx.serialization.json.JsonArray -> rawInfo.firstOrNull()?.jsonObject
                        is kotlinx.serialization.json.JsonObject -> rawInfo
                        else -> null
                    } ?: continue
                    val mime = first["mime"]?.jsonPrimitive?.content.orEmpty().lowercase()
                    if (mime == "image/jpeg" || mime == "image/png" || mime == "image/webp") {
                        val thumb = first["thumburl"]?.jsonPrimitive?.content
                        val full = first["url"]?.jsonPrimitive?.content
                        val chosen = thumb?.takeIf { it.startsWith("http") } ?: full?.takeIf { it.startsWith("http") }
                        if (chosen != null) candidates += chosen
                    }
                }
                candidates.firstOrNull()
            }
        }.getOrNull()

        cache[query] = url.orEmpty()
        url
    }
}
