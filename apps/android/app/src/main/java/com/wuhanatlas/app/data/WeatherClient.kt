package com.wuhanatlas.app.data

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.intOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import okhttp3.OkHttpClient
import okhttp3.Request
import java.time.LocalDate
import java.time.LocalTime
import java.time.format.DateTimeFormatter
import java.time.temporal.ChronoUnit
import java.util.Locale
import java.util.concurrent.TimeUnit

class WeatherClient(
    private val client: OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(12, TimeUnit.SECONDS)
        .readTimeout(15, TimeUnit.SECONDS)
        .build(),
) {
    private val json = Json { ignoreUnknownKeys = true }

    suspend fun fetchRiskReport(
        lat: Double,
        lng: Double,
        departureDate: LocalDate,
        daysCount: Int = 7,
        elevationM: Double = 0.0,
        isSelfDrive: Boolean = false,
    ): Result<WeatherRiskReport> = withContext(Dispatchers.IO) {
        runCatching {
            val today = LocalDate.now()
            val clampedDays = daysCount.coerceIn(3, 15)
            val daysFromNow = ChronoUnit.DAYS.between(today, departureDate)
            val useForecast = daysFromNow in -1..13

            val (url, sourceLabel, displayDates) = if (useForecast) {
                val start = if (departureDate.isBefore(today)) today else departureDate
                val maxForecastDays = minOf(clampedDays, (15 - ChronoUnit.DAYS.between(today, start)).toInt().coerceAtLeast(1))
                val end = start.plusDays((maxForecastDays - 1).toLong())
                val u = "https://api.open-meteo.com/v1/forecast" +
                    "?latitude=${fmt(lat)}&longitude=${fmt(lng)}" +
                    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max" +
                    "&timezone=auto&start_date=$start&end_date=$end"
                Triple(u, "Open-Meteo 实时预报", (0 until maxForecastDays).map { start.plusDays(it.toLong()).toString() })
            } else {
                // Shift 1 year earlier (or keep safe in past) to fetch historical climate normal
                var refStart = departureDate.minusYears(1)
                while (!refStart.plusDays((clampedDays - 1).toLong()).isBefore(today.minusDays(2))) {
                    refStart = refStart.minusYears(1)
                }
                val refEnd = refStart.plusDays((clampedDays - 1).toLong())
                val u = "https://archive-api.open-meteo.com/v1/archive" +
                    "?latitude=${fmt(lat)}&longitude=${fmt(lng)}" +
                    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max" +
                    "&timezone=auto&start_date=$refStart&end_date=$refEnd"
                Triple(u, "Open-Meteo 历史同期气候常值", (0 until clampedDays).map { departureDate.plusDays(it.toLong()).toString() })
            }

            val req = Request.Builder()
                .url(url)
                .header("User-Agent", "WuhanGlobalAtlas-Android/1.0")
                .build()

            client.newCall(req).execute().use { resp ->
                if (!resp.isSuccessful) {
                    throw IllegalStateException("天气服务返回异常 (${resp.code})")
                }
                val body = resp.body?.string().orEmpty()
                val root = json.parseToJsonElement(body).jsonObject
                val daily = root["daily"]?.jsonObject
                    ?: throw IllegalStateException("天气数据缺少 daily 字段")

                val times = daily["time"]?.jsonArray?.mapNotNull { it.jsonPrimitive.content } ?: emptyList()
                val tMax = daily["temperature_2m_max"]?.jsonArray
                val tMin = daily["temperature_2m_min"]?.jsonArray
                val precipMm = daily["precipitation_sum"]?.jsonArray
                val precipProb = daily["precipitation_probability_max"]?.jsonArray
                val windMax = daily["wind_speed_10m_max"]?.jsonArray
                val uvMax = daily["uv_index_max"]?.jsonArray
                val codes = daily["weather_code"]?.jsonArray

                val inputs = times.indices.map { i ->
                    val mm = precipMm?.getOrNull(i)?.jsonPrimitive?.doubleOrNull ?: 0.0
                    val inferredProb = when {
                        precipProb != null -> precipProb.getOrNull(i)?.jsonPrimitive?.doubleOrNull ?: 0.0
                        mm >= 10 -> 80.0
                        mm >= 2 -> 55.0
                        mm >= 0.2 -> 30.0
                        else -> 10.0
                    }
                    DailyWeatherInput(
                        date = displayDates.getOrNull(i) ?: times[i],
                        tempMaxC = tMax?.getOrNull(i)?.jsonPrimitive?.doubleOrNull ?: 22.0,
                        tempMinC = tMin?.getOrNull(i)?.jsonPrimitive?.doubleOrNull ?: 12.0,
                        precipProbPct = inferredProb,
                        precipMm = mm,
                        windMaxKmh = windMax?.getOrNull(i)?.jsonPrimitive?.doubleOrNull ?: 10.0,
                        uvIndexMax = uvMax?.getOrNull(i)?.jsonPrimitive?.doubleOrNull ?: 5.0,
                        weatherCode = codes?.getOrNull(i)?.jsonPrimitive?.intOrNull ?: 1,
                    )
                }

                if (inputs.isEmpty()) {
                    throw IllegalStateException("未获取到该日期范围的天气数据")
                }

                val nowLabel = LocalTime.now().format(DateTimeFormatter.ofPattern("HH:mm"))
                WeatherRiskEngine.assessWeatherRisks(
                    dailyForecasts = inputs,
                    context = WeatherRiskContext(elevationM = elevationM, isSelfDrive = isSelfDrive),
                    sourceLabel = sourceLabel,
                    fetchedAt = nowLabel,
                )
            }
        }
    }

    private fun fmt(value: Double): String = String.format(Locale.US, "%.4f", value)
}
