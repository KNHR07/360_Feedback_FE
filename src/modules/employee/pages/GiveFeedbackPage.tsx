import { useState } from 'react';
import { AnonymityDropdown } from '@/components/forms/AnonymityDropdown';
import { hasRiskKeywords, detectRiskKeywords } from '@/mockApi/risk';
import { FEEDBACK_DIMENSIONS, STRENGTHS_IMPROVEMENTS_LABEL } from '@/config/quarterlyReview';
import type { AnonymityType, SemiAnonymousConfig } from '@/types';

const dimensions = [...FEEDBACK_DIMENSIONS];

export function GiveFeedbackPage() {
  const [reviewee, setReviewee] = useState('Deepika Patlolla');
  const [ratings, setRatings] = useState<Record<string, number>>(
    Object.fromEntries(dimensions.map((d) => [d, 3]))
  );
  const [text, setText] = useState('');
  const [anonymity, setAnonymity] = useState<AnonymityType>('FULLY_ANONYMOUS');
  const [semiConfig, setSemiConfig] = useState<SemiAnonymousConfig | undefined>();
  const [submitted, setSubmitted] = useState(false);
  const [riskDetected, setRiskDetected] = useState(false);

  const handleTextChange = (v: string) => {
    setText(v);
    setRiskDetected(hasRiskKeywords(v));
  };

  const submit = () => {
    if (riskDetected) {
      setSubmitted(true);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6 lg:p-8 max-w-xl mx-auto">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 text-center">
          <p className="text-green-400 font-medium">Feedback submitted</p>
          <p className="text-slate-400 text-sm mt-2">
            {riskDetected
              ? 'Your feedback was flagged for risk keywords. Super Admin will be notified.'
              : 'Thank you. Your feedback has been recorded.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Give Feedback</h1>
      <p className="text-slate-400 mb-6">Submit ratings and text feedback for a colleague.</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm text-slate-400 mb-1">Reviewee</label>
          <select
            value={reviewee}
            onChange={(e) => setReviewee(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white"
          >
            <option>Deepika Patlolla</option>
            <option>Sujith Polamuri</option>
          </select>
        </div>

        <div>
          <p className="block text-sm text-slate-400 mb-2">Ratings (1–5)</p>
          {dimensions.map((d) => (
            <div key={d} className="flex items-center justify-between gap-4 mb-2">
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
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-1">{STRENGTHS_IMPROVEMENTS_LABEL}</label>
          <textarea
            value={text}
            onChange={(e) => handleTextChange(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500"
            placeholder="Strengths & areas for improvement..."
          />
          {riskDetected && (
            <div className="mt-2 flex items-center gap-2 text-red-400 text-sm">
              <span>🚨</span>
              <span>Risk keywords detected: {detectRiskKeywords(text).join(', ')}. This will trigger an alert to Super Admin.</span>
            </div>
          )}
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
          className="w-full py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500"
        >
          Submit feedback
        </button>
      </div>
    </div>
  );
}
