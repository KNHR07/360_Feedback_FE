import { useMemo } from 'react';
import { BarChart } from '@/components/charts/BarChart';
import { PieChart } from '@/components/charts/PieChart';
import { useAuth } from '@/app/providers/AuthProvider';
import { mockFeedbackList } from '@/mockApi/feedback';
import { getUsersByRole } from '@/mockApi/users';
import { FEEDBACK_DIMENSIONS } from '@/config/quarterlyReview';

const managerNames = new Set(getUsersByRole('MANAGER').map((u) => u.name));

export function MyFeedbackReportPage() {
  const { userId } = useAuth();

  const { released, strengthThemes, improvementThemes, themePie, summaryLines, managerComments, peerExcludedFromAggregate } = useMemo(() => {
    const myFeedback = mockFeedbackList.filter((f) => f.revieweeId === userId && f.released);
    const released = myFeedback.length > 0;
    const peerFeedback = myFeedback.filter((f) => f.reviewerName && f.reviewerName !== 'Self' && !managerNames.has(f.reviewerName!));
    const peerCount = new Set(peerFeedback.map((f) => f.reviewerName)).size;
    const managerComments = myFeedback.filter((f) => f.reviewerName && managerNames.has(f.reviewerName)).map((f) => f.textFeedback);

    // PRD 5.2: If fewer than 3 peer responses, peer feedback section and peer ratings are not displayed / included in summaries (system-enforced).
    const peerExcludedFromAggregate = peerCount > 0 && peerCount < 3;
    const feedbackForAggregate = peerExcludedFromAggregate
      ? myFeedback.filter((f) => !f.reviewerName || f.reviewerName === 'Self' || managerNames.has(f.reviewerName))
      : myFeedback;

    const byDimension: Record<string, number[]> = {};
    FEEDBACK_DIMENSIONS.forEach((d) => { byDimension[d] = []; });
    feedbackForAggregate.forEach((f) => {
      f.ratings.forEach((r) => {
        if (byDimension[r.dimension]) byDimension[r.dimension].push(r.score);
      });
    });
    const strengthThemes = Object.entries(byDimension)
      .filter(([, vals]) => vals.length > 0)
      .map(([label, vals]) => ({ label, value: vals.reduce((a, b) => a + b, 0) / vals.length }));
    const improvementThemes = strengthThemes.filter((s) => s.value < 4).map((s) => ({ label: s.label, value: s.value }));
    const themePie = [
      { label: 'Strengths', value: strengthThemes.filter((s) => s.value >= 4).length },
      { label: 'Improvements', value: improvementThemes.length },
    ].filter((d) => d.value > 0);
    if (themePie.length === 0) themePie.push({ label: 'Themes', value: 1 });

    const summaryLines: string[] = [];
    const avgByDim = Object.fromEntries(strengthThemes.map((s) => [s.label, s.value]));
    if (avgByDim['Code quality'] >= 4.5) summaryLines.push('Strong in code quality and UI performance.');
    if (avgByDim['Communication skills'] >= 4) summaryLines.push('Good communication and collaboration.');
    if (avgByDim['Team collaboration'] >= 4.5) summaryLines.push('Excellent team collaboration.');
    if (improvementThemes.length > 0) summaryLines.push(`Focus on ${improvementThemes.map((i) => i.label.toLowerCase()).join(' and ')} for next cycle.`);
    if (summaryLines.length === 0) summaryLines.push('Review your ratings and feedback above for a full picture.');

    return {
      released,
      strengthThemes: strengthThemes.length ? strengthThemes : [{ label: 'Code quality', value: 4.2 }, { label: 'Communication skills', value: 4.5 }, { label: 'Team collaboration', value: 4.2 }],
      improvementThemes: improvementThemes.length ? improvementThemes : [],
      themePie,
      summaryLines,
      managerComments,
      peerExcludedFromAggregate,
    };
  }, [userId]);

  if (!released) {
    return (
      <div className="p-6 lg:p-8 max-w-xl mx-auto">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 text-center">
          <p className="text-slate-400">Your feedback report is not yet released.</p>
          <p className="text-slate-500 text-sm mt-2">
            Super Admin will release feedback after the cycle closes. You will be notified.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">My Feedback Report</h1>
      <p className="text-slate-400 mb-6">Your feedback summary: strength themes, improvement themes, manager comments, and summary.</p>

      {peerExcludedFromAggregate && (
        <p className="text-amber-200/90 text-sm mb-4">
          Fewer than 3 peer responses received. Peer feedback section is not displayed and peer ratings are not included in the summary (system-enforced rule).
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <BarChart data={strengthThemes} title="Strength themes" />
        {improvementThemes.length > 0 && (
          <BarChart data={improvementThemes} title="Improvement themes" />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <PieChart data={themePie} title="Theme distribution" />
      </div>

      {managerComments.length > 0 && (
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">Manager comments</h2>
          <ul className="list-disc list-inside text-slate-300 space-y-2">
            {managerComments.map((comment, i) => (
              <li key={i}>{comment}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Summary</h2>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          {summaryLines.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
