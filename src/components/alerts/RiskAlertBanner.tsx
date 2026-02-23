import type { Feedback } from '@/types';

interface RiskAlertBannerProps {
  feedback?: Feedback | null;
  message?: string;
  variant?: 'inline' | 'banner';
}

export function RiskAlertBanner({
  feedback,
  message = '🚨 Risk Feedback Detected',
  variant = 'banner',
}: RiskAlertBannerProps) {
  const keywords = feedback?.riskKeywords?.length
    ? feedback.riskKeywords.join(', ')
    : 'Risk keywords detected in content';

  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-950/60 border border-red-800 text-red-200 text-sm">
        <span aria-hidden>🚨</span>
        <span className="font-medium">{message}</span>
        {feedback?.riskKeywords?.length ? (
          <span className="text-red-300/80">({keywords})</span>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className="flex flex-wrap items-center gap-2 px-4 py-3 rounded-xl bg-red-950/70 border-2 border-red-700 text-red-100"
      role="alert"
    >
      <span className="text-xl" aria-hidden>🚨</span>
      <span className="font-semibold">{message}</span>
      {feedback?.riskKeywords?.length ? (
        <span className="text-red-200/90 text-sm">Keywords: {keywords}</span>
      ) : null}
      {feedback?.id && (
        <span className="text-red-300/80 text-sm">Feedback ID: {feedback.id}</span>
      )}
    </div>
  );
}
