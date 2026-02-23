import { mockEmailActivity } from '@/mockApi/notifications';

export function EmailActivityPage() {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Email Activity Center</h1>
      <p className="text-slate-400 mb-8">
        Timeline of system-triggered email notifications (simulated).
      </p>

      <div className="space-y-0 border-l-2 border-slate-700 pl-6">
        {mockEmailActivity.map((email) => (
          <div
            key={email.id}
            className="relative pb-8 last:pb-0"
          >
            <span className="absolute -left-[29px] w-3 h-3 rounded-full bg-indigo-500 top-1" />
            <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-medium text-slate-500">To:</span>
                <span className="text-sm text-slate-300">
                  {Array.isArray(email.to) ? email.to.join(', ') : email.to}
                </span>
              </div>
              <p className="font-medium text-white mb-1">{email.subject}</p>
              <p className="text-sm text-slate-400 mb-2">{email.triggerEvent}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  {new Date(email.timestamp).toLocaleString()}
                </span>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded ${
                    email.status === 'sent'
                      ? 'bg-green-900/50 text-green-300'
                      : email.status === 'failed'
                        ? 'bg-red-900/50 text-red-300'
                        : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {email.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
