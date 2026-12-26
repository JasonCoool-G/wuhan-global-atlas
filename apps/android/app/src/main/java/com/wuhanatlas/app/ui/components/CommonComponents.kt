package com.wuhanatlas.app.ui.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ExpandLess
import androidx.compose.material.icons.rounded.ExpandMore
import androidx.compose.material.icons.rounded.Landscape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.wuhanatlas.app.data.MediaClient
import com.wuhanatlas.app.data.PhotoRef
import com.wuhanatlas.app.data.PriceTrends12M
import com.wuhanatlas.app.data.ScoreBreakdown
import com.wuhanatlas.app.ui.theme.AtlasColors
import java.util.Locale
import kotlin.math.ceil
import kotlin.math.floor
import kotlin.math.roundToInt

@Composable
fun EditorialCard(
    modifier: Modifier = Modifier,
    containerColor: Color = AtlasColors.CardWhite,
    borderColor: Color = AtlasColors.Divider,
    contentPadding: Dp = 14.dp,
    content: @Composable ColumnScope.() -> Unit,
) {
    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = containerColor),
        border = BorderStroke(1.dp, borderColor),
        elevation = CardDefaults.cardElevation(defaultElevation = 0.dp),
    ) {
        Column(modifier = Modifier.padding(contentPadding), content = content)
    }
}

@Composable
fun SectionHeader(
    title: String,
    subtitle: String? = null,
    trailing: (@Composable () -> Unit)? = null,
) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleMedium,
                color = AtlasColors.AtlasTeal,
            )
            if (!subtitle.isNullOrBlank()) {
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.bodySmall,
                    color = AtlasColors.MutedInk,
                )
            }
        }
        trailing?.invoke()
    }
}

@Composable
fun IntroDetailsBlock(
    intro: String,
    details: String,
    initiallyExpanded: Boolean = false,
    collapsible: Boolean = true,
) {
    var expanded by remember(intro, details) { mutableStateOf(initiallyExpanded || !collapsible) }
    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
        if (intro.isNotBlank()) {
            Text(
                text = intro,
                style = MaterialTheme.typography.bodyMedium.copy(fontWeight = FontWeight.Medium),
                color = AtlasColors.Ink,
            )
        }
        if (details.isNotBlank()) {
            if (collapsible) {
                AnimatedVisibility(visible = expanded) {
                    Text(
                        text = details,
                        style = MaterialTheme.typography.bodySmall.copy(lineHeight = 19.sp),
                        color = AtlasColors.MutedInk,
                    )
                }
                Row(
                    modifier = Modifier
                        .clip(RoundedCornerShape(6.dp))
                        .clickable { expanded = !expanded }
                        .padding(vertical = 2.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        text = if (expanded) "收起详情" else "展开详情",
                        style = MaterialTheme.typography.labelSmall,
                        color = AtlasColors.AtlasTeal,
                    )
                    Icon(
                        imageVector = if (expanded) Icons.Rounded.ExpandLess else Icons.Rounded.ExpandMore,
                        contentDescription = null,
                        modifier = Modifier.size(16.dp),
                        tint = AtlasColors.AtlasTeal,
                    )
                }
            } else {
                Text(
                    text = details,
                    style = MaterialTheme.typography.bodySmall.copy(lineHeight = 19.sp),
                    color = AtlasColors.MutedInk,
                )
            }
        }
    }
}

