import { RISK_KEYWORDS } from '@/types';

export function detectRiskKeywords(text: string): string[] {
  const lower = text.toLowerCase();
  return RISK_KEYWORDS.filter((kw) => lower.includes(kw));
}

export function hasRiskKeywords(text: string): boolean {
  return detectRiskKeywords(text).length > 0;
}
