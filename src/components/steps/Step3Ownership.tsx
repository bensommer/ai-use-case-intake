'use client';

import type { IntakeFormData } from '@/lib/types';

interface Step3Props {
  data: IntakeFormData;
  onChange: (data: Partial<IntakeFormData>) => void;
}

export default function Step3Ownership({ data, onChange }: Step3Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-page-title text-bl-slate mb-2">Outcome Owners</h2>
        <p className="text-body-sm text-bl-slate-light">
          Define clear accountability for both business outcomes and technical platform.
        </p>
      </div>

      <div className="exec-card p-6 space-y-6">
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-card">
          <p className="text-sm text-amber-800">
            <strong>Note:</strong> Failure mode in large enterprises is often &quot;business owns the idea,
            tech owns the system, nobody owns the seam between.&quot;
          </p>
        </div>

        <div>
          <h3 className="text-section-heading text-bl-slate mb-4">
            Business Owner
          </h3>
          <p className="form-hint mb-4">
            Name + team accountable for outcomes
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="businessName" className="form-label">
                Name <span className="text-risk-high">*</span>
              </label>
              <input
                type="text"
                id="businessName"
                value={data.outcomeOwners.businessName}
                onChange={(e) =>
                  onChange({
                    outcomeOwners: { ...data.outcomeOwners, businessName: e.target.value },
                  })
                }
                className="form-input"
                placeholder="Full name of business owner"
              />
            </div>

            <div>
              <label htmlFor="businessTeam" className="form-label">
                Team <span className="text-risk-high">*</span>
              </label>
              <input
                type="text"
                id="businessTeam"
                value={data.outcomeOwners.businessTeam}
                onChange={(e) =>
                  onChange({
                    outcomeOwners: { ...data.outcomeOwners, businessTeam: e.target.value },
                  })
                }
                className="form-input"
                placeholder="Team or department name"
              />
            </div>
          </div>
        </div>

        <hr className="border-gray-100" />

        <div>
          <h3 className="text-section-heading text-bl-slate mb-4">
            Technical Owner
          </h3>
          <p className="form-hint mb-4">
            Name + team accountable for platform
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="techName" className="form-label">
                Name <span className="text-risk-high">*</span>
              </label>
              <input
                type="text"
                id="techName"
                value={data.outcomeOwners.techName}
                onChange={(e) =>
                  onChange({
                    outcomeOwners: { ...data.outcomeOwners, techName: e.target.value },
                  })
                }
                className="form-input"
                placeholder="Full name of technical owner"
              />
            </div>

            <div>
              <label htmlFor="techTeam" className="form-label">
                Team <span className="text-risk-high">*</span>
              </label>
              <input
                type="text"
                id="techTeam"
                value={data.outcomeOwners.techTeam}
                onChange={(e) =>
                  onChange({
                    outcomeOwners: { ...data.outcomeOwners, techTeam: e.target.value },
                  })
                }
                className="form-input"
                placeholder="Team or department name"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
