'use client';

import type { IntakeFormData, RiskTier } from '@/lib/types';
import {
  BENEFIT_LABELS,
  WHY_AI_LABELS,
  ACTION_MODE_LABELS,
  DATA_CLASSIFICATION_LABELS,
  SYSTEM_ACCESS_LABELS,
  MODEL_SURFACE_LABELS,
  GROUNDING_PLAN_LABELS,
  GUARDRAIL_GAP_LABELS,
  RISK_TIER_INFO,
} from '@/lib/types';
import { TIME_UNIT_LABELS } from '@/lib/financialTypes';
import { calculateRiskTier, getTriggeredRedFlags } from '@/lib/riskCalculation';
import { calculateROI, canCalculateROI, formatCurrency } from '@/lib/roiCalculation';
import ROISummary from '@/components/ROISummary';

interface StepReviewProps {
  data: IntakeFormData;
}

function RiskTierBadge({ tier }: { tier: RiskTier }) {
  const badgeClass = {
    low: 'badge-low',
    medium: 'badge-medium',
    high: 'badge-high',
  }[tier];

  return (
    <span className={`${badgeClass} text-sm px-3 py-1`}>
      {tier.charAt(0).toUpperCase() + tier.slice(1)} Risk
    </span>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="exec-card">
      <div className="section-header">
        <h3 className="section-title">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function FieldRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="py-2 border-b border-gray-50 last:border-0">
      <dt className="text-xs text-bl-slate-light mb-1">{label}</dt>
      <dd className="text-sm text-bl-slate">{value || <span className="text-gray-400">Not provided</span>}</dd>
    </div>
  );
}

