package com.wuhanatlas.app.ui.screens

import androidx.compose.animation.AnimatedVisibility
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
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.Directions
import androidx.compose.material.icons.rounded.DirectionsCar
import androidx.compose.material.icons.rounded.ExpandLess
import androidx.compose.material.icons.rounded.ExpandMore
import androidx.compose.material.icons.rounded.LocationOn
import androidx.compose.material.icons.rounded.Share
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material.icons.rounded.Train
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Tab
import androidx.compose.material3.TabRow
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.wuhanatlas.app.data.BudgetCalculator
import com.wuhanatlas.app.data.DayPlan
import com.wuhanatlas.app.data.HotelOption
import com.wuhanatlas.app.data.HourlyBlock
import com.wuhanatlas.app.data.IntentUtils
import com.wuhanatlas.app.data.Restaurant
import com.wuhanatlas.app.data.TravelPlan
import com.wuhanatlas.app.ui.AtlasUiState
import com.wuhanatlas.app.ui.components.EditorialCard
import com.wuhanatlas.app.ui.components.HotelPriceChartCanvas
import com.wuhanatlas.app.ui.components.IntroDetailsBlock
import com.wuhanatlas.app.ui.components.ScoreBadge
import com.wuhanatlas.app.ui.components.SectionHeader
import com.wuhanatlas.app.ui.components.TagPill
import com.wuhanatlas.app.ui.components.WikimediaPhoto
import com.wuhanatlas.app.ui.theme.AtlasColors
import java.util.Locale
import kotlin.math.roundToInt

