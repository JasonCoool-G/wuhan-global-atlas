export type Continent =
  | "Asia"
  | "Europe"
  | "Africa"
  | "North America"
  | "South America"
  | "Oceania"
  | "Antarctica";

export type Archetype =
  | "风景为主"
  | "人文为主"
  | "体验为主"
  | "风景与人文兼备"
  | "人文与体验兼备"
  | "风景与体验兼备";

export type VisaType = "免签" | "落地签" | "电子签" | "贴纸签" | "国内免签";

export type PlanCollection =
  | "asia_wuhan"
  | "budget_paradise"
  | "global_flagship";

export type RoomType =
  | "独立双人间"
  | "独立单间"
  | "精品胶囊"
  | "高分青旅床位"
  | "特色民宿";

export type MealType = "breakfast" | "lunch" | "dinner";

export type DayTier = "core" | "extension";

export type BlockType =
  | "transit"
  | "attraction"
  | "meal"
  | "checkin"
  | "walk"
  | "drive"
  | "free";

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export type RiskLevel = "低" | "中" | "高";

export type TwelveMonthPrices = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

export interface ScoreBreakdown {
  overall: number;
  scenery: number;
  culture: number;
  value: number;
  food: number;
  transitEase: number;
}

export interface IntroDetails {
  intro: string;
  details: string;
}

export interface PhotoRef {
  title: string;
  searchQuery: string;
  referenceUrl: string;
  imageUrl?: string;
}

export interface WorldCountry {
  iso2: string;
  nameZh: string;
  nameEn: string;
  continent: Continent;
  capitalZh: string;
  capitalEn: string;
  lat: number;
  lng: number;
  intro: string;
  details: string;
  score: ScoreBreakdown;
  archetype: Archetype;
  avgDailyBudgetRmb: number;
  visaForChinaPassport: {
    type: VisaType;
    summary: string;
  };
  wuhanAccess: {
    intro: string;
    details: string;
    flightHours: string;
    roundTripRmbRange: [number, number];
    transferHubs: string[];
  };
  seasons: {
    bestSeason: string;
    spring: IntroDetails;
    summer: IntroDetails;
    autumn: IntroDetails;
    winter: IntroDetails;
  };
  simSummary: string;
  foreignerRestrictionsSummary: string;
  planSlugs: string[];
  imageQuery: string;
  referenceUrl: string;
}

export interface CurrencyInfo {
  code: string;
  symbol: string;
  rmbRate: number;
}

export interface WuhanDepartureOption {
  mode: string;
  route: string;
  carriers: string;
  duration: string;
  roundTripRmb: number;
  tips: string;
}

export interface WuhanDeparture {
  intro: string;
  details: string;
  options: WuhanDepartureOption[];
}

export interface WuhanDirectDriveComparison {
  totalKmFromWuhan: number;
  highwayRoute: string;
  extraDrivingDays: number;
  estimatedTollsRmb: number;
  estimatedFuelRmb: number;
  verdict: string;
}

export interface SelfDriveGuide {
  intro: string;
  details: string;
  hubCity: string;
  recommendedVehicle: string;
  dailyRentalRmb: number;
  estimatedFuelRmb: number;
  estimatedTollsRmb: number;
  totalDrivingKm: number;
  roadConditions: string;
  altitudeAndSafetyTips: string;
  wuhanDirectDriveComparison: WuhanDirectDriveComparison;
}

export interface ForeignerRestrictions {
  intro: string;
  details: string;
  visaPolicy: string;
  drivingLicensePolicy: string;
  paymentAndCash: string;
  localAppBarriers: string;
  permitsAndSafetyTips: string[];
}

export interface SimOption {
  channel: string;
  provider: string;
  priceRmb: number;
  dataPlan: string;
  validityDays: number;
  difficulty: Difficulty;
  realNameRequired: boolean;
  intro: string;
  details: string;
  purchaseLink: string;
}

export interface SeasonDetail {
  intro: string;
  details: string;
  tempRangeC: string;
  crowdLevel: string;
  priceIndex: string;
  highlights: string;
}

export interface PlanSeasons {
  bestSeason: string;
  intro: string;
  spring: SeasonDetail;
  summer: SeasonDetail;
  autumn: SeasonDetail;
  winter: SeasonDetail;
}