@Composable
fun TagPill(
    text: String,
    background: Color = AtlasColors.WarmSand,
    foreground: Color = AtlasColors.Ink,
) {
    Surface(
        shape = RoundedCornerShape(999.dp),
        color = background,
    ) {
        Text(
            text = text,
            modifier = Modifier.padding(horizontal = 9.dp, vertical = 3.dp),
            style = MaterialTheme.typography.labelSmall,
            color = foreground,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
    }
}

@Composable
fun ScoreBadge(score: Double, modifier: Modifier = Modifier) {
    val bg = AtlasColors.scoreColor(score)
    Surface(
        modifier = modifier,
        shape = RoundedCornerShape(10.dp),
        color = bg,
    ) {
        Text(
            text = String.format(Locale.US, "%.1f", score),
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
            color = Color.White,
            fontWeight = FontWeight.Bold,
            fontSize = 13.sp,
        )
    }
}

@Composable
fun VisaBadge(visaType: String) {
    val (bg, fg) = when (visaType) {
        "国内免签", "免签" -> AtlasColors.RiskLowBg to AtlasColors.RiskLow
        "落地签", "电子签" -> AtlasColors.OchreContainer to Color(0xFF8C5B0A)
        else -> AtlasColors.TerracottaContainer to AtlasColors.Terracotta
    }
    TagPill(text = visaType, background = bg, foreground = fg)
}

@Composable
fun RiskBadge(level: String) {
    TagPill(
        text = "天气风险：$level",
        background = AtlasColors.riskBackground(level),
        foreground = AtlasColors.riskForeground(level),
    )
}

@Composable
fun ScoreBreakdownBars(score: ScoreBreakdown) {
    val rows = listOf(
        "风景" to score.scenery,
        "人文" to score.culture,
        "性价比" to score.value,
        "美食" to score.food,
        "交通便利" to score.transitEase,
    )
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        rows.forEach { (label, value) ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Text(
                    text = label,
                    modifier = Modifier.width(56.dp),
                    style = MaterialTheme.typography.bodySmall,
                    color = AtlasColors.MutedInk,
                )
                LinearProgressIndicator(
                    progress = { (value / 10.0).toFloat().coerceIn(0f, 1f) },
                    modifier = Modifier
                        .weight(1f)
                        .height(8.dp)
                        .clip(RoundedCornerShape(999.dp)),
                    color = AtlasColors.scoreColor(value),
                    trackColor = AtlasColors.WarmSand,
                )
                Text(
                    text = String.format(Locale.US, "%.1f", value),
                    modifier = Modifier.width(30.dp),
                    style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                    color = AtlasColors.Ink,
                )
            }
        }
    }
}

@Composable
fun WikimediaPhoto(
    photoRef: PhotoRef?,
    modifier: Modifier = Modifier,
    height: Dp = 160.dp,
    fallbackQuery: String = "",
    cornerRadius: Dp = 12.dp,
    caption: String? = null,
) {
    var resolvedUrl by remember(photoRef?.imageUrl, photoRef?.searchQuery, fallbackQuery) {
        mutableStateOf(photoRef?.imageUrl?.takeIf { it.startsWith("http") })
    }

    LaunchedEffect(photoRef?.imageUrl, photoRef?.searchQuery, fallbackQuery) {
        if (resolvedUrl == null) {
            val found = when {
                photoRef != null -> MediaClient.resolveImageUrl(photoRef)
                fallbackQuery.isNotBlank() -> MediaClient.resolveByQuery(fallbackQuery)
                else -> null
            }
            if (found != null) {
                resolvedUrl = found
            }
        }
    }

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(height)
            .clip(RoundedCornerShape(cornerRadius))
            .background(AtlasColors.WarmSand),
    ) {
        if (resolvedUrl != null) {
            AsyncImage(
                model = resolvedUrl,
                contentDescription = photoRef?.title ?: fallbackQuery,
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop,
            )
        } else {
            Column(
                modifier = Modifier.align(Alignment.Center),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(4.dp),
            ) {
                Icon(
                    imageVector = Icons.Rounded.Landscape,
                    contentDescription = null,
                    tint = AtlasColors.MutedInk.copy(alpha = 0.5f),
                    modifier = Modifier.size(30.dp),
                )
                Text(
                    text = photoRef?.title?.ifBlank { "实景图加载中" } ?: "图集预览",
                    style = MaterialTheme.typography.labelSmall,
                    color = AtlasColors.MutedInk,
                )
            }
        }

        val label = caption ?: photoRef?.title?.takeIf { it.isNotBlank() }
        if (!label.isNullOrBlank()) {
            Box(
                modifier = Modifier
                    .align(Alignment.BottomStart)
                    .fillMaxWidth()
                    .background(Color.Black.copy(alpha = 0.42f))
                    .padding(horizontal = 10.dp, vertical = 4.dp),
            ) {
                Text(
                    text = label,
                    style = MaterialTheme.typography.labelSmall,
                    color = Color.White,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
            }
        }
    }
}

