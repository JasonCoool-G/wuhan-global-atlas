package com.wuhanatlas.app.ui.screens

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.drawable.BitmapDrawable
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.FormatListBulleted
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.Map
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.wuhanatlas.app.data.IntentUtils
import com.wuhanatlas.app.data.WorldCountry
import com.wuhanatlas.app.ui.AtlasUiState
import com.wuhanatlas.app.ui.MapFilter
import com.wuhanatlas.app.ui.components.EditorialCard
import com.wuhanatlas.app.ui.components.ScoreBadge
import com.wuhanatlas.app.ui.components.TagPill
import com.wuhanatlas.app.ui.components.VisaBadge
import com.wuhanatlas.app.ui.theme.AtlasColors
import org.osmdroid.tileprovider.tilesource.TileSourceFactory
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.CustomZoomButtonsController
import org.osmdroid.views.MapView
import org.osmdroid.views.overlay.Marker
import java.util.Locale

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun WorldMapScreen(
    state: AtlasUiState,
    filteredCountries: List<WorldCountry>,
    onSearchChange: (String) -> Unit,
    onFilterChange: (MapFilter) -> Unit,
    onSelectCountry: (WorldCountry) -> Unit,
    onOpenPlan: (String) -> Unit,
    onOpenGeminiGenerate: (String) -> Unit,
) {
    val context = LocalContext.current
    var showListSheet by remember { mutableStateOf(false) }
    var mapMode by remember { mutableStateOf(true) }
    var previewCountry by remember { mutableStateOf<WorldCountry?>(null) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(AtlasColors.Parchment),
    ) {
        // Editorial header + search
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(AtlasColors.Parchment)
                .padding(horizontal = 16.dp, vertical = 10.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Column {
                    Text(
                        text = "寰宇行迹",
                        style = MaterialTheme.typography.headlineMedium,
                        color = AtlasColors.AtlasTeal,
                    )
                    Text(
                        text = "武汉出发 · 已收录 ${state.countries.size} 国 / ${state.planIndex.size} 套深度方案",
                        style = MaterialTheme.typography.bodySmall,
                        color = AtlasColors.MutedInk,
                    )
                }
                Surface(
                    shape = RoundedCornerShape(999.dp),
                    color = AtlasColors.AtlasTealContainer,
                    modifier = Modifier
                        .clip(RoundedCornerShape(999.dp))
                        .clickable { mapMode = !mapMode },
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp),
                    ) {
                        Icon(
                            imageVector = if (mapMode) Icons.AutoMirrored.Rounded.FormatListBulleted else Icons.Rounded.Map,
                            contentDescription = null,
                            modifier = Modifier.size(16.dp),
                            tint = AtlasColors.AtlasTeal,
                        )
                        Text(
                            text = if (mapMode) "列表" else "地图",
                            style = MaterialTheme.typography.labelMedium,
                            color = AtlasColors.AtlasTeal,
                        )
                    }
                }
            }

            if (state.isUsingSampleFallback) {
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = AtlasColors.OchreContainer,
                    modifier = Modifier.fillMaxWidth(),
                ) {
                    Text(
                        text = "当前显示内置预览样本；在根目录运行 npm run sync-android 并重新打包即可加载 195+ 国与 45 套离线方案。",
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                        style = MaterialTheme.typography.labelSmall,
                        color = Color(0xFF6B4408),
                    )
                }
            }

            OutlinedTextField(
                value = state.searchQuery,
                onValueChange = onSearchChange,
                modifier = Modifier.fillMaxWidth(),
                placeholder = {
                    Text(
                        text = "搜索国家、首都或 ISO2（如 日本 / GE / Rome）",
                        style = MaterialTheme.typography.bodySmall,
                    )
                },
                leadingIcon = {
                    Icon(Icons.Rounded.Search, contentDescription = null, tint = AtlasColors.AtlasTeal)
                },
                trailingIcon = {
                    if (state.searchQuery.isNotEmpty()) {
                        IconButton(onClick = { onSearchChange("") }) {
                            Icon(Icons.Rounded.Close, contentDescription = "清除", modifier = Modifier.size(18.dp))
                        }
                    }
                },
                singleLine = true,
                shape = RoundedCornerShape(14.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = AtlasColors.CardWhite,
                    unfocusedContainerColor = AtlasColors.CardWhite,
                    focusedBorderColor = AtlasColors.AtlasTeal,
                    unfocusedBorderColor = AtlasColors.Divider,
                ),
            )

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                MapFilter.entries.forEach { filter ->
                    val selected = state.mapFilter == filter
                    FilterChip(
                        selected = selected,
                        onClick = { onFilterChange(filter) },
                        label = { Text(filter.label, style = MaterialTheme.typography.labelMedium) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = AtlasColors.AtlasTeal,
                            selectedLabelColor = Color.White,
                            containerColor = AtlasColors.CardWhite,
                            labelColor = AtlasColors.Ink,
                        ),
                    )
                }
            }
        }

        if (mapMode) {
            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
            ) {
                OsmWorldMap(
                    countries = filteredCountries,
                    onMarkerTap = { country -> previewCountry = country },
                )

                // Legend pill
                Surface(
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(12.dp),
                    shape = RoundedCornerShape(12.dp),
                    color = AtlasColors.CardWhite.copy(alpha = 0.94f),
                    shadowElevation = 2.dp,
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        LegendDot(AtlasColors.ScoreHigh, "9+分")
                        LegendDot(AtlasColors.ScoreGood, "7.8+")
                        LegendDot(AtlasColors.ScoreMod, "常规")
                        Box(
                            modifier = Modifier
                                .size(11.dp)
                                .clip(CircleShape)
                                .background(AtlasColors.ScoreHigh),
                        ) {
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .padding(2.dp)
                                    .clip(CircleShape)
                                    .background(AtlasColors.Ink),
                            )
                        }
                        Text("深环=有深度方案", style = MaterialTheme.typography.labelSmall, color = AtlasColors.Ink)
                    }
                }

                // Quick sheet button
                Surface(
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(12.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .clickable { showListSheet = true },
                    shape = RoundedCornerShape(999.dp),
                    color = AtlasColors.AtlasTeal,
                    shadowElevation = 3.dp,
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp),
                    ) {
                        Icon(
                            Icons.Rounded.Explore,
                            contentDescription = null,
                            tint = Color.White,
                            modifier = Modifier.size(15.dp),
                        )
                        Text(
                            text = "${filteredCountries.size} 国列表",
                            style = MaterialTheme.typography.labelSmall,
                            color = Color.White,
                        )
                    }
                }

                // Selected country bottom preview card
                val preview = previewCountry
                if (preview != null) {
                    EditorialCard(
                        modifier = Modifier
                            .align(Alignment.BottomCenter)
                            .padding(12.dp),
                        contentPadding = 14.dp,
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.Top,
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                                ) {
                                    Text(
                                        text = "${preview.nameZh} · ${preview.nameEn}",
                                        style = MaterialTheme.typography.titleMedium,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis,
                                    )
                                    ScoreBadge(preview.score.overall)
                                }
                                Spacer(Modifier.height(4.dp))
                                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                    VisaBadge(preview.visaForChinaPassport.type)
                                    TagPill(
                                        text = preview.archetype,
                                        background = AtlasColors.AtlasTealContainer,
                                        foreground = AtlasColors.AtlasTeal,
                                    )
                                    if (preview.planSlugs.isNotEmpty()) {
                                        TagPill(
                                            text = "${preview.planSlugs.size} 套方案",
                                            background = AtlasColors.TerracottaContainer,
                                            foreground = AtlasColors.Terracotta,
                                        )
                                    }
                                }
                            }
                            IconButton(onClick = { previewCountry = null }, modifier = Modifier.size(28.dp)) {
                                Icon(Icons.Rounded.Close, contentDescription = "关闭", modifier = Modifier.size(18.dp))
                            }
                        }
                        Spacer(Modifier.height(6.dp))
                        Text(
                            text = preview.intro,
                            style = MaterialTheme.typography.bodySmall,
                            color = AtlasColors.Ink,
                            maxLines = 2,
                            overflow = TextOverflow.Ellipsis,
                        )
                        Spacer(Modifier.height(10.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                        ) {
                            Button(
                                onClick = { onSelectCountry(preview) },
                                modifier = Modifier.weight(1f),
                                colors = ButtonDefaults.buttonColors(containerColor = AtlasColors.AtlasTeal),
                                shape = RoundedCornerShape(10.dp),
                            ) {
                                Text("查看国家详情", style = MaterialTheme.typography.labelMedium)
                            }
                            if (preview.planSlugs.isNotEmpty()) {
                                OutlinedButton(
                                    onClick = { onOpenPlan(preview.planSlugs.first()) },
                                    modifier = Modifier.weight(1f),
                                    shape = RoundedCornerShape(10.dp),
                                ) {
                                    Text("直达深度行程", style = MaterialTheme.typography.labelMedium)
                                }
                            } else {
                                OutlinedButton(
                                    onClick = { onOpenGeminiGenerate(preview.nameZh) },
                                    modifier = Modifier.weight(1f),
                                    shape = RoundedCornerShape(10.dp),
                                ) {
                                    Icon(Icons.Rounded.AutoAwesome, null, modifier = Modifier.size(15.dp))
                                    Spacer(Modifier.width(4.dp))
                                    Text("AI生成", style = MaterialTheme.typography.labelMedium)
                                }
                            }
                        }
                        Spacer(Modifier.height(4.dp))
                        Text(
                            text = "在 Google Maps App 打开首都位置 →",
                            style = MaterialTheme.typography.labelSmall,
                            color = AtlasColors.Terracotta,
                            modifier = Modifier.clickable {
                                IntentUtils.openGoogleMapsPlace(
                                    context,
                                    "",
                                    preview.lat,
                                    preview.lng,
                                    "${preview.nameZh} ${preview.capitalZh}",
                                )
                            },
                        )
                    }
                }
            }
        } else {
            CountryListContent(
                countries = filteredCountries,
                modifier = Modifier.weight(1f),
                onSelectCountry = onSelectCountry,
                onOpenPlan = onOpenPlan,
            )
        }
    }

    if (showListSheet) {
        ModalBottomSheet(
            onDismissRequest = { showListSheet = false },
            sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = false),
            containerColor = AtlasColors.Parchment,
        ) {
            Text(
                text = "筛选结果（${filteredCountries.size} 个国家/地区）",
                style = MaterialTheme.typography.titleMedium,
                color = AtlasColors.AtlasTeal,
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 6.dp),
            )
            CountryListContent(
                countries = filteredCountries,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(480.dp),
                onSelectCountry = {
                    showListSheet = false
                    onSelectCountry(it)
                },
                onOpenPlan = {
                    showListSheet = false
                    onOpenPlan(it)
                },
            )
        }
    }
}

