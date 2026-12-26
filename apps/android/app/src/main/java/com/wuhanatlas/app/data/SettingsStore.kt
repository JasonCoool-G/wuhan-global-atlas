package com.wuhanatlas.app.data

import android.content.Context
import android.content.SharedPreferences
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * Persists API provider configuration and user travel defaults in SharedPreferences.
 */
class SettingsStore(context: Context) {
    private val prefs: SharedPreferences =
        context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    private val _settings = MutableStateFlow(loadFromPrefs())
    val settings: StateFlow<AppSettings> = _settings.asStateFlow()

    private fun loadFromPrefs(): AppSettings {
        val providerName = prefs.getString(KEY_PROVIDER, AiProvider.GEMINI.name)
        val provider = runCatching { AiProvider.valueOf(providerName ?: "") }
            .getOrDefault(AiProvider.GEMINI)
        return AppSettings(
            provider = provider,
            geminiApiKey = prefs.getString(KEY_GEMINI_API_KEY, "") ?: "",
            geminiModel = prefs.getString(KEY_GEMINI_MODEL, "gemini-2.5-flash") ?: "gemini-2.5-flash",
            geminiBaseUrl = prefs.getString(KEY_GEMINI_BASE_URL, "") ?: "",
            openaiBaseUrl = prefs.getString(KEY_OPENAI_BASE_URL, "https://api.deepseek.com/v1")
                ?: "https://api.deepseek.com/v1",
            openaiModel = prefs.getString(KEY_OPENAI_MODEL, "deepseek-chat") ?: "deepseek-chat",
            openaiApiKey = prefs.getString(KEY_OPENAI_API_KEY, "") ?: "",
            googleMapsSdkKey = prefs.getString(KEY_GOOGLE_MAPS_KEY, "") ?: "",
            defaultPartySize = prefs.getInt(KEY_DEFAULT_PARTY, 2).coerceIn(1, 4),
            defaultDaysCount = prefs.getInt(KEY_DEFAULT_DAYS, 7).coerceIn(7, 15),
        )
    }

    fun update(newSettings: AppSettings) {
        val clean = newSettings.copy(
            geminiApiKey = newSettings.geminiApiKey.trim(),
            geminiModel = newSettings.geminiModel.trim().ifEmpty { "gemini-2.5-flash" },
            geminiBaseUrl = newSettings.geminiBaseUrl.trim().trimEnd('/'),
            openaiBaseUrl = newSettings.openaiBaseUrl.trim().trimEnd('/').ifEmpty {
                "https://api.deepseek.com/v1"
            },
            openaiModel = newSettings.openaiModel.trim().ifEmpty { "deepseek-chat" },
            openaiApiKey = newSettings.openaiApiKey.trim(),
            googleMapsSdkKey = newSettings.googleMapsSdkKey.trim(),
            defaultPartySize = newSettings.defaultPartySize.coerceIn(1, 4),
            defaultDaysCount = newSettings.defaultDaysCount.coerceIn(7, 15),
        )
        prefs.edit()
            .putString(KEY_PROVIDER, clean.provider.name)
            .putString(KEY_GEMINI_API_KEY, clean.geminiApiKey)
            .putString(KEY_GEMINI_MODEL, clean.geminiModel)
            .putString(KEY_GEMINI_BASE_URL, clean.geminiBaseUrl)
            .putString(KEY_OPENAI_BASE_URL, clean.openaiBaseUrl)
            .putString(KEY_OPENAI_MODEL, clean.openaiModel)
            .putString(KEY_OPENAI_API_KEY, clean.openaiApiKey)
            .putString(KEY_GOOGLE_MAPS_KEY, clean.googleMapsSdkKey)
            .putInt(KEY_DEFAULT_PARTY, clean.defaultPartySize)
            .putInt(KEY_DEFAULT_DAYS, clean.defaultDaysCount)
            .apply()
        _settings.value = clean
    }

    fun clearKeys() {
        update(
            _settings.value.copy(
                geminiApiKey = "",
                openaiApiKey = "",
                googleMapsSdkKey = "",
            )
        )
    }

    companion object {
        private const val PREFS_NAME = "wuhan_atlas_settings"
        private const val KEY_PROVIDER = "ai_provider"
        private const val KEY_GEMINI_API_KEY = "gemini_api_key"
        private const val KEY_GEMINI_MODEL = "gemini_model"
        private const val KEY_GEMINI_BASE_URL = "gemini_base_url"
        private const val KEY_OPENAI_BASE_URL = "openai_base_url"
        private const val KEY_OPENAI_MODEL = "openai_model"
        private const val KEY_OPENAI_API_KEY = "openai_api_key"
        private const val KEY_GOOGLE_MAPS_KEY = "google_maps_sdk_key"
        private const val KEY_DEFAULT_PARTY = "default_party_size"
        private const val KEY_DEFAULT_DAYS = "default_days_count"
    }
}
