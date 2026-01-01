import type { IntakeFormData, RiskTier } from './types';

export interface RedFlagResult {
  id: string;
  label: string;
  description: string;
  triggered: boolean;
  reason?: string;
}

export function calculateRiskTier(data: IntakeFormData): RiskTier {
  // High risk indicators
  const hasWriteHighAccess = data.systemAccess === 'write_high';
  const hasAutomatedAction = data.actionModes.includes('automated');
  const hasSupervisedAction = data.actionModes.includes('supervised');
  const hasRegulatedData = data.dataClassification === 'regulated';
  const hasVendorAPI = data.modelSurface === 'vendor_api';

  // Check for HIGH risk conditions
  if (hasWriteHighAccess || hasAutomatedAction) {
    return 'high';
  }

  // Check for MEDIUM risk conditions
  if (
    hasRegulatedData ||
    data.dataClassification === 'confidential' ||
    hasSupervisedAction ||
    data.actionModes.includes('advisory') ||
    hasVendorAPI
  ) {
    return 'medium';
  }

  // Check for LOW risk conditions
  const isInternalOnly = data.dataClassification === 'internal' || data.dataClassification === 'public';
  const isInformationalOnly = data.actionModes.length === 1 && data.actionModes.includes('informational');
  const hasNoExternalActions = data.systemAccess === 'none' || data.systemAccess === 'read_only';

  if (isInternalOnly && isInformationalOnly && hasNoExternalActions) {
    return 'low';
  }

  // Default to medium if unclear
  return 'medium';
}

export function checkRedFlags(data: IntakeFormData): RedFlagResult[] {
  const results: RedFlagResult[] = [];

  // Check: Problem doesn't need AI
  const hasValidWhyAI = data.whyAI.length > 0;
  results.push({
    id: 'no_ai_needed',
    label: 'Problem doesn\'t need AI',
    description: 'Simple automation or rules would suffice',
    triggered: !hasValidWhyAI,
    reason: !hasValidWhyAI ? 'No "Why AI?" reasons selected' : undefined,
  });

  // Check: No baseline metrics (using structured baseline)
  const hasBaseline =
    data.structuredBaseline.volume !== null ||
    data.structuredBaseline.laborInput !== null ||
    data.structuredBaseline.errorRate !== null ||
    data.structuredBaseline.cycleTime !== null;
  results.push({
    id: 'no_baseline',
    label: 'No baseline metrics',
    description: '"We think it takes a long time" isn\'t a baseline',
    triggered: !hasBaseline,
    reason: !hasBaseline ? 'No baseline state metrics provided' : undefined,
  });

  // Check: No operational owner
  const hasBusinessOwner = data.outcomeOwners.businessName.trim() !== '' &&
                           data.outcomeOwners.businessTeam.trim() !== '';
  results.push({
    id: 'no_owner',
    label: 'No operational owner',
    description: 'Owner is "IT" with no business accountability',
    triggered: !hasBusinessOwner,
    reason: !hasBusinessOwner ? 'Business owner name or team not specified' : undefined,
  });

  // Check: Success criteria has no number (using success targets)
  const hasSuccessTargets =
    data.successTargets.laborReductionPercent !== null ||
    data.successTargets.errorReductionPercent !== null ||
    data.successTargets.cycleTimeReductionPercent !== null ||
    data.successTargets.volumeIncreasePercent !== null;
  results.push({
    id: 'no_numbers',
    label: 'Success criteria has no number',
    description: '"Improve efficiency" without a quantitative target',
    triggered: !hasSuccessTargets,
    reason: !hasSuccessTargets
      ? 'No quantitative success targets provided'
      : undefined,
  });

  // Check: No grounding plan
  const hasGrounding = data.groundingPlan.length > 0;
  results.push({
    id: 'no_grounding',
    label: 'No grounding plan',
    description: 'Relies solely on model\'s training data without fact retrieval or tool access',
    triggered: !hasGrounding,
    reason: !hasGrounding ? 'No grounding plan selected' : undefined,
  });

  // Check: Too many systems
  const systemCount = data.integrationSystems.length;
  results.push({
    id: 'too_many_systems',
    label: 'Integration touches 5+ systems',
    description: 'No dependency mapping for complex integrations',
    triggered: systemCount >= 5,
    reason: systemCount >= 5 ? `${systemCount} systems listed with no dependency mapping` : undefined,
  });

  return results;
}

export function getTriggeredRedFlags(data: IntakeFormData): RedFlagResult[] {
  return checkRedFlags(data).filter(flag => flag.triggered);
}
