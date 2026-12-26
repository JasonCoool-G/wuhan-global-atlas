package com.wuhanatlas.app.data

import kotlinx.serialization.Serializable

@Serializable
data class ScoreBreakdown(
    val overall: Double = 8.0,
    val scenery: Double = 8.0,
    val culture: Double = 8.0,
    val value: Double = 8.0,
    val food: Double = 8.0,
    val transitEase: Double = 8.0,
)

@Serializable
data class IntroDetails(
    val intro: String = "",
    val details: String = "",
)

@Serializable
data class PhotoRef(
    val title: String = "",
    val searchQuery: String = "",
    val referenceUrl: String = "",
    val imageUrl: String? = null,
)

@Serializable
data class VisaInfo(
    val type: String = "电子签",
    val summary: String = "",
)

@Serializable
data class WuhanAccess(
    val intro: String = "",
    val details: String = "",
    val flightHours: String = "",
    val roundTripRmbRange: List<Double> = emptyList(),
    val transferHubs: List<String> = emptyList(),
)

@Serializable
data class CountrySeasons(
    val bestSeason: String = "",
    val spring: IntroDetails = IntroDetails(),
    val summer: IntroDetails = IntroDetails(),
    val autumn: IntroDetails = IntroDetails(),
    val winter: IntroDetails = IntroDetails(),
)

@Serializable
data class WorldCountry(
    val iso2: String = "",
    val nameZh: String = "",
    val nameEn: String = "",
    val continent: String = "Asia",
    val capitalZh: String = "",
    val capitalEn: String = "",
    val lat: Double = 0.0,
    val lng: Double = 0.0,
    val intro: String = "",
    val details: String = "",
    val score: ScoreBreakdown = ScoreBreakdown(),
    val archetype: String = "风景与人文兼备",
    val avgDailyBudgetRmb: Double = 400.0,
    val visaForChinaPassport: VisaInfo = VisaInfo(),
    val wuhanAccess: WuhanAccess = WuhanAccess(),
    val seasons: CountrySeasons = CountrySeasons(),
    val simSummary: String = "",
    val foreignerRestrictionsSummary: String = "",
    val planSlugs: List<String> = emptyList(),
    val imageQuery: String = "",
    val referenceUrl: String = "",
)

@Serializable
data class CurrencyInfo(
    val code: String = "CNY",
    val symbol: String = "¥",
    val rmbRate: Double = 1.0,
)

@Serializable
data class WuhanDepartureOption(
    val mode: String = "",
    val route: String = "",
    val carriers: String = "",
    val duration: String = "",
    val roundTripRmb: Double = 0.0,
    val tips: String = "",
)

@Serializable
data class WuhanDeparture(
    val intro: String = "",
    val details: String = "",
    val options: List<WuhanDepartureOption> = emptyList(),
)

@Serializable
data class WuhanDirectDriveComparison(
    val totalKmFromWuhan: Double = 0.0,
    val highwayRoute: String = "",
    val extraDrivingDays: Double = 0.0,
    val estimatedTollsRmb: Double = 0.0,
    val estimatedFuelRmb: Double = 0.0,
    val verdict: String = "",
)

@Serializable
data class SelfDriveGuide(
    val intro: String = "",
    val details: String = "",
    val hubCity: String = "",
    val recommendedVehicle: String = "",
    val dailyRentalRmb: Double = 0.0,
    val estimatedFuelRmb: Double = 0.0,
    val estimatedTollsRmb: Double = 0.0,
    val totalDrivingKm: Double = 0.0,
    val roadConditions: String = "",
    val altitudeAndSafetyTips: String = "",
    val wuhanDirectDriveComparison: WuhanDirectDriveComparison = WuhanDirectDriveComparison(),
)

@Serializable
data class ForeignerRestrictions(
    val intro: String = "",
    val details: String = "",
    val visaPolicy: String = "",
    val drivingLicensePolicy: String = "",
    val paymentAndCash: String = "",
    val localAppBarriers: String = "",
    val permitsAndSafetyTips: List<String> = emptyList(),
)

@Serializable
data class SimOption(
    val channel: String = "",
    val provider: String = "",
    val priceRmb: Double = 0.0,
    val dataPlan: String = "",
    val validityDays: Int = 7,
    val difficulty: Int = 2,
    val realNameRequired: Boolean = false,
    val intro: String = "",
    val details: String = "",
    val purchaseLink: String = "",
)

@Serializable
data class SeasonDetail(
    val intro: String = "",
    val details: String = "",
    val tempRangeC: String = "",
    val crowdLevel: String = "",
    val priceIndex: String = "",
    val highlights: String = "",
)