export interface PriceTrends12M {
  sourceNote: string;
  trip: TwelveMonthPrices;
  ctrip: TwelveMonthPrices;
  fliggy: TwelveMonthPrices;
  agoda: TwelveMonthPrices;
}

export interface BookingLinks {
  trip: string;
  ctrip: string;
  fliggy: string;
  agoda: string;
}

export interface HotelOption {
  id: string;
  name: string;
  localName: string;
  roomType: RoomType;
  minPriceRmb: number;
  maxPriceRmb: number;
  isOverBudgetFallback: boolean;
  fallbackNote?: string;
  rating: number;
  reviewCount: number;
  intro: string;
  details: string;
  lat: number;
  lng: number;
  googleMapsUrl: string;
  photos: PhotoRef[];
  priceTrends12M: PriceTrends12M;
  bookingLinks: BookingLinks;
}

export interface StayZone {
  id: string;
  cityZh: string;
  cityLocal: string;
  areaName: string;
  intro: string;
  details: string;
  hotels: HotelOption[];
}

export interface OrderDish {
  nameZh: string;
  localName: string;
  portion: string;
  priceRmb: number;
}

export interface OrderPlan {
  dishes: OrderDish[];
  totalRmb: number;
  perPersonRmb: number;
  orderingTip: string;
}

export interface OrderingPlans {
  "1": OrderPlan;
  "2": OrderPlan;
  "3": OrderPlan;
  "4": OrderPlan;
}

export interface Restaurant {
  id: string;
  name: string;
  localName: string;
  cityZh: string;
  mealTypes: MealType[];
  avgPriceRmb: number;
  cuisineType: string;
  intro: string;
  details: string;
  googleRating: number;
  googleReviewCount: number;
  googleReviewExcerpt: string;
  reviewSources: string[];
  lat: number;
  lng: number;
  googleMapsUrl: string;
  photos: PhotoRef[];
  orderingPlans: OrderingPlans;
}

export interface TransitGuide {
  intro: string;
  details: string;
  mode: string;
  lineName: string;
  ticketingMethod: string;
  timetable: string;
  fareLocal: string;
  fareRmb: number;
  boardingSpotFinder: string;
  referenceUrl: string;
}

export interface HourlyBlock {
  timeRange: string;
  type: BlockType;
  title: string;
  localName: string;
  intro: string;
  details: string;
  lat: number;
  lng: number;
  estimatedCostRmb: number;
  costNote: string;
  googleMapsPlaceUrl: string;
  googleMapsDirUrl: string;
  photos: PhotoRef[];
  transitGuide?: TransitGuide;
}

export interface DayMeals {
  breakfast: string[];
  lunch: string[];
  dinner: string[];
}

export interface DayPlan {
  dayNumber: number;
  tier: DayTier;
  title: string;
  cityZh: string;
  intro: string;
  details: string;
  stayZoneId: string;
  nightStayIntro: string;
  meals: DayMeals;
  dailyBaseTransportRmb: number;
  dailyTicketsRmb: number;
  hourlyBlocks: HourlyBlock[];
}

export interface CostSummary {
  wuhanRoundTripRmb: number;
  visaRmb: number;
  simRmb: number;
  contingencyPerDayRmb: number;
  note: string;
}

export interface TravelPlan {
  slug: string;
  collection: PlanCollection;
  countryIso2: string;
  countryNameZh: string;
  regionLabel: string;
  title: string;
  segmentLabel: string;
  intro: string;
  details: string;
  score: ScoreBreakdown;
  archetype: Archetype;
  isSelfDriveRecommended: boolean;
  currency: CurrencyInfo;
  heroPhotos: PhotoRef[];
  wuhanDeparture: WuhanDeparture;
  selfDriveGuide?: SelfDriveGuide;
  foreignerRestrictions: ForeignerRestrictions;
  simOptions: SimOption[];
  seasons: PlanSeasons;
  stayZones: Record<string, StayZone>;
  restaurants: Record<string, Restaurant>;
  days: DayPlan[];
  costSummary: CostSummary;
}

