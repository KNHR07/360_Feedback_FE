/**
 * Future-ready features (PRD §14 — structure only, not in Phase 1).
 * Architecture accommodates these without refactoring core modules.
 *
 * Planned for later:
 * - Continuous feedback (not just cycles)
 * - Goals & OKR integration
 * - AI-based feedback summaries and development suggestions
 * - Engagement surveys and pulse checks
 * - Attrition risk analytics
 * - Cross-cycle performance trend visualization
 */

export const FUTURE_FEATURES = [
  'CONTINUOUS_FEEDBACK',
  'GOALS_INTEGRATION',
  'AI_FEEDBACK_SUMMARY',
  'ENGAGEMENT_SURVEYS',
  'ATTRITION_ANALYTICS',
  'CROSS_CYCLE_TRENDS',
] as const;

export type FutureFeatureId = (typeof FUTURE_FEATURES)[number];

/** Placeholder: feature flags or config for future modules */
export const futureFeatureLabels: Record<FutureFeatureId, string> = {
  CONTINUOUS_FEEDBACK: 'Continuous feedback (not just cycles)',
  GOALS_INTEGRATION: 'Goals & OKR integration',
  AI_FEEDBACK_SUMMARY: 'AI-based feedback summaries and development suggestions',
  ENGAGEMENT_SURVEYS: 'Engagement surveys and pulse checks',
  ATTRITION_ANALYTICS: 'Attrition risk analytics',
  CROSS_CYCLE_TRENDS: 'Cross-cycle performance trend visualization',
};
