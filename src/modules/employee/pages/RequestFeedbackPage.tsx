import { useState, useMemo } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';
import { AnonymityDropdown } from '@/components/forms/AnonymityDropdown';
import { mockUsers } from '@/mockApi/users';
import type { AnonymityType, SemiAnonymousConfig } from '@/types';

const MAX_PEER_REVIEWERS = 3;

export function RequestFeedbackPage() {
  const { userId } = useAuth();
  const [selected, setSelected] = useState<string[]>([]);
  const [anonymity, setAnonymity] = useState<AnonymityType>('FULLY_ANONYMOUS');
  const [semiConfig, setSemiConfig] = useState<SemiAnonymousConfig | undefined>();
  const [submitted, setSubmitted] = useState(false);

  // Employees can only select peers (EMPLOYEE role). Seniors (CEO, Senior HR, Manager) are added by Super Admin after the request is sent.
  const eligibleReviewers = useMemo(
    () =>
      mockUsers
        .filter((u) => u.id !== userId && u.role === 'EMPLOYEE')
        .map((u) => ({ id: u.id, name: u.name, jobTitle: u.jobTitle })),
    [userId]
  );

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= MAX_PEER_REVIEWERS
          ? prev
          : [...prev, id]
    );
  };

  const submit = () => {
    if (selected.length < 1 || selected.length > MAX_PEER_REVIEWERS) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6 lg:p-8 max-w-xl mx-auto">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 text-center">
          <p className="text-green-400 font-medium">Request sent</p>
          <p className="text-slate-400 text-sm mt-2">
            Request sent. Super Admin will review and send the survey.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Request Feedback</h1>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Peers (1–{MAX_PEER_REVIEWERS})</label>
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {eligibleReviewers.map((p) => (
              <label
                key={p.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-slate-800 border border-slate-700 cursor-pointer hover:border-slate-600"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(p.id)}
                  onChange={() => toggle(p.id)}
                  disabled={!selected.includes(p.id) && selected.length >= MAX_PEER_REVIEWERS}
                  className="rounded border-slate-600 bg-slate-700 text-indigo-500 shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-white block truncate">{p.name}</span>
                  <span className="text-slate-400 text-xs block truncate">{p.jobTitle}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <AnonymityDropdown
          value={anonymity}
          semiConfig={semiConfig}
          onChange={(type, semi) => {
            setAnonymity(type);
            setSemiConfig(semi);
          }}
        />

        <button
          type="button"
          onClick={submit}
          disabled={selected.length < 1}
          className="w-full py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 disabled:opacity-50"
        >
          Submit request
        </button>
      </div>
    </div>
  );
}
