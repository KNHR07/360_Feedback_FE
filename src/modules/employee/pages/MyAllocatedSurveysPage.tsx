import { Link } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { getAllocatedSurveysForUser } from '@/mockApi/surveys';

export function MyAllocatedSurveysPage() {
  const { userId } = useAuth();
  const allocations = getAllocatedSurveysForUser(userId);

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Participate in allocated surveys</h1>
      <p className="text-slate-400 mb-8">
        Surveys assigned to you by Super Admin or HR. Complete them before the end date.
      </p>

      {allocations.length === 0 ? (
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-8 text-center text-slate-400">
          No surveys allocated to you at the moment.
        </div>
      ) : (
        <div className="space-y-4">
          {allocations.map((a) => (
            <div
              key={a.id}
              className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 flex items-center justify-between"
            >
              <div>
                <h3 className="font-semibold text-white">{a.surveyName}</h3>
                <p className="text-slate-400 text-sm">
                  Status: <span className="capitalize">{a.status.replace('_', ' ')}</span>
                </p>
              </div>
              <Link
                to={`/employee/surveys/${a.surveyId}`}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500"
              >
                {a.status === 'completed' ? 'View' : 'Participate'}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
