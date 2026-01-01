// ==========================================
// Structured Metric Types for ROI Calculation
// ==========================================

export type TimeUnit = 'hour' | 'day' | 'week' | 'month' | 'year';
export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

// Volume metrics - how much work is being done
export interface VolumeMetric {
  value: number;
  unit: string; // e.g., "reviews", "transactions", "tickets", "documents"
  per: TimeUnit;
}

// Cost metrics - labor or operational costs
export interface CostMetric {
  value: number;
  currency: CurrencyCode;
  type: 'hourly_rate' | 'per_unit' | 'fixed_period';
  per?: TimeUnit; // for fixed_period type
}

// Time metrics - how long things take
export interface TimeMetric {
  value: number;
  unit: 'minutes' | 'hours' | 'days' | 'weeks';
}

// Rate metrics - error rates, success rates, etc.
export interface RateMetric {
  value: number;
  type: 'percentage' | 'per_thousand' | 'per_unit';
  // For per_unit: "3 errors per 100 reviews" -> value=3, denominator=100
  denominator?: number;
}

// FTE metrics - staffing
export interface FTEMetric {
  value: number; // number of FTEs
  averageHourlyCost: number;
  currency: CurrencyCode;
}

// ==========================================
// Structured Baseline State
// ==========================================

export interface StructuredBaselineState {
  // Volume: How much work?
  volume: VolumeMetric | null;

  // Labor: Who does the work?
  laborInput: {
    type: 'fte' | 'hours_per_unit' | 'cost_per_unit';
    fte?: FTEMetric;
    hoursPerUnit?: number;
    costPerUnit?: CostMetric;
  } | null;

  // Quality: How good is the output?
  errorRate: RateMetric | null;

  // Speed: How fast?
  cycleTime: TimeMetric | null;

  // Optional: rework/correction costs
  reworkCostPerError: CostMetric | null;
}

// ==========================================
// Success Targets (improvements)
// ==========================================

export interface SuccessTargets {
  // Percentage improvements expected
  volumeIncreasePercent: number | null; // Can handle MORE with same resources
  laborReductionPercent: number | null; // Reduce labor by X%
  errorReductionPercent: number | null; // Reduce errors by X%
  cycleTimeReductionPercent: number | null; // Faster by X%

  // Time to achieve full benefits
  rampUpMonths: number; // How long to reach steady state
}

// ==========================================
// Project Investment Estimate (ROM)
// ==========================================

export interface ProjectInvestment {
  // One-time costs
  developmentCost: number;
  infrastructureSetup: number;
  trainingAndChangeMgmt: number;
  contingencyPercent: number; // e.g., 20 for 20%

  // Ongoing costs (annual)
  annualLicensing: number;
  annualMaintenance: number;
  annualInfrastructure: number;

  // Project timeline
  implementationMonths: number;

  currency: CurrencyCode;
}

// ==========================================
// ROI Calculation Results
// ==========================================

export interface AnnualizedMetrics {
  currentAnnualCost: number;
  projectedAnnualCost: number;
  annualSavings: number;

  currentAnnualErrors: number;
  projectedAnnualErrors: number;
  errorCostSavings: number;

  totalAnnualBenefit: number;
}

export interface ROIResults {
  // Investment summary
  totalOneTimeCost: number;
  totalAnnualOngoingCost: number;

  // Benefits summary
  annualizedMetrics: AnnualizedMetrics;

  // Key financial metrics
  netPresentValue: number; // 5-year NPV
  paybackPeriodMonths: number;
  roiPercent: number; // Simple ROI = (Total Benefits - Total Costs) / Total Costs
  irr: number | null; // Internal Rate of Return (if calculable)

  // Year-by-year projection
  yearlyProjection: YearlyProjection[];

  // Assumptions used
  discountRate: number;
  projectionYears: number;
}

export interface YearlyProjection {
  year: number;
  benefits: number;
  ongoingCosts: number;
  netBenefit: number;
  cumulativeNetBenefit: number;
  discountedNetBenefit: number;
}

// ==========================================
// Default/Initial Values
// ==========================================

export const DEFAULT_STRUCTURED_BASELINE: StructuredBaselineState = {
  volume: null,
  laborInput: null,
  errorRate: null,
  cycleTime: null,
  reworkCostPerError: null,
};

export const DEFAULT_SUCCESS_TARGETS: SuccessTargets = {
  volumeIncreasePercent: null,
  laborReductionPercent: null,
  errorReductionPercent: null,
  cycleTimeReductionPercent: null,
  rampUpMonths: 6,
};

export const DEFAULT_PROJECT_INVESTMENT: ProjectInvestment = {
  developmentCost: 0,
  infrastructureSetup: 0,
  trainingAndChangeMgmt: 0,
  contingencyPercent: 20,
  annualLicensing: 0,
  annualMaintenance: 0,
  annualInfrastructure: 0,
  implementationMonths: 3,
  currency: 'USD',
};

// ==========================================
// Helper Labels
// ==========================================

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  hour: 'per hour',
  day: 'per day',
  week: 'per week',
  month: 'per month',
  year: 'per year',
};

export const TIME_UNIT_TO_ANNUAL: Record<TimeUnit, number> = {
  hour: 2080, // 40 hrs/week * 52 weeks
  day: 260, // 5 days/week * 52 weeks
  week: 52,
  month: 12,
  year: 1,
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
};