/**
 * Custom Jetpack Compose Canvas 4-platform (Trip / 携程 / 飞猪 / Agoda) 12-month hotel price chart.
 */
@Composable
fun HotelPriceChartCanvas(
    trends: PriceTrends12M,
    modifier: Modifier = Modifier,
) {
    val series = listOf(
        Triple("Trip", AtlasColors.PlatformTrip, trends.trip),
        Triple("携程", AtlasColors.PlatformCtrip, trends.ctrip),
        Triple("飞猪", AtlasColors.PlatformFliggy, trends.fliggy),
        Triple("Agoda", AtlasColors.PlatformAgoda, trends.agoda),
    ).filter { it.third.isNotEmpty() }

    if (series.isEmpty()) {
        Text(
            text = "暂无 12 个月历史价格曲线数据",
            style = MaterialTheme.typography.bodySmall,
            color = AtlasColors.MutedInk,
        )
        return
    }

    val maxLen = series.maxOf { it.third.size }.coerceAtMost(12)
    val allVals = series.flatMap { it.third.take(maxLen) }
    val rawMin = allVals.minOrNull() ?: 50.0
    val rawMax = allVals.maxOrNull() ?: 300.0
    val yMin = floor((rawMin * 0.88) / 20.0) * 20.0
    val yMax = ceil((rawMax * 1.10) / 20.0) * 20.0
    val yRange = (yMax - yMin).coerceAtLeast(20.0)

    var selectedMonthIdx by remember(trends) { mutableIntStateOf(0) }

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        // Selected month readout
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(10.dp))
                .background(AtlasColors.WarmSand)
                .padding(horizontal = 10.dp, vertical = 7.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp),
        ) {
            Text(
                text = "${selectedMonthIdx + 1}月参考均价（点击下方曲线切换）",
                style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
                color = AtlasColors.AtlasTeal,
            )
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                series.forEach { (name, color, vals) ->
                    val price = vals.getOrNull(selectedMonthIdx) ?: vals.lastOrNull() ?: 0.0
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(3.dp),
                    ) {
                        Box(
                            modifier = Modifier
                                .size(7.dp)
                                .clip(CircleShape)
                                .background(color),
                        )
                        Text(
                            text = "$name ¥${price.roundToInt()}",
                            style = MaterialTheme.typography.labelSmall,
                            color = AtlasColors.Ink,
                        )
                    }
                }
            }
        }

        // Line chart canvas with Y-axis labels
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(175.dp)
                .clip(RoundedCornerShape(12.dp))
                .background(AtlasColors.Parchment)
                .padding(start = 8.dp, end = 12.dp, top = 12.dp, bottom = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Column(
                modifier = Modifier
                    .width(44.dp)
                    .height(148.dp)
                    .padding(end = 6.dp),
                verticalArrangement = Arrangement.SpaceBetween,
                horizontalAlignment = Alignment.End,
            ) {
                Text(
                    text = "¥${yMax.roundToInt()}",
                    style = MaterialTheme.typography.labelSmall,
                    color = AtlasColors.MutedInk,
                )
                Text(
                    text = "¥${((yMax + yMin) / 2.0).roundToInt()}",
                    style = MaterialTheme.typography.labelSmall,
                    color = AtlasColors.MutedInk,
                )
                Text(
                    text = "¥${yMin.roundToInt()}",
                    style = MaterialTheme.typography.labelSmall,
                    color = AtlasColors.MutedInk,
                )
            }

            Canvas(
                modifier = Modifier
                    .weight(1f)
                    .height(148.dp)
                    .pointerInput(maxLen) {
                        detectTapGestures { offset ->
                            if (maxLen > 1) {
                                val stepX = size.width.toFloat() / (maxLen - 1)
                                val idx = (offset.x / stepX).roundToInt().coerceIn(0, maxLen - 1)
                                selectedMonthIdx = idx
                            }
                        }
                    },
            ) {
                val w = size.width
                val h = size.height
                val dashEffect = PathEffect.dashPathEffect(floatArrayOf(8f, 6f), 0f)

                // Horizontal grid lines
                for (i in 0..2) {
                    val y = h * i / 2f
                    drawLine(
                        color = AtlasColors.Divider,
                        start = Offset(0f, y),
                        end = Offset(w, y),
                        strokeWidth = 1.5f,
                        pathEffect = dashEffect,
                    )
                }

                // Selected month vertical indicator
                if (maxLen > 1) {
                    val cx = w * selectedMonthIdx / (maxLen - 1).toFloat()
                    drawLine(
                        color = AtlasColors.AtlasTeal.copy(alpha = 0.25f),
                        start = Offset(cx, 0f),
                        end = Offset(cx, h),
                        strokeWidth = 3f,
                    )
                }

                // Lines & highlighted point
                series.forEach { (_, color, vals) ->
                    val count = vals.size.coerceAtMost(maxLen)
                    if (count >= 2) {
                        val path = Path()
                        for (i in 0 until count) {
                            val x = w * i / (maxLen - 1).toFloat()
                            val norm = ((vals[i] - yMin) / yRange).toFloat().coerceIn(0f, 1f)
                            val y = h * (1f - norm)
                            if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
                        }
                        drawPath(
                            path = path,
                            color = color,
                            style = Stroke(width = 4.5f, cap = StrokeCap.Round, join = StrokeJoin.Round),
                        )
                        val selVal = vals.getOrNull(selectedMonthIdx) ?: vals.last()
                        val sx = w * selectedMonthIdx.coerceAtMost(count - 1) / (maxLen - 1).toFloat()
                        val snorm = ((selVal - yMin) / yRange).toFloat().coerceIn(0f, 1f)
                        val sy = h * (1f - snorm)
                        drawCircle(color = Color.White, radius = 8f, center = Offset(sx, sy))
                        drawCircle(color = color, radius = 5.5f, center = Offset(sx, sy))
                    }
                }
            }
        }

        // Y-axis range & X-axis month quick selectors
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Text(
                text = "区间 ¥${yMin.roundToInt()}–¥${yMax.roundToInt()}",
                style = MaterialTheme.typography.labelSmall,
                color = AtlasColors.MutedInk,
            )
            Text(
                text = "点击图表查看任意月份（1-12月）",
                style = MaterialTheme.typography.labelSmall,
                color = AtlasColors.MutedInk,
            )
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            listOf(0, 2, 5, 8, 11).filter { it < maxLen }.forEach { m ->
                Text(
                    text = "${m + 1}月",
                    style = MaterialTheme.typography.labelSmall.copy(
                        fontWeight = if (m == selectedMonthIdx) FontWeight.Bold else FontWeight.Normal,
                    ),
                    color = if (m == selectedMonthIdx) AtlasColors.AtlasTeal else AtlasColors.MutedInk,
                    modifier = Modifier.clickable { selectedMonthIdx = m },
                )
            }
        }

        if (trends.sourceNote.isNotBlank()) {
            Text(
                text = trends.sourceNote,
                style = MaterialTheme.typography.labelSmall,
                color = AtlasColors.MutedInk,
            )
        }
    }
}

@Composable
fun formatRmb(amount: Double): String {
    return "¥${amount.roundToInt()}"
}