export interface PlanIndexEntry {
  slug: string;
  collection: PlanCollection;
  countryIso2: string;
  countryNameZh: string;
  regionLabel: string;
  title: string;
  segmentLabel: string;
  intro: string;
  score: ScoreBreakdown;
  archetype: Archetype;
  isSelfDriveRecommended: boolean;
  bestSeason: string;
  heroPhoto: PhotoRef;
  wuhanRoundTripRmb: number;
  estimated7DayTotalRmb: number;
  estimated15DayTotalRmb: number;
  daysCount: number;
  stayZonesCount: number;
  restaurantsCount: number;
  source: "curated" | "generated";
}

export interface PlanIndexFile {
  generatedAt: string;
  totalPlans: number;
  collections: Record<PlanCollection, number>;
  plans: PlanIndexEntry[];
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  stats?: Record<string, number>;
}

export interface DailyWeatherInput {
  date: string;
  tempMaxC: number;
  tempMinC: number;
  precipProbPct: number;
  precipMm: number;
  windMaxKmh: number;
  uvIndexMax: number;
  weatherCode: number;
}

export interface AssessedDayWeather extends DailyWeatherInput {
  riskLevel: RiskLevel;
  conditionZh: string;
  alerts: string[];
  packingAdvice: string[];
  indoorBackupTip: string;
}

export interface WeatherRiskReport {
  overallRiskLevel: RiskLevel;
  days: AssessedDayWeather[];
  generalAdvice: string[];
}

// Frontend-specific API & UI types

export type CollectionFilter =
  | "all"
  | "has_plan"
  | "asia_wuhan"
  | "budget_paradise"
  | "global_flagship"
  | "self_drive";

export type MapBasemapMode = "auto" | "carto" | "osm" | "offline";

export type AiProvider = "gemini" | "openai";

export type PartySize = 1 | 2 | 3 | 4;

export interface ApiSettings {
  provider: AiProvider;
  apiKey: string;
  baseUrl: string;
  model: string;
  googlePlacesKey: string;
  serperKey: string;
}

export interface WeatherApiResponse extends WeatherRiskReport {
  dataSource: "forecast" | "historical_normal" | "fallback_estimate";
  sourceNote: string;
  startDate?: string;
  endDate?: string;
  daysCount?: number;
  elevationM?: number;
  isSelfDrive?: boolean;
  timezone?: string;
  cached?: boolean;
}

export type MediaCategory =
  | "attraction"
  | "hotel"
  | "restaurant"
  | "transit"
  | "country";

export interface MediaImage {
  url: string;
  thumbUrl: string;
  title: string;
  attribution?: string;
  license?: string;
  referenceUrl?: string;
}

export interface MediaReferenceLinks {
  wikimediaCommonsUrl: string;
  googleImagesUrl: string;
  wikipediaUrl: string;
}

export interface MediaResponse {
  query: string;
  source: string;
  images: MediaImage[];
  referenceLinks?: MediaReferenceLinks;
  type?: string;
  cached?: boolean;
}

export interface HealthResponse {
  ok: boolean;
  countriesCount: number;
  curatedPlansCount: number;
  generatedPlansCount: number;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  isCard?: boolean;
}

export interface AiCopilotContext {
  countryName?: string;
  countryIso2?: string;
  planTitle?: string;
  dayNumber?: number;
  cityZh?: string;
  partySize?: PartySize;
  budgetRmb?: number;
  mode?: "copilot" | "bilingual_card";
}

export interface GeneratePlanRequest {
  countryName: string;
  countryIso2?: string;
  regionLabel?: string;
  daysHint?: number;
  focus?: string;
}

export interface GeneratePlanResponse {
  ok: boolean;
  plan?: TravelPlan;
  validation?: ValidationResult;
  error?: string;
  message?: string;
}

export interface CostBreakdown {
  selectedDays: number;
  nights: number;
  partySize: PartySize;
  useSelfDrive: boolean;
  wuhanRoundTripPerPerson: number;
  visaPerPerson: number;
  simPerPerson: number;
  accommodationPerPerson: number;
  accommodationRoomTotal: number;
  accommodationFormulaNote: string;
  mealsPerPerson: number;
  transitPerPerson: number;
  selfDrivePerPerson: number;
  selfDriveTotal: number;
  ticketsPerPerson: number;
  contingencyPerPerson: number;
  totalPerPersonRmb: number;
  totalGroupRmb: number;
}
