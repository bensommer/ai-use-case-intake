'use client';

import { useState } from 'react';
import type { IntakeFormData, GroundingPlan, IntegrationSystem } from '@/lib/types';
import { GROUNDING_PLAN_LABELS } from '@/lib/types';

interface Step5Props {
  data: IntakeFormData;
  onChange: (data: Partial<IntakeFormData>) => void;
}

export default function Step5Integration({ data, onChange }: Step5Props) {
  const [newSystem, setNewSystem] = useState<IntegrationSystem>({
    name: '',
    accessType: 'read',
  });

  const handleGroundingChange = (value: GroundingPlan, checked: boolean) => {
    const current = data.groundingPlan;
    if (checked) {
      onChange({ groundingPlan: [...current, value] });
    } else {
      onChange({ groundingPlan: current.filter((v) => v !== value) });
    }
  };

  const addSystem = () => {
    if (newSystem.name.trim()) {
      onChange({
        integrationSystems: [...data.integrationSystems, { ...newSystem, name: newSystem.name.trim() }],
      });
      setNewSystem({ name: '', accessType: 'read' });
    }
  };

  const removeSystem = (index: number) => {
    onChange({
      integrationSystems: data.integrationSystems.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-page-title text-bl-slate mb-2">Grounding & Integration</h2>
        <p className="text-body-sm text-bl-slate-light">
          Define how the AI will be grounded and what systems it will integrate with.
        </p>
      </div>

      <div className="exec-card p-6 space-y-6">
        <div>
          <label className="form-label">
            Grounding Plan <span className="text-risk-high">*</span>
          </label>
          <p className="form-hint mb-3">
            How will the AI be grounded with factual information? Select all that apply.
          </p>
          <div className="space-y-2">
            {(Object.keys(GROUNDING_PLAN_LABELS) as GroundingPlan[]).map((key) => (
              <label
                key={key}
                className={`flex items-center p-3 rounded-card border cursor-pointer transition-all duration-150 ${
                  data.groundingPlan.includes(key)
                    ? 'border-bl-gold bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={data.groundingPlan.includes(key)}
                  onChange={(e) => handleGroundingChange(key, e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-3 text-sm text-bl-slate">{GROUNDING_PLAN_LABELS[key]}</span>
              </label>
            ))}
          </div>
        </div>

        <hr className="border-gray-100" />

        <div>
          <label className="form-label">Integration Complexity</label>
          <p className="form-hint mb-4">
            List all systems the AI will need to access. Include both read and write access requirements.
          </p>

          {data.integrationSystems.length > 0 && (
            <div className="mb-4 space-y-2">
              {data.integrationSystems.map((system, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-card"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-bl-slate">{system.name}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        system.accessType === 'write'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {system.accessType}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSystem(index)}
                    className="text-gray-400 hover:text-risk-high transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          {data.integrationSystems.length >= 5 && (
            <div className="mb-4 p-3 bg-risk-high-bg border border-risk-high-border rounded-card">
              <p className="text-sm text-risk-high">
                <strong>Warning:</strong> Integration touches 5+ systems. Ensure dependency mapping is
                documented.
              </p>
            </div>
          )}

          <div className="flex gap-2">
            <input
              type="text"
              value={newSystem.name}
              onChange={(e) => setNewSystem({ ...newSystem, name: e.target.value })}
              className="form-input flex-1"
              placeholder="System name (e.g., Salesforce, SAP)"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSystem();
                }
              }}
            />
            <select
              value={newSystem.accessType}
              onChange={(e) =>
                setNewSystem({ ...newSystem, accessType: e.target.value as 'read' | 'write' })
              }
              className="form-select w-32"
            >
              <option value="read">Read</option>
              <option value="write">Write</option>
            </select>
            <button type="button" onClick={addSystem} className="btn-primary">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
