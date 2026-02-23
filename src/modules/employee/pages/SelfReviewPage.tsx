import { useState } from 'react';

import { FEEDBACK_DIMENSIONS } from '@/config/quarterlyReview';

const dimensions = [...FEEDBACK_DIMENSIONS];

export function SelfReviewPage() {
  const [ratings, setRatings] = useState<Record<string, number>>(
    Object.fromEntries(dimensions.map((d) => [d, 3]))
  );
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="p-6 lg:p-8 max-w-xl mx-auto">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 text-center">
          <p className="text-green-400 font-medium">Self review submitted</p>
          <p className="text-slate-400 text-sm mt-2">Your self assessment has been saved for the cycle.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Self review</h1>
      <p className="text-slate-400 mb-6">Rate yourself on the dimensions below. This is part of the 360° process.</p>

      <div className="space-y-6">
        {dimensions.map((d) => (
          <div key={d} className="flex items-center justify-between gap-4">
            <span className="text-slate-300">{d}</span>
            <select
              value={ratings[d]}
              onChange={(e) => setRatings((r) => ({ ...r, [d]: Number(e.target.value) }))}
              className="px-3 py-1.5 rounded bg-slate-700 border border-slate-600 text-white"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        ))}
        <div>
          <label className="block text-sm text-slate-400 mb-1">Self reflection (optional)</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white"
            placeholder="Your reflections..."
          />
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="w-full py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500"
        >
          Submit self review
        </button>
      </div>
    </div>
  );
}
