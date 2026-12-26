import path from "node:path";
import { pathToFileURL } from "node:url";
import { SCHEMA_DIR } from "./paths.js";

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

export interface WeatherRiskContext {
  elevationM?: number;
  isSelfDrive?: boolean;
}

export interface AssessedDayWeather extends DailyWeatherInput {
  riskLevel: "低" | "中" | "高";
  conditionZh: string;
  alerts: string[];
  packingAdvice: string[];
  indoorBackupTip: string;
}

export interface WeatherRiskReport {
  overallRiskLevel: "低" | "中" | "高";
  days: AssessedDayWeather[];
  generalAdvice: string[];
}

export interface BuildIndexResult {
  indexPath: string;
  totalPlans: number;
  collections: Record<string, number>;
  linkedCountries: number;
  updatedCountries: number;
}

interface SchemaModules {
  validatePlan: (plan: unknown, options?: { expectedSlug?: string }) => ValidationResult;
  validateWorldCountries: (arr: unknown, options?: { minCountries?: number }) => ValidationResult;
  exportPlanToKml: (plan: Record<string, unknown>, daysCount?: number) => string;
  assessWeatherRisks: (
    dailyForecasts: DailyWeatherInput[],
    context?: WeatherRiskContext
  ) => WeatherRiskReport;
  buildIndex: (options?: { repoRoot?: string }) => BuildIndexResult;
}

let cachedPromise: Promise<SchemaModules> | null = null;

async function importSchemaFile(filename: string): Promise<Record<string, unknown>> {
  const fullPath = path.join(SCHEMA_DIR, filename);
  return import(pathToFileURL(fullPath).href) as Promise<Record<string, unknown>>;
}

export function loadSchemaModules(): Promise<SchemaModules> {
  if (!cachedPromise) {
    cachedPromise = (async () => {
      const [validateMod, kmlMod, weatherMod, indexMod] = await Promise.all([
        importSchemaFile("validate.mjs"),
        importSchemaFile("kml-export.mjs"),
        importSchemaFile("weather-risk.mjs"),
        importSchemaFile("build-index.mjs"),
      ]);
      return {
        validatePlan: validateMod.validatePlan as SchemaModules["validatePlan"],
        validateWorldCountries:
          validateMod.validateWorldCountries as SchemaModules["validateWorldCountries"],
        exportPlanToKml: kmlMod.exportPlanToKml as SchemaModules["exportPlanToKml"],
        assessWeatherRisks: weatherMod.assessWeatherRisks as SchemaModules["assessWeatherRisks"],
        buildIndex: indexMod.buildIndex as SchemaModules["buildIndex"],
      };
    })();
  }
  return cachedPromise;
}
