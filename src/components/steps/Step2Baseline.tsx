'use client';

import type { IntakeFormData, WhyAI } from '@/lib/types';
import type {
  StructuredBaselineState,
  SuccessTargets,
  TimeUnit,
  CurrencyCode,
} from '@/lib/financialTypes';
import { WHY_AI_LABELS } from '@/lib/types';
import {
  TIME_UNIT_LABELS,
  CURRENCY_SYMBOLS,
} from '@/lib/financialTypes';

interface Step2Props {
  data: IntakeFormData;
  onChange: (data: Partial<IntakeFormData>) => void;
}

export default function Step2Baseline({ data, onChange }: Step2Props) {
  const baseline = data.structuredBaseline;
  const targets = data.successTargets;

  const updateBaseline = (updates: Partial<StructuredBaselineState>) => {
    onChange({
      structuredBaseline: { ...baseline, ...updates },
    });
  };

  const updateTargets = (updates: Partial<SuccessTargets>) => {
    onChange({
      successTargets: { ...targets, ...updates },
    });
  };

  const handleWhyAIChange = (value: WhyAI, checked: boolean) => {
    const current = data.whyAI;
    if (checked) {
      onChange({ whyAI: [...current, value] });
    } else {
      onChange({ whyAI: current.filter((v) => v !== value) });
    }
  };

  // Initialize volume if null
  const initVolume = () => {
    if (!baseline.volume) {
      updateBaseline({
        volume: { value: 0, unit: 'tasks', per: 'week' },
      });
    }
  };

  // Initialize labor input
  const initLaborInput = (type: 'fte' | 'hours_per_unit' | 'cost_per_unit') => {
    if (type === 'fte') {
      updateBaseline({
        laborInput: {
          type: 'fte',
          fte: { value: 1, averageHourlyCost: 75, currency: 'USD' },
        },
      });
    } else if (type === 'hours_per_unit') {
      updateBaseline({
        laborInput: {
          type: 'hours_per_unit',
          hoursPerUnit: 1,
        },
      });
    } else {
      updateBaseline({
        laborInput: {
          type: 'cost_per_unit',
          costPerUnit: { value: 0, currency: 'USD', type: 'per_unit' },
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-page-title text-bl-slate mb-2">Baseline & Success Targets</h2>
        <p className="text-body-sm text-bl-slate-light">
          Enter current metrics to enable ROI calculation. Use actual numbers where possible.
        </p>
      </div>

      {/* Volume Section */}
      <div className="exec-card p-6 space-y-6">
        <div>
          <h3 className="text-section-heading text-bl-slate mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-bl-gold text-bl-slate text-xs flex items-center justify-center font-semibold">1</span>
            Work Volume
          </h3>
          <p className="form-hint mb-4">
            How much work is currently being processed?
          </p>

          {!baseline.volume ? (
            <button
              type="button"
              onClick={initVolume}
              className="btn-primary"
            >
              + Add Volume Metrics
            </button>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-card">
              <div>
                <label className="form-label">Count</label>
                <input
                  type="number"
                  value={baseline.volume.value || ''}
                  onChange={(e) =>
                    updateBaseline({
                      volume: { ...baseline.volume!, value: parseFloat(e.target.value) || 0 },
                    })
                  }
                  className="form-input"
                  placeholder="e.g., 500"
                  min="0"
                />
              </div>
              <div>
                <label className="form-label">Unit Type</label>
                <input
                  type="text"
                  value={baseline.volume.unit}
                  onChange={(e) =>
                    updateBaseline({
                      volume: { ...baseline.volume!, unit: e.target.value },
                    })
                  }
                  className="form-input"
                  placeholder="e.g., reviews, tickets, documents"
                />
              </div>
              <div>
                <label className="form-label">Time Period</label>
                <select
                  value={baseline.volume.per}
                  onChange={(e) =>
                    updateBaseline({
                      volume: { ...baseline.volume!, per: e.target.value as TimeUnit },
                    })
                  }
                  className="form-select"
                >
                  {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((unit) => (
                    <option key={unit} value={unit}>
                      {TIME_UNIT_LABELS[unit]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3 text-sm text-bl-slate-light">
                Current: <strong>{baseline.volume.value} {baseline.volume.unit}</strong> {TIME_UNIT_LABELS[baseline.volume.per]}
              </div>
            </div>
          )}
        </div>

        <hr className="border-gray-100" />

        {/* Labor Input Section */}
        <div>
          <h3 className="text-section-heading text-bl-slate mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-bl-gold text-bl-slate text-xs flex items-center justify-center font-semibold">2</span>
            Labor / Cost Input
          </h3>
          <p className="form-hint mb-4">
            How is labor currently allocated to this work?
          </p>

          {!baseline.laborInput ? (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => initLaborInput('fte')}
                className="btn-secondary text-sm"
              >
                FTE Count
              </button>
              <button
                type="button"
                onClick={() => initLaborInput('hours_per_unit')}
                className="btn-secondary text-sm"
              >
                Hours per Unit
              </button>
              <button
                type="button"
                onClick={() => initLaborInput('cost_per_unit')}
                className="btn-secondary text-sm"
              >
                Cost per Unit
              </button>
            </div>
          ) : (
            <div className="p-4 bg-gray-50 rounded-card space-y-4">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-sm font-medium text-bl-slate">Input Type:</span>
                <select
                  value={baseline.laborInput.type}
                  onChange={(e) => initLaborInput(e.target.value as 'fte' | 'hours_per_unit' | 'cost_per_unit')}
                  className="form-select w-auto"
                >
                  <option value="fte">FTE Count</option>
                  <option value="hours_per_unit">Hours per Unit</option>
                  <option value="cost_per_unit">Cost per Unit</option>
                </select>
              </div>

              {baseline.laborInput.type === 'fte' && baseline.laborInput.fte && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="form-label">Number of FTEs</label>
                    <input
                      type="number"
                      value={baseline.laborInput.fte.value || ''}
                      onChange={(e) =>
                        updateBaseline({
                          laborInput: {
                            ...baseline.laborInput!,
                            fte: {
                              ...baseline.laborInput!.fte!,
                              value: parseFloat(e.target.value) || 0,
                            },
                          },
                        })
                      }
                      className="form-input"
                      min="0"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="form-label">Avg. Hourly Cost</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        {CURRENCY_SYMBOLS[baseline.laborInput.fte.currency]}
                      </span>
                      <input
                        type="number"
                        value={baseline.laborInput.fte.averageHourlyCost || ''}
                        onChange={(e) =>
                          updateBaseline({
                            laborInput: {
                              ...baseline.laborInput!,
                              fte: {
                                ...baseline.laborInput!.fte!,
                                averageHourlyCost: parseFloat(e.target.value) || 0,
                              },
                            },
                          })
                        }
                        className="form-input pl-7"
                        min="0"
                      />
                    </div>
                    <p className="form-hint">Fully loaded cost including benefits</p>
                  </div>
                  <div>
                    <label className="form-label">Currency</label>
                    <select
                      value={baseline.laborInput.fte.currency}
                      onChange={(e) =>
                        updateBaseline({
                          laborInput: {
                            ...baseline.laborInput!,
                            fte: {
                              ...baseline.laborInput!.fte!,
                              currency: e.target.value as CurrencyCode,
                            },
                          },
                        })
                      }
                      className="form-select"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </div>
                </div>
              )}

              {baseline.laborInput.type === 'hours_per_unit' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Hours per Unit of Work</label>
                    <input
                      type="number"
                      value={baseline.laborInput.hoursPerUnit || ''}
                      onChange={(e) =>
                        updateBaseline({
                          laborInput: {
                            ...baseline.laborInput!,
                            hoursPerUnit: parseFloat(e.target.value) || 0,
                          },
                        })
                      }
                      className="form-input"
                      min="0"
                      step="0.1"
                      placeholder="e.g., 2.5"
                    />
                    <p className="form-hint">Average hours to complete one {baseline.volume?.unit || 'unit'}</p>
                  </div>
                  <div>
                    <label className="form-label">Hourly Rate (for calculation)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                      <input
                        type="number"
                        value={baseline.laborInput.fte?.averageHourlyCost || 75}
                        onChange={(e) =>
                          updateBaseline({
                            laborInput: {
                              ...baseline.laborInput!,
                              fte: {
                                value: 0,
                                averageHourlyCost: parseFloat(e.target.value) || 75,
                                currency: 'USD',
                              },
                            },
                          })
                        }
                        className="form-input pl-7"
                        min="0"
                      />
                    </div>
                  </div>
                </div>
              )}

              {baseline.laborInput.type === 'cost_per_unit' && baseline.laborInput.costPerUnit && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Cost per Unit</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        {CURRENCY_SYMBOLS[baseline.laborInput.costPerUnit.currency]}
                      </span>
                      <input
                        type="number"
                        value={baseline.laborInput.costPerUnit.value || ''}
                        onChange={(e) =>
                          updateBaseline({
                            laborInput: {
                              ...baseline.laborInput!,
                              costPerUnit: {
                                ...baseline.laborInput!.costPerUnit!,
                                value: parseFloat(e.target.value) || 0,
                              },
                            },
                          })
                        }
                        className="form-input pl-7"
                        min="0"
                      />
                    </div>
                    <p className="form-hint">All-in cost per {baseline.volume?.unit || 'unit'}</p>
                  </div>
                  <div>
                    <label className="form-label">Currency</label>
                    <select
                      value={baseline.laborInput.costPerUnit.currency}
                      onChange={(e) =>
                        updateBaseline({
                          laborInput: {
                            ...baseline.laborInput!,
                            costPerUnit: {
                              ...baseline.laborInput!.costPerUnit!,
                              currency: e.target.value as CurrencyCode,
                            },
                          },
                        })
                      }
                      className="form-select"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <hr className="border-gray-100" />

        {/* Error Rate Section */}
        <div>
          <h3 className="text-section-heading text-bl-slate mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-bl-gold text-bl-slate text-xs flex items-center justify-center font-semibold">3</span>
            Error Rate
          </h3>
          <p className="form-hint mb-4">
            What is the current error/defect rate? (Optional but improves ROI calculation)
          </p>

          {!baseline.errorRate ? (
            <button
              type="button"
              onClick={() =>
                updateBaseline({
                  errorRate: { value: 0, type: 'percentage' },
                })
              }
              className="btn-secondary text-sm"
            >
              + Add Error Rate
            </button>
          ) : (
            <div className="p-4 bg-gray-50 rounded-card">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="form-label">Error Rate Value</label>
                  <input
                    type="number"
                    value={baseline.errorRate.value || ''}
                    onChange={(e) =>
                      updateBaseline({
                        errorRate: {
                          ...baseline.errorRate!,
                          value: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    className="form-input"
                    min="0"
                    step="0.1"
                  />
                </div>
                <div>
                  <label className="form-label">Rate Type</label>
                  <select
                    value={baseline.errorRate.type}
                    onChange={(e) =>
                      updateBaseline({
                        errorRate: {
                          ...baseline.errorRate!,
                          type: e.target.value as 'percentage' | 'per_thousand' | 'per_unit',
                        },
                      })
                    }
                    className="form-select"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="per_thousand">Per 1,000 units</option>
                    <option value="per_unit">Per X units (custom)</option>
                  </select>
                </div>
                {baseline.errorRate.type === 'per_unit' && (
                  <div>
                    <label className="form-label">Per how many?</label>
                    <input
                      type="number"
                      value={baseline.errorRate.denominator || 100}
                      onChange={(e) =>
                        updateBaseline({
                          errorRate: {
                            ...baseline.errorRate!,
                            denominator: parseFloat(e.target.value) || 100,
                          },
                        })
                      }
                      className="form-input"
                      min="1"
                    />
                  </div>
                )}
              </div>

              {/* Rework cost per error */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <label className="form-label">Cost per Error (optional)</label>
                <p className="form-hint mb-2">How much does it cost to fix each error?</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                    <input
                      type="number"
                      value={baseline.reworkCostPerError?.value || ''}
                      onChange={(e) =>
                        updateBaseline({
                          reworkCostPerError: {
                            value: parseFloat(e.target.value) || 0,
                            currency: 'USD',
                            type: 'per_unit',
                          },
                        })
                      }
                      className="form-input pl-7"
                      min="0"
                      placeholder="e.g., 150"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <hr className="border-gray-100" />

        {/* Cycle Time Section */}
        <div>
          <h3 className="text-section-heading text-bl-slate mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-bl-gold text-bl-slate text-xs flex items-center justify-center font-semibold">4</span>
            Cycle Time
          </h3>
          <p className="form-hint mb-4">
            How long does it currently take to complete one unit of work? (Optional)
          </p>

          {!baseline.cycleTime ? (
            <button
              type="button"
              onClick={() =>
                updateBaseline({
                  cycleTime: { value: 0, unit: 'hours' },
                })
              }
              className="btn-secondary text-sm"
            >
              + Add Cycle Time
            </button>
          ) : (
            <div className="p-4 bg-gray-50 rounded-card">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Duration</label>
                  <input
                    type="number"
                    value={baseline.cycleTime.value || ''}
                    onChange={(e) =>
                      updateBaseline({
                        cycleTime: {
                          ...baseline.cycleTime!,
                          value: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    className="form-input"
                    min="0"
                    step="0.1"
                  />
                </div>
                <div>
                  <label className="form-label">Time Unit</label>
                  <select
                    value={baseline.cycleTime.unit}
                    onChange={(e) =>
                      updateBaseline({
                        cycleTime: {
                          ...baseline.cycleTime!,
                          unit: e.target.value as 'minutes' | 'hours' | 'days' | 'weeks',
                        },
                      })
                    }
                    className="form-select"
                  >
                    <option value="minutes">Minutes</option>
                    <option value="hours">Hours</option>
                    <option value="days">Days</option>
                    <option value="weeks">Weeks</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Success Targets Section */}
      <div className="exec-card p-6 space-y-6">
        <div>
          <h3 className="text-section-heading text-bl-slate mb-2">
            Success Targets (Expected Improvements)
          </h3>
          <p className="form-hint mb-4">
            What improvements do you expect from the AI implementation?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Labor Reduction</label>
              <div className="relative">
                <input
                  type="number"
                  value={targets.laborReductionPercent ?? ''}
                  onChange={(e) =>
                    updateTargets({
                      laborReductionPercent: e.target.value ? parseFloat(e.target.value) : null,
                    })
                  }
                  className="form-input pr-8"
                  min="0"
                  max="100"
                  placeholder="e.g., 40"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">%</span>
              </div>
              <p className="form-hint">Expected reduction in labor hours</p>
            </div>

            <div>
              <label className="form-label">Error Reduction</label>
              <div className="relative">
                <input
                  type="number"
                  value={targets.errorReductionPercent ?? ''}
                  onChange={(e) =>
                    updateTargets({
                      errorReductionPercent: e.target.value ? parseFloat(e.target.value) : null,
                    })
                  }
                  className="form-input pr-8"
                  min="0"
                  max="100"
                  placeholder="e.g., 60"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">%</span>
              </div>
              <p className="form-hint">Expected reduction in error rate</p>
            </div>

            <div>
              <label className="form-label">Cycle Time Reduction</label>
              <div className="relative">
                <input
                  type="number"
                  value={targets.cycleTimeReductionPercent ?? ''}
                  onChange={(e) =>
                    updateTargets({
                      cycleTimeReductionPercent: e.target.value ? parseFloat(e.target.value) : null,
                    })
                  }
                  className="form-input pr-8"
                  min="0"
                  max="100"
                  placeholder="e.g., 50"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">%</span>
              </div>
              <p className="form-hint">Expected faster completion time</p>
            </div>

            <div>
              <label className="form-label">Ramp-up Period</label>
              <div className="relative">
                <input
                  type="number"
                  value={targets.rampUpMonths}
                  onChange={(e) =>
                    updateTargets({
                      rampUpMonths: parseInt(e.target.value) || 6,
                    })
                  }
                  className="form-input pr-16"
                  min="1"
                  max="24"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">months</span>
              </div>
              <p className="form-hint">Time to reach full benefits</p>
            </div>
          </div>
        </div>
      </div>

      {/* Why AI Section */}
      <div className="exec-card p-6">
        <div>
          <label className="form-label">
            Why AI? <span className="text-risk-high">*</span>
          </label>
          <p className="form-hint mb-3">
            Select all reasons that apply for why AI is needed for this use case.
          </p>
          <div className="space-y-2">
            {(Object.keys(WHY_AI_LABELS) as WhyAI[]).map((key) => (
              <label
                key={key}
                className={`flex items-center p-3 rounded-card border cursor-pointer transition-all duration-150 ${
                  data.whyAI.includes(key)
                    ? 'border-bl-gold bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={data.whyAI.includes(key)}
                  onChange={(e) => handleWhyAIChange(key, e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-3 text-sm text-bl-slate">{WHY_AI_LABELS[key]}</span>
              </label>
            ))}
          </div>

          {data.whyAI.includes('other') && (
            <div className="mt-3">
              <label htmlFor="whyAIOther" className="form-label">
                Please specify
              </label>
              <input
                type="text"
                id="whyAIOther"
                value={data.whyAIOther}
                onChange={(e) => onChange({ whyAIOther: e.target.value })}
                className="form-input"
                placeholder="Describe why AI is needed..."
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
