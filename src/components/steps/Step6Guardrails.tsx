'use client';

import type { IntakeFormData, GuardrailGap, GuardrailGapDetail } from '@/lib/types';
import { GUARDRAIL_GAP_LABELS } from '@/lib/types';

interface Step6Props {
  data: IntakeFormData;
  onChange: (data: Partial<IntakeFormData>) => void;
}

export default function Step6Guardrails({ data, onChange }: Step6Props) {
  const isGapSelected = (gap: GuardrailGap) => {
    return data.guardrailGaps.some((g) => g.gap === gap);
  };

  const getGapDetail = (gap: GuardrailGap) => {
    const found = data.guardrailGaps.find((g) => g.gap === gap);
    return found?.detail || '';
  };

  const handleGapToggle = (gap: GuardrailGap, checked: boolean) => {
    if (checked) {
      onChange({
        guardrailGaps: [...data.guardrailGaps, { gap, detail: '' }],
      });
    } else {
      onChange({
        guardrailGaps: data.guardrailGaps.filter((g) => g.gap !== gap),
      });
    }
  };

  const handleDetailChange = (gap: GuardrailGap, detail: string) => {
    onChange({
      guardrailGaps: data.guardrailGaps.map((g) =>
        g.gap === gap ? { ...g, detail } : g
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-page-title text-bl-slate mb-2">Guardrail Gaps</h2>
        <p className="text-body-sm text-bl-slate-light">
          Identify gaps in guardrails that need to be addressed before production.
        </p>
      </div>

      <div className="exec-card p-6 space-y-6">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-card">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Select each guardrail area where there are gaps or concerns,
            then describe the specific gap and how it will be addressed.
          </p>
        </div>

        <div className="space-y-4">
          {(Object.keys(GUARDRAIL_GAP_LABELS) as GuardrailGap[]).map((gap) => (
            <div key={gap} className="space-y-2">
              <label
                className={`flex items-center p-3 rounded-card border cursor-pointer transition-all duration-150 ${
                  isGapSelected(gap)
                    ? 'border-bl-gold bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isGapSelected(gap)}
                  onChange={(e) => handleGapToggle(gap, e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-3 text-sm text-bl-slate">{GUARDRAIL_GAP_LABELS[gap]}</span>
              </label>

              {isGapSelected(gap) && (
                <div className="ml-7">
                  <textarea
                    value={getGapDetail(gap)}
                    onChange={(e) => handleDetailChange(gap, e.target.value)}
                    className="form-textarea h-20"
                    placeholder={`Describe the gap in ${GUARDRAIL_GAP_LABELS[gap].toLowerCase()} and the plan to address it...`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {data.guardrailGaps.length === 0 && (
          <div className="p-4 bg-risk-low-bg border border-risk-low-border rounded-card">
            <p className="text-sm text-risk-low">
              No guardrail gaps identified. This is unusual - please review carefully to ensure
              all potential gaps have been considered.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
