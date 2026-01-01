export type BenefitCategory =
  | 'reduce_cost'
  | 'mitigate_risk'
  | 'increase_revenue'
  | 'improve_cx'
  | 'strengthen_compliance';

export type WhyAI =
  | 'natural_language'
  | 'unstructured_data'
  | 'rules_failed'
  | 'other';

export type ActionMode =
  | 'informational'
  | 'generative'
  | 'advisory'
  | 'supervised'
  | 'automated';

export type DataClassification =
  | 'public'
  | 'internal'
  | 'confidential'
  | 'regulated';

export type SystemAccess =
  | 'none'
  | 'read_only'
  | 'write_low'
  | 'write_high';

export type ModelSurface =
  | 'self_hosted'
  | 'virtual_private'
  | 'saas_embedded'
  | 'vendor_api'
  | 'hybrid';

export type GroundingPlan =
  | 'rag_sources'
  | 'live_tools';

export type GuardrailGap =
  | 'logging_tracing'
  | 'human_escalation'
  | 'hallucination_eval'
  | 'tool_discipline'
  | 'policy_compliance';

export type RiskTier = 'low' | 'medium' | 'high';

// Legacy string-based baseline (kept for backward compatibility)
export interface BaselineState {
  volume: string;
  costPerUnit: string;
  errorRate: string;
  cycleTime: string;
}

// Re-export financial types for convenience
export type {
  StructuredBaselineState,
  SuccessTargets,
  ProjectInvestment,
  ROIResults,
  VolumeMetric,
  CostMetric,
  TimeMetric,
  RateMetric,
  FTEMetric,
  TimeUnit,
  CurrencyCode,
} from './financialTypes';

export interface OutcomeOwners {
  businessName: string;
  businessTeam: string;
  techName: string;
  techTeam: string;
}

export interface IntegrationSystem {
  name: string;
  accessType: 'read' | 'write';
}

export interface GuardrailGapDetail {
  gap: GuardrailGap;
  detail: string;
}

import type {
  StructuredBaselineState,
  SuccessTargets,
  ProjectInvestment,
} from './financialTypes';
import {
  DEFAULT_STRUCTURED_BASELINE,
  DEFAULT_SUCCESS_TARGETS,
  DEFAULT_PROJECT_INVESTMENT,
} from './financialTypes';

export interface IntakeFormData {
  // Step 1: Overview
  summary: string;
  primaryBenefit: BenefitCategory | '';

  // Step 2: Baseline & Success (structured numeric inputs)
  structuredBaseline: StructuredBaselineState;
  successTargets: SuccessTargets;
  whyAI: WhyAI[];
  whyAIOther: string;

  // Step 2b: Project Investment (ROM)
  projectInvestment: ProjectInvestment;

  // Step 3: Ownership
  outcomeOwners: OutcomeOwners;

  // Step 4: Technical Details
  actionModes: ActionMode[];
  dataClassification: DataClassification | '';
  systemAccess: SystemAccess | '';
  modelSurface: ModelSurface | '';

  // Step 5: Grounding & Integration
  groundingPlan: GroundingPlan[];
  integrationSystems: IntegrationSystem[];

  // Step 6: Guardrails
  guardrailGaps: GuardrailGapDetail[];
}

// Keep legacy export for any code that still uses it
export { DEFAULT_STRUCTURED_BASELINE, DEFAULT_SUCCESS_TARGETS, DEFAULT_PROJECT_INVESTMENT };

export const BENEFIT_LABELS: Record<BenefitCategory, string> = {
  reduce_cost: 'Reduce Cost',
  mitigate_risk: 'Mitigate Risk',
  increase_revenue: 'Increase Revenue',
  improve_cx: 'Improve Customer Experience',
  strengthen_compliance: 'Strengthen Compliance',
};

export const WHY_AI_LABELS: Record<WhyAI, string> = {
  natural_language: 'Requires natural language understanding',
  unstructured_data: 'Requires reasoning over unstructured data',
  rules_failed: 'Rules-based approach already failed or can\'t scale',
  other: 'Other',
};

export const ACTION_MODE_LABELS: Record<ActionMode, { label: string; description: string }> = {
  informational: { label: 'Informational', description: 'Surfaces content' },
  generative: { label: 'Generative', description: 'Creates content' },
  advisory: { label: 'Advisory', description: 'Recommends action (human-in-the-loop)' },
  supervised: { label: 'Supervised', description: 'Executes action with human monitoring/overrides' },
  automated: { label: 'Automated', description: 'Executes action (no-human-in-the-loop)' },
};