@Composable
fun ItineraryScreen(
    plan: TravelPlan,
    state: AtlasUiState,
    onBack: () -> Unit,
    onDaysChange: (Int) -> Unit,
    onPartySizeChange: (Int) -> Unit,
    onSectionTabChange: (Int) -> Unit,
    onDaySelect: (Int) -> Unit,
    onMealSlotSelect: (String) -> Unit,
    onSelectHotelForDay: (Int, String) -> Unit,
) {
    val context = LocalContext.current
    val maxDays = plan.days.size.coerceAtLeast(7).coerceAtMost(15)
    val activeDaysCount = state.daysCount.coerceIn(7, maxDays)
    val activeDays = plan.days.take(activeDaysCount)
    val budget = remember(plan, activeDaysCount, state.partySize, state.selectedHotelsByDay) {
        BudgetCalculator.compute(plan, activeDaysCount, state.partySize, state.selectedHotelsByDay)
    }
    var costExpanded by remember { mutableStateOf(false) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(AtlasColors.Parchment),
    ) {
        // Top header bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 6.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Rounded.ArrowBack, "返回", tint = AtlasColors.AtlasTeal)
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = plan.title,
                    style = MaterialTheme.typography.titleMedium,
                    color = AtlasColors.AtlasTeal,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                Text(
                    text = "${plan.countryNameZh} · ${plan.regionLabel}",
                    style = MaterialTheme.typography.labelSmall,
                    color = AtlasColors.MutedInk,
                )
            }
            ScoreBadge(plan.score.overall)
            IconButton(onClick = {
                val kml = BudgetCalculator.exportPlanToKml(plan, activeDaysCount)
                IntentUtils.shareText(context, "${plan.title}.kml", kml)
            }) {
                Icon(Icons.Rounded.Share, "导出 KML", tint = AtlasColors.AtlasTeal)
            }
        }

        // Compact slider + party + live budget card
        EditorialCard(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 4.dp),
            containerColor = AtlasColors.CardWhite,
            contentPadding = 12.dp,
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Column {
                    Text(
                        text = "${activeDaysCount} 天 ${activeDaysCount - 1} 晚 · ${state.partySize} 人同行",
                        style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                        color = AtlasColors.AtlasTeal,
                    )
                    Text(
                        text = "人均 ¥${budget.perPersonTotal.roundToInt()}  |  总计 ¥${budget.groupTotal.roundToInt()}",
                        style = MaterialTheme.typography.titleSmall,
                        color = AtlasColors.Terracotta,
                    )
                }
                Row(
                    modifier = Modifier
                        .clip(RoundedCornerShape(8.dp))
                        .clickable { costExpanded = !costExpanded }
                        .padding(horizontal = 6.dp, vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        text = if (costExpanded) "收起明细" else "费用明细",
                        style = MaterialTheme.typography.labelSmall,
                        color = AtlasColors.AtlasTeal,
                    )
                    Icon(
                        if (costExpanded) Icons.Rounded.ExpandLess else Icons.Rounded.ExpandMore,
                        null,
                        modifier = Modifier.size(16.dp),
                        tint = AtlasColors.AtlasTeal,
                    )
                }
            }

            if (maxDays > 7) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    Text("7天", style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                    Slider(
                        value = activeDaysCount.toFloat(),
                        onValueChange = { onDaysChange(it.roundToInt()) },
                        valueRange = 7f..maxDays.toFloat(),
                        steps = (maxDays - 8).coerceAtLeast(0),
                        modifier = Modifier.weight(1f),
                        colors = SliderDefaults.colors(
                            thumbColor = AtlasColors.AtlasTeal,
                            activeTrackColor = AtlasColors.AtlasTeal,
                        ),
                    )
                    Text("${maxDays}天", style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                }
            }

            Row(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text("人数：", style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                (1..4).forEach { count ->
                    val selected = state.partySize == count
                    FilterChip(
                        selected = selected,
                        onClick = { onPartySizeChange(count) },
                        label = { Text("${count}人", style = MaterialTheme.typography.labelSmall) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = AtlasColors.Terracotta,
                            selectedLabelColor = Color.White,
                        ),
                    )
                }
            }

            AnimatedVisibility(visible = costExpanded) {
                Column(
                    modifier = Modifier.padding(top = 6.dp),
                    verticalArrangement = Arrangement.spacedBy(3.dp),
                ) {
                    HorizontalDivider(color = AtlasColors.Divider)
                    Spacer(Modifier.height(2.dp))
                    CostRow("武汉往返大交通", budget.wuhanRoundTripPerPerson)
                    CostRow("签证费用", budget.visaPerPerson)
                    CostRow("电话卡 / eSIM", budget.simPerPerson)
                    CostRow("住宿（约${budget.roomsNeeded}间/晚分摊）", budget.hotelPerPerson)
                    CostRow("餐饮（按${state.partySize}人点菜方案）", budget.mealsPerPerson)
                    CostRow(if (plan.isSelfDriveRecommended) "自驾租车+油费过路费均摊" else "当地基础交通", budget.transportPerPerson)
                    CostRow("景点门票", budget.ticketsPerPerson)
                    CostRow("应急备用金", budget.contingencyPerPerson)
                    if (plan.costSummary.note.isNotBlank()) {
                        Text(plan.costSummary.note, style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                    }
                }
            }
        }

        // Section tabs
        val tabLabels = listOf("日程", "酒店", "美食", "交通/卡/须知")
        TabRow(
            selectedTabIndex = state.itinerarySectionTab,
            containerColor = AtlasColors.Parchment,
            contentColor = AtlasColors.AtlasTeal,
        ) {
            tabLabels.forEachIndexed { idx, label ->
                Tab(
                    selected = state.itinerarySectionTab == idx,
                    onClick = { onSectionTabChange(idx) },
                    text = {
                        Text(
                            text = label,
                            style = MaterialTheme.typography.labelMedium,
                            maxLines = 1,
                        )
                    },
                )
            }
        }

        val currentDay = activeDays.firstOrNull { it.dayNumber == state.selectedDayNumber }
            ?: activeDays.firstOrNull()

        when (state.itinerarySectionTab) {
            0 -> ScheduleTabContent(
                plan = plan,
                activeDays = activeDays,
                selectedDay = currentDay,
                onDaySelect = onDaySelect,
            )
            1 -> HotelsTabContent(
                plan = plan,
                activeDays = activeDays,
                selectedDay = currentDay,
                selectedHotelId = currentDay?.let { state.selectedHotelsByDay[it.dayNumber] },
                onDaySelect = onDaySelect,
                onSelectHotel = { dayNum, hotelId -> onSelectHotelForDay(dayNum, hotelId) },
            )
            2 -> DiningTabContent(
                plan = plan,
                activeDays = activeDays,
                selectedDay = currentDay,
                mealSlot = state.selectedMealSlot,
                partySize = state.partySize,
                onDaySelect = onDaySelect,
                onMealSlotSelect = onMealSlotSelect,
            )
            else -> InfoTabContent(plan = plan)
        }
    }
}

@Composable
private fun CostRow(label: String, perPerson: Double) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
    ) {
        Text(label, style = MaterialTheme.typography.bodySmall, color = AtlasColors.MutedInk)
        Text(
            "¥${perPerson.roundToInt()}/人",
            style = MaterialTheme.typography.bodySmall.copy(fontWeight = FontWeight.Medium),
            color = AtlasColors.Ink,
        )
    }
}

