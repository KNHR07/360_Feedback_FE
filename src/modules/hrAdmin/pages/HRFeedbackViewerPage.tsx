import { useState } from 'react';
import { RiskAlertBanner } from '@/components/alerts/RiskAlertBanner';
import { DataTable } from '@/components/tables/DataTable';
import { mockFeedbackList } from '@/mockApi/feedback';
import type { Feedback } from '@/types';

// HR cannot see anonymous identity: always show "Anonymous" for reviewer when anonymity is not TRANSPARENT
function hideReviewerForHR(fb: Feedback): string {
  if (fb.anonymity === 'TRANSPARENT') return fb.reviewerName ?? '—';
  return 'Anonymous';
}

export function HRFeedbackViewerPage() {
  const [feedback] = useState(mockFeedbackList);
  const [selected, setSelected] = useState<Feedback | null>(null);
  const riskFeedback = feedback.filter((f) => f.hasRiskKeywords);

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Feedback viewer</h1>

      {riskFeedback.length > 0 && (
        <div className="mb-6">
          <RiskAlertBanner message="🚨 Risk feedback detected" />
        </div>
      )}

      <DataTable
        keyExtractor={(r) => r.id}
        data={feedback}
        onRowClick={setSelected}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'revieweeName', header: 'Reviewee' },
          { key: 'reviewerName', header: 'Reviewer', render: (r) => hideReviewerForHR(r) },
          { key: 'hasRiskKeywords', header: 'Risk', render: (r) => (r.hasRiskKeywords ? <span className="text-red-400">🚨 Yes</span> : <span className="text-slate-500">No</span>) },
          { key: 'anonymity', header: 'Anonymity', render: (r) => r.anonymity.replace('_', ' ') },
          { key: 'submittedAt', header: 'Submitted', render: (r) => new Date(r.submittedAt).toLocaleString() },
        ]}
      />

      {selected && (
        <div className="mt-8 rounded-xl bg-slate-800/60 border border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Feedback detail</h2>
          {selected.hasRiskKeywords && (
            <div className="mb-4">
              <RiskAlertBanner feedback={selected} variant="inline" />
            </div>
          )}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <p><span className="text-slate-500">Reviewee:</span> {selected.revieweeName}</p>
            <p><span className="text-slate-500">Reviewer:</span> {hideReviewerForHR(selected)}</p>
            <p><span className="text-slate-500">Anonymity:</span> {selected.anonymity}</p>
            <p><span className="text-slate-500">Submitted:</span> {new Date(selected.submittedAt).toLocaleString()}</p>
          </div>
          <div className="mt-4">
            <p className="text-slate-500 text-sm">Ratings</p>
            <ul className="list-disc list-inside text-slate-300">
              {selected.ratings.map((r) => (
                <li key={r.dimension}>{r.dimension}: {r.score}</li>
              ))}
            </ul>
          </div>
          <div className="mt-4">
            <p className="text-slate-500 text-sm">Text feedback</p>
            <p className="text-slate-200 whitespace-pre-wrap">{selected.textFeedback}</p>
          </div>
        </div>
      )}
    </div>
  );
}
