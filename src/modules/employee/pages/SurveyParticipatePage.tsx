import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';
import { getSurveyById, getSurveyAllocation, submitSurveyResponses } from '@/mockApi/surveys';
import type { SurveyQuestion } from '@/types';

const surveysListPath: Record<string, string> = { EMPLOYEE: '/employee/surveys', MANAGER: '/manager/surveys' };

export function SurveyParticipatePage() {
  const { surveyId } = useParams<{ surveyId: string }>();
  const navigate = useNavigate();
  const { userId, userName, role } = useAuth();
  const backPath = surveysListPath[role] ?? '/employee/surveys';
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const allocation = useMemo(() => (surveyId ? getSurveyAllocation(surveyId, userId) : undefined), [surveyId, userId]);
  const survey = useMemo(() => (surveyId ? getSurveyById(surveyId) : undefined), [surveyId]);

  if (!surveyId) {
    return (
      <div className="p-6 text-slate-400">
        <p>Missing survey.</p>
        <Link to={backPath} className="text-indigo-400 hover:underline">Back to surveys</Link>
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="p-6 text-slate-400">
        <p>Survey not found.</p>
        <Link to={backPath} className="text-indigo-400 hover:underline">Back to surveys</Link>
      </div>
    );
  }

  if (!allocation) {
    return (
      <div className="p-6 lg:p-8 max-w-2xl mx-auto">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-8 text-center">
          <p className="text-slate-300 mb-4">You are not assigned to this survey.</p>
          <Link to={backPath} className="text-indigo-400 hover:underline">Back to my surveys</Link>
        </div>
      </div>
    );
  }

  if (allocation.status === 'completed') {
    return (
      <div className="p-6 lg:p-8 max-w-2xl mx-auto">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-8 text-center">
          <p className="text-slate-300 mb-4">You have already submitted this survey.</p>
          <Link to={backPath} className="text-indigo-400 hover:underline">Back to my surveys</Link>
        </div>
      </div>
    );
  }

  const setAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const answersList = survey.questions.map((q) => ({
      questionId: q.id,
      answer: answers[q.id] ?? (q.type === 'multiple_choice' ? '' : ''),
    })).filter((a) => a.answer !== '');
    const result = submitSurveyResponses(surveyId, userId, userName, answersList);
    setSubmitting(false);
    if (result.ok) navigate(backPath);
    else setError(result.error ?? 'Failed to submit');
  };

  return (
    <div className="p-6 lg:p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <Link to={backPath} className="text-slate-400 hover:text-white text-sm">← Back to my surveys</Link>
      </div>
      <h1 className="text-2xl font-bold text-white mb-1">{survey.name}</h1>
      <p className="text-slate-400 text-sm mb-8">Answer the questions below and submit.</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="p-3 rounded-lg bg-red-900/40 border border-red-700 text-red-200 text-sm">
            {error}
          </div>
        )}
        {survey.questions.map((q) => (
          <QuestionInput
            key={q.id}
            question={q}
            value={answers[q.id] ?? ''}
            onChange={(v) => setAnswer(q.id, v)}
          />
        ))}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 disabled:opacity-50"
          >
            {submitting ? 'Submitting…' : 'Submit survey'}
          </button>
          <Link
            to={backPath}
            className="px-5 py-2.5 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-700/50"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

function QuestionInput({
  question,
  value,
  onChange,
}: {
  question: SurveyQuestion;
  value: string;
  onChange: (v: string) => void;
}) {
  const { type, label, options, scaleMin, scaleMax } = question;
  const min = scaleMin ?? 1;
  const max = scaleMax ?? 5;

  if (type === 'rating') {
    return (
      <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
        <label className="block text-slate-200 font-medium mb-2">{label}</label>
        <div className="flex gap-2 flex-wrap">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChange(String(n))}
              className={`w-10 h-10 rounded-lg border text-sm font-medium ${
                value === String(n)
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:border-slate-500'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
        <label className="block text-slate-200 font-medium mb-2">{label}</label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="Your answer…"
        />
      </div>
    );
  }

  if (type === 'single_choice' && options?.length) {
    return (
      <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
        <label className="block text-slate-200 font-medium mb-2">{label}</label>
        <div className="space-y-2">
          {options.map((opt) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={question.id}
                value={opt}
                checked={value === opt}
                onChange={() => onChange(opt)}
                className="rounded border-slate-600 bg-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-slate-300">{opt}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'multiple_choice' && options?.length) {
    const selected = value ? value.split(',').map((s) => s.trim()).filter(Boolean) : [];
    const toggle = (opt: string) => {
      const next = selected.includes(opt) ? selected.filter((s) => s !== opt) : [...selected, opt];
      onChange(next.join(', '));
    };
    return (
      <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
        <label className="block text-slate-200 font-medium mb-2">{label}</label>
        <div className="space-y-2">
          {options.map((opt) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={() => toggle(opt)}
                className="rounded border-slate-600 bg-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-slate-300">{opt}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'scale') {
    const range = Array.from({ length: max - min + 1 }, (_, i) => min + i);
    return (
      <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
        <label className="block text-slate-200 font-medium mb-2">{label}</label>
        <div className="flex gap-2 flex-wrap items-center">
          <span className="text-slate-500 text-sm">{min}</span>
          <div className="flex gap-2 flex-wrap">
            {range.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onChange(String(n))}
                className={`w-10 h-10 rounded-lg border text-sm font-medium ${
                  value === String(n)
                    ? 'bg-indigo-600 border-indigo-500 text-white'
                    : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:border-slate-500'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <span className="text-slate-500 text-sm">{max}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
      <label className="block text-slate-200 font-medium mb-2">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
        placeholder="Your answer…"
      />
    </div>
  );
}