@Composable
private fun DayChipRow(
    activeDays: List<DayPlan>,
    selectedDayNumber: Int,
    onDaySelect: (Int) -> Unit,
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .horizontalScroll(rememberScrollState())
            .padding(horizontal = 12.dp, vertical = 6.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        activeDays.forEach { day ->
            val selected = day.dayNumber == selectedDayNumber
            val isExt = day.tier == "extension"
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = when {
                    selected -> AtlasColors.AtlasTeal
                    isExt -> AtlasColors.OchreContainer
                    else -> AtlasColors.CardWhite
                },
                modifier = Modifier
                    .clip(RoundedCornerShape(12.dp))
                    .clickable { onDaySelect(day.dayNumber) },
            ) {
                Column(
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Text(
                        text = "D${day.dayNumber}${if (isExt) " 拓" else ""}",
                        style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                        color = if (selected) Color.White else AtlasColors.Ink,
                    )
                    Text(
                        text = day.cityZh.take(4),
                        style = MaterialTheme.typography.labelSmall,
                        color = if (selected) Color.White.copy(alpha = 0.85f) else AtlasColors.MutedInk,
                    )
                }
            }
        }
    }
}

@Composable
private fun ScheduleTabContent(
    plan: TravelPlan,
    activeDays: List<DayPlan>,
    selectedDay: DayPlan?,
    onDaySelect: (Int) -> Unit,
) {
    Column(modifier = Modifier.fillMaxSize()) {
        DayChipRow(activeDays, selectedDay?.dayNumber ?: 1, onDaySelect)

        if (selectedDay == null) {
            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Text("暂无日程数据")
            }
            return
        }

        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(14.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            item {
                WikimediaPhoto(
                    photoRef = plan.heroPhotos.firstOrNull(),
                    height = 145.dp,
                    caption = "${plan.segmentLabel} · ${selectedDay.cityZh}",
                )
            }
            item {
                EditorialCard {
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        TagPill(
                            text = if (selectedDay.tier == "extension") "拓展日" else "核心日",
                            background = if (selectedDay.tier == "extension") AtlasColors.OchreContainer else AtlasColors.AtlasTealContainer,
                            foreground = if (selectedDay.tier == "extension") Color(0xFF7D5108) else AtlasColors.AtlasTeal,
                        )
                        TagPill(selectedDay.cityZh, AtlasColors.WarmSand)
                    }
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = "Day ${selectedDay.dayNumber} · ${selectedDay.title}",
                        style = MaterialTheme.typography.titleMedium,
                    )
                    Spacer(Modifier.height(4.dp))
                    IntroDetailsBlock(selectedDay.intro, selectedDay.details, initiallyExpanded = true)
                    if (selectedDay.nightStayIntro.isNotBlank()) {
                        Spacer(Modifier.height(6.dp))
                        Text(
                            text = "住宿片区提示：${selectedDay.nightStayIntro}",
                            style = MaterialTheme.typography.labelSmall,
                            color = AtlasColors.AtlasTeal,
                        )
                    }
                }
            }

            items(selectedDay.hourlyBlocks) { block ->
                HourlyBlockCard(block)
            }
        }
    }
}

