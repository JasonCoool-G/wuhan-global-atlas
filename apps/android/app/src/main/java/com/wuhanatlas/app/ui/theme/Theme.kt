package com.wuhanatlas.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

object AtlasColors {
    val Parchment = Color(0xFFFAF8F4)
    val WarmSand = Color(0xFFF2ECE2)
    val CardWhite = Color(0xFFFFFFFF)
    val AtlasTeal = Color(0xFF0F3D3E)
    val AtlasTealLight = Color(0xFF1F5B5C)
    val AtlasTealContainer = Color(0xFFD9EAE8)
    val Terracotta = Color(0xFFC85A32)
    val TerracottaContainer = Color(0xFFFBE6DE)
    val Ochre = Color(0xFFC98A2E)
    val OchreContainer = Color(0xFFF9EED7)
    val Ink = Color(0xFF1E2421)
    val MutedInk = Color(0xFF5D6762)
    val Divider = Color(0xFFE3DBCE)

    val RiskLow = Color(0xFF1B7A50)
    val RiskLowBg = Color(0xFFDCF2E7)
    val RiskMed = Color(0xFFB57618)
    val RiskMedBg = Color(0xFFFAEDD2)
    val RiskHigh = Color(0xFFB83227)
    val RiskHighBg = Color(0xFFFADDD9)

    val ScoreHigh = Color(0xFF0F6B5C)
    val ScoreGood = Color(0xFFC98A2E)
    val ScoreMod = Color(0xFFC85A32)

    val PlatformTrip = Color(0xFF2B6CB0)
    val PlatformCtrip = Color(0xFF0F3D3E)
    val PlatformFliggy = Color(0xFFC98A2E)
    val PlatformAgoda = Color(0xFFC85A32)

    fun scoreColor(score: Double): Color = when {
        score >= 9.0 -> ScoreHigh
        score >= 7.8 -> ScoreGood
        else -> ScoreMod
    }

    fun riskForeground(level: String): Color = when (level) {
        "高" -> RiskHigh
        "中" -> RiskMed
        else -> RiskLow
    }

    fun riskBackground(level: String): Color = when (level) {
        "高" -> RiskHighBg
        "中" -> RiskMedBg
        else -> RiskLowBg
    }
}

private val AtlasLightColorScheme = lightColorScheme(
    primary = AtlasColors.AtlasTeal,
    onPrimary = Color.White,
    primaryContainer = AtlasColors.AtlasTealContainer,
    onPrimaryContainer = AtlasColors.AtlasTeal,
    secondary = AtlasColors.Terracotta,
    onSecondary = Color.White,
    secondaryContainer = AtlasColors.TerracottaContainer,
    onSecondaryContainer = Color(0xFF702810),
    tertiary = AtlasColors.Ochre,
    onTertiary = Color.White,
    tertiaryContainer = AtlasColors.OchreContainer,
    onTertiaryContainer = Color(0xFF6B4408),
    background = AtlasColors.Parchment,
    onBackground = AtlasColors.Ink,
    surface = AtlasColors.Parchment,
    onSurface = AtlasColors.Ink,
    surfaceVariant = AtlasColors.WarmSand,
    onSurfaceVariant = AtlasColors.MutedInk,
    outline = AtlasColors.Divider,
    outlineVariant = AtlasColors.Divider,
)

private val AtlasTypography = Typography(
    headlineMedium = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.Bold,
        fontSize = 24.sp,
        lineHeight = 30.sp,
        color = AtlasColors.Ink,
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.Bold,
        fontSize = 20.sp,
        lineHeight = 26.sp,
        color = AtlasColors.Ink,
    ),
    titleMedium = TextStyle(
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 22.sp,
        color = AtlasColors.Ink,
    ),
    titleSmall = TextStyle(
        fontWeight = FontWeight.SemiBold,
        fontSize = 14.sp,
        lineHeight = 19.sp,
        color = AtlasColors.Ink,
    ),
    bodyMedium = TextStyle(
        fontSize = 14.sp,
        lineHeight = 21.sp,
        color = AtlasColors.Ink,
    ),
    bodySmall = TextStyle(
        fontSize = 12.sp,
        lineHeight = 17.sp,
        color = AtlasColors.MutedInk,
    ),
    labelMedium = TextStyle(
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 16.sp,
    ),
    labelSmall = TextStyle(
        fontWeight = FontWeight.Medium,
        fontSize = 11.sp,
        lineHeight = 14.sp,
    ),
)

@Composable
fun WuhanAtlasTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = AtlasLightColorScheme,
        typography = AtlasTypography,
        content = content,
    )
}
