package com.wuhanatlas.app.ui.screens

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Send
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.CameraAlt
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.ContentCopy
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.PhotoLibrary
import androidx.compose.material.icons.rounded.Translate
import androidx.compose.material.icons.rounded.WarningAmber
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Slider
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
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.wuhanatlas.app.data.AiProvider
import com.wuhanatlas.app.data.AppSettings
import com.wuhanatlas.app.data.BilingualCard
import com.wuhanatlas.app.data.IntentUtils
import com.wuhanatlas.app.ui.AtlasUiState
import com.wuhanatlas.app.ui.components.EditorialCard
import com.wuhanatlas.app.ui.components.SectionHeader
import com.wuhanatlas.app.ui.components.TagPill
import com.wuhanatlas.app.ui.theme.AtlasColors
import java.io.ByteArrayOutputStream
import kotlin.math.roundToInt

@Composable
fun GeminiHubScreen(
    state: AtlasUiState,
    settings: AppSettings,
    visionSupported: Boolean,
    onSubTabChange: (Int) -> Unit,
    onGenCountryChange: (String) -> Unit,
    onGenDaysChange: (Int) -> Unit,
    onGenFocusChange: (String) -> Unit,
    onGeneratePlan: () -> Unit,
    onOpenPlan: (String) -> Unit,
    onDeleteGeneratedPlan: (String) -> Unit,
    onToggleAttachContext: () -> Unit,
    onSendChat: (String) -> Unit,
    onGenerateCard: (String) -> Unit,
    onDismissCard: () -> Unit,
    onVisionModeChange: (String) -> Unit,
    onAnalyzeImage: (ByteArray, String) -> Unit,
    onPartySizeChange: (Int) -> Unit,
    onGoSettings: () -> Unit,
) {
    val activeKeyPresent = when (settings.provider) {
        AiProvider.GEMINI -> settings.geminiApiKey.isNotBlank()
        AiProvider.OPENAI_COMPAT -> settings.openaiApiKey.isNotBlank()
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(AtlasColors.Parchment),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Column {
                Text("Gemini 助手", style = MaterialTheme.typography.headlineMedium, color = AtlasColors.AtlasTeal)
                Text(
                    text = if (settings.provider == AiProvider.GEMINI) "当前：Gemini (${settings.geminiModel})"
                    else "当前：兼容模式 (${settings.openaiModel})",
                    style = MaterialTheme.typography.labelSmall,
                    color = AtlasColors.MutedInk,
                )
            }
            if (!activeKeyPresent) {
                Surface(
                    shape = RoundedCornerShape(999.dp),
                    color = AtlasColors.TerracottaContainer,
                    modifier = Modifier.clickable { onGoSettings() },
                ) {
                    Text(
                        "去填写 Key →",
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp),
                        style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
                        color = AtlasColors.Terracotta,
                    )
                }
            }
        }

        val tabs = listOf("按需生成", "旅行副驾驶", "拍照识图")
        TabRow(
            selectedTabIndex = state.geminiSubTab,
            containerColor = AtlasColors.Parchment,
            contentColor = AtlasColors.AtlasTeal,
        ) {
            tabs.forEachIndexed { idx, label ->
                Tab(
                    selected = state.geminiSubTab == idx,
                    onClick = { onSubTabChange(idx) },
                    text = { Text(label, style = MaterialTheme.typography.labelMedium) },
                )
            }
        }

        when (state.geminiSubTab) {
            0 -> GeneratePlanTab(
                state = state,
                onCountryChange = onGenCountryChange,
                onDaysChange = onGenDaysChange,
                onFocusChange = onGenFocusChange,
                onGenerate = onGeneratePlan,
                onOpenPlan = onOpenPlan,
                onDeletePlan = onDeleteGeneratedPlan,
            )
            1 -> CopilotChatTab(
                state = state,
                onToggleContext = onToggleAttachContext,
                onSend = onSendChat,
                onGenerateCard = onGenerateCard,
            )
            else -> VisionLensTab(
                state = state,
                visionSupported = visionSupported,
                onModeChange = onVisionModeChange,
                onPartySizeChange = onPartySizeChange,
                onAnalyze = onAnalyzeImage,
                onGoSettings = onGoSettings,
            )
        }
    }

    state.bilingualCard?.let { card ->
        FullscreenBilingualCardDialog(card = card, onDismiss = onDismissCard)
    }
}

