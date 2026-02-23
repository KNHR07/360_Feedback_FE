/**
 * Quarterly review configuration.
 * Q1 Jan–Mar | Q2 Apr–Jun | Q3 Jul–Sep | Q4 Oct–Dec (4 cycles per year).
 */

export const QUARTERS = [
  { id: 'Q1', label: 'Q1 (Jan – Mar)', startMonth: 1, endMonth: 3 },
  { id: 'Q2', label: 'Q2 (Apr – Jun)', startMonth: 4, endMonth: 6 },
  { id: 'Q3', label: 'Q3 (Jul – Sep)', startMonth: 7, endMonth: 9 },
  { id: 'Q4', label: 'Q4 (Oct – Dec)', startMonth: 10, endMonth: 12 },
] as const;

export const FEEDBACK_DIMENSIONS = [
  'Code quality',
  'Communication skills',
  'Team collaboration',
] as const;

export const STRENGTHS_IMPROVEMENTS_LABEL = 'Strengths & improvements';
