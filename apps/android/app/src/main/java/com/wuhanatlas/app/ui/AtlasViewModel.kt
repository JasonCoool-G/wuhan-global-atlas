package com.wuhanatlas.app.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.wuhanatlas.app.data.AiClient
import com.wuhanatlas.app.data.AppSettings
import com.wuhanatlas.app.data.AtlasRepository
import com.wuhanatlas.app.data.BilingualCard
import com.wuhanatlas.app.data.ChatMessage
import com.wuhanatlas.app.data.PlanIndexEntry
import com.wuhanatlas.app.data.SettingsStore
import com.wuhanatlas.app.data.TravelPlan
import com.wuhanatlas.app.data.WeatherClient
import com.wuhanatlas.app.data.WeatherRiskReport
import com.wuhanatlas.app.data.WorldCountry
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.util.UUID

enum class BottomTab(val label: String) {
    MAP("探索地图"),
    GEMINI("Gemini 助手"),
    SETTINGS("设置"),
}

enum class MapFilter(val label: String) {
    ALL("全部"),
    ASIA_WUHAN("亚洲友好"),
    BUDGET("穷游神地"),
    FLAGSHIP("全球旗舰"),
    SELF_DRIVE("中国自驾"),
    HAS_PLAN("有深度方案"),
}

data class AtlasUiState(
    val isLoading: Boolean = true,
    val isUsingSampleFallback: Boolean = false,
    val activeTab: BottomTab = BottomTab.MAP,
    val countries: List<WorldCountry> = emptyList(),
    val planIndex: List<PlanIndexEntry> = emptyList(),
    val searchQuery: String = "",
    val mapFilter: MapFilter = MapFilter.ALL,

    // Navigation inside Map tab
    val selectedCountry: WorldCountry? = null,
    val selectedPlan: TravelPlan? = null,
    val isPlanLoading: Boolean = false,
    val itinerarySectionTab: Int = 0, // 0=日程, 1=酒店, 2=美食, 3=交通/卡/须知
    val selectedDayNumber: Int = 1,
    val selectedMealSlot: String = "lunch", // breakfast | lunch | dinner
    val daysCount: Int = 7,
    val partySize: Int = 2,
    val selectedHotelsByDay: Map<Int, String> = emptyMap(),

    // Weather state keyed by country iso2
    val departureDate: LocalDate = LocalDate.now().plusDays(7),
    val weatherReport: WeatherRiskReport? = null,
    val isWeatherLoading: Boolean = false,
    val weatherError: String? = null,

    // Gemini hub state
    val geminiSubTab: Int = 0, // 0=按需生成, 1=旅行副驾驶, 2=拍照识图
    val genCountryInput: String = "",
    val genDaysHint: Int = 10,
    val genFocus: String = "高性价比人文与自然兼顾",
    val isGeneratingPlan: Boolean = false,
    val genError: String? = null,

    val chatMessages: List<ChatMessage> = listOf(
        ChatMessage(
            id = "welcome",
            role = "assistant",
            text = "你好！我是寰宇行迹旅行副驾驶。我会结合你正在查看的国家/行程/人数，为你解答当地交通、防坑、预算与实时替代方案。也可以点击下方「生成全屏双语沟通卡」给当地司机或服务员看。",
        )
    ),
    val isChatLoading: Boolean = false,
    val attachContextToChat: Boolean = true,
    val bilingualCard: BilingualCard? = null,
    val isGeneratingCard: Boolean = false,

    val visionMode: String = "识别菜单并按1~4人点菜",
    val visionResult: String? = null,
    val visionError: String? = null,
    val isVisionLoading: Boolean = false,

    val snackbarMessage: String? = null,
)

class AtlasViewModel(application: Application) : AndroidViewModel(application) {
    val settingsStore = SettingsStore(application)
    val repository = AtlasRepository(application)
    val weatherClient = WeatherClient()
    val aiClient = AiClient(settingsStore, repository)

    val settings: StateFlow<AppSettings> = settingsStore.settings

    private val _uiState = MutableStateFlow(
        AtlasUiState(
            daysCount = settingsStore.settings.value.defaultDaysCount,
            partySize = settingsStore.settings.value.defaultPartySize,
        )
    )
    val uiState: StateFlow<AtlasUiState> = _uiState.asStateFlow()