@Composable
private fun GeneratePlanTab(
    state: AtlasUiState,
    onCountryChange: (String) -> Unit,
    onDaysChange: (Int) -> Unit,
    onFocusChange: (String) -> Unit,
    onGenerate: () -> Unit,
    onOpenPlan: (String) -> Unit,
    onDeletePlan: (String) -> Unit,
) {
    val generatedPlans = state.planIndex.filter { it.source == "generated" }
    val focuses = listOf("高性价比人文与自然兼顾", "极致穷游", "自驾风光摄影", "美食打卡", "轻松慢游")

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        item {
            EditorialCard {
                SectionHeader(
                    title = "任意国家 7~15 天行程生成",
                    subtitle = "生成后自动保存在本地，离线可随时打开并融入地图",
                )
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    value = state.genCountryInput,
                    onValueChange = onCountryChange,
                    modifier = Modifier.fillMaxWidth(),
                    label = { Text("目的地国家或地区") },
                    placeholder = { Text("例如：挪威罗弗敦、秘鲁、新西兰南岛、摩洛哥") },
                    singleLine = true,
                    shape = RoundedCornerShape(12.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = AtlasColors.AtlasTeal,
                    ),
                )
                Spacer(Modifier.height(10.dp))
                Text(
                    "目标天数：${state.genDaysHint} 天",
                    style = MaterialTheme.typography.labelMedium,
                    color = AtlasColors.AtlasTeal,
                )
                Slider(
                    value = state.genDaysHint.toFloat(),
                    onValueChange = { onDaysChange(it.roundToInt()) },
                    valueRange = 7f..15f,
                    steps = 7,
                )
                Spacer(Modifier.height(4.dp))
                Text("风格偏好：", style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                Row(
                    modifier = Modifier.horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                ) {
                    focuses.forEach { f ->
                        FilterChip(
                            selected = state.genFocus == f,
                            onClick = { onFocusChange(f) },
                            label = { Text(f, style = MaterialTheme.typography.labelSmall) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = AtlasColors.AtlasTeal,
                                selectedLabelColor = Color.White,
                            ),
                        )
                    }
                }
                if (!state.genError.isNullOrBlank()) {
                    Spacer(Modifier.height(8.dp))
                    Text(state.genError, style = MaterialTheme.typography.bodySmall, color = AtlasColors.RiskHigh)
                }
                Spacer(Modifier.height(12.dp))
                Button(
                    onClick = onGenerate,
                    enabled = !state.isGeneratingPlan,
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(containerColor = AtlasColors.Terracotta),
                    shape = RoundedCornerShape(12.dp),
                ) {
                    if (state.isGeneratingPlan) {
                        CircularProgressIndicator(modifier = Modifier.size(18.dp), color = Color.White, strokeWidth = 2.dp)
                        Spacer(Modifier.width(8.dp))
                        Text("正在生成完整 JSON 行程…（约15-40秒）")
                    } else {
                        Icon(Icons.Rounded.AutoAwesome, null, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(6.dp))
                        Text("生成并保存到本地")
                    }
                }
            }
        }

        item {
            Text(
                text = "已生成的本地方案（${generatedPlans.size}）",
                style = MaterialTheme.typography.titleSmall,
                color = AtlasColors.AtlasTeal,
            )
        }

        if (generatedPlans.isEmpty()) {
            item {
                Text(
                    "暂无 AI 生成记录。输入任意国家生成后，将持久化保存在应用私有目录中。",
                    style = MaterialTheme.typography.bodySmall,
                    color = AtlasColors.MutedInk,
                )
            }
        } else {
            items(generatedPlans, key = { it.slug }) { entry ->
                EditorialCard(
                    modifier = Modifier.clickable { onOpenPlan(entry.slug) },
                    contentPadding = 12.dp,
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                TagPill(entry.countryNameZh, AtlasColors.AtlasTealContainer, AtlasColors.AtlasTeal)
                                TagPill("${entry.daysCount}天", AtlasColors.WarmSand)
                            }
                            Spacer(Modifier.height(4.dp))
                            Text(entry.title, style = MaterialTheme.typography.titleSmall)
                            Text(
                                "7日约¥${entry.estimated7DayTotalRmb.roundToInt()}/人 · 点击立即打开",
                                style = MaterialTheme.typography.labelSmall,
                                color = AtlasColors.MutedInk,
                            )
                        }
                        IconButton(onClick = { onDeletePlan(entry.slug) }) {
                            Icon(Icons.Rounded.DeleteOutline, "删除", tint = AtlasColors.MutedInk)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun CopilotChatTab(
    state: AtlasUiState,
    onToggleContext: () -> Unit,
    onSend: (String) -> Unit,
    onGenerateCard: (String) -> Unit,
) {
    var inputText by remember { mutableStateOf("") }
    var cardInput by remember { mutableStateOf("请带我去最近的地铁站，按表计价，谢谢。") }

    Column(modifier = Modifier.fillMaxSize()) {
        // Attached context toggle
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 6.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            val ctxLabel = buildString {
                append(state.selectedCountry?.nameZh ?: "未选国家")
                state.selectedPlan?.let { append(" · D${state.selectedDayNumber}") }
                append(" · ${state.partySize}人")
            }
            FilterChip(
                selected = state.attachContextToChat,
                onClick = onToggleContext,
                label = { Text("上下文：$ctxLabel", style = MaterialTheme.typography.labelSmall) },
                colors = FilterChipDefaults.filterChipColors(
                    selectedContainerColor = AtlasColors.AtlasTealContainer,
                    selectedLabelColor = AtlasColors.AtlasTeal,
                ),
            )
        }

        // Chat messages
        LazyColumn(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .padding(horizontal = 14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
            contentPadding = PaddingValues(vertical = 8.dp),
        ) {
            items(state.chatMessages, key = { it.id }) { msg ->
                val isUser = msg.role == "user"
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = if (isUser) Arrangement.End else Arrangement.Start,
                ) {
                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = if (isUser) AtlasColors.AtlasTeal else AtlasColors.CardWhite,
                        shadowElevation = 0.5.dp,
                        modifier = Modifier.padding(
                            start = if (isUser) 48.dp else 0.dp,
                            end = if (isUser) 0.dp else 48.dp,
                        ),
                    ) {
                        Text(
                            text = msg.text,
                            modifier = Modifier.padding(12.dp),
                            style = MaterialTheme.typography.bodyMedium,
                            color = if (isUser) Color.White else AtlasColors.Ink,
                        )
                    }
                }
            }
            if (state.isChatLoading) {
                item {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        CircularProgressIndicator(modifier = Modifier.size(16.dp), strokeWidth = 2.dp)
                        Text("正在思考…", style = MaterialTheme.typography.bodySmall, color = AtlasColors.MutedInk)
                    }
                }
            }
        }

        // Quick prompts + bilingual card launcher
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(AtlasColors.WarmSand.copy(alpha = 0.55f))
                .padding(10.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            Row(
                modifier = Modifier.horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
            ) {
                listOf("当地防坑提醒", "雨天室内备选", "砍价与小费规矩", "紧急求助电话").forEach { prompt ->
                    Surface(
                        shape = RoundedCornerShape(999.dp),
                        color = AtlasColors.CardWhite,
                        modifier = Modifier.clickable { onSend(prompt) },
                    ) {
                        Text(prompt, modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp), style = MaterialTheme.typography.labelSmall)
                    }
                }
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                OutlinedTextField(
                    value = inputText,
                    onValueChange = { inputText = it },
                    modifier = Modifier.weight(1f),
                    placeholder = { Text("问交通、餐馆、砍价或临时改行程…", style = MaterialTheme.typography.bodySmall) },
                    singleLine = true,
                    shape = RoundedCornerShape(12.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedContainerColor = AtlasColors.CardWhite,
                        unfocusedContainerColor = AtlasColors.CardWhite,
                    ),
                )
                IconButton(
                    onClick = {
                        val toSend = inputText
                        inputText = ""
                        onSend(toSend)
                    },
                    enabled = inputText.isNotBlank() && !state.isChatLoading,
                ) {
                    Icon(Icons.AutoMirrored.Rounded.Send, "发送", tint = AtlasColors.AtlasTeal)
                }
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                OutlinedTextField(
                    value = cardInput,
                    onValueChange = { cardInput = it },
                    modifier = Modifier.weight(1f),
                    placeholder = { Text("输入要展示给当地人的话", style = MaterialTheme.typography.labelSmall) },
                    singleLine = true,
                    shape = RoundedCornerShape(10.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedContainerColor = AtlasColors.CardWhite,
                        unfocusedContainerColor = AtlasColors.CardWhite,
                    ),
                )
                Button(
                    onClick = { onGenerateCard(cardInput) },
                    enabled = !state.isGeneratingCard,
                    colors = ButtonDefaults.buttonColors(containerColor = AtlasColors.Terracotta),
                    shape = RoundedCornerShape(10.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 8.dp),
                ) {
                    if (state.isGeneratingCard) {
                        CircularProgressIndicator(modifier = Modifier.size(16.dp), color = Color.White, strokeWidth = 2.dp)
                    } else {
                        Icon(Icons.Rounded.Translate, null, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(4.dp))
                        Text("双语卡", style = MaterialTheme.typography.labelSmall)
                    }
                }
            }
        }
    }
}

