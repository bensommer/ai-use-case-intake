'use client';

import type { IntakeFormData } from '@/lib/types';
import type { ProjectInvestment, CurrencyCode } from '@/lib/financialTypes';
import { CURRENCY_SYMBOLS } from '@/lib/financialTypes';

interface Step2bProps {
  data: IntakeFormData;
  onChange: (data: Partial<IntakeFormData>) => void;
}

export default function Step2bInvestment({ data, onChange }: Step2bProps) {
  const investment = data.projectInvestment;

  const updateInvestment = (updates: Partial<ProjectInvestment>) => {
    onChange({
      projectInvestment: { ...investment, ...updates },
    });
  };

  const currencySymbol = CURRENCY_SYMBOLS[investment.currency];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-page-title text-bl-slate mb-2">Project Investment (ROM)</h2>
        <p className="text-body-sm text-bl-slate-light">
          Estimate the project costs to enable ROI and payback calculation.
        </p>
      </div>

      {/* One-time Costs */}
      <div className="exec-card p-6 space-y-6">
        <div>
          <h3 className="text-section-heading text-bl-slate mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-bl-gold text-bl-slate text-xs flex items-center justify-center font-semibold">1</span>
            One-Time Costs
          </h3>
          <p className="form-hint mb-4">
            Initial investment required to build and deploy the solution.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Development Cost</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {currencySymbol}
                </span>
                <input
                  type="number"
                  value={investment.developmentCost || ''}
                  onChange={(e) =>
                    updateInvestment({ developmentCost: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input pl-7"
                  min="0"
                  placeholder="e.g., 150000"
                />
              </div>
              <p className="form-hint">Engineering, design, PM hours</p>
            </div>

            <div>
              <label className="form-label">Infrastructure Setup</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {currencySymbol}
                </span>
                <input
                  type="number"
                  value={investment.infrastructureSetup || ''}
                  onChange={(e) =>
                    updateInvestment({ infrastructureSetup: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input pl-7"
                  min="0"
                  placeholder="e.g., 25000"
                />
              </div>
              <p className="form-hint">Cloud setup, security, integrations</p>
            </div>

            <div>
              <label className="form-label">Training & Change Management</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {currencySymbol}
                </span>
                <input
                  type="number"
                  value={investment.trainingAndChangeMgmt || ''}
                  onChange={(e) =>
                    updateInvestment({ trainingAndChangeMgmt: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input pl-7"
                  min="0"
                  placeholder="e.g., 20000"
                />
              </div>
              <p className="form-hint">User training, documentation, rollout</p>
            </div>

            <div>
              <label className="form-label">Contingency</label>
              <div className="relative">
                <input
                  type="number"
                  value={investment.contingencyPercent}
                  onChange={(e) =>
                    updateInvestment({ contingencyPercent: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input pr-8"
                  min="0"
                  max="100"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">%</span>
              </div>
              <p className="form-hint">Buffer for unknowns (typically 15-25%)</p>
            </div>
          </div>

          {/* One-time cost summary */}
          <div className="mt-4 p-4 bg-gray-50 rounded-card">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-bl-slate">Total One-Time Cost:</span>
              <span className="text-lg font-semibold text-bl-slate">
                {currencySymbol}
                {(
                  (investment.developmentCost +
                    investment.infrastructureSetup +
                    investment.trainingAndChangeMgmt) *
                  (1 + investment.contingencyPercent / 100)
                ).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
            <p className="text-xs text-bl-slate-light mt-1">
              Including {investment.contingencyPercent}% contingency
            </p>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Ongoing Costs */}
        <div>
          <h3 className="text-section-heading text-bl-slate mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-bl-gold text-bl-slate text-xs flex items-center justify-center font-semibold">2</span>
            Annual Ongoing Costs
          </h3>
          <p className="form-hint mb-4">
            Recurring costs to operate and maintain the solution.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="form-label">AI/ML Licensing</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {currencySymbol}
                </span>
                <input
                  type="number"
                  value={investment.annualLicensing || ''}
                  onChange={(e) =>
                    updateInvestment({ annualLicensing: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input pl-7"
                  min="0"
                  placeholder="e.g., 50000"
                />
              </div>
              <p className="form-hint">API costs, model licensing</p>
            </div>

            <div>
              <label className="form-label">Maintenance</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {currencySymbol}
                </span>
                <input
                  type="number"
                  value={investment.annualMaintenance || ''}
                  onChange={(e) =>
                    updateInvestment({ annualMaintenance: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input pl-7"
                  min="0"
                  placeholder="e.g., 30000"
                />
              </div>
              <p className="form-hint">Bug fixes, updates, support</p>
            </div>

            <div>
              <label className="form-label">Infrastructure</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {currencySymbol}
                </span>
                <input
                  type="number"
                  value={investment.annualInfrastructure || ''}
                  onChange={(e) =>
                    updateInvestment({ annualInfrastructure: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input pl-7"
                  min="0"
                  placeholder="e.g., 24000"
                />
              </div>
              <p className="form-hint">Cloud hosting, compute, storage</p>
            </div>
          </div>

          {/* Ongoing cost summary */}
          <div className="mt-4 p-4 bg-gray-50 rounded-card">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-bl-slate">Total Annual Ongoing Cost:</span>
              <span className="text-lg font-semibold text-bl-slate">
                {currencySymbol}
                {(
                  investment.annualLicensing +
                  investment.annualMaintenance +
                  investment.annualInfrastructure
                ).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                <span className="text-sm font-normal text-bl-slate-light">/year</span>
              </span>
            </div>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Timeline & Currency */}
        <div>
          <h3 className="text-section-heading text-bl-slate mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-bl-gold text-bl-slate text-xs flex items-center justify-center font-semibold">3</span>
            Timeline & Currency
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Implementation Timeline</label>
              <div className="relative">
                <input
                  type="number"
                  value={investment.implementationMonths}
                  onChange={(e) =>
                    updateInvestment({ implementationMonths: parseInt(e.target.value) || 3 })
                  }
                  className="form-input pr-16"
                  min="1"
                  max="36"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">months</span>
              </div>
              <p className="form-hint">Time to go-live from project start</p>
            </div>

            <div>
              <label className="form-label">Currency</label>
              <select
                value={investment.currency}
                onChange={(e) => updateInvestment({ currency: e.target.value as CurrencyCode })}
                className="form-select"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
              <p className="form-hint">All values in this currency</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick ROM Templates */}
      <div className="exec-card p-6">
        <h3 className="text-section-heading text-bl-slate mb-4">Quick Templates</h3>
        <p className="form-hint mb-4">
          Use a template as a starting point based on project complexity.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              updateInvestment({
                developmentCost: 50000,
                infrastructureSetup: 10000,
                trainingAndChangeMgmt: 5000,
                annualLicensing: 12000,
                annualMaintenance: 10000,
                annualInfrastructure: 6000,
                implementationMonths: 2,
              })
            }
            className="btn-secondary text-sm"
          >
            Small POC (~$65K)
          </button>
          <button
            type="button"
            onClick={() =>
              updateInvestment({
                developmentCost: 150000,
                infrastructureSetup: 25000,
                trainingAndChangeMgmt: 20000,
                annualLicensing: 36000,
                annualMaintenance: 30000,
                annualInfrastructure: 18000,
                implementationMonths: 4,
              })
            }
            className="btn-secondary text-sm"
          >
            Medium Project (~$195K)
          </button>
          <button
            type="button"
            onClick={() =>
              updateInvestment({
                developmentCost: 400000,
                infrastructureSetup: 75000,
                trainingAndChangeMgmt: 50000,
                annualLicensing: 100000,
                annualMaintenance: 80000,
                annualInfrastructure: 50000,
                implementationMonths: 6,
              })
            }
            className="btn-secondary text-sm"
          >
            Enterprise (~$525K)
          </button>
        </div>
      </div>
    </div>
  );
}
