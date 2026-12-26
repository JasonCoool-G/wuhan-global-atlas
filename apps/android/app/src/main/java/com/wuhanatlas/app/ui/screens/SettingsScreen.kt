package com.wuhanatlas.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Visibility
import androidx.compose.material.icons.rounded.VisibilityOff
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import com.wuhanatlas.app.data.AiProvider
import com.wuhanatlas.app.data.AppSettings
import com.wuhanatlas.app.ui.components.EditorialCard
import com.wuhanatlas.app.ui.components.SectionHeader
import com.wuhanatlas.app.ui.theme.AtlasColors
import kotlin.math.roundToInt

@Composable
fun SettingsScreen(
    settings: AppSettings,
    generatedCount: Int,
    onSave: (AppSettings) -> Unit,
    onClearKeys: () -> Unit,
) {
    var provider by remember(settings) { mutableStateOf(settings.provider) }
    var geminiKey by remember(settings) { mutableStateOf(settings.geminiApiKey) }
    var geminiModel by remember(settings) { mutableStateOf(settings.geminiModel) }
    var geminiBaseUrl by remember(settings) { mutableStateOf(settings.geminiBaseUrl) }
    var openaiBaseUrl by remember(settings) { mutableStateOf(settings.openaiBaseUrl) }
    var openaiModel by remember(settings) { mutableStateOf(settings.openaiModel) }
    var openaiKey by remember(settings) { mutableStateOf(settings.openaiApiKey) }
    var googleMapsKey by remember(settings) { mutableStateOf(settings.googleMapsSdkKey) }
    var partySize by remember(settings) { mutableIntStateOf(settings.defaultPartySize) }
    var daysCount by remember(settings) { mutableIntStateOf(settings.defaultDaysCount) }

    var showGeminiKey by remember { mutableStateOf(false) }
    var showOpenAiKey by remember { mutableStateOf(false) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(AtlasColors.Parchment)
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Text("设置", style = MaterialTheme.typography.headlineMedium, color = AtlasColors.AtlasTeal)
        Text(
            "API Key 仅保存在本机应用私有目录，不会上传给任何第三方服务器。",
            style = MaterialTheme.typography.bodySmall,
            color = AtlasColors.MutedInk,
        )

        EditorialCard {
            SectionHeader(title = "AI 模型供应商")
            Spacer(Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilterChip(
                    selected = provider == AiProvider.GEMINI,
                    onClick = { provider = AiProvider.GEMINI },
                    label = { Text("Gemini 原生（推荐识图）") },
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = AtlasColors.AtlasTeal,
                        selectedLabelColor = Color.White,
                    ),
                )
                FilterChip(
                    selected = provider == AiProvider.OPENAI_COMPAT,
                    onClick = { provider = AiProvider.OPENAI_COMPAT },
                    label = { Text("OpenAI / DeepSeek 兼容") },
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = AtlasColors.AtlasTeal,
                        selectedLabelColor = Color.White,
                    ),
                )
            }
        }

        if (provider == AiProvider.GEMINI) {
            EditorialCard {
                SectionHeader(
                    title = "Gemini 配置",
                    subtitle = "支持 7~15 天 JSON 行程、副驾驶聊天与拍照识菜单/车票",
                )
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(
                    value = geminiKey,
                    onValueChange = { geminiKey = it },
                    modifier = Modifier.fillMaxWidth(),
                    label = { Text("Gemini API Key") },
                    singleLine = true,
                    visualTransformation = if (showGeminiKey) VisualTransformation.None else PasswordVisualTransformation(),
                    trailingIcon = {
                        IconButton(onClick = { showGeminiKey = !showGeminiKey }) {
                            Icon(if (showGeminiKey) Icons.Rounded.VisibilityOff else Icons.Rounded.Visibility, null)
                        }
                    },
                    shape = RoundedCornerShape(10.dp),
                )
                Spacer(Modifier.height(8.dp))
                Text("选择模型：", style = MaterialTheme.typography.labelSmall, color = AtlasColors.MutedInk)
                Row(
                    modifier = Modifier.horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                ) {
                    listOf("gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash").forEach { m ->
                        FilterChip(
                            selected = geminiModel == m,
                            onClick = { geminiModel = m },
                            label = { Text(m, style = MaterialTheme.typography.labelSmall) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = AtlasColors.Terracotta,
                                selectedLabelColor = Color.White,
                            ),
                        )
                    }
                }
                Spacer(Modifier.height(6.dp))
                OutlinedTextField(
                    value = geminiBaseUrl,
                    onValueChange = { geminiBaseUrl = it },
                    modifier = Modifier.fillMaxWidth(),
                    label = { Text("自定义代理 Base URL（国内网络可选）") },
                    placeholder = { Text("留空默认 https://generativelanguage.googleapis.com") },
                    singleLine = true,
                    shape = RoundedCornerShape(10.dp),
                )
            }
        } else {
            EditorialCard {
                SectionHeader(
                    title = "OpenAI / DeepSeek 兼容接口",
                    subtitle = "提示：deepseek-chat 为纯文本模型，拍照识图需切换视觉模型",
                )
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(
                    value = openaiBaseUrl,
                    onValueChange = { openaiBaseUrl = it },
                    modifier = Modifier.fillMaxWidth(),
                    label = { Text("Base URL") },
                    placeholder = { Text("https://api.deepseek.com/v1") },
                    singleLine = true,
                    shape = RoundedCornerShape(10.dp),
                )
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(
                    value = openaiModel,
                    onValueChange = { openaiModel = it },
                    modifier = Modifier.fillMaxWidth(),
                    label = { Text("模型名称") },
                    placeholder = { Text("deepseek-chat / gpt-4o") },
                    singleLine = true,
                    shape = RoundedCornerShape(10.dp),
                )
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(
                    value = openaiKey,
                    onValueChange = { openaiKey = it },
                    modifier = Modifier.fillMaxWidth(),
                    label = { Text("API Key") },
                    singleLine = true,
                    visualTransformation = if (showOpenAiKey) VisualTransformation.None else PasswordVisualTransformation(),
                    trailingIcon = {
                        IconButton(onClick = { showOpenAiKey = !showOpenAiKey }) {
                            Icon(if (showOpenAiKey) Icons.Rounded.VisibilityOff else Icons.Rounded.Visibility, null)
                        }
                    },
                    shape = RoundedCornerShape(10.dp),
                )
            }
        }

        EditorialCard {
            SectionHeader(title = "默认旅行偏好")
            Spacer(Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                Text("默认人数：", style = MaterialTheme.typography.bodySmall)
                (1..4).forEach { count ->
                    FilterChip(
                        selected = partySize == count,
                        onClick = { partySize = count },
                        label = { Text("${count}人") },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = AtlasColors.AtlasTeal,
                            selectedLabelColor = Color.White,
                        ),
                    )
                }
            }
            Text("默认行程天数：${daysCount} 天", style = MaterialTheme.typography.bodySmall)
            Slider(
                value = daysCount.toFloat(),
                onValueChange = { daysCount = it.roundToInt() },
                valueRange = 7f..15f,
                steps = 7,
            )
        }

        EditorialCard {
            SectionHeader(
                title = "地图配置（可选）",
                subtitle = "内置 OSMDroid 全球交互地图免 Key 开箱即用，且所有景点/餐厅/酒店支持一键唤起 Google Maps App。",
            )
            Spacer(Modifier.height(8.dp))
            OutlinedTextField(
                value = googleMapsKey,
                onValueChange = { googleMapsKey = it },
                modifier = Modifier.fillMaxWidth(),
                label = { Text("可选 Google Maps SDK Key（备存）") },
                placeholder = { Text("若后续自编译启用 Play Services 地图可填入") },
                singleLine = true,
                shape = RoundedCornerShape(10.dp),
            )
            Spacer(Modifier.height(4.dp))
            Text(
                text = "当前已保存本地 AI 生成行程：$generatedCount 套（filesDir/generated_plans/）",
                style = MaterialTheme.typography.labelSmall,
                color = AtlasColors.MutedInk,
            )
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            OutlinedButton(
                onClick = onClearKeys,
                modifier = Modifier.weight(1f),
                shape = RoundedCornerShape(12.dp),
            ) {
                Text("清空 Keys")
            }
            Button(
                onClick = {
                    onSave(
                        AppSettings(
                            provider = provider,
                            geminiApiKey = geminiKey,
                            geminiModel = geminiModel,
                            geminiBaseUrl = geminiBaseUrl,
                            openaiBaseUrl = openaiBaseUrl,
                            openaiModel = openaiModel,
                            openaiApiKey = openaiKey,
                            googleMapsSdkKey = googleMapsKey,
                            defaultPartySize = partySize,
                            defaultDaysCount = daysCount,
                        )
                    )
                },
                modifier = Modifier.weight(2f),
                colors = ButtonDefaults.buttonColors(containerColor = AtlasColors.AtlasTeal),
                shape = RoundedCornerShape(12.dp),
            ) {
                Text("保存设置")
            }
        }
    }
}