    init {
        refreshAllData()
    }

    fun refreshAllData() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true) }
            val countries = repository.loadCountries()
            val index = repository.loadPlanIndex()
            _uiState.update {
                it.copy(
                    isLoading = false,
                    isUsingSampleFallback = repository.usingFallbackData(),
                    countries = countries,
                    planIndex = index,
                )
            }
        }
    }

    fun setBottomTab(tab: BottomTab) {
        _uiState.update { it.copy(activeTab = tab) }
    }

    fun setSearchQuery(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
    }

    fun setMapFilter(filter: MapFilter) {
        _uiState.update { it.copy(mapFilter = filter) }
    }

    fun selectCountry(country: WorldCountry) {
        _uiState.update {
            it.copy(
                activeTab = BottomTab.MAP,
                selectedCountry = country,
                selectedPlan = null,
                weatherReport = null,
                weatherError = null,
                genCountryInput = country.nameZh,
            )
        }
        fetchWeatherForSelectedCountry()
    }

    fun closeCountryDetail() {
        _uiState.update { it.copy(selectedCountry = null, selectedPlan = null) }
    }

    fun openPlanBySlug(slug: String) {
        viewModelScope.launch {
            _uiState.update {
                it.copy(
                    activeTab = BottomTab.MAP,
                    isPlanLoading = true,
                )
            }
            val plan = repository.loadPlan(slug)
            if (plan != null) {
                val matchingCountry = _uiState.value.countries.firstOrNull {
                    it.iso2.equals(plan.countryIso2, ignoreCase = true) ||
                        it.nameZh == plan.countryNameZh
                }
                _uiState.update {
                    it.copy(
                        isPlanLoading = false,
                        selectedCountry = matchingCountry ?: it.selectedCountry,
                        selectedPlan = plan,
                        selectedDayNumber = 1,
                        itinerarySectionTab = 0,
                        selectedHotelsByDay = emptyMap(),
                        daysCount = it.daysCount.coerceIn(7, plan.days.size.coerceAtLeast(7)),
                    )
                }
            } else {
                _uiState.update {
                    it.copy(
                        isPlanLoading = false,
                        snackbarMessage = "未找到行程文件：$slug",
                    )
                }
            }
        }
    }

    fun closePlan() {
        _uiState.update { it.copy(selectedPlan = null) }
    }

    fun setItinerarySectionTab(index: Int) {
        _uiState.update { it.copy(itinerarySectionTab = index) }
    }

    fun setSelectedDayNumber(day: Int) {
        _uiState.update { it.copy(selectedDayNumber = day) }
    }

    fun setSelectedMealSlot(slot: String) {
        _uiState.update { it.copy(selectedMealSlot = slot) }
    }

    fun setDaysCount(days: Int) {
        val clamped = days.coerceIn(7, 15)
        _uiState.update { state ->
            state.copy(
                daysCount = clamped,
                selectedDayNumber = state.selectedDayNumber.coerceAtMost(clamped),
            )
        }
    }

    fun setPartySize(size: Int) {
        _uiState.update { it.copy(partySize = size.coerceIn(1, 4)) }
    }

    fun selectHotelForDay(dayNumber: Int, hotelId: String) {
        _uiState.update { state ->
            val updated = state.selectedHotelsByDay.toMutableMap()
            updated[dayNumber] = hotelId
            state.copy(selectedHotelsByDay = updated)
        }
    }

    fun setDepartureDate(date: LocalDate) {
        _uiState.update { it.copy(departureDate = date) }
        fetchWeatherForSelectedCountry()
    }

    fun fetchWeatherForSelectedCountry() {
        val country = _uiState.value.selectedCountry ?: return
        val depDate = _uiState.value.departureDate
        val days = _uiState.value.daysCount
        val isSelfDrive = _uiState.value.selectedPlan?.isSelfDriveRecommended == true
        viewModelScope.launch {
            _uiState.update { it.copy(isWeatherLoading = true, weatherError = null) }
            weatherClient.fetchRiskReport(
                lat = country.lat,
                lng = country.lng,
                departureDate = depDate,
                daysCount = days,
                isSelfDrive = isSelfDrive,
            ).onSuccess { report ->
                _uiState.update { it.copy(isWeatherLoading = false, weatherReport = report) }
            }.onFailure { err ->
                _uiState.update {
                    it.copy(
                        isWeatherLoading = false,
                        weatherError = err.message ?: "获取天气失败，请检查网络连接",
                    )
                }
            }
        }
    }

    fun filteredCountries(): List<WorldCountry> {
        val s = _uiState.value
        val planBySlug = s.planIndex.associateBy { it.slug }
        val q = s.searchQuery.trim().lowercase()

        return s.countries.filter { c ->
            val matchesQuery = q.isEmpty() ||
                c.nameZh.lowercase().contains(q) ||
                c.nameEn.lowercase().contains(q) ||
                c.capitalZh.lowercase().contains(q) ||
                c.iso2.lowercase().contains(q)

            if (!matchesQuery) return@filter false

            val countryPlans = c.planSlugs.mapNotNull { planBySlug[it] }
            when (s.mapFilter) {
                MapFilter.ALL -> true
                MapFilter.ASIA_WUHAN -> c.continent == "Asia" && (
                    c.visaForChinaPassport.type in listOf("免签", "落地签", "国内免签") ||
                        countryPlans.any { it.collection == "asia_wuhan" }
                    )
                MapFilter.BUDGET -> c.avgDailyBudgetRmb <= 380.0 ||
                    countryPlans.any { it.collection == "budget_paradise" }
                MapFilter.FLAGSHIP -> c.score.overall >= 8.9 ||
                    countryPlans.any { it.collection == "global_flagship" }
                MapFilter.SELF_DRIVE -> c.iso2.equals("CN", ignoreCase = true) ||
                    countryPlans.any { it.isSelfDriveRecommended }
                MapFilter.HAS_PLAN -> c.planSlugs.isNotEmpty()
            }
        }.sortedByDescending { c ->
            (if (c.planSlugs.isNotEmpty()) 100.0 else 0.0) + c.score.overall
        }
    }

    // --- Gemini Hub ---
    fun openGeminiGenerateForCountry(countryName: String) {
        _uiState.update {
            it.copy(
                activeTab = BottomTab.GEMINI,
                geminiSubTab = 0,
                genCountryInput = countryName,
                genError = null,
            )
        }
    }

    fun setGeminiSubTab(index: Int) {
        _uiState.update { it.copy(geminiSubTab = index) }
    }

    fun setGenCountryInput(value: String) {
        _uiState.update { it.copy(genCountryInput = value) }
    }

    fun setGenDaysHint(days: Int) {
        _uiState.update { it.copy(genDaysHint = days.coerceIn(7, 15)) }
    }

    fun setGenFocus(focus: String) {
        _uiState.update { it.copy(genFocus = focus) }
    }

    fun generatePlanWithAi() {
        val target = _uiState.value.genCountryInput.trim()
        if (target.isEmpty()) {
            _uiState.update { it.copy(genError = "请输入国家或地区名称（例如：挪威、秘鲁、新西兰南岛）") }
            return
        }
        viewModelScope.launch {
            _uiState.update { it.copy(isGeneratingPlan = true, genError = null) }
            aiClient.generatePlan(
                countryName = target,
                daysHint = _uiState.value.genDaysHint,
                focus = _uiState.value.genFocus,
            ).onSuccess { savedPlan ->
                val countries = repository.loadCountries()
                val index = repository.loadPlanIndex()
                _uiState.update {
                    it.copy(
                        isGeneratingPlan = false,
                        countries = countries,
                        planIndex = index,
                        snackbarMessage = "已生成并保存：${savedPlan.title}",
                    )
                }
            }.onFailure { err ->
                _uiState.update {
                    it.copy(
                        isGeneratingPlan = false,
                        genError = err.message ?: "生成失败，请检查 API Key 或网络",
                    )
                }
            }
        }
    }

    fun deleteGeneratedPlan(slug: String) {
        viewModelScope.launch {
            repository.deleteGeneratedPlan(slug)
            val countries = repository.loadCountries()
            val index = repository.loadPlanIndex()
            _uiState.update {
                it.copy(
                    countries = countries,
                    planIndex = index,
                    selectedPlan = if (it.selectedPlan?.slug == slug) null else it.selectedPlan,
                    snackbarMessage = "已删除生成方案",
                )
            }
        }
    }

    fun toggleAttachContext() {
        _uiState.update { it.copy(attachContextToChat = !it.attachContextToChat) }
    }

    fun currentContextSummary(): String {
        val s = _uiState.value
        if (!s.attachContextToChat) return "用户未附加特定行程上下文"
        val parts = mutableListOf<String>()
        parts += "出发地：中国武汉（WUH/武汉站），同行人数：${s.partySize}人，计划天数：${s.daysCount}天"
        s.selectedCountry?.let {
            parts += "当前国家：${it.nameZh} (${it.nameEn})，签证：${it.visaForChinaPassport.type}"
        }
        s.selectedPlan?.let { p ->
            parts += "当前方案：${p.title} (${p.regionLabel})"
            p.days.firstOrNull { it.dayNumber == s.selectedDayNumber }?.let { d ->
                parts += "当前查看：第${d.dayNumber}天 ${d.title}（${d.cityZh}）"
            }
        }
        return parts.joinToString("\n")
    }

    fun sendChatMessage(text: String) {
        val clean = text.trim()
        if (clean.isEmpty() || _uiState.value.isChatLoading) return
        val userMsg = ChatMessage(UUID.randomUUID().toString(), "user", clean)
        val history = _uiState.value.chatMessages + userMsg
        _uiState.update { it.copy(chatMessages = history, isChatLoading = true) }

        viewModelScope.launch {
            aiClient.chatCopilot(history, currentContextSummary())
                .onSuccess { reply ->
                    val aiMsg = ChatMessage(UUID.randomUUID().toString(), "assistant", reply)
                    _uiState.update { it.copy(chatMessages = it.chatMessages + aiMsg, isChatLoading = false) }
                }.onFailure { err ->
                    val errMsg = ChatMessage(
                        UUID.randomUUID().toString(),
                        "assistant",
                        "⚠️ ${err.message ?: "请求失败，请检查设置"}",
                    )
                    _uiState.update { it.copy(chatMessages = it.chatMessages + errMsg, isChatLoading = false) }
                }
        }
    }

    fun generateBilingualCard(promptText: String) {
        val clean = promptText.trim().ifEmpty { "请带我去这里，并按打表计价，谢谢。" }
        viewModelScope.launch {
            _uiState.update { it.copy(isGeneratingCard = true) }
            aiClient.generateBilingualCard(clean, currentContextSummary())
                .onSuccess { card ->
                    _uiState.update { it.copy(isGeneratingCard = false, bilingualCard = card) }
                }.onFailure { err ->
                    _uiState.update {
                        it.copy(
                            isGeneratingCard = false,
                            snackbarMessage = err.message ?: "生成双语沟通卡失败",
                        )
                    }
                }
        }
    }

    fun dismissBilingualCard() {
        _uiState.update { it.copy(bilingualCard = null) }
    }

    fun setVisionMode(mode: String) {
        _uiState.update { it.copy(visionMode = mode) }
    }

    fun analyzeImageBytes(bytes: ByteArray, extraPrompt: String) {
        viewModelScope.launch {
            _uiState.update { it.copy(isVisionLoading = true, visionError = null, visionResult = null) }
            aiClient.analyzeImage(
                imageBytes = bytes,
                modeLabel = _uiState.value.visionMode,
                extraPrompt = extraPrompt,
                partySize = _uiState.value.partySize,
                contextSummary = currentContextSummary(),
            ).onSuccess { result ->
                _uiState.update { it.copy(isVisionLoading = false, visionResult = result) }
            }.onFailure { err ->
                _uiState.update {
                    it.copy(
                        isVisionLoading = false,
                        visionError = err.message ?: "识图分析失败",
                    )
                }
            }
        }
    }

    fun updateSettings(newSettings: AppSettings) {
        settingsStore.update(newSettings)
        _uiState.update {
            it.copy(
                partySize = newSettings.defaultPartySize,
                daysCount = newSettings.defaultDaysCount,
                snackbarMessage = "设置已保存",
            )
        }
    }

    fun showMessage(msg: String) {
        _uiState.update { it.copy(snackbarMessage = msg) }
    }

    fun consumeMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
