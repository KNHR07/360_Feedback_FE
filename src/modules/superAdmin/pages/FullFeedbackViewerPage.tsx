import { useState, useMemo } from 'react';
import { RiskAlertBanner } from '@/components/alerts/RiskAlertBanner';
import { DataTable } from '@/components/tables/DataTable';
import { mockFeedbackList } from '@/mockApi/feedback';
import type { Feedback } from '@/types';

export function FullFeedbackViewerPage() {
  const [feedback, setFeedback] = useState(mockFeedbackList);
  const [selected, setSelected] = useState<Feedback | null>(null);
  const [releaseModal, setReleaseModal] = useState<Feedback | null>(null);

  const releaseFeedback = (fb: Feedback) => {
    setFeedback((prev) =>
      prev.map((f) => (f.id === fb.id ? { ...f, released: true } : f))
    );
    setReleaseModal(null);
    setSelected(null);
  };

  const handleExport = () => {
    const blob = new Blob(
      [JSON.stringify(feedback, null, 2)],
      { type: 'application/json' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `feedback-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const summary = useMemo(() => {
    const byReviewee = new Map<string, { count: number; avgScore: number; scores: number[] }>();
    feedback.forEach((f) => {
      const key = f.revieweeName;
      if (!byReviewee.has(key)) byReviewee.set(key, { count: 0, avgScore: 0, scores: [] });
      const rec = byReviewee.get(key)!;
      rec.count += 1;
      f.ratings.forEach((r) => rec.scores.push(r.score));
    });
    byReviewee.forEach((rec) => {
      rec.avgScore = rec.scores.length ? rec.scores.reduce((a, b) => a + b, 0) / rec.scores.length : 0;
    });
    return Array.from(byReviewee.entries()).map(([name, rec]) => ({ revieweeName: name, feedbackCount: rec.count, avgScore: rec.avgScore }));
  }, [feedback]);

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-white">Full Feedback Viewer</h1>
        <button
          type="button"
          onClick={handleExport}
          className="px-4 py-2 rounded-lg bg-slate-600 text-white hover:bg-slate-500"
        >
          Export
        </button>
      </div>
      <p className="text-slate-500 text-sm mb-6">
        Final summary is at the bottom of this page.
      </p>

      <DataTable
        keyExtractor={(r) => r.id}
        data={feedback}
        onRowClick={setSelected}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'revieweeName', header: 'Reviewee' },
          {
            key: 'reviewerName',
            header: 'Reviewer',
            render: (r) => r.reviewerName ?? '—',
          },
          {
            key: 'hasRiskKeywords',
            header: 'Risk',
            render: (r) =>
              r.hasRiskKeywords ? (
                <span className="text-red-400 font-medium">🚨 Yes</span>
              ) : (
                <span className="text-slate-500">No</span>
              ),
          },
          { key: 'anonymity', header: 'Anonymity', render: (r) => r.anonymity.replace('_', ' ') },
          { key: 'submittedAt', header: 'Submitted', render: (r) => new Date(r.submittedAt).toLocaleString() },
          {
            key: 'released',
            header: 'Released',
            render: (r) => (r.released ? 'Yes' : 'No'),
          },
        ]}
      />

      {selected && (
        <div className="mt-8 rounded-xl bg-slate-800/60 border border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Feedback detail</h2>

          <div className="mb-6 p-4 rounded-lg bg-slate-700/50 border border-slate-600">
            <h3 className="text-sm font-medium text-slate-400 mb-2">Who gave feedback to whom</h3>
            <p className="text-slate-200">
              <strong>{selected.reviewerName ?? 'Anonymous'}</strong> gave feedback to <strong>{selected.revieweeName}</strong>
            </p>
            <p className="text-slate-500 text-sm mt-1">Submitted: {new Date(selected.submittedAt).toLocaleString()} · Anonymity: {selected.anonymity.replace('_', ' ')}</p>
          </div>

          {selected.hasRiskKeywords && (
            <div className="mb-4">
              <RiskAlertBanner feedback={selected} variant="inline" />
            </div>
          )}

          <h3 className="text-sm font-medium text-slate-300 mb-2">Answers (clearly visible)</h3>
          <div className="space-y-3">
            <div>
              <p className="text-slate-500 text-xs uppercase mb-1">Ratings</p>
              <ul className="list-disc list-inside text-slate-200">
                {selected.ratings.map((r) => (
                  <li key={r.dimension}>{r.dimension}: <strong>{r.score}</strong></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-slate-500 text-xs uppercase mb-1">Text feedback</p>
              <p className="text-slate-200 whitespace-pre-wrap">{selected.textFeedback}</p>
            </div>
          </div>

          {!selected.released && (
            <button
              type="button"
              onClick={() => setReleaseModal(selected)}
              className="mt-4 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
            >
              ⭐ Release feedback to employee
            </button>
          )}
        </div>
      )}

      <div className="mt-10 rounded-xl border border-slate-600 bg-slate-700/30 p-6">
        <h3 className="text-base font-semibold text-white mb-4">Final summary (all feedback)</h3>
        <p className="text-slate-400 text-sm mb-4">Aggregate by reviewee.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-600">
                <th className="px-3 py-2 text-left font-semibold text-slate-300">Reviewee</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-300">Feedback count</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-300">Avg rating</th>
              </tr>
            </thead>
            <tbody>
              {summary.map((s) => (
                <tr key={s.revieweeName} className="border-b border-slate-700/80">
                  <td className="px-3 py-2 text-slate-200">{s.revieweeName}</td>
                  <td className="px-3 py-2 text-slate-300">{s.feedbackCount}</td>
                  <td className="px-3 py-2 text-slate-300">{s.avgScore.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {releaseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-sm w-full">
            <h2 className="text-lg font-semibold text-white mb-2">Release feedback</h2>
            <p className="text-slate-400 text-sm mb-4">
              Release this feedback to {releaseModal.revieweeName}? Employee and manager will be notified (email simulated).
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => releaseFeedback(releaseModal)}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setReleaseModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
