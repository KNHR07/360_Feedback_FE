import { RiskAlertBanner } from '@/components/alerts/RiskAlertBanner';
import { mockFeedbackList } from '@/mockApi/feedback';
import type { Feedback } from '@/types';

const teamFeedback = mockFeedbackList.filter((f) =>
  ['Ajay Malisetti', 'Deepika Patlolla'].includes(f.revieweeName)
);

function reviewerVisibleToManager(fb: Feedback): string {
  if (fb.anonymity === 'TRANSPARENT') return fb.reviewerName ?? '—';
  return 'Anonymous';
}

export function ManagerFeedbackViewerPage() {
  const withRisk = teamFeedback.filter((f) => f.hasRiskKeywords);

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Employee Feedback Viewer</h1>
      <p className="text-slate-400 mb-6">Individual feedback for your team members.</p>

      {withRisk.length > 0 && (
        <div className="mb-6">
          <RiskAlertBanner message="🚨 Risk Feedback Detected in your team" />
        </div>
      )}

      <div className="space-y-4">
        {teamFeedback.map((fb) => (
          <div
            key={fb.id}
            className={`rounded-xl border p-4 ${
              fb.hasRiskKeywords
                ? 'bg-red-950/20 border-red-800'
                : 'bg-slate-800/60 border-slate-700'
            }`}
          >
            {fb.hasRiskKeywords && (
              <RiskAlertBanner feedback={fb} variant="inline" />
            )}
            <div className="grid grid-cols-2 gap-2 text-sm mt-2">
              <p><span className="text-slate-500">Reviewee:</span> {fb.revieweeName}</p>
              <p><span className="text-slate-500">Reviewer:</span> {reviewerVisibleToManager(fb)}</p>
            </div>
            <p className="text-slate-200 mt-2">{fb.textFeedback}</p>
            <p className="text-xs text-slate-500 mt-2">
              {new Date(fb.submittedAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