@Serializable
data class PlanSeasons(
    val bestSeason: String = "",
    val intro: String = "",
    val spring: SeasonDetail = SeasonDetail(),
    val summer: SeasonDetail = SeasonDetail(),
    val autumn: SeasonDetail = SeasonDetail(),
    val winter: SeasonDetail = SeasonDetail(),
)

@Serializable
data class PriceTrends12M(
    val sourceNote: String = "",
    val trip: List<Double> = emptyList(),
    val ctrip: List<Double> = emptyList(),
    val fliggy: List<Double> = emptyList(),
    val agoda: List<Double> = emptyList(),
)

@Serializable
data class BookingLinks(
    val trip: String = "",
    val ctrip: String = "",
    val fliggy: String = "",
    val agoda: String = "",
)

@Serializable
data class HotelOption(
    val id: String = "",
    val name: String = "",
    val localName: String = "",
    val roomType: String = "独立双人间",
    val minPriceRmb: Double = 0.0,
    val maxPriceRmb: Double = 0.0,
    val isOverBudgetFallback: Boolean = false,
    val fallbackNote: String? = null,
    val rating: Double = 0.0,
    val reviewCount: Int = 0,
    val intro: String = "",
    val details: String = "",
    val lat: Double = 0.0,
    val lng: Double = 0.0,
    val googleMapsUrl: String = "",
    val photos: List<PhotoRef> = emptyList(),
    val priceTrends12M: PriceTrends12M = PriceTrends12M(),
    val bookingLinks: BookingLinks = BookingLinks(),
)

@Serializable
data class StayZone(
    val id: String = "",
    val cityZh: String = "",
    val cityLocal: String = "",
    val areaName: String = "",
    val intro: String = "",
    val details: String = "",
    val hotels: List<HotelOption> = emptyList(),
)

@Serializable
data class OrderDish(
    val nameZh: String = "",
    val localName: String = "",
    val portion: String = "",
    val priceRmb: Double = 0.0,
)

@Serializable
data class OrderPlan(
    val dishes: List<OrderDish> = emptyList(),
    val totalRmb: Double = 0.0,
    val perPersonRmb: Double = 0.0,
    val orderingTip: String = "",
)

@Serializable
data class Restaurant(
    val id: String = "",
    val name: String = "",
    val localName: String = "",
    val cityZh: String = "",
    val mealTypes: List<String> = emptyList(),
    val avgPriceRmb: Double = 0.0,
    val cuisineType: String = "",
    val intro: String = "",
    val details: String = "",
    val googleRating: Double = 0.0,
    val googleReviewCount: Int = 0,
    val googleReviewExcerpt: String = "",
    val reviewSources: List<String> = emptyList(),
    val lat: Double = 0.0,
    val lng: Double = 0.0,
    val googleMapsUrl: String = "",
    val photos: List<PhotoRef> = emptyList(),
    val orderingPlans: Map<String, OrderPlan> = emptyMap(),
)

@Serializable
data class TransitGuide(
    val intro: String = "",
    val details: String = "",
    val mode: String = "",
    val lineName: String = "",
    val ticketingMethod: String = "",
    val timetable: String = "",
    val fareLocal: String = "",
    val fareRmb: Double = 0.0,
    val boardingSpotFinder: String = "",
    val referenceUrl: String = "",
)

@Serializable
data class HourlyBlock(
    val timeRange: String = "",
    val type: String = "attraction",
    val title: String = "",
    val localName: String = "",
    val intro: String = "",
    val details: String = "",
    val lat: Double = 0.0,
    val lng: Double = 0.0,
    val estimatedCostRmb: Double = 0.0,
    val costNote: String = "",
    val googleMapsPlaceUrl: String = "",
    val googleMapsDirUrl: String = "",
    val photos: List<PhotoRef> = emptyList(),
    val transitGuide: TransitGuide? = null,
)

@Serializable
data class DayMeals(
    val breakfast: List<String> = emptyList(),
    val lunch: List<String> = emptyList(),
    val dinner: List<String> = emptyList(),
)

@Serializable
data class DayPlan(
    val dayNumber: Int = 1,
    val tier: String = "core",
    val title: String = "",
    val cityZh: String = "",
    val intro: String = "",
    val details: String = "",
    val stayZoneId: String = "",
    val nightStayIntro: String = "",
    val meals: DayMeals = DayMeals(),
    val dailyBaseTransportRmb: Double = 0.0,
    val dailyTicketsRmb: Double = 0.0,
    val hourlyBlocks: List<HourlyBlock> = emptyList(),
)

@Serializable
data class CostSummary(
    val wuhanRoundTripRmb: Double = 0.0,
    val visaRmb: Double = 0.0,
    val simRmb: Double = 0.0,
    val contingencyPerDayRmb: Double = 50.0,
    val note: String = "",
)

