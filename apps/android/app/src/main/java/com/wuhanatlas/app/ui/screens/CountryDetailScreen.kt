package com.wuhanatlas.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.CalendarMonth
import androidx.compose.material.icons.rounded.FlightTakeoff
import androidx.compose.material.icons.rounded.Map
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.SimCard
import androidx.compose.material.icons.rounded.WarningAmber
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DatePicker
import androidx.compose.material3.DatePickerDialog
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberDatePickerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.wuhanatlas.app.data.IntentUtils
import com.wuhanatlas.app.data.PlanIndexEntry
import com.wuhanatlas.app.data.WorldCountry
import com.wuhanatlas.app.ui.AtlasUiState
import com.wuhanatlas.app.ui.components.EditorialCard
import com.wuhanatlas.app.ui.components.IntroDetailsBlock
import com.wuhanatlas.app.ui.components.RiskBadge
import com.wuhanatlas.app.ui.components.ScoreBadge
import com.wuhanatlas.app.ui.components.ScoreBreakdownBars
import com.wuhanatlas.app.ui.components.SectionHeader
import com.wuhanatlas.app.ui.components.TagPill
import com.wuhanatlas.app.ui.components.VisaBadge
import com.wuhanatlas.app.ui.components.WikimediaPhoto
import com.wuhanatlas.app.ui.theme.AtlasColors
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import kotlin.math.roundToInt

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun CountryDetailScreen(
    country: WorldCountry,
    state: AtlasUiState,
    matchingPlans: List<PlanIndexEntry>,
    onBack: () -> Unit,
    onOpenPlan: (String) -> Unit,
    onGenerateWithGemini: (String) -> Unit,
    onSelectDepartureDate: (LocalDate) -> Unit,
    onRefreshWeather: () -> Unit,
) {
    val context = LocalContext.current
    var showDatePicker by remember { mutableStateOf(false) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(AtlasColors.Parchment),
    ) {
        // Top bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 8.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "返回", tint = AtlasColors.AtlasTeal)
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "${country.nameZh} · ${country.nameEn}",
                    style = MaterialTheme.typography.titleMedium,
                    color = AtlasColors.AtlasTeal,
                )
                Text(
                    text = "首都：${country.capitalZh} (${country.capitalEn}) · ${country.continent}",
                    style = MaterialTheme.typography.labelSmall,
                    color = AtlasColors.MutedInk,
                )
            }
            ScoreBadge(country.score.overall)
            Spacer(Modifier.width(8.dp))
        }

        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            // Hero photo
            item {
                WikimediaPhoto(
                    photoRef = null,
                    fallbackQuery = country.imageQuery.ifBlank { "${country.nameEn} ${country.capitalEn} landmark" },
                    height = 190.dp,
                    cornerRadius = 16.dp,
                    caption = "${country.nameZh} · ${country.capitalZh}",
                )
            }

            // Overview intro + details & badges
            item {
                EditorialCard {
                    Row(
                        modifier = Modifier.horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                    ) {
                        VisaBadge(country.visaForChinaPassport.type)
                        TagPill(
                            text = country.archetype,
                            background = AtlasColors.AtlasTealContainer,
                            foreground = AtlasColors.AtlasTeal,
                        )
                        TagPill(
                            text = "日均参考 ¥${country.avgDailyBudgetRmb.roundToInt()}",
                            background = AtlasColors.WarmSand,
                        )
                    }
                    Spacer(Modifier.height(10.dp))
                    IntroDetailsBlock(
                        intro = country.intro,
                        details = country.details,
                        initiallyExpanded = true,
                        collapsible = false,
                    )
                    Spacer(Modifier.height(10.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedButton(
                            onClick = {
                                IntentUtils.openGoogleMapsPlace(
                                    context,
                                    "",
                                    country.lat,
                                    country.lng,
                                    "${country.nameZh} ${country.capitalZh}",
                                )
                            },
                            shape = RoundedCornerShape(10.dp),
                        ) {
                            Icon(Icons.Rounded.Map, null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("Google Maps 打开", style = MaterialTheme.typography.labelMedium)
                        }
                        if (country.referenceUrl.startsWith("http")) {
                            OutlinedButton(
                                onClick = { IntentUtils.openExternalUrl(context, country.referenceUrl) },
                                shape = RoundedCornerShape(10.dp),
                            ) {
                                Text("Wikivoyage 参考", style = MaterialTheme.typography.labelMedium)
                            }
                        }
                    }
                }
            }

            // Deep plans + Gemini generate CTA
            item {
                EditorialCard(
                    containerColor = AtlasColors.AtlasTealContainer.copy(alpha = 0.5f),
                    borderColor = AtlasColors.AtlasTeal.copy(alpha = 0.25f),
                ) {
                    SectionHeader(
                        title = "深度旅行方案（${matchingPlans.size}）",
                        subtitle = "含 7~15 天弹性日程、酒店 12 月曲线、1~4 人点菜指南",
                    )
                    Spacer(Modifier.height(8.dp))
                    matchingPlans.forEach { plan ->
                        Surface(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp)
                                .clickable { onOpenPlan(plan.slug) },
                            shape = RoundedCornerShape(12.dp),
                            color = AtlasColors.CardWhite,
                        ) {
                            Row(
                                modifier = Modifier.padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween,
                            ) {
                                Column(modifier = Modifier.weight(1f)) {
                                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                        if (plan.source == "generated") {
                                            TagPill("AI生成", AtlasColors.TerracottaContainer, AtlasColors.Terracotta)
                                        }
                                        if (plan.isSelfDriveRecommended) {
                                            TagPill("自驾推荐", AtlasColors.OchreContainer, Color(0xFF8C5B0A))
                                        }
                                    }
                                    Spacer(Modifier.height(3.dp))
                                    Text(plan.title, style = MaterialTheme.typography.titleSmall)
                                    Text(
                                        text = "${plan.regionLabel} · 7日约¥${plan.estimated7DayTotalRmb.roundToInt()}/人",
                                        style = MaterialTheme.typography.labelSmall,
                                        color = AtlasColors.MutedInk,
                                    )
                                }
                                ScoreBadge(plan.score.overall)
                            }
                        }
                    }
                    Spacer(Modifier.height(10.dp))
                    Button(
                        onClick = { onGenerateWithGemini(country.nameZh) },
                        modifier = Modifier.fillMaxWidth(),
                        colors = ButtonDefaults.buttonColors(containerColor = AtlasColors.Terracotta),
                        shape = RoundedCornerShape(12.dp),
                    ) {
                        Icon(Icons.Rounded.AutoAwesome, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(6.dp))
                        Text("用 Gemini 生成 7~15 天完整行程")
                    }
                }
            }

            // 10-point score breakdown
            item {
                EditorialCard {
                    SectionHeader(title = "10 分制综合评分维度")
                    Spacer(Modifier.height(10.dp))
                    ScoreBreakdownBars(country.score)
                }
            }

            // Live Open-Meteo Weather & Risk card
            item {
                EditorialCard {
                    SectionHeader(
                        title = "出发天气与风险预警",
                        subtitle = "出发日：${state.departureDate}（点击选择日期）",
                        trailing = {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                IconButton(onClick = { showDatePicker = true }) {
                                    Icon(Icons.Rounded.CalendarMonth, "选择日期", tint = AtlasColors.AtlasTeal)
                                }
                                IconButton(onClick = onRefreshWeather) {
                                    Icon(Icons.Rounded.Refresh, "刷新天气", tint = AtlasColors.AtlasTeal)
                                }
                            }
                        },
                    )
                    Spacer(Modifier.height(6.dp))

                    when {
                        state.isWeatherLoading -> {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 12.dp),
                                horizontalArrangement = Arrangement.Center,
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                CircularProgressIndicator(modifier = Modifier.size(20.dp), strokeWidth = 2.dp)
                                Spacer(Modifier.width(8.dp))
                                Text("正在查询 Open-Meteo 天气数据…", style = MaterialTheme.typography.bodySmall)
                            }
                        }
                        state.weatherError != null -> {
                            Text(
                                text = "暂时无法获取天气：${state.weatherError}",
                                style = MaterialTheme.typography.bodySmall,
                                color = AtlasColors.Terracotta,
                            )
                        }
                        state.weatherReport != null -> {
                            val report = state.weatherReport
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(8.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                RiskBadge(report.overallRiskLevel)
                                Text(
                                    text = "${report.sourceLabel} · ${report.fetchedAt}",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = AtlasColors.MutedInk,
                                )
                            }
                            Spacer(Modifier.height(8.dp))
                            report.generalAdvice.forEach { tip ->
                                Text("• $tip", style = MaterialTheme.typography.bodySmall, color = AtlasColors.Ink)
                            }
                            Spacer(Modifier.height(8.dp))
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .horizontalScroll(rememberScrollState()),
                                horizontalArrangement = Arrangement.spacedBy(8.dp),
                            ) {
                                report.days.forEach { day ->
                                    Surface(
                                        shape = RoundedCornerShape(12.dp),
                                        color = AtlasColors.riskBackground(day.riskLevel),
                                    ) {
                                        Column(
                                            modifier = Modifier.padding(10.dp),
                                            verticalArrangement = Arrangement.spacedBy(2.dp),
                                        ) {
                                            Text(
                                                text = day.input.date.takeLast(5),
                                                style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
                                                color = AtlasColors.Ink,
                                            )
                                            Text(
                                                text = day.conditionZh,
                                                style = MaterialTheme.typography.labelSmall,
                                                color = AtlasColors.riskForeground(day.riskLevel),
                                            )
                                            Text(
                                                text = "${day.input.tempMinC.roundToInt()}~${day.input.tempMaxC.roundToInt()}°C",
                                                style = MaterialTheme.typography.bodySmall.copy(fontWeight = FontWeight.SemiBold),
                                            )
                                            Text(
                                                text = "降水 ${day.input.precipProbPct.roundToInt()}%",
                                                style = MaterialTheme.typography.labelSmall,
                                                color = AtlasColors.MutedInk,
                                            )
                                        }
                                    }
                                }
                            }
                            val firstAlert = report.days.flatMap { it.alerts }.firstOrNull()
                            if (firstAlert != null) {
                                Spacer(Modifier.height(8.dp))
                                Text(
                                    text = "⚠️ 重点提醒：$firstAlert",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = AtlasColors.RiskHigh,
                                )
                            }
                            val packing = report.days.flatMap { it.packingAdvice }.distinct().take(6)
                            if (packing.isNotEmpty()) {
                                Spacer(Modifier.height(8.dp))
                                Row(
                                    modifier = Modifier.horizontalScroll(rememberScrollState()),
                                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                                ) {
                                    packing.forEach { item ->
                                        TagPill(text = item, background = AtlasColors.WarmSand)
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // Wuhan access
            item {
                EditorialCard {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Icon(Icons.Rounded.FlightTakeoff, null, tint = AtlasColors.AtlasTeal, modifier = Modifier.size(18.dp))
                        Text("武汉出发交通（WUH / 武汉站）", style = MaterialTheme.typography.titleSmall, color = AtlasColors.AtlasTeal)
                    }
                    Spacer(Modifier.height(6.dp))
                    val range = country.wuhanAccess.roundTripRmbRange
                    val rangeLabel = if (range.size >= 2) "¥${range[0].roundToInt()}–¥${range[1].roundToInt()}" else "视航季浮动"
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        TagPill("耗时：${country.wuhanAccess.flightHours}", AtlasColors.AtlasTealContainer, AtlasColors.AtlasTeal)
                        TagPill("往返：$rangeLabel", AtlasColors.OchreContainer, Color(0xFF7D5108))
                    }
                    Spacer(Modifier.height(8.dp))
                    IntroDetailsBlock(country.wuhanAccess.intro, country.wuhanAccess.details, initiallyExpanded = true)
                    if (country.wuhanAccess.transferHubs.isNotEmpty()) {
                        Spacer(Modifier.height(6.dp))
                        Text(
                            text = "常用中转/直达：${country.wuhanAccess.transferHubs.joinToString(" / ")}",
                            style = MaterialTheme.typography.labelSmall,
                            color = AtlasColors.MutedInk,
                        )
                    }
                }
            }

            // Visa, SIM, Restrictions
            item {
                EditorialCard {
                    Text("签证政策（中国护照）", style = MaterialTheme.typography.titleSmall, color = AtlasColors.AtlasTeal)
                    Spacer(Modifier.height(4.dp))
                    VisaBadge(country.visaForChinaPassport.type)
                    Spacer(Modifier.height(4.dp))
                    Text(country.visaForChinaPassport.summary, style = MaterialTheme.typography.bodySmall, color = AtlasColors.Ink)
                    Spacer(Modifier.height(10.dp))
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Icon(Icons.Rounded.SimCard, null, tint = AtlasColors.AtlasTeal, modifier = Modifier.size(16.dp))
                        Text("电话卡 / eSIM", style = MaterialTheme.typography.titleSmall, color = AtlasColors.AtlasTeal)
                    }
                    Spacer(Modifier.height(4.dp))
                    Text(country.simSummary, style = MaterialTheme.typography.bodySmall, color = AtlasColors.Ink)
                    Spacer(Modifier.height(10.dp))
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Icon(Icons.Rounded.WarningAmber, null, tint = AtlasColors.Terracotta, modifier = Modifier.size(16.dp))
                        Text("外国人限制与注意事项", style = MaterialTheme.typography.titleSmall, color = AtlasColors.Terracotta)
                    }
                    Spacer(Modifier.height(4.dp))
                    Text(country.foreignerRestrictionsSummary, style = MaterialTheme.typography.bodySmall, color = AtlasColors.Ink)
                }
            }

            // 4 seasons
            item {
                EditorialCard {
                    SectionHeader(
                        title = "四季气候与最佳旅行期",
                        subtitle = "最佳季节：${country.seasons.bestSeason}",
                    )
                    Spacer(Modifier.height(8.dp))
                    val seasonRows = listOf(
                        "春" to country.seasons.spring,
                        "夏" to country.seasons.summer,
                        "秋" to country.seasons.autumn,
                        "冬" to country.seasons.winter,
                    )
                    seasonRows.forEach { (label, s) ->
                        Surface(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 3.dp),
                            shape = RoundedCornerShape(10.dp),
                            color = AtlasColors.WarmSand.copy(alpha = 0.65f),
                        ) {
                            Column(modifier = Modifier.padding(10.dp)) {
                                Text("$label · ${s.intro}", style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold))
                                Text(s.details, style = MaterialTheme.typography.bodySmall, color = AtlasColors.MutedInk)
                            }
                        }
                    }
                }
            }
        }
    }

    if (showDatePicker) {
        val initMillis = state.departureDate
            .atStartOfDay(ZoneId.systemDefault())
            .toInstant()
            .toEpochMilli()
        val pickerState = rememberDatePickerState(initialSelectedDateMillis = initMillis)
        DatePickerDialog(
            onDismissRequest = { showDatePicker = false },
            confirmButton = {
                TextButton(onClick = {
                    pickerState.selectedDateMillis?.let { millis ->
                        val date = Instant.ofEpochMilli(millis)
                            .atZone(ZoneId.systemDefault())
                            .toLocalDate()
                        onSelectDepartureDate(date)
                    }
                    showDatePicker = false
                }) {
                    Text("确定")
                }
            },
            dismissButton = {
                TextButton(onClick = { showDatePicker = false }) { Text("取消") }
            },
        ) {
            DatePicker(state = pickerState)
        }
    }
}