@Composable
private fun HourlyBlockCard(block: HourlyBlock) {
    val context = LocalContext.current
    val typeColor = when (block.type) {
        "transit" -> AtlasColors.PlatformTrip
        "meal" -> AtlasColors.Terracotta
        "checkin" -> AtlasColors.Ochre
        "drive" -> AtlasColors.AtlasTealLight
        else -> AtlasColors.AtlasTeal
    }
    val typeLabel = when (block.type) {
        "transit" -> "交通"
        "attraction" -> "景点"
        "meal" -> "餐饮"
        "checkin" -> "入住"
        "walk" -> "步行"
        "drive" -> "自驾"
        else -> "自由"
    }

    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        // Vertical timeline rail
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            modifier = Modifier.width(18.dp),
        ) {
            Spacer(Modifier.height(10.dp))
            Box(
                modifier = Modifier
                    .size(12.dp)
                    .clip(CircleShape)
                    .background(typeColor),
            )
            Box(
                modifier = Modifier
                    .width(2.dp)
                    .height(120.dp)
                    .background(AtlasColors.Divider),
            )
        }

        EditorialCard(
            modifier = Modifier.weight(1f),
            contentPadding = 12.dp,
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                    TagPill(block.timeRange, AtlasColors.WarmSand, AtlasColors.Ink)
                    TagPill(typeLabel, typeColor.copy(alpha = 0.14f), typeColor)
                }
                if (block.estimatedCostRmb > 0) {
                    Text(
                        text = "¥${block.estimatedCostRmb.roundToInt()}",
                        style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                        color = AtlasColors.Terracotta,
                    )
                }
            }
            Spacer(Modifier.height(6.dp))
            Text(block.title, style = MaterialTheme.typography.titleSmall)
            if (block.localName.isNotBlank()) {
                Text(block.localName, style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
            }
            Spacer(Modifier.height(4.dp))
            IntroDetailsBlock(block.intro, block.details)

            block.photos.firstOrNull()?.let { photo ->
                Spacer(Modifier.height(8.dp))
                WikimediaPhoto(photoRef = photo, height = 110.dp, cornerRadius = 10.dp)
            }

            // Transit Guide callout
            block.transitGuide?.let { tg ->
                Spacer(Modifier.height(8.dp))
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = AtlasColors.AtlasTealContainer.copy(alpha = 0.55f),
                    modifier = Modifier.fillMaxWidth(),
                ) {
                    Column(
                        modifier = Modifier.padding(10.dp),
                        verticalArrangement = Arrangement.spacedBy(3.dp),
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(5.dp),
                        ) {
                            Icon(Icons.Rounded.Train, null, modifier = Modifier.size(16.dp), tint = AtlasColors.AtlasTeal)
                            Text(
                                text = "${tg.mode} · ${tg.lineName}（${tg.fareLocal} / 约¥${tg.fareRmb.roundToInt()}）",
                                style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                                color = AtlasColors.AtlasTeal,
                            )
                        }
                        Text("购票：${tg.ticketingMethod}", style = MaterialTheme.typography.bodySmall)
                        Text("时刻：${tg.timetable}", style = MaterialTheme.typography.bodySmall)
                        Text("找站口：${tg.boardingSpotFinder}", style = MaterialTheme.typography.bodySmall, color = AtlasColors.Ink)
                        if (tg.referenceUrl.startsWith("http")) {
                            Text(
                                text = "查看时刻/官网 →",
                                style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
                                color = AtlasColors.PlatformTrip,
                                modifier = Modifier.clickable { IntentUtils.openExternalUrl(context, tg.referenceUrl) },
                            )
                        }
                    }
                }
            }

            Spacer(Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedButton(
                    onClick = {
                        IntentUtils.openGoogleMapsPlace(
                            context,
                            block.googleMapsPlaceUrl,
                            block.lat,
                            block.lng,
                            block.title,
                        )
                    },
                    shape = RoundedCornerShape(9.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                ) {
                    Icon(Icons.Rounded.LocationOn, null, modifier = Modifier.size(15.dp))
                    Spacer(Modifier.width(3.dp))
                    Text("地标", style = MaterialTheme.typography.labelSmall)
                }
                OutlinedButton(
                    onClick = {
                        IntentUtils.openGoogleMapsDirections(
                            context,
                            block.googleMapsDirUrl,
                            block.lat,
                            block.lng,
                            block.title,
                        )
                    },
                    shape = RoundedCornerShape(9.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                ) {
                    Icon(Icons.Rounded.Directions, null, modifier = Modifier.size(15.dp))
                    Spacer(Modifier.width(3.dp))
                    Text("导航", style = MaterialTheme.typography.labelSmall)
                }
            }
        }
    }
}

@Composable
private fun HotelsTabContent(
    plan: TravelPlan,
    activeDays: List<DayPlan>,
    selectedDay: DayPlan?,
    selectedHotelId: String?,
    onDaySelect: (Int) -> Unit,
    onSelectHotel: (Int, String) -> Unit,
) {
    val nights = activeDays.dropLast(1).ifEmpty { activeDays }
    val activeNight = nights.firstOrNull { it.dayNumber == selectedDay?.dayNumber } ?: nights.firstOrNull()
    val zone = activeNight?.let { plan.stayZones[it.stayZoneId] } ?: plan.stayZones.values.firstOrNull()
    val hotels = zone?.hotels?.sortedByDescending { it.rating }?.take(8).orEmpty()

    Column(modifier = Modifier.fillMaxSize()) {
        DayChipRow(nights, activeNight?.dayNumber ?: 1, onDaySelect)

        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(14.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            if (zone != null) {
                item {
                    EditorialCard(containerColor = AtlasColors.WarmSand.copy(alpha = 0.7f)) {
                        SectionHeader(
                            title = "${zone.cityZh} · ${zone.areaName}",
                            subtitle = "共 ${hotels.size} 家精选住宿（按评分降序）",
                        )
                        Spacer(Modifier.height(6.dp))
                        IntroDetailsBlock(zone.intro, zone.details)
                    }
                }
            }

            items(hotels, key = { it.id + it.name }) { hotel ->
                val isSelected = selectedHotelId == hotel.id
                HotelCard(
                    hotel = hotel,
                    isSelected = isSelected,
                    onChoose = {
                        activeNight?.let { onSelectHotel(it.dayNumber, hotel.id) }
                    },
                )
            }
        }
    }
}

