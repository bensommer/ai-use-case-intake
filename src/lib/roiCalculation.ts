import type {
  StructuredBaselineState,
  SuccessTargets,
  ProjectInvestment,
  ROIResults,
  AnnualizedMetrics,
  YearlyProjection,
  TimeUnit,
} from './financialTypes';
import { TIME_UNIT_TO_ANNUAL } from './financialTypes';

const DEFAULT_DISCOUNT_RATE = 0.10; // 10% discount rate
const DEFAULT_PROJECTION_YEARS = 5;
const WORKING_HOURS_PER_YEAR = 2080;

/**
 * Convert any time-based metric to annual equivalent
 */
function toAnnual(value: number, per: TimeUnit): number {
  return value * TIME_UNIT_TO_ANNUAL[per];
}

/**
 * Calculate current annual labor cost from baseline
 */
function calculateCurrentAnnualLaborCost(baseline: StructuredBaselineState): number {
  if (!baseline.volume || !baseline.laborInput) return 0;

  const annualVolume = toAnnual(baseline.volume.value, baseline.volume.per);

  switch (baseline.laborInput.type) {
    case 'fte': {
      if (!baseline.laborInput.fte) return 0;
      const { value: fteCount, averageHourlyCost } = baseline.laborInput.fte;
      return fteCount * averageHourlyCost * WORKING_HOURS_PER_YEAR;
    }
    case 'hours_per_unit': {
      if (!baseline.laborInput.hoursPerUnit) return 0;
      // Need an hourly rate - use a default or get from elsewhere
      // For now, assume we need FTE data for hourly rate
      const hourlyRate = baseline.laborInput.fte?.averageHourlyCost || 75; // default $75/hr
      return annualVolume * baseline.laborInput.hoursPerUnit * hourlyRate;
    }
    case 'cost_per_unit': {
      if (!baseline.laborInput.costPerUnit) return 0;
      return annualVolume * baseline.laborInput.costPerUnit.value;
    }
    default:
      return 0;
  }
}

/**
 * Calculate current annual error/rework cost
 */
function calculateCurrentAnnualErrorCost(baseline: StructuredBaselineState): number {
  if (!baseline.volume || !baseline.errorRate || !baseline.reworkCostPerError) return 0;

  const annualVolume = toAnnual(baseline.volume.value, baseline.volume.per);

  let errorRate: number;
  switch (baseline.errorRate.type) {
    case 'percentage':
      errorRate = baseline.errorRate.value / 100;
      break;
    case 'per_thousand':
      errorRate = baseline.errorRate.value / 1000;
      break;
    case 'per_unit':
      errorRate = baseline.errorRate.value / (baseline.errorRate.denominator || 100);
      break;
    default:
      errorRate = 0;
  }

  const annualErrors = annualVolume * errorRate;
  return annualErrors * baseline.reworkCostPerError.value;
}

/**
 * Calculate annual errors count
 */
function calculateAnnualErrors(baseline: StructuredBaselineState): number {
  if (!baseline.volume || !baseline.errorRate) return 0;

  const annualVolume = toAnnual(baseline.volume.value, baseline.volume.per);

  let errorRate: number;
  switch (baseline.errorRate.type) {
    case 'percentage':
      errorRate = baseline.errorRate.value / 100;
      break;
    case 'per_thousand':
      errorRate = baseline.errorRate.value / 1000;
      break;
    case 'per_unit':
      errorRate = baseline.errorRate.value / (baseline.errorRate.denominator || 100);
      break;
    default:
      errorRate = 0;
  }

  return annualVolume * errorRate;
}

/**
 * Calculate total one-time investment cost
 */
function calculateTotalOneTimeCost(investment: ProjectInvestment): number {
  const baseCost =
    investment.developmentCost +
    investment.infrastructureSetup +
    investment.trainingAndChangeMgmt;

  const contingency = baseCost * (investment.contingencyPercent / 100);
  return baseCost + contingency;
}

