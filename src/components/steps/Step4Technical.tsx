'use client';

import type {
  IntakeFormData,
  ActionMode,
  DataClassification,
  SystemAccess,
  ModelSurface,
} from '@/lib/types';
import {
  ACTION_MODE_LABELS,
  DATA_CLASSIFICATION_LABELS,
  SYSTEM_ACCESS_LABELS,
  MODEL_SURFACE_LABELS,
} from '@/lib/types';

interface Step4Props {
  data: IntakeFormData;
  onChange: (data: Partial<IntakeFormData>) => void;
}

export default function Step4Technical({ data, onChange }: Step4Props) {
  const handleActionModeChange = (value: ActionMode, checked: boolean) => {
    const current = data.actionModes;
    if (checked) {
      onChange({ actionModes: [...current, value] });
    } else {
      onChange({ actionModes: current.filter((v) => v !== value) });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-page-title text-bl-slate mb-2">Technical Details</h2>
        <p className="text-body-sm text-bl-slate-light">
          Define the action modes, data sensitivity, and deployment model.
        </p>
      </div>

      <div className="exec-card p-6 space-y-6">
        <div>
          <label className="form-label">
            Action Mode <span className="text-risk-high">*</span>
          </label>
          <p className="form-hint mb-3">
            Select all modes that apply to this use case.
          </p>
          <div className="space-y-2">
            {(Object.keys(ACTION_MODE_LABELS) as ActionMode[]).map((key) => (
              <label
                key={key}
                className={`flex items-start p-3 rounded-card border cursor-pointer transition-all duration-150 ${
                  data.actionModes.includes(key)
                    ? 'border-bl-gold bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={data.actionModes.includes(key)}
                  onChange={(e) => handleActionModeChange(key, e.target.checked)}
                  className="form-checkbox mt-0.5"
                />
                <div className="ml-3">
                  <span className="text-sm font-medium text-bl-slate">
                    {ACTION_MODE_LABELS[key].label}
                  </span>
                  <p className="text-xs text-bl-slate-light mt-0.5">
                    {ACTION_MODE_LABELS[key].description}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <hr className="border-gray-100" />

        <div>
          <label className="form-label">
            Data Classification <span className="text-risk-high">*</span>
          </label>
          <p className="form-hint mb-3">
            What is the highest sensitivity level of data this use case will handle?
          </p>
          <div className="space-y-2">
            {(Object.keys(DATA_CLASSIFICATION_LABELS) as DataClassification[]).map((key) => (
              <label
                key={key}
                className={`flex items-center p-3 rounded-card border cursor-pointer transition-all duration-150 ${
                  data.dataClassification === key
                    ? 'border-bl-gold bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="dataClassification"
                  value={key}
                  checked={data.dataClassification === key}
                  onChange={(e) =>
                    onChange({ dataClassification: e.target.value as DataClassification })
                  }
                  className="form-radio"
                />
                <span className="ml-3 text-sm text-bl-slate">
                  {DATA_CLASSIFICATION_LABELS[key]}
                </span>
              </label>
            ))}
          </div>
        </div>

        <hr className="border-gray-100" />

        <div>
          <label className="form-label">
            System Access Required <span className="text-risk-high">*</span>
          </label>
          <p className="form-hint mb-3">
            What level of system access will the AI need?
          </p>
          <div className="space-y-2">
            {(Object.keys(SYSTEM_ACCESS_LABELS) as SystemAccess[]).map((key) => (
              <label
                key={key}
                className={`flex items-start p-3 rounded-card border cursor-pointer transition-all duration-150 ${
                  data.systemAccess === key
                    ? 'border-bl-gold bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="systemAccess"
                  value={key}
                  checked={data.systemAccess === key}
                  onChange={(e) => onChange({ systemAccess: e.target.value as SystemAccess })}
                  className="form-radio mt-0.5"
                />
                <div className="ml-3">
                  <span className="text-sm font-medium text-bl-slate">
                    {SYSTEM_ACCESS_LABELS[key].label}
                  </span>
                  <p className="text-xs text-bl-slate-light mt-0.5">
                    {SYSTEM_ACCESS_LABELS[key].description}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <hr className="border-gray-100" />

        <div>
          <label className="form-label">
            Model Surface <span className="text-risk-high">*</span>
          </label>
          <p className="form-hint mb-3">
            Where will the AI model be deployed?
          </p>
          <div className="space-y-2">
            {(Object.keys(MODEL_SURFACE_LABELS) as ModelSurface[]).map((key) => (
              <label
                key={key}
                className={`flex items-start p-3 rounded-card border cursor-pointer transition-all duration-150 ${
                  data.modelSurface === key
                    ? 'border-bl-gold bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="modelSurface"
                  value={key}
                  checked={data.modelSurface === key}
                  onChange={(e) => onChange({ modelSurface: e.target.value as ModelSurface })}
                  className="form-radio mt-0.5"
                />
                <div className="ml-3">
                  <span className="text-sm font-medium text-bl-slate">
                    {MODEL_SURFACE_LABELS[key].label}
                  </span>
                  <p className="text-xs text-bl-slate-light mt-0.5">
                    {MODEL_SURFACE_LABELS[key].description}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