@Composable
private fun HotelCard(
    hotel: HotelOption,
    isSelected: Boolean,
    onChoose: () -> Unit,
) {
    val context = LocalContext.current
    var showChart by remember(hotel.id) { mutableStateOf(true) }

    EditorialCard(
        borderColor = if (isSelected) AtlasColors.AtlasTeal else AtlasColors.Divider,
        containerColor = if (isSelected) AtlasColors.AtlasTealContainer.copy(alpha = 0.35f) else AtlasColors.CardWhite,
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.Top,
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(hotel.name, style = MaterialTheme.typography.titleMedium)
                if (hotel.localName.isNotBlank()) {
                    Text(hotel.localName, style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                }
            }
            Column(horizontalAlignment = Alignment.End) {
                Text(
                    text = "¥${hotel.minPriceRmb.roundToInt()}–${hotel.maxPriceRmb.roundToInt()}",
                    style = MaterialTheme.typography.titleSmall,
                    color = AtlasColors.Terracotta,
                )
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Rounded.Star, null, modifier = Modifier.size(14.dp), tint = AtlasColors.Ochre)
                    Text(
                        text = "${String.format(Locale.US, "%.1f", hotel.rating)} (${hotel.reviewCount})",
                        style = MaterialTheme.typography.labelSmall,
                    )
                }
            }
        }
        Spacer(Modifier.height(6.dp))
        Row(
            modifier = Modifier.horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            TagPill(hotel.roomType, AtlasColors.AtlasTealContainer, AtlasColors.AtlasTeal)
            if (hotel.isOverBudgetFallback) {
                TagPill("超预算备选", AtlasColors.TerracottaContainer, AtlasColors.Terracotta)
            } else {
                TagPill("50-300RMB高性价比", AtlasColors.RiskLowBg, AtlasColors.RiskLow)
            }
        }
        if (!hotel.fallbackNote.isNullOrBlank()) {
            Spacer(Modifier.height(4.dp))
            Text("说明：${hotel.fallbackNote}", style = MaterialTheme.typography.labelSmall, color = AtlasColors.Terracotta)
        }
        Spacer(Modifier.height(6.dp))
        IntroDetailsBlock(hotel.intro, hotel.details)

        hotel.photos.firstOrNull()?.let { photo ->
            Spacer(Modifier.height(8.dp))
            WikimediaPhoto(photoRef = photo, height = 120.dp)
        }

        Spacer(Modifier.height(10.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(
                text = "4平台 12个月历史价格曲线",
                style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                color = AtlasColors.AtlasTeal,
            )
            Text(
                text = if (showChart) "隐藏图表" else "展开图表",
                style = MaterialTheme.typography.labelSmall,
                color = AtlasColors.AtlasTeal,
                modifier = Modifier.clickable { showChart = !showChart },
            )
        }
        AnimatedVisibility(visible = showChart) {
            Column(modifier = Modifier.padding(top = 6.dp)) {
                HotelPriceChartCanvas(hotel.priceTrends12M)
            }
        }

        Spacer(Modifier.height(10.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            BookingChip("Trip", AtlasColors.PlatformTrip, hotel.bookingLinks.trip, context)
            BookingChip("携程", AtlasColors.PlatformCtrip, hotel.bookingLinks.ctrip, context)
            BookingChip("飞猪", AtlasColors.PlatformFliggy, hotel.bookingLinks.fliggy, context)
            BookingChip("Agoda", AtlasColors.PlatformAgoda, hotel.bookingLinks.agoda, context)
        }
        Spacer(Modifier.height(8.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(
                onClick = onChoose,
                modifier = Modifier.weight(1f),
                colors = ButtonDefaults.buttonColors(
                    containerColor = if (isSelected) AtlasColors.ScoreHigh else AtlasColors.AtlasTeal,
                ),
                shape = RoundedCornerShape(10.dp),
            ) {
                Text(if (isSelected) "已选为当晚住宿" else "选为当晚住宿（更新预算）", style = MaterialTheme.typography.labelSmall)
            }
            OutlinedButton(
                onClick = {
                    IntentUtils.openGoogleMapsPlace(context, hotel.googleMapsUrl, hotel.lat, hotel.lng, hotel.name)
                },
                shape = RoundedCornerShape(10.dp),
            ) {
                Icon(Icons.Rounded.LocationOn, null, modifier = Modifier.size(15.dp))
            }
        }
    }
}

@Composable
private fun BookingChip(
    label: String,
    color: Color,
    url: String,
    context: android.content.Context,
) {
    Surface(
        shape = RoundedCornerShape(8.dp),
        color = color.copy(alpha = 0.12f),
        modifier = Modifier
            .clip(RoundedCornerShape(8.dp))
            .clickable { IntentUtils.openExternalUrl(context, url) },
    ) {
        Text(
            text = "$label 预订",
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
            style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
            color = color,
        )
    }
}

@Composable
private fun DiningTabContent(
    plan: TravelPlan,
    activeDays: List<DayPlan>,
    selectedDay: DayPlan?,
    mealSlot: String,
    partySize: Int,
    onDaySelect: (Int) -> Unit,
    onMealSlotSelect: (String) -> Unit,
) {
    val slotIds = when (mealSlot) {
        "breakfast" -> selectedDay?.meals?.breakfast
        "dinner" -> selectedDay?.meals?.dinner
        else -> selectedDay?.meals?.lunch
    }.orEmpty()
    val restaurants = slotIds.mapNotNull { plan.restaurants[it] }
        .ifEmpty { plan.restaurants.values.filter { it.mealTypes.contains(mealSlot) }.take(8) }
        .sortedByDescending { it.googleRating }

    Column(modifier = Modifier.fillMaxSize()) {
        DayChipRow(activeDays, selectedDay?.dayNumber ?: 1, onDaySelect)

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 2.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            listOf("breakfast" to "早餐", "lunch" to "午餐", "dinner" to "晚餐").forEach { (key, label) ->
                FilterChip(
                    selected = mealSlot == key,
                    onClick = { onMealSlotSelect(key) },
                    label = { Text(label) },
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = AtlasColors.Terracotta,
                        selectedLabelColor = Color.White,
                    ),
                )
            }
        }

        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(14.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            items(restaurants, key = { it.id + it.name }) { r ->
                RestaurantCard(r, partySize)
            }
        }
    }
}