export default function StepReview({ data }: StepReviewProps) {
  const riskTier = calculateRiskTier(data);
  const redFlags = getTriggeredRedFlags(data);
  const tierInfo = RISK_TIER_INFO[riskTier];

  // Calculate ROI if we have enough data
  const roiCheck = canCalculateROI(
    data.structuredBaseline,
    data.successTargets,
    data.projectInvestment
  );
  const roiResults = roiCheck.canCalculate
    ? calculateROI(data.structuredBaseline, data.successTargets, data.projectInvestment)
    : null;

  // Format baseline for display
  const baseline = data.structuredBaseline;
  const formatBaseline = () => {
    const parts: string[] = [];
    if (baseline.volume) {
      parts.push(`${baseline.volume.value} ${baseline.volume.unit} ${TIME_UNIT_LABELS[baseline.volume.per]}`);
    }
    if (baseline.laborInput) {
      if (baseline.laborInput.type === 'fte' && baseline.laborInput.fte) {
        parts.push(`${baseline.laborInput.fte.value} FTEs @ ${formatCurrency(baseline.laborInput.fte.averageHourlyCost, baseline.laborInput.fte.currency)}/hr`);
      } else if (baseline.laborInput.type === 'hours_per_unit' && baseline.laborInput.hoursPerUnit) {
        parts.push(`${baseline.laborInput.hoursPerUnit} hours per unit`);
      } else if (baseline.laborInput.type === 'cost_per_unit' && baseline.laborInput.costPerUnit) {
        parts.push(`${formatCurrency(baseline.laborInput.costPerUnit.value, baseline.laborInput.costPerUnit.currency)} per unit`);
      }
    }
    if (baseline.errorRate) {
      const suffix = baseline.errorRate.type === 'percentage' ? '%' :
                     baseline.errorRate.type === 'per_thousand' ? ' per 1,000' :
                     ` per ${baseline.errorRate.denominator}`;
      parts.push(`${baseline.errorRate.value}${suffix} error rate`);
    }
    if (baseline.cycleTime) {
      parts.push(`${baseline.cycleTime.value} ${baseline.cycleTime.unit} cycle time`);
    }
    return parts.length > 0 ? parts : null;
  };

  const formatSuccessTargets = () => {
    const parts: string[] = [];
    if (data.successTargets.laborReductionPercent !== null) {
      parts.push(`${data.successTargets.laborReductionPercent}% labor reduction`);
    }
    if (data.successTargets.errorReductionPercent !== null) {
      parts.push(`${data.successTargets.errorReductionPercent}% error reduction`);
    }
    if (data.successTargets.cycleTimeReductionPercent !== null) {
      parts.push(`${data.successTargets.cycleTimeReductionPercent}% cycle time reduction`);
    }
    parts.push(`${data.successTargets.rampUpMonths} month ramp-up`);
    return parts;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-page-title text-bl-slate mb-2">Review & Submit</h2>
        <p className="text-body-sm text-bl-slate-light">
          Review your use case intake form before submission.
        </p>
      </div>

      {/* ROI Analysis - Show first if available */}
      {roiResults ? (
        <div>
          <h3 className="text-section-heading text-bl-slate mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-bl-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Financial Analysis
          </h3>
          <ROISummary results={roiResults} currency={data.projectInvestment.currency} />
        </div>
      ) : (
        <div className="exec-card p-6 bg-amber-50 border border-amber-200">
          <h3 className="text-sm font-semibold text-amber-800 mb-2">ROI Calculation Incomplete</h3>
          <p className="text-sm text-amber-700 mb-2">
            Missing data to calculate ROI:
          </p>
          <ul className="list-disc list-inside text-sm text-amber-600">
            {roiCheck.missingFields.map((field, i) => (
              <li key={i}>{field}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Risk Assessment */}
      <div className="exec-card bg-bl-slate text-white">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Risk Assessment</h3>
            <RiskTierBadge tier={riskTier} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">Characteristics</h4>
              <ul className="space-y-1">
                {tierInfo.characteristics.map((item, i) => (
                  <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                    <span className="text-bl-gold mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">Implementation Requirements</h4>
              <ul className="space-y-1">
                {tierInfo.requirements.map((item, i) => (
                  <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                    <span className="text-bl-gold mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Red Flags */}
      {redFlags.length > 0 && (
        <div className="exec-card border-risk-high bg-risk-high-bg">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-risk-high mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              Red Flags Detected
            </h3>
            <ul className="space-y-3">
              {redFlags.map((flag) => (
                <li key={flag.id} className="text-sm">
                  <div className="font-medium text-risk-high">{flag.label}</div>
                  <div className="text-bl-slate-light">{flag.description}</div>
                  {flag.reason && (
                    <div className="text-xs text-gray-500 mt-1">Reason: {flag.reason}</div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Overview */}
      <SectionCard title="Use Case Overview">
        <dl className="space-y-1">
          <FieldRow label="Summary" value={data.summary} />
          <FieldRow
            label="Primary Benefit Category"
            value={data.primaryBenefit ? BENEFIT_LABELS[data.primaryBenefit] : null}
          />
        </dl>
      </SectionCard>

      {/* Baseline & Success */}
      <SectionCard title="Baseline & Success Targets">
        <dl className="space-y-1">
          <FieldRow
            label="Baseline Metrics"
            value={
              formatBaseline() ? (
                <ul className="list-disc list-inside">
                  {formatBaseline()!.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              ) : null
            }
          />
          <FieldRow
            label="Success Targets"
            value={
              <ul className="list-disc list-inside">
                {formatSuccessTargets().map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            }
          />
          <FieldRow
            label="Why AI?"
            value={
              data.whyAI.length > 0 ? (
                <ul className="list-disc list-inside">
                  {data.whyAI.map((reason) => (
                    <li key={reason}>
                      {WHY_AI_LABELS[reason]}
                      {reason === 'other' && data.whyAIOther && `: ${data.whyAIOther}`}
                    </li>
                  ))}
                </ul>
              ) : null
            }
          />
        </dl>
      </SectionCard>

      {/* Project Investment */}
      <SectionCard title="Project Investment (ROM)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-xs font-medium text-bl-slate-light mb-2">One-Time Costs</h4>
            <dl className="space-y-1">
              <FieldRow
                label="Development"
                value={formatCurrency(data.projectInvestment.developmentCost, data.projectInvestment.currency)}
              />
              <FieldRow
                label="Infrastructure Setup"
                value={formatCurrency(data.projectInvestment.infrastructureSetup, data.projectInvestment.currency)}
              />
              <FieldRow
                label="Training & Change Mgmt"
                value={formatCurrency(data.projectInvestment.trainingAndChangeMgmt, data.projectInvestment.currency)}
              />
              <FieldRow
                label="Contingency"
                value={`${data.projectInvestment.contingencyPercent}%`}
              />
            </dl>
          </div>
          <div>
            <h4 className="text-xs font-medium text-bl-slate-light mb-2">Annual Ongoing Costs</h4>
            <dl className="space-y-1">
              <FieldRow
                label="AI/ML Licensing"
                value={formatCurrency(data.projectInvestment.annualLicensing, data.projectInvestment.currency)}
              />
              <FieldRow
                label="Maintenance"
                value={formatCurrency(data.projectInvestment.annualMaintenance, data.projectInvestment.currency)}
              />
              <FieldRow
                label="Infrastructure"
                value={formatCurrency(data.projectInvestment.annualInfrastructure, data.projectInvestment.currency)}
              />
              <FieldRow
                label="Implementation Timeline"
                value={`${data.projectInvestment.implementationMonths} months`}
              />
            </dl>
          </div>
        </div>
      </SectionCard>

      {/* Ownership */}
      <SectionCard title="Outcome Owners">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-xs font-medium text-bl-slate-light mb-2">Business Owner</h4>
            <dl className="space-y-1">
              <FieldRow label="Name" value={data.outcomeOwners.businessName} />
              <FieldRow label="Team" value={data.outcomeOwners.businessTeam} />
            </dl>
          </div>
          <div>
            <h4 className="text-xs font-medium text-bl-slate-light mb-2">Technical Owner</h4>
            <dl className="space-y-1">
              <FieldRow label="Name" value={data.outcomeOwners.techName} />
              <FieldRow label="Team" value={data.outcomeOwners.techTeam} />
            </dl>
          </div>
        </div>
      </SectionCard>

      {/* Technical Details */}
      <SectionCard title="Technical Details">
        <dl className="space-y-1">
          <FieldRow
            label="Action Modes"
            value={
              data.actionModes.length > 0 ? (
                <ul className="list-disc list-inside">
                  {data.actionModes.map((mode) => (
                    <li key={mode}>
                      {ACTION_MODE_LABELS[mode].label} - {ACTION_MODE_LABELS[mode].description}
                    </li>
                  ))}
                </ul>
              ) : null
            }
          />
          <FieldRow
            label="Data Classification"
            value={data.dataClassification ? DATA_CLASSIFICATION_LABELS[data.dataClassification] : null}
          />
          <FieldRow
            label="System Access Required"
            value={
              data.systemAccess
                ? `${SYSTEM_ACCESS_LABELS[data.systemAccess].label} - ${SYSTEM_ACCESS_LABELS[data.systemAccess].description}`
                : null
            }
          />
          <FieldRow
            label="Model Surface"
            value={
              data.modelSurface
                ? `${MODEL_SURFACE_LABELS[data.modelSurface].label} - ${MODEL_SURFACE_LABELS[data.modelSurface].description}`
                : null
            }
          />
        </dl>
      </SectionCard>

      {/* Grounding & Integration */}
      <SectionCard title="Grounding & Integration">
        <dl className="space-y-1">
          <FieldRow
            label="Grounding Plan"
            value={
              data.groundingPlan.length > 0 ? (
                <ul className="list-disc list-inside">
                  {data.groundingPlan.map((plan) => (
                    <li key={plan}>{GROUNDING_PLAN_LABELS[plan]}</li>
                  ))}
                </ul>
              ) : null
            }
          />
          <FieldRow
            label="Integration Systems"
            value={
              data.integrationSystems.length > 0 ? (
                <ul className="list-disc list-inside">
                  {data.integrationSystems.map((sys, i) => (
                    <li key={i}>
                      {sys.name} ({sys.accessType})
                    </li>
                  ))}
                </ul>
              ) : (
                'None specified'
              )
            }
          />
        </dl>
      </SectionCard>

      {/* Guardrails */}
      <SectionCard title="Guardrail Gaps">
        {data.guardrailGaps.length > 0 ? (
          <dl className="space-y-3">
            {data.guardrailGaps.map((gap) => (
              <div key={gap.gap} className="py-2 border-b border-gray-50 last:border-0">
                <dt className="text-sm font-medium text-bl-slate">{GUARDRAIL_GAP_LABELS[gap.gap]}</dt>
                <dd className="text-sm text-bl-slate-light mt-1">
                  {gap.detail || <span className="text-gray-400">No details provided</span>}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-bl-slate-light">No guardrail gaps identified.</p>
        )}
      </SectionCard>
    </div>
  );
}