@Composable
private fun LegendDot(color: Color, label: String) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(3.dp),
    ) {
        Box(
            modifier = Modifier
                .size(8.dp)
                .clip(CircleShape)
                .background(color),
        )
        Text(label, style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
    }
}

@Composable
private fun CountryListContent(
    countries: List<WorldCountry>,
    modifier: Modifier = Modifier,
    onSelectCountry: (WorldCountry) -> Unit,
    onOpenPlan: (String) -> Unit,
) {
    LazyColumn(
        modifier = modifier.fillMaxWidth(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        items(countries, key = { it.iso2 + it.nameZh }) { country ->
            EditorialCard(
                modifier = Modifier.clickable { onSelectCountry(country) },
                contentPadding = 12.dp,
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp),
                        ) {
                            Text(
                                text = country.nameZh,
                                style = MaterialTheme.typography.titleMedium,
                            )
                            Text(
                                text = "${country.nameEn} · ${country.capitalZh}",
                                style = MaterialTheme.typography.labelSmall,
                                color = AtlasColors.MutedInk,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                            )
                        }
                        Spacer(Modifier.height(4.dp))
                        Text(
                            text = country.intro,
                            style = MaterialTheme.typography.bodySmall,
                            color = AtlasColors.Ink,
                            maxLines = 2,
                            overflow = TextOverflow.Ellipsis,
                        )
                        Spacer(Modifier.height(6.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            VisaBadge(country.visaForChinaPassport.type)
                            TagPill(
                                text = "约¥${country.avgDailyBudgetRmb.toInt()}/天",
                                background = AtlasColors.WarmSand,
                            )
                            if (country.planSlugs.isNotEmpty()) {
                                TagPill(
                                    text = "${country.planSlugs.size} 套深度方案",
                                    background = AtlasColors.TerracottaContainer,
                                    foreground = AtlasColors.Terracotta,
                                )
                            }
                        }
                    }
                    Spacer(Modifier.width(8.dp))
                    Column(horizontalAlignment = Alignment.End, verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        ScoreBadge(country.score.overall)
                        if (country.planSlugs.isNotEmpty()) {
                            Text(
                                text = "看方案 →",
                                style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
                                color = AtlasColors.Terracotta,
                                modifier = Modifier.clickable { onOpenPlan(country.planSlugs.first()) },
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun OsmWorldMap(
    countries: List<WorldCountry>,
    onMarkerTap: (WorldCountry) -> Unit,
) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current

    val mapView = remember {
        MapView(context).apply {
            setTileSource(TileSourceFactory.MAPNIK)
            setMultiTouchControls(true)
            zoomController.setVisibility(CustomZoomButtonsController.Visibility.SHOW_AND_FADEOUT)
            controller.setZoom(3.0)
            // Center near Wuhan / Eurasian heartland
            controller.setCenter(GeoPoint(28.0, 96.0))
            minZoomLevel = 2.0
            maxZoomLevel = 18.0
        }
    }

    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            when (event) {
                Lifecycle.Event.ON_RESUME -> mapView.onResume()
                Lifecycle.Event.ON_PAUSE -> mapView.onPause()
                else -> {}
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose {
            lifecycleOwner.lifecycle.removeObserver(observer)
            mapView.onDetach()
        }
    }

    AndroidView(
        factory = { mapView },
        modifier = Modifier.fillMaxSize(),
        update = { view ->
            view.overlays.clear()

            // Home hub marker for Wuhan
            val wuhanMarker = Marker(view).apply {
                position = GeoPoint(30.5928, 114.3055)
                title = "武汉 · 出发原点"
                snippet = "WUH 天河机场 / 武汉站"
                setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
                icon = createMarkerDrawable(context, AtlasColors.Terracotta, hasPlan = true, label = "汉")
            }
            view.overlays.add(wuhanMarker)

            countries.forEach { c ->
                val hasPlan = c.planSlugs.isNotEmpty()
                val marker = Marker(view).apply {
                    position = GeoPoint(c.lat.coerceIn(-85.0, 85.0), c.lng.coerceIn(-180.0, 180.0))
                    title = "${c.nameZh} (${String.format(Locale.US, "%.1f", c.score.overall)}分)"
                    snippet = c.intro
                    setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
                    icon = createMarkerDrawable(
                        context = context,
                        fillColor = AtlasColors.scoreColor(c.score.overall),
                        hasPlan = hasPlan,
                        label = String.format(Locale.US, "%.0f", c.score.overall),
                    )
                    setOnMarkerClickListener { _, _ ->
                        onMarkerTap(c)
                        view.controller.animateTo(position)
                        true
                    }
                }
                view.overlays.add(marker)
            }
            view.invalidate()
        },
    )
}

private fun createMarkerDrawable(
    context: Context,
    fillColor: Color,
    hasPlan: Boolean,
    label: String,
): BitmapDrawable {
    val density = context.resources.displayMetrics.density
    val sizeDp = if (hasPlan) 30f else 22f
    val sizePx = (sizeDp * density).toInt().coerceAtLeast(24)
    val bitmap = Bitmap.createBitmap(sizePx, sizePx, Bitmap.Config.ARGB_8888)
    val canvas = Canvas(bitmap)
    val cx = sizePx / 2f
    val cy = sizePx / 2f

    if (hasPlan) {
        val ringPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = AtlasColors.Ink.toArgb()
            style = Paint.Style.FILL
        }
        canvas.drawCircle(cx, cy, cx - 1f, ringPaint)
        val innerBorder = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = android.graphics.Color.WHITE
            style = Paint.Style.FILL
        }
        canvas.drawCircle(cx, cy, cx - 3.5f * density, innerBorder)
    } else {
        val borderPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = android.graphics.Color.WHITE
            style = Paint.Style.FILL
        }
        canvas.drawCircle(cx, cy, cx - 1f, borderPaint)
    }

    val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = fillColor.toArgb()
        style = Paint.Style.FILL
    }
    val innerRadius = if (hasPlan) cx - 5f * density else cx - 2.5f * density
    canvas.drawCircle(cx, cy, innerRadius.coerceAtLeast(4f), fillPaint)

    val textPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = android.graphics.Color.WHITE
        textSize = (if (hasPlan) 10f else 8.5f) * density
        textAlign = Paint.Align.CENTER
        isFakeBoldText = true
    }
    val textY = cy - (textPaint.descent() + textPaint.ascent()) / 2f
    canvas.drawText(label, cx, textY, textPaint)

    return BitmapDrawable(context.resources, bitmap)
}