@Composable
private fun RestaurantCard(r: Restaurant, partySize: Int) {
    val context = LocalContext.current
    val orderPlan = r.orderingPlans[partySize.toString()] ?: r.orderingPlans.values.firstOrNull()

    EditorialCard {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.Top,
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(r.name, style = MaterialTheme.typography.titleMedium)
                if (r.localName.isNotBlank()) {
                    Text(r.localName, style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                }
            }
            Column(horizontalAlignment = Alignment.End) {
                Text("人均 ¥${r.avgPriceRmb.roundToInt()}", style = MaterialTheme.typography.titleSmall, color = AtlasColors.RiskLow)
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Rounded.Star, null, modifier = Modifier.size(14.dp), tint = AtlasColors.Ochre)
                    Text(
                        "${String.format(Locale.US, "%.1f", r.googleRating)} (${r.googleReviewCount})",
                        style = MaterialTheme.typography.labelSmall,
                    )
                }
            }
        }
        Spacer(Modifier.height(6.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            TagPill(r.cuisineType, AtlasColors.WarmSand)
            TagPill(r.cityZh, AtlasColors.AtlasTealContainer, AtlasColors.AtlasTeal)
        }
        Spacer(Modifier.height(6.dp))
        IntroDetailsBlock(r.intro, r.details)

        if (r.googleReviewExcerpt.isNotBlank()) {
            Spacer(Modifier.height(6.dp))
            Surface(
                shape = RoundedCornerShape(10.dp),
                color = AtlasColors.OchreContainer.copy(alpha = 0.6f),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Column(modifier = Modifier.padding(9.dp)) {
                    Text("“${r.googleReviewExcerpt}”", style = MaterialTheme.typography.bodySmall, color = AtlasColors.Ink)
                    if (r.reviewSources.isNotEmpty()) {
                        Text(
                            text = "来源：${r.reviewSources.joinToString(" · ")}",
                            style = MaterialTheme.typography.labelSmall,
                            color = AtlasColors.MutedInk,
                        )
                    }
                }
            }
        }

        r.photos.firstOrNull()?.let { photo ->
            Spacer(Modifier.height(8.dp))
            WikimediaPhoto(photoRef = photo, height = 110.dp)
        }

        if (orderPlan != null) {
            Spacer(Modifier.height(10.dp))
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = AtlasColors.Parchment,
                modifier = Modifier.fillMaxWidth(),
            ) {
                Column(
                    modifier = Modifier.padding(10.dp),
                    verticalArrangement = Arrangement.spacedBy(4.dp),
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                    ) {
                        Text(
                            text = "${partySize} 人推荐点菜方案",
                            style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                            color = AtlasColors.AtlasTeal,
                        )
                        Text(
                            text = "共 ¥${orderPlan.totalRmb.roundToInt()}（¥${orderPlan.perPersonRmb.roundToInt()}/人）",
                            style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
                            color = AtlasColors.Terracotta,
                        )
                    }
                    orderPlan.dishes.forEach { d ->
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                        ) {
                            Text(
                                text = "${d.nameZh} (${d.portion})",
                                style = MaterialTheme.typography.bodySmall,
                                modifier = Modifier.weight(1f),
                            )
                            Text("¥${d.priceRmb.roundToInt()}", style = MaterialTheme.typography.bodySmall, color = AtlasColors.MutedInk)
                        }
                    }
                    if (orderPlan.orderingTip.isNotBlank()) {
                        Text(
                            text = "提示：${orderPlan.orderingTip}",
                            style = MaterialTheme.typography.labelSmall,
                            color = AtlasColors.MutedInk,
                        )
                    }
                }
            }
        }

        Spacer(Modifier.height(8.dp))
        OutlinedButton(
            onClick = { IntentUtils.openGoogleMapsPlace(context, r.googleMapsUrl, r.lat, r.lng, r.name) },
            shape = RoundedCornerShape(10.dp),
        ) {
            Icon(Icons.Rounded.LocationOn, null, modifier = Modifier.size(16.dp))
            Spacer(Modifier.width(4.dp))
            Text("在 Google Maps 打开店铺", style = MaterialTheme.typography.labelSmall)
        }
    }
}

