import { Link } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { hasReleasedFeedbackForUser } from '@/mockApi/feedback';
import { getAllocatedSurveysForUser } from '@/mockApi/surveys';

export function EmployeeDashboardPage() {
  const { userId } = useAuth();
  const feedbackReleased = hasReleasedFeedbackForUser(userId);
  const allocatedSurveys = getAllocatedSurveysForUser(userId);

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>

      {feedbackReleased && (
        <Link
          to="/employee/my-report"
          className="block mb-8 p-6 rounded-xl bg-indigo-900/40 border-2 border-indigo-600 text-left hover:border-indigo-500 transition-colors"
        >
          <span className="text-2xl" aria-hidden>📄</span>
          <h2 className="text-lg font-semibold text-white mt-2">Your feedback is ready</h2>
          <p className="text-slate-400 text-sm mt-1">
            Super Admin has released your feedback. View your report with strength and improvement themes.
          </p>
          <span className="text-indigo-400 text-sm font-medium mt-2 inline-block">View my report →</span>
        </Link>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <Link
          to="/employee/request-feedback"
          className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 hover:border-slate-600 transition-colors"
        >
          <span className="text-xl" aria-hidden>📩</span>
          <h3 className="font-semibold text-white mt-2">Request feedback</h3>
          <p className="text-slate-400 text-sm">Select 1–3 reviewers; request goes to Super Admin for approval.</p>
        </Link>
        <Link
          to="/employee/give-feedback"
          className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 hover:border-slate-600 transition-colors"
        >
          <span className="text-xl" aria-hidden>✍️</span>
          <h3 className="font-semibold text-white mt-2">Give feedback</h3>
          <p className="text-slate-400 text-sm">Submit ratings and text feedback for colleagues.</p>
        </Link>
        <Link
          to="/employee/my-report"
          className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 hover:border-slate-600 transition-colors"
        >
          <span className="text-xl" aria-hidden>📄</span>
          <h3 className="font-semibold text-white mt-2">My feedback report</h3>
          <p className="text-slate-400 text-sm">Strength themes, improvement themes, charts. Visible after release.</p>
        </Link>
        <Link
          to="/employee/self-review"
          className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 hover:border-slate-600 transition-colors"
        >
          <span className="text-xl" aria-hidden>🪞</span>
          <h3 className="font-semibold text-white mt-2">Self review</h3>
          <p className="text-slate-400 text-sm">Complete your self assessment for the cycle.</p>
        </Link>
      </div>

      {allocatedSurveys.length > 0 && (
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <h3 className="font-semibold text-white mb-2">Participate in allocated surveys</h3>
          <p className="text-slate-400 text-sm mb-4">You have {allocatedSurveys.length} survey(s) to complete.</p>
          <Link
            to="/employee/surveys"
            className="text-indigo-400 font-medium text-sm hover:text-indigo-300"
          >
            Open surveys →
          </Link>
        </div>
      )}
    </div>
  );
}