export const DATA_CLASSIFICATION_LABELS: Record<DataClassification, string> = {
  public: 'Public',
  internal: 'Internal',
  confidential: 'Confidential',
  regulated: 'Regulated (PII, etc.)',
};

export const SYSTEM_ACCESS_LABELS: Record<SystemAccess, { label: string; description: string }> = {
  none: { label: 'None', description: 'No system access required' },
  read_only: { label: 'Read-only', description: 'Can only read data' },
  write_low: { label: 'Write - Low Impact', description: 'Internal records, logs, configs' },
  write_high: { label: 'Write - High Impact', description: 'Funds movement, customer data, external comms' },
};

export const MODEL_SURFACE_LABELS: Record<ModelSurface, { label: string; description: string }> = {
  self_hosted: { label: 'Self-Hosted', description: 'Private infrastructure' },
  virtual_private: { label: 'Virtual Private', description: 'AWS Bedrock, Azure OpenAI' },
  saas_embedded: { label: 'SaaS-embedded', description: 'Copilot, SF Einstein, vendor cloud' },
  vendor_api: { label: 'Vendor API', description: 'OpenAI, Anthropic - data leaves boundary' },
  hybrid: { label: 'Hybrid', description: 'Mix of deployment models' },
};

export const GROUNDING_PLAN_LABELS: Record<GroundingPlan, string> = {
  rag_sources: 'RAG sources (curated docs)',
  live_tools: 'Live tools/APIs (authoritative operational state)',
};

export const GUARDRAIL_GAP_LABELS: Record<GuardrailGap, string> = {
  logging_tracing: 'Logging & tracing',
  human_escalation: 'Human escalation paths',
  hallucination_eval: 'Eval checks for hallucination',
  tool_discipline: 'Tool discipline (correct tool selection & use)',
  policy_compliance: 'Policy compliance',
};

export const RISK_TIER_INFO: Record<RiskTier, {
  characteristics: string[];
  requirements: string[];
}> = {
  low: {
    characteristics: [
      'Internal productivity',
      'No regulated data',
      'No external actions',
      'Informational only',
    ],
    requirements: [
      'Lightweight review',
      'Telemetry (logging etc) enabled',
      'Sponsor sign-off',
    ],
  },
  medium: {
    characteristics: [
      'Regulated data OR customer impact',
      'Read-only decisions',
      'Advisory outputs',
    ],
    requirements: [
      'Governance review',
      'Model Risk Management alignment',
      'Pre-prod eval suite',
      'Legal/compliance sign-off',
    ],
  },
  high: {
    characteristics: [
      'Write actions',
      'Material decisions',
      'Financial impact',
      'External-facing automation',
    ],
    requirements: [
      'Full control plane',
      'Complete observability',
      'Staged rollout',
      'Explicit executive accountability',
    ],
  },
};

export const RED_FLAGS = [
  {
    id: 'no_ai_needed',
    label: 'Problem doesn\'t need AI',
    description: 'Simple automation or rules would suffice',
  },
  {
    id: 'no_baseline',
    label: 'No baseline metrics',
    description: '"We think it takes a long time" isn\'t a baseline',
  },
  {
    id: 'no_owner',
    label: 'No operational owner',
    description: 'Owner is "IT" with no business accountability',
  },
  {
    id: 'no_numbers',
    label: 'Success criteria has no number',
    description: '"Improve efficiency" without a quantitative target',
  },
  {
    id: 'no_grounding',
    label: 'No grounding plan',
    description: 'Relies solely on model\'s training data without fact retrieval or tool access',
  },
  {
    id: 'too_many_systems',
    label: 'Integration touches 5+ systems',
    description: 'No dependency mapping for complex integrations',
  },
];

export const INITIAL_FORM_DATA: IntakeFormData = {
  summary: '',
  primaryBenefit: '',
  structuredBaseline: DEFAULT_STRUCTURED_BASELINE,
  successTargets: DEFAULT_SUCCESS_TARGETS,
  whyAI: [],
  whyAIOther: '',
  projectInvestment: DEFAULT_PROJECT_INVESTMENT,
  outcomeOwners: {
    businessName: '',
    businessTeam: '',
    techName: '',
    techTeam: '',
  },
  actionModes: [],
  dataClassification: '',
  systemAccess: '',
  modelSurface: '',
  groundingPlan: [],
  integrationSystems: [],
  guardrailGaps: [],
};