@Composable
private fun FullscreenBilingualCardDialog(
    card: BilingualCard,
    onDismiss: () -> Unit,
) {
    val context = LocalContext.current
    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false),
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(AtlasColors.AtlasTeal)
                .padding(24.dp),
            verticalArrangement = Arrangement.SpaceBetween,
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                TagPill(
                    text = card.localLanguage.ifBlank { "双语沟通卡" },
                    background = Color.White.copy(alpha = 0.16f),
                    foreground = Color.White,
                )
                IconButton(onClick = onDismiss) {
                    Icon(Icons.Rounded.Close, "关闭", tint = Color.White)
                }
            }

            Column(
                modifier = Modifier.fillMaxWidth(),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(18.dp),
            ) {
                Text(
                    text = card.localText,
                    fontSize = 34.sp,
                    lineHeight = 44.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color.White,
                    textAlign = TextAlign.Center,
                )
                if (card.pronunciation.isNotBlank()) {
                    Text(
                        text = "读音：${card.pronunciation}",
                        fontSize = 16.sp,
                        color = AtlasColors.OchreContainer,
                        textAlign = TextAlign.Center,
                    )
                }
                Box(
                    modifier = Modifier
                        .fillMaxWidth(0.5f)
                        .height(1.dp)
                        .background(Color.White.copy(alpha = 0.3f)),
                )
                Text(
                    text = card.zhText,
                    fontSize = 20.sp,
                    color = Color.White.copy(alpha = 0.92f),
                    textAlign = TextAlign.Center,
                )
                if (card.usageTip.isNotBlank()) {
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = Color.White.copy(alpha = 0.12f),
                    ) {
                        Text(
                            text = "提示：${card.usageTip}",
                            modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp),
                            style = MaterialTheme.typography.bodySmall,
                            color = Color.White.copy(alpha = 0.9f),
                            textAlign = TextAlign.Center,
                        )
                    }
                }
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                OutlinedButton(
                    onClick = { IntentUtils.copyToClipboard(context, "双语卡", "${card.localText}\n(${card.zhText})") },
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White),
                ) {
                    Icon(Icons.Rounded.ContentCopy, null, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(4.dp))
                    Text("复制文字")
                }
                Button(
                    onClick = onDismiss,
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.buttonColors(containerColor = AtlasColors.Terracotta),
                ) {
                    Text("完成关闭")
                }
            }
        }
    }
}

