'use client';

import { useState } from 'react';
import StepIndicator from './StepIndicator';
import Step1Overview from './steps/Step1Overview';
import Step2Baseline from './steps/Step2Baseline';
import Step2bInvestment from './steps/Step2bInvestment';
import Step3Ownership from './steps/Step3Ownership';
import Step4Technical from './steps/Step4Technical';
import Step5Integration from './steps/Step5Integration';
import Step6Guardrails from './steps/Step6Guardrails';
import StepReview from './steps/StepReview';
import { INITIAL_FORM_DATA } from '@/lib/types';
import type { IntakeFormData } from '@/lib/types';

const STEPS = [
  { number: 1, label: 'Overview' },
  { number: 2, label: 'Baseline' },
  { number: 3, label: 'Investment' },
  { number: 4, label: 'Ownership' },
  { number: 5, label: 'Technical' },
  { number: 6, label: 'Integration' },
  { number: 7, label: 'Guardrails' },
  { number: 8, label: 'Review' },
];

export default function IntakeForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<IntakeFormData>(INITIAL_FORM_DATA);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (data: Partial<IntakeFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = () => {
    // In a real app, this would send data to a backend
    console.log('Submitted form data:', formData);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setCurrentStep(1);
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="exec-card p-8 text-center">
          <div className="w-16 h-16 bg-risk-low-bg rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-risk-low"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-page-title text-bl-slate mb-2">Use Case Submitted</h2>
          <p className="text-body text-bl-slate-light mb-6">
            Your AI use case intake form has been submitted for review. The governance team will
            assess the risk tier and implementation requirements.
          </p>
          <button onClick={handleReset} className="btn-primary">
            Submit Another Use Case
          </button>
        </div>
      </div>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Overview data={formData} onChange={handleChange} />;
      case 2:
        return <Step2Baseline data={formData} onChange={handleChange} />;
      case 3:
        return <Step2bInvestment data={formData} onChange={handleChange} />;
      case 4:
        return <Step3Ownership data={formData} onChange={handleChange} />;
      case 5:
        return <Step4Technical data={formData} onChange={handleChange} />;
      case 6:
        return <Step5Integration data={formData} onChange={handleChange} />;
      case 7:
        return <Step6Guardrails data={formData} onChange={handleChange} />;
      case 8:
        return <StepReview data={formData} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <StepIndicator steps={STEPS} currentStep={currentStep} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (currentStep === STEPS.length) {
            handleSubmit();
          } else {
            nextStep();
          }
        }}
      >
        {renderStep()}

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`btn-secondary ${
              currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            Previous
          </button>

          <div className="text-sm text-bl-slate-light">
            Step {currentStep} of {STEPS.length}
          </div>

          {currentStep === STEPS.length ? (
            <button type="submit" className="btn-primary">
              Submit Use Case
            </button>
          ) : (
            <button type="submit" className="btn-primary">
              Next
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