@Composable
private fun InfoTabContent(plan: TravelPlan) {
    val context = LocalContext.current

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(14.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        // Wuhan departure options
        item {
            EditorialCard {
                SectionHeader(title = "武汉出发交通方案")
                Spacer(Modifier.height(6.dp))
                IntroDetailsBlock(plan.wuhanDeparture.intro, plan.wuhanDeparture.details, initiallyExpanded = true)
                Spacer(Modifier.height(8.dp))
                plan.wuhanDeparture.options.forEach { opt ->
                    Surface(
                        shape = RoundedCornerShape(10.dp),
                        color = AtlasColors.WarmSand.copy(alpha = 0.6f),
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 3.dp),
                    ) {
                        Column(modifier = Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                            ) {
                                Text("${opt.mode} · ${opt.route}", style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold))
                                Text("约¥${opt.roundTripRmb.roundToInt()}", style = MaterialTheme.typography.labelMedium, color = AtlasColors.Terracotta)
                            }
                            Text("${opt.carriers} · ${opt.duration}", style = MaterialTheme.typography.bodySmall, color = AtlasColors.MutedInk)
                            Text(opt.tips, style = MaterialTheme.typography.bodySmall)
                        }
                    }
                }
            }
        }

        // Self-drive comparison if present
        plan.selfDriveGuide?.let { sd ->
            item {
                EditorialCard(
                    containerColor = AtlasColors.OchreContainer.copy(alpha = 0.45f),
                    borderColor = AtlasColors.Ochre.copy(alpha = 0.4f),
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Icon(Icons.Rounded.DirectionsCar, null, tint = AtlasColors.AtlasTeal)
                        Text("中国自驾：枢纽租车 vs 武汉直开", style = MaterialTheme.typography.titleSmall, color = AtlasColors.AtlasTeal)
                    }
                    Spacer(Modifier.height(6.dp))
                    IntroDetailsBlock(sd.intro, sd.details, initiallyExpanded = true)
                    Spacer(Modifier.height(8.dp))
                    Text(
                        text = "枢纽租车（${sd.hubCity}）：${sd.recommendedVehicle} · 日租约¥${sd.dailyRentalRmb.roundToInt()} · 总里程 ${sd.totalDrivingKm.roundToInt()}km · 油费¥${sd.estimatedFuelRmb.roundToInt()} / 过路费¥${sd.estimatedTollsRmb.roundToInt()}",
                        style = MaterialTheme.typography.bodySmall,
                    )
                    Spacer(Modifier.height(6.dp))
                    Surface(shape = RoundedCornerShape(10.dp), color = AtlasColors.CardWhite, modifier = Modifier.fillMaxWidth()) {
                        Column(modifier = Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                            val cmp = sd.wuhanDirectDriveComparison
                            Text("武汉直接开车对比", style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold), color = AtlasColors.Terracotta)
                            Text("线路：${cmp.highwayRoute}", style = MaterialTheme.typography.bodySmall)
                            Text("里程约 ${cmp.totalKmFromWuhan.roundToInt()}km · 多耗时 ${cmp.extraDrivingDays} 天 · 过路¥${cmp.estimatedTollsRmb.roundToInt()} / 油费¥${cmp.estimatedFuelRmb.roundToInt()}", style = MaterialTheme.typography.bodySmall)
                            Text("结论：${cmp.verdict}", style = MaterialTheme.typography.bodySmall.copy(fontWeight = FontWeight.SemiBold), color = AtlasColors.AtlasTeal)
                        }
                    }
                    Spacer(Modifier.height(6.dp))
                    Text("路况：${sd.roadConditions}", style = MaterialTheme.typography.bodySmall)
                    Text("海拔与安全：${sd.altitudeAndSafetyTips}", style = MaterialTheme.typography.bodySmall, color = AtlasColors.MutedInk)
                }
            }
        }

        // SIM cards
        item {
            EditorialCard {
                SectionHeader(title = "当地电话卡 / eSIM 对比")
                Spacer(Modifier.height(8.dp))
                plan.simOptions.forEach { sim ->
                    Surface(
                        shape = RoundedCornerShape(10.dp),
                        color = AtlasColors.WarmSand.copy(alpha = 0.55f),
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 3.dp),
                    ) {
                        Column(modifier = Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                            ) {
                                Text("${sim.channel} · ${sim.provider}", style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold))
                                Text("¥${sim.priceRmb.roundToInt()}", style = MaterialTheme.typography.labelMedium, color = AtlasColors.Terracotta)
                            }
                            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                TagPill("${sim.dataPlan}/${sim.validityDays}天", AtlasColors.CardWhite)
                                TagPill("难度 ${"★".repeat(sim.difficulty.coerceIn(1, 5))}", AtlasColors.OchreContainer, Color(0xFF7D5108))
                                if (sim.realNameRequired) TagPill("需实名", AtlasColors.TerracottaContainer, AtlasColors.Terracotta)
                            }
                            Text(sim.intro, style = MaterialTheme.typography.bodySmall)
                            if (sim.purchaseLink.startsWith("http")) {
                                Text(
                                    text = "打开购买/参考链接 →",
                                    style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
                                    color = AtlasColors.PlatformTrip,
                                    modifier = Modifier.clickable { IntentUtils.openExternalUrl(context, sim.purchaseLink) },
                                )
                            }
                        }
                    }
                }
            }
        }

        // Foreigner restrictions
        item {
            EditorialCard {
                SectionHeader(title = "外国人限制与行前须知")
                Spacer(Modifier.height(6.dp))
                IntroDetailsBlock(plan.foreignerRestrictions.intro, plan.foreignerRestrictions.details, initiallyExpanded = true)
                Spacer(Modifier.height(8.dp))
                Text("签证：${plan.foreignerRestrictions.visaPolicy}", style = MaterialTheme.typography.bodySmall)
                Text("驾照：${plan.foreignerRestrictions.drivingLicensePolicy}", style = MaterialTheme.typography.bodySmall)
                Text("支付：${plan.foreignerRestrictions.paymentAndCash}", style = MaterialTheme.typography.bodySmall)
                Text("App/语言壁垒：${plan.foreignerRestrictions.localAppBarriers}", style = MaterialTheme.typography.bodySmall)
                if (plan.foreignerRestrictions.permitsAndSafetyTips.isNotEmpty()) {
                    Spacer(Modifier.height(4.dp))
                    plan.foreignerRestrictions.permitsAndSafetyTips.forEach { tip ->
                        Text("• $tip", style = MaterialTheme.typography.bodySmall, color = AtlasColors.MutedInk)
                    }
                }
            }
        }

        // 4 seasons
        item {
            EditorialCard {
                SectionHeader(
                    title = "四季气候与淡旺季",
                    subtitle = "最佳时间：${plan.seasons.bestSeason}",
                )
                Spacer(Modifier.height(6.dp))
                listOf(
                    "春" to plan.seasons.spring,
                    "夏" to plan.seasons.summer,
                    "秋" to plan.seasons.autumn,
                    "冬" to plan.seasons.winter,
                ).forEach { (label, s) ->
                    Surface(
                        shape = RoundedCornerShape(10.dp),
                        color = AtlasColors.Parchment,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 3.dp),
                    ) {
                        Column(modifier = Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                            ) {
                                Text("$label · ${s.intro}", style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold))
                                Text("${s.tempRangeC} · ${s.priceIndex}", style = MaterialTheme.typography.labelSmall, color = AtlasColors.AtlasTeal)
                            }
                            Text(s.details, style = MaterialTheme.typography.bodySmall, color = AtlasColors.MutedInk)
                            Text("看点：${s.highlights}（客流：${s.crowdLevel}）", style = MaterialTheme.typography.labelSmall, color = AtlasColors.Ink)
                        }
                    }
                }
            }
        }
    }
}