/**
 * Calculate total annual ongoing cost
 */
function calculateTotalAnnualOngoingCost(investment: ProjectInvestment): number {
  return (
    investment.annualLicensing +
    investment.annualMaintenance +
    investment.annualInfrastructure
  );
}

/**
 * Calculate annualized metrics (current vs projected)
 */
function calculateAnnualizedMetrics(
  baseline: StructuredBaselineState,
  targets: SuccessTargets
): AnnualizedMetrics {
  const currentAnnualCost = calculateCurrentAnnualLaborCost(baseline);
  const currentAnnualErrors = calculateAnnualErrors(baseline);
  const currentErrorCost = calculateCurrentAnnualErrorCost(baseline);

  // Apply reduction percentages
  const laborReduction = (targets.laborReductionPercent || 0) / 100;
  const errorReduction = (targets.errorReductionPercent || 0) / 100;

  const projectedAnnualCost = currentAnnualCost * (1 - laborReduction);
  const projectedAnnualErrors = currentAnnualErrors * (1 - errorReduction);

  const annualSavings = currentAnnualCost - projectedAnnualCost;

  // Error cost savings
  const projectedErrorCost = currentErrorCost * (1 - errorReduction);
  const errorCostSavings = currentErrorCost - projectedErrorCost;

  return {
    currentAnnualCost,
    projectedAnnualCost,
    annualSavings,
    currentAnnualErrors,
    projectedAnnualErrors,
    errorCostSavings,
    totalAnnualBenefit: annualSavings + errorCostSavings,
  };
}

/**
 * Calculate ramp-up factor for a given month
 * Linear ramp from 0 to 100% over rampUpMonths
 */
function getRampUpFactor(month: number, rampUpMonths: number, implementationMonths: number): number {
  if (month <= implementationMonths) return 0; // Still implementing

  const monthsSinceGo = month - implementationMonths;
  if (monthsSinceGo >= rampUpMonths) return 1; // Full benefits

  return monthsSinceGo / rampUpMonths;
}

/**
 * Calculate year-by-year projection
 */
function calculateYearlyProjection(
  annualBenefit: number,
  annualOngoingCost: number,
  oneTimeCost: number,
  implementationMonths: number,
  rampUpMonths: number,
  discountRate: number,
  years: number
): YearlyProjection[] {
  const projections: YearlyProjection[] = [];
  let cumulativeNetBenefit = -oneTimeCost; // Start with initial investment

  for (let year = 1; year <= years; year++) {
    // Calculate average ramp-up factor for this year
    let totalRampFactor = 0;
    for (let month = 1; month <= 12; month++) {
      const absoluteMonth = (year - 1) * 12 + month;
      totalRampFactor += getRampUpFactor(absoluteMonth, rampUpMonths, implementationMonths);
    }
    const avgRampFactor = totalRampFactor / 12;

    const benefits = annualBenefit * avgRampFactor;
    const netBenefit = benefits - annualOngoingCost;
    cumulativeNetBenefit += netBenefit;

    // Discount factor: 1 / (1 + r)^n
    const discountFactor = Math.pow(1 + discountRate, year);
    const discountedNetBenefit = netBenefit / discountFactor;

    projections.push({
      year,
      benefits,
      ongoingCosts: annualOngoingCost,
      netBenefit,
      cumulativeNetBenefit,
      discountedNetBenefit,
    });
  }

  return projections;
}

/**
 * Calculate payback period in months
 */
function calculatePaybackPeriod(
  oneTimeCost: number,
  annualBenefit: number,
  annualOngoingCost: number,
  implementationMonths: number,
  rampUpMonths: number
): number {
  if (annualBenefit <= annualOngoingCost) return Infinity; // Never pays back

  let cumulativeBenefit = 0;
  const monthlyOngoingCost = annualOngoingCost / 12;

  for (let month = 1; month <= 120; month++) {
    // Max 10 years
    const rampFactor = getRampUpFactor(month, rampUpMonths, implementationMonths);
    const monthlyBenefit = (annualBenefit / 12) * rampFactor;
    cumulativeBenefit += monthlyBenefit - monthlyOngoingCost;

    if (cumulativeBenefit >= oneTimeCost) {
      return month;
    }
  }

  return Infinity;
}

