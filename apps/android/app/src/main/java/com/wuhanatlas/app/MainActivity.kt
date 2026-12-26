package com.wuhanatlas.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.Public
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.lifecycle.viewmodel.compose.viewModel
import com.wuhanatlas.app.ui.AtlasViewModel
import com.wuhanatlas.app.ui.BottomTab
import com.wuhanatlas.app.ui.screens.CountryDetailScreen
import com.wuhanatlas.app.ui.screens.GeminiHubScreen
import com.wuhanatlas.app.ui.screens.ItineraryScreen
import com.wuhanatlas.app.ui.screens.SettingsScreen
import com.wuhanatlas.app.ui.screens.WorldMapScreen
import com.wuhanatlas.app.ui.theme.AtlasColors
import com.wuhanatlas.app.ui.theme.WuhanAtlasTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            WuhanAtlasTheme {
                AtlasRootApp()
            }
        }
    }
}

@Composable
private fun AtlasRootApp(vm: AtlasViewModel = viewModel()) {
    val state by vm.uiState.collectAsState()
    val settings by vm.settings.collectAsState()
    val snackbarHostState = remember { SnackbarHostState() }

    LaunchedEffect(state.snackbarMessage) {
        state.snackbarMessage?.let { msg ->
            snackbarHostState.showSnackbar(msg)
            vm.consumeMessage()
        }
    }

    // Back gesture support inside Map tab hierarchy
    BackHandler(enabled = state.activeTab == BottomTab.MAP && (state.selectedPlan != null || state.selectedCountry != null)) {
        if (state.selectedPlan != null) vm.closePlan() else vm.closeCountryDetail()
    }

    Scaffold(
        containerColor = AtlasColors.Parchment,
        snackbarHost = { SnackbarHost(snackbarHostState) },
        bottomBar = {
            NavigationBar(
                containerColor = AtlasColors.CardWhite,
            ) {
                BottomTab.entries.forEach { tab ->
                    val icon = when (tab) {
                        BottomTab.MAP -> Icons.Rounded.Public
                        BottomTab.GEMINI -> Icons.Rounded.AutoAwesome
                        BottomTab.SETTINGS -> Icons.Rounded.Settings
                    }
                    NavigationBarItem(
                        selected = state.activeTab == tab,
                        onClick = { vm.setBottomTab(tab) },
                        icon = { Icon(icon, contentDescription = tab.label) },
                        label = { Text(tab.label) },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = AtlasColors.AtlasTeal,
                            selectedTextColor = AtlasColors.AtlasTeal,
                            indicatorColor = AtlasColors.AtlasTealContainer,
                        ),
                    )
                }
            }
        },
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
        ) {
            when {
                state.isLoading || state.isPlanLoading -> {
                    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                        CircularProgressIndicator(color = AtlasColors.AtlasTeal)
                    }
                }
                state.activeTab == BottomTab.MAP -> {
                    val activePlan = state.selectedPlan
                    val activeCountry = state.selectedCountry
                    when {
                        activePlan != null -> ItineraryScreen(
                            plan = activePlan,
                            state = state,
                            onBack = vm::closePlan,
                            onDaysChange = vm::setDaysCount,
                            onPartySizeChange = vm::setPartySize,
                            onSectionTabChange = vm::setItinerarySectionTab,
                            onDaySelect = vm::setSelectedDayNumber,
                            onMealSlotSelect = vm::setSelectedMealSlot,
                            onSelectHotelForDay = vm::selectHotelForDay,
                        )
                        activeCountry != null -> {
                            val matchingPlans = state.planIndex.filter { entry ->
                                entry.slug in activeCountry.planSlugs ||
                                    entry.countryIso2.equals(activeCountry.iso2, ignoreCase = true) ||
                                    entry.countryNameZh == activeCountry.nameZh
                            }
                            CountryDetailScreen(
                                country = activeCountry,
                                state = state,
                                matchingPlans = matchingPlans,
                                onBack = vm::closeCountryDetail,
                                onOpenPlan = vm::openPlanBySlug,
                                onGenerateWithGemini = vm::openGeminiGenerateForCountry,
                                onSelectDepartureDate = vm::setDepartureDate,
                                onRefreshWeather = vm::fetchWeatherForSelectedCountry,
                            )
                        }
                        else -> WorldMapScreen(
                            state = state,
                            filteredCountries = vm.filteredCountries(),
                            onSearchChange = vm::setSearchQuery,
                            onFilterChange = vm::setMapFilter,
                            onSelectCountry = vm::selectCountry,
                            onOpenPlan = vm::openPlanBySlug,
                            onOpenGeminiGenerate = vm::openGeminiGenerateForCountry,
                        )
                    }
                }
                state.activeTab == BottomTab.GEMINI -> GeminiHubScreen(
                    state = state,
                    settings = settings,
                    visionSupported = vm.aiClient.isVisionSupported(settings),
                    onSubTabChange = vm::setGeminiSubTab,
                    onGenCountryChange = vm::setGenCountryInput,
                    onGenDaysChange = vm::setGenDaysHint,
                    onGenFocusChange = vm::setGenFocus,
                    onGeneratePlan = vm::generatePlanWithAi,
                    onOpenPlan = vm::openPlanBySlug,
                    onDeleteGeneratedPlan = vm::deleteGeneratedPlan,
                    onToggleAttachContext = vm::toggleAttachContext,
                    onSendChat = vm::sendChatMessage,
                    onGenerateCard = vm::generateBilingualCard,
                    onDismissCard = vm::dismissBilingualCard,
                    onVisionModeChange = vm::setVisionMode,
                    onAnalyzeImage = vm::analyzeImageBytes,
                    onPartySizeChange = vm::setPartySize,
                    onGoSettings = { vm.setBottomTab(BottomTab.SETTINGS) },
                )
                else -> SettingsScreen(
                    settings = settings,
                    generatedCount = state.planIndex.count { it.source == "generated" },
                    onSave = vm::updateSettings,
                    onClearKeys = {
                        vm.settingsStore.clearKeys()
                        vm.showMessage("已清空所有 API Keys")
                    },
                )
            }
        }
    }
}
