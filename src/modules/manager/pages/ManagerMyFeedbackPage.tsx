import { BarChart } from '@/components/charts/BarChart';
import { mockFeedbackList } from '@/mockApi/feedback';
import { useAuth } from '@/app/providers/AuthProvider';

export function ManagerMyFeedbackPage() {
  const { userId } = useAuth();
  const myFeedback = mockFeedbackList.filter((f) => f.revieweeId === userId && f.released);

  if (myFeedback.length === 0) {
    return (
      <div className="p-6 lg:p-8 max-w-xl mx-auto">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 text-center">
          <p className="text-slate-400">Your feedback has not been released yet.</p>
          <p className="text-slate-500 text-sm mt-2">Super Admin will release it after the cycle closes.</p>
        </div>
      </div>
    );
  }

  const strengthData = myFeedback.flatMap((f) =>
    f.ratings.filter((r) => r.score >= 4).map((r) => ({ label: r.dimension, value: r.score }))
  );
  const byDim = strengthData.reduce<Record<string, number[]>>((acc, { label, value }) => {
    if (!acc[label]) acc[label] = [];
    acc[label].push(value);
    return acc;
  }, {});
  const chartData = Object.entries(byDim).map(([label, vals]) => ({
    label,
    value: vals.reduce((a, b) => a + b, 0) / vals.length,
  }));

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">My feedback</h1>
      <p className="text-slate-400 mb-8">Released by Super Admin. Strength themes and comments.</p>

      {chartData.length > 0 && (
        <div className="mb-8">
          <BarChart data={chartData} title="Your rating themes" />
        </div>
      )}

      <div className="space-y-4">
        {myFeedback.map((f) => (
          <div key={f.id} className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
            <p className="text-slate-400 text-sm">
              {f.reviewerName ?? 'Anonymous'} · {new Date(f.submittedAt).toLocaleDateString()}
            </p>
            <p className="text-slate-200 mt-2">{f.textFeedback}</p>
            <ul className="mt-2 text-sm text-slate-400">
              {f.ratings.map((r) => (
                <li key={r.dimension}>{r.dimension}: {r.score}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
