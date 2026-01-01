'use client';

import type { ROIResults } from '@/lib/financialTypes';
import { formatCurrency, formatPercent, formatPaybackPeriod } from '@/lib/roiCalculation';

interface ROISummaryProps {
  results: ROIResults;
  currency?: string;
}

export default function ROISummary({ results, currency = 'USD' }: ROISummaryProps) {
  const isPositiveROI = results.roiPercent > 0;
  const isPositiveNPV = results.netPresentValue > 0;
  const hasReasonablePayback = results.paybackPeriodMonths <= 36;

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="exec-card p-4 text-center">
          <p className="text-xs text-bl-slate-light mb-1">5-Year NPV</p>
          <p
            className={`text-kpi ${
              isPositiveNPV ? 'text-risk-low' : 'text-risk-high'
            }`}
          >
            {formatCurrency(results.netPresentValue, currency)}
          </p>
          <p className="text-xs text-bl-slate-light mt-1">
            @ {(results.discountRate * 100).toFixed(0)}% discount rate
          </p>
        </div>

        <div className="exec-card p-4 text-center">
          <p className="text-xs text-bl-slate-light mb-1">Payback Period</p>
          <p
            className={`text-kpi ${
              hasReasonablePayback ? 'text-risk-low' : 'text-risk-medium'
            }`}
          >
            {formatPaybackPeriod(results.paybackPeriodMonths)}
          </p>
          <p className="text-xs text-bl-slate-light mt-1">time to break even</p>
        </div>

        <div className="exec-card p-4 text-center">
          <p className="text-xs text-bl-slate-light mb-1">5-Year ROI</p>
          <p
            className={`text-kpi ${
              isPositiveROI ? 'text-risk-low' : 'text-risk-high'
            }`}
          >
            {formatPercent(results.roiPercent, 0)}
          </p>
          <p className="text-xs text-bl-slate-light mt-1">total return</p>
        </div>

        <div className="exec-card p-4 text-center">
          <p className="text-xs text-bl-slate-light mb-1">Annual Benefit</p>
          <p className="text-kpi text-bl-slate">
            {formatCurrency(results.annualizedMetrics.totalAnnualBenefit, currency)}
          </p>
          <p className="text-xs text-bl-slate-light mt-1">at steady state</p>
        </div>
      </div>

      {/* Cost vs Benefit Summary */}
      <div className="exec-card">
        <div className="section-header">
          <h3 className="section-title">Investment Summary</h3>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Costs */}
            <div>
              <h4 className="text-sm font-semibold text-bl-slate mb-3">Costs</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-bl-slate-light">One-Time Investment</span>
                  <span className="font-medium text-bl-slate">
                    {formatCurrency(results.totalOneTimeCost, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-bl-slate-light">Annual Ongoing</span>
                  <span className="font-medium text-bl-slate">
                    {formatCurrency(results.totalAnnualOngoingCost, currency)}/yr
                  </span>
                </div>
                <hr className="border-gray-100" />
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-bl-slate">5-Year Total Cost</span>
                  <span className="font-semibold text-bl-slate">
                    {formatCurrency(
                      results.totalOneTimeCost +
                        results.totalAnnualOngoingCost * results.projectionYears,
                      currency
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h4 className="text-sm font-semibold text-bl-slate mb-3">Annual Benefits (Steady State)</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-bl-slate-light">Labor Savings</span>
                  <span className="font-medium text-risk-low">
                    {formatCurrency(results.annualizedMetrics.annualSavings, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-bl-slate-light">Error Cost Savings</span>
                  <span className="font-medium text-risk-low">
                    {formatCurrency(results.annualizedMetrics.errorCostSavings, currency)}
                  </span>
                </div>
                <hr className="border-gray-100" />
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-bl-slate">Total Annual Benefit</span>
                  <span className="font-semibold text-risk-low">
                    {formatCurrency(results.annualizedMetrics.totalAnnualBenefit, currency)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Year-by-Year Projection */}
      <div className="exec-card">
        <div className="section-header">
          <h3 className="section-title">Year-by-Year Projection</h3>
        </div>
        <div className="p-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 px-2 font-medium text-bl-slate-light">Year</th>
                <th className="text-right py-2 px-2 font-medium text-bl-slate-light">Benefits</th>
                <th className="text-right py-2 px-2 font-medium text-bl-slate-light">Ongoing Costs</th>
                <th className="text-right py-2 px-2 font-medium text-bl-slate-light">Net Benefit</th>
                <th className="text-right py-2 px-2 font-medium text-bl-slate-light">Cumulative</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-50">
                <td className="py-2 px-2 text-bl-slate">Year 0</td>
                <td className="py-2 px-2 text-right text-bl-slate">-</td>
                <td className="py-2 px-2 text-right text-risk-high">
                  ({formatCurrency(results.totalOneTimeCost, currency)})
                </td>
                <td className="py-2 px-2 text-right text-risk-high">
                  ({formatCurrency(results.totalOneTimeCost, currency)})
                </td>
                <td className="py-2 px-2 text-right text-risk-high">
                  ({formatCurrency(results.totalOneTimeCost, currency)})
                </td>
              </tr>
              {results.yearlyProjection.map((year) => (
                <tr key={year.year} className="border-b border-gray-50">
                  <td className="py-2 px-2 text-bl-slate">Year {year.year}</td>
                  <td className="py-2 px-2 text-right text-risk-low">
                    {formatCurrency(year.benefits, currency)}
                  </td>
                  <td className="py-2 px-2 text-right text-bl-slate">
                    {formatCurrency(year.ongoingCosts, currency)}
                  </td>
                  <td
                    className={`py-2 px-2 text-right ${
                      year.netBenefit >= 0 ? 'text-risk-low' : 'text-risk-high'
                    }`}
                  >
                    {year.netBenefit >= 0 ? '' : '('}
                    {formatCurrency(Math.abs(year.netBenefit), currency)}
                    {year.netBenefit >= 0 ? '' : ')'}
                  </td>
                  <td
                    className={`py-2 px-2 text-right font-medium ${
                      year.cumulativeNetBenefit >= 0 ? 'text-risk-low' : 'text-risk-high'
                    }`}
                  >
                    {year.cumulativeNetBenefit >= 0 ? '' : '('}
                    {formatCurrency(Math.abs(year.cumulativeNetBenefit), currency)}
                    {year.cumulativeNetBenefit >= 0 ? '' : ')'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assumptions */}
      <div className="exec-card">
        <div className="section-header">
          <h3 className="section-title">Key Assumptions</h3>
        </div>
        <div className="p-5">
          <ul className="space-y-1 text-sm text-bl-slate-light">
            <li>• Discount rate: {(results.discountRate * 100).toFixed(0)}% (used for NPV calculation)</li>
            <li>• Projection period: {results.projectionYears} years</li>
            <li>• Benefits include labor savings and error reduction savings</li>
            <li>• Benefits ramp up linearly over the specified ramp-up period</li>
            <li>• Ongoing costs are constant year-over-year</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
