'use client';

import type { IntakeFormData, BenefitCategory } from '@/lib/types';
import { BENEFIT_LABELS } from '@/lib/types';

interface Step1Props {
  data: IntakeFormData;
  onChange: (data: Partial<IntakeFormData>) => void;
}

export default function Step1Overview({ data, onChange }: Step1Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-page-title text-bl-slate mb-2">Use Case Overview</h2>
        <p className="text-body-sm text-bl-slate-light">
          Describe the problem and proposed AI solution in detail.
        </p>
      </div>

      <div className="exec-card p-6 space-y-6">
        <div>
          <label htmlFor="summary" className="form-label">
            Summary <span className="text-risk-high">*</span>
          </label>
          <textarea
            id="summary"
            value={data.summary}
            onChange={(e) => onChange({ summary: e.target.value })}
            className="form-textarea h-32"
            placeholder="2-3 sentences describing the problem and proposed AI solution..."
          />
          <p className="form-hint">
            Be specific about the business problem and how AI will address it.
          </p>
        </div>

        <div>
          <label className="form-label">
            Primary Benefit Category <span className="text-risk-high">*</span>
          </label>
          <p className="form-hint mb-3">
            Select the single most important benefit this use case will deliver.
          </p>
          <div className="space-y-2">
            {(Object.keys(BENEFIT_LABELS) as BenefitCategory[]).map((key) => (
              <label
                key={key}
                className={`flex items-center p-3 rounded-card border cursor-pointer transition-all duration-150 ${
                  data.primaryBenefit === key
                    ? 'border-bl-gold bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="primaryBenefit"
                  value={key}
                  checked={data.primaryBenefit === key}
                  onChange={(e) => onChange({ primaryBenefit: e.target.value as BenefitCategory })}
                  className="form-radio"
                />
                <span className="ml-3 text-sm text-bl-slate">{BENEFIT_LABELS[key]}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