@Serializable
data class TravelPlan(
    val slug: String = "",
    val collection: String = "global_flagship",
    val countryIso2: String = "",
    val countryNameZh: String = "",
    val regionLabel: String = "",
    val title: String = "",
    val segmentLabel: String = "",
    val intro: String = "",
    val details: String = "",
    val score: ScoreBreakdown = ScoreBreakdown(),
    val archetype: String = "风景与人文兼备",
    val isSelfDriveRecommended: Boolean = false,
    val currency: CurrencyInfo = CurrencyInfo(),
    val heroPhotos: List<PhotoRef> = emptyList(),
    val wuhanDeparture: WuhanDeparture = WuhanDeparture(),
    val selfDriveGuide: SelfDriveGuide? = null,
    val foreignerRestrictions: ForeignerRestrictions = ForeignerRestrictions(),
    val simOptions: List<SimOption> = emptyList(),
    val seasons: PlanSeasons = PlanSeasons(),
    val stayZones: Map<String, StayZone> = emptyMap(),
    val restaurants: Map<String, Restaurant> = emptyMap(),
    val days: List<DayPlan> = emptyList(),
    val costSummary: CostSummary = CostSummary(),
)

@Serializable
data class PlanIndexEntry(
    val slug: String = "",
    val collection: String = "global_flagship",
    val countryIso2: String = "",
    val countryNameZh: String = "",
    val regionLabel: String = "",
    val title: String = "",
    val segmentLabel: String = "",
    val intro: String = "",
    val score: ScoreBreakdown = ScoreBreakdown(),
    val archetype: String = "风景与人文兼备",
    val isSelfDriveRecommended: Boolean = false,
    val bestSeason: String = "",
    val heroPhoto: PhotoRef = PhotoRef(),
    val wuhanRoundTripRmb: Double = 0.0,
    val estimated7DayTotalRmb: Double = 0.0,
    val estimated15DayTotalRmb: Double = 0.0,
    val daysCount: Int = 15,
    val stayZonesCount: Int = 0,
    val restaurantsCount: Int = 0,
    val source: String = "curated",
)

@Serializable
data class PlanIndexFile(
    val generatedAt: String = "",
    val totalPlans: Int = 0,
    val collections: Map<String, Int> = emptyMap(),
    val plans: List<PlanIndexEntry> = emptyList(),
)

// Weather & Risk Models
data class DailyWeatherInput(
    val date: String,
    val tempMaxC: Double,
    val tempMinC: Double,
    val precipProbPct: Double,
    val precipMm: Double,
    val windMaxKmh: Double,
    val uvIndexMax: Double,
    val weatherCode: Int,
)

data class WeatherRiskContext(
    val elevationM: Double = 0.0,
    val isSelfDrive: Boolean = false,
)

data class AssessedDayWeather(
    val input: DailyWeatherInput,
    val riskLevel: String, // "低" | "中" | "高"
    val conditionZh: String,
    val alerts: List<String>,
    val packingAdvice: List<String>,
    val indoorBackupTip: String,
)

data class WeatherRiskReport(
    val overallRiskLevel: String,
    val sourceLabel: String, // "实时预报" | "历史同期气候常值"
    val fetchedAt: String,
    val days: List<AssessedDayWeather>,
    val generalAdvice: List<String>,
)

// AI & Assistant Models
enum class AiProvider {
    GEMINI,
    OPENAI_COMPAT,
}

data class AppSettings(
    val provider: AiProvider = AiProvider.GEMINI,
    val geminiApiKey: String = "",
    val geminiModel: String = "gemini-2.5-flash",
    val geminiBaseUrl: String = "",
    val openaiBaseUrl: String = "https://api.deepseek.com/v1",
    val openaiModel: String = "deepseek-chat",
    val openaiApiKey: String = "",
    val googleMapsSdkKey: String = "",
    val defaultPartySize: Int = 2,
    val defaultDaysCount: Int = 7,
)

data class ChatMessage(
    val id: String,
    val role: String, // "user" | "assistant"
    val text: String,
    val timestampMs: Long = System.currentTimeMillis(),
)

@Serializable
data class BilingualCard(
    val zhText: String = "",
    val localLanguage: String = "",
    val localText: String = "",
    val pronunciation: String = "",
    val usageTip: String = "",
)

data class BudgetBreakdown(
    val daysCount: Int,
    val partySize: Int,
    val roomsNeeded: Int,
    val wuhanRoundTripPerPerson: Double,
    val visaPerPerson: Double,
    val simPerPerson: Double,
    val hotelPerPerson: Double,
    val mealsPerPerson: Double,
    val transportPerPerson: Double,
    val ticketsPerPerson: Double,
    val contingencyPerPerson: Double,
    val perPersonTotal: Double,
    val groupTotal: Double,
)