/**
 * Calculate simple ROI percentage
 */
function calculateSimpleROI(
  totalBenefitsOverPeriod: number,
  totalCostsOverPeriod: number
): number {
  if (totalCostsOverPeriod === 0) return 0;
  return ((totalBenefitsOverPeriod - totalCostsOverPeriod) / totalCostsOverPeriod) * 100;
}

/**
 * Main ROI calculation function
 */
export function calculateROI(
  baseline: StructuredBaselineState,
  targets: SuccessTargets,
  investment: ProjectInvestment,
  discountRate: number = DEFAULT_DISCOUNT_RATE,
  projectionYears: number = DEFAULT_PROJECTION_YEARS
): ROIResults | null {
  // Need minimum data to calculate
  if (!baseline.volume || !baseline.laborInput) {
    return null;
  }

  const annualizedMetrics = calculateAnnualizedMetrics(baseline, targets);
  const totalOneTimeCost = calculateTotalOneTimeCost(investment);
  const totalAnnualOngoingCost = calculateTotalAnnualOngoingCost(investment);

  const yearlyProjection = calculateYearlyProjection(
    annualizedMetrics.totalAnnualBenefit,
    totalAnnualOngoingCost,
    totalOneTimeCost,
    investment.implementationMonths,
    targets.rampUpMonths,
    discountRate,
    projectionYears
  );

  // NPV = sum of discounted cash flows - initial investment
  const npv =
    yearlyProjection.reduce((sum, year) => sum + year.discountedNetBenefit, 0) - totalOneTimeCost;

  const paybackPeriodMonths = calculatePaybackPeriod(
    totalOneTimeCost,
    annualizedMetrics.totalAnnualBenefit,
    totalAnnualOngoingCost,
    investment.implementationMonths,
    targets.rampUpMonths
  );

  // Simple ROI over projection period
  const totalBenefits = yearlyProjection.reduce((sum, year) => sum + year.benefits, 0);
  const totalOngoingCosts = totalAnnualOngoingCost * projectionYears;
  const totalCosts = totalOneTimeCost + totalOngoingCosts;
  const roiPercent = calculateSimpleROI(totalBenefits, totalCosts);

  return {
    totalOneTimeCost,
    totalAnnualOngoingCost,
    annualizedMetrics,
    netPresentValue: npv,
    paybackPeriodMonths,
    roiPercent,
    irr: null, // IRR calculation is complex; omitting for now
    yearlyProjection,
    discountRate,
    projectionYears,
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(value: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format percentage for display
 */
export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format payback period for display
 */
export function formatPaybackPeriod(months: number): string {
  if (!isFinite(months)) return 'Never';
  if (months < 12) return `${months} months`;
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  if (remainingMonths === 0) return `${years} year${years > 1 ? 's' : ''}`;
  return `${years}y ${remainingMonths}m`;
}

/**
 * Check if we have enough data to calculate ROI
 */
export function canCalculateROI(
  baseline: StructuredBaselineState,
  targets: SuccessTargets,
  investment: ProjectInvestment
): { canCalculate: boolean; missingFields: string[] } {
  const missingFields: string[] = [];

  if (!baseline.volume) missingFields.push('Work volume');
  if (!baseline.laborInput) missingFields.push('Labor/cost input');
  if (
    targets.laborReductionPercent === null &&
    targets.errorReductionPercent === null &&
    targets.cycleTimeReductionPercent === null
  ) {
    missingFields.push('At least one improvement target');
  }
  if (investment.developmentCost === 0 && investment.annualLicensing === 0) {
    missingFields.push('Project investment estimate');
  }

  return {
    canCalculate: missingFields.length === 0,
    missingFields,
  };
}