@Composable
private fun VisionLensTab(
    state: AtlasUiState,
    visionSupported: Boolean,
    onModeChange: (String) -> Unit,
    onPartySizeChange: (Int) -> Unit,
    onAnalyze: (ByteArray, String) -> Unit,
    onGoSettings: () -> Unit,
) {
    val context = LocalContext.current
    var previewBitmap by remember { mutableStateOf<Bitmap?>(null) }
    var imageBytes by remember { mutableStateOf<ByteArray?>(null) }
    var extraPrompt by remember { mutableStateOf("") }

    val cameraLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.TakePicturePreview(),
    ) { bmp ->
        if (bmp != null) {
            previewBitmap = bmp
            imageBytes = compressBitmapToJpeg(bmp)
        }
    }

    val galleryLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.PickVisualMedia(),
    ) { uri ->
        if (uri != null) {
            runCatching {
                context.contentResolver.openInputStream(uri)?.use { stream ->
                    BitmapFactory.decodeStream(stream)
                }
            }.getOrNull()?.let { bmp ->
                previewBitmap = bmp
                imageBytes = compressBitmapToJpeg(bmp)
            }
        }
    }

    val modes = listOf("识别菜单并按1~4人点菜", "识别站牌或车票", "自由翻译")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        if (!visionSupported) {
            EditorialCard(
                containerColor = AtlasColors.OchreContainer,
                borderColor = AtlasColors.Ochre,
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    Icon(Icons.Rounded.WarningAmber, null, tint = Color(0xFF7D5108))
                    Text(
                        text = "当前模型为纯文本模式，不支持识图。请前往「设置」切换为 Gemini 2.5 Flash/Pro 或 GPT-4o 视觉模型。",
                        style = MaterialTheme.typography.bodySmall,
                        color = Color(0xFF6B4408),
                        modifier = Modifier.weight(1f),
                    )
                }
                Spacer(Modifier.height(6.dp))
                OutlinedButton(onClick = onGoSettings) { Text("前往设置切换模型") }
            }
        }

        EditorialCard {
            SectionHeader(
                title = "拍照识菜单 / 路牌 / 车票",
                subtitle = "自动翻译并估算人民币价格，支持 1~4 人点菜建议",
            )
            Spacer(Modifier.height(10.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Button(
                    onClick = { cameraLauncher.launch(null) },
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.buttonColors(containerColor = AtlasColors.AtlasTeal),
                    shape = RoundedCornerShape(10.dp),
                ) {
                    Icon(Icons.Rounded.CameraAlt, null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(5.dp))
                    Text("拍照")
                }
                OutlinedButton(
                    onClick = {
                        galleryLauncher.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
                    },
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(10.dp),
                ) {
                    Icon(Icons.Rounded.PhotoLibrary, null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(5.dp))
                    Text("从相册选图")
                }
            }

            previewBitmap?.let { bmp ->
                Spacer(Modifier.height(10.dp))
                Image(
                    bitmap = bmp.asImageBitmap(),
                    contentDescription = "待识别图片",
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(190.dp)
                        .clip(RoundedCornerShape(12.dp)),
                    contentScale = ContentScale.Crop,
                )
            }

            Spacer(Modifier.height(10.dp))
            Text("识别模式：", style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
            Row(
                modifier = Modifier.horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
            ) {
                modes.forEach { m ->
                    FilterChip(
                        selected = state.visionMode == m,
                        onClick = { onModeChange(m) },
                        label = { Text(m, style = MaterialTheme.typography.labelSmall) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = AtlasColors.AtlasTeal,
                            selectedLabelColor = Color.White,
                        ),
                    )
                }
            }

            Spacer(Modifier.height(4.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                Text("人数：", style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                (1..4).forEach { count ->
                    FilterChip(
                        selected = state.partySize == count,
                        onClick = { onPartySizeChange(count) },
                        label = { Text("${count}人", style = MaterialTheme.typography.labelSmall) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = AtlasColors.Terracotta,
                            selectedLabelColor = Color.White,
                        ),
                    )
                }
            }

            OutlinedTextField(
                value = extraPrompt,
                onValueChange = { extraPrompt = it },
                modifier = Modifier.fillMaxWidth(),
                label = { Text("补充要求（可选）") },
                placeholder = { Text("例如：不吃香菜、预算总共150元内、我想去机场线") },
                singleLine = true,
                shape = RoundedCornerShape(10.dp),
            )

            Spacer(Modifier.height(10.dp))
            Button(
                onClick = {
                    val bytes = imageBytes ?: return@Button
                    onAnalyze(bytes, extraPrompt)
                },
                enabled = imageBytes != null && !state.isVisionLoading,
                modifier = Modifier.fillMaxWidth(),
                colors = ButtonDefaults.buttonColors(containerColor = AtlasColors.Terracotta),
                shape = RoundedCornerShape(12.dp),
            ) {
                if (state.isVisionLoading) {
                    CircularProgressIndicator(modifier = Modifier.size(18.dp), color = Color.White, strokeWidth = 2.dp)
                    Spacer(Modifier.width(8.dp))
                    Text("正在识图分析…")
                } else {
                    Icon(Icons.Rounded.AutoAwesome, null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("开始 Gemini Vision 识别")
                }
            }
        }

        state.visionError?.let { err ->
            EditorialCard(containerColor = AtlasColors.RiskHighBg, borderColor = AtlasColors.RiskHigh) {
                Text(err, style = MaterialTheme.typography.bodySmall, color = AtlasColors.RiskHigh)
            }
        }

        state.visionResult?.let { result ->
            EditorialCard {
                SectionHeader(title = "识图分析结果")
                Spacer(Modifier.height(6.dp))
                Text(result, style = MaterialTheme.typography.bodyMedium, color = AtlasColors.Ink)
            }
        }
    }
}

private fun compressBitmapToJpeg(src: Bitmap, maxDim: Int = 1280): ByteArray {
    val scale = minOf(1f, maxDim.toFloat() / maxOf(src.width, src.height).coerceAtLeast(1))
    val resized = if (scale < 1f) {
        Bitmap.createScaledBitmap(
            src,
            (src.width * scale).toInt().coerceAtLeast(1),
            (src.height * scale).toInt().coerceAtLeast(1),
            true,
        )
    } else {
        src
    }
    val out = ByteArrayOutputStream()
    resized.compress(Bitmap.CompressFormat.JPEG, 82, out)
    return out.toByteArray()
}
