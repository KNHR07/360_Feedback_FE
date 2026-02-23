import { BarChart } from '@/components/charts/BarChart';
import { LineChart } from '@/components/charts/LineChart';
import { RiskAlertBanner } from '@/components/alerts/RiskAlertBanner';
import { mockOrgOverview } from '@/mockApi/org';
import { mockFeedbackList } from '@/mockApi/feedback';

const ratingTrendData = [
  { label: 'Oct', value: 3.8 },
  { label: 'Nov', value: 4.0 },
  { label: 'Dec', value: 4.1 },
  { label: 'Jan', value: 4.2 },
  { label: 'Feb', value: 4.2 },
];

const cycleCompletionData = [
  { label: 'Q1 2025', value: 72 },
  { label: 'Q4 2024', value: 95 },
  { label: 'Q3 2024', value: 88 },
];

export function OrgOverviewPage() {
  const riskFeedback = mockFeedbackList.filter((f) => f.hasRiskKeywords);
  const org = mockOrgOverview;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Org Overview</h1>

      {riskFeedback.length > 0 && (
        <div className="mb-6">
          <RiskAlertBanner message="🚨 Risk Feedback Detected" />
          <p className="text-sm text-slate-400 mt-2">
            {riskFeedback.length} feedback item(s) contain risk keywords. Review in Feedback Viewer.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Active Cycles</p>
          <p className="text-2xl font-bold text-white">{org.activeCycles}</p>
        </div>
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Completion %</p>
          <p className="text-2xl font-bold text-indigo-400">{org.completionPercent}%</p>
        </div>
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Org Rating Trend</p>
          <p className="text-2xl font-bold text-white">{org.avgRating}</p>
        </div>
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Risk Alerts</p>
          <p className="text-2xl font-bold text-red-400">{org.riskAlertCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart data={ratingTrendData} title="Org rating trend" />
        <BarChart data={cycleCompletionData} title="Cycle completion %" />
      </div>
    </div>
  );
}
