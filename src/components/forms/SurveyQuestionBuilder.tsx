import type { SurveyQuestion, SurveyQuestionType, AnonymityType } from '@/types';

const QUESTION_TYPES: { value: SurveyQuestionType; label: string }[] = [
  { value: 'rating', label: 'Rating (1–5)' },
  { value: 'scale', label: 'Scale (min–max)' },
  { value: 'text', label: 'Free text' },
  { value: 'single_choice', label: 'Single choice' },
  { value: 'multiple_choice', label: 'Multiple choice' },
];

const ANON_OPTIONS: { value: AnonymityType; label: string }[] = [
  { value: 'FULLY_ANONYMOUS', label: 'Fully Anonymous' },
  { value: 'SEMI_ANONYMOUS', label: 'Semi Anonymous' },
  { value: 'TRANSPARENT', label: 'Transparent' },
];

interface SurveyQuestionBuilderProps {
  questions: SurveyQuestion[];
  onChange: (questions: SurveyQuestion[]) => void;
}

export function SurveyQuestionBuilder({ questions, onChange }: SurveyQuestionBuilderProps) {
  const addQuestion = () => {
    onChange([
      ...questions,
      {
        id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: 'rating' as SurveyQuestionType,
        label: '',
        anonymity: 'FULLY_ANONYMOUS' as AnonymityType,
      },
    ]);
  };

  const updateQuestion = (index: number, updates: Partial<SurveyQuestion>) => {
    const next = [...questions];
    next[index] = { ...next[index], ...updates };
    onChange(next);
  };

  const removeQuestion = (index: number) => {
    onChange(questions.filter((_, i) => i !== index));
  };

  const updateOptions = (index: number, optionsStr: string) => {
    const options = optionsStr.split(',').map((s) => s.trim()).filter(Boolean);
    updateQuestion(index, { options: options.length ? options : undefined });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-slate-300">Survey questions</label>
        <button
          type="button"
          onClick={addQuestion}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500"
        >
          + Add question
        </button>
      </div>

      {questions.length === 0 ? (
        <p className="text-slate-500 text-sm">No questions yet. Click &quot;Add question&quot; to add one.</p>
      ) : (
        <div className="space-y-3">
          {questions.map((q, index) => (
            <div
              key={q.id}
              className="p-4 rounded-lg bg-slate-700/50 border border-slate-600 space-y-3"
            >
              <div className="flex gap-2 items-start">
                <span className="text-slate-500 text-sm mt-2">{index + 1}.</span>
                <div className="flex-1 space-y-2">
                  <input
                    value={q.label}
                    onChange={(e) => updateQuestion(index, { label: e.target.value })}
                    placeholder="Question text"
                    className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white text-sm placeholder-slate-500"
                  />
                  <div className="flex gap-2 flex-wrap items-center">
                    <span className="text-slate-500 text-xs">Answer type:</span>
                    <select
                      value={q.type}
                      onChange={(e) => updateQuestion(index, { type: e.target.value as SurveyQuestionType })}
                      className="px-2 py-1.5 rounded bg-slate-700 border border-slate-600 text-white text-sm"
                    >
                      {QUESTION_TYPES.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <span className="text-slate-500 text-xs ml-2">Anonymity:</span>
                    <select
                      value={q.anonymity ?? 'FULLY_ANONYMOUS'}
                      onChange={(e) => updateQuestion(index, { anonymity: e.target.value as AnonymityType })}
                      className="px-2 py-1.5 rounded bg-slate-700 border border-slate-600 text-white text-sm"
                    >
                      {ANON_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                  {(q.type === 'single_choice' || q.type === 'multiple_choice') && (
                    <input
                      value={q.options?.join(', ') ?? ''}
                      onChange={(e) => updateOptions(index, e.target.value)}
                      placeholder="Options (comma-separated, e.g. Option A, Option B)"
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-700 border border-slate-600 text-white text-sm placeholder-slate-500"
                    />
                  )}
                  {q.type === 'scale' && (
                    <div className="flex gap-2 items-center text-sm">
                      <input
                        type="number"
                        value={q.scaleMin ?? 1}
                        onChange={(e) => updateQuestion(index, { scaleMin: Number(e.target.value) })}
                        className="w-16 px-2 py-1 rounded bg-slate-700 border border-slate-600 text-white"
                      />
                      <span className="text-slate-500">to</span>
                      <input
                        type="number"
                        value={q.scaleMax ?? 5}
                        onChange={(e) => updateQuestion(index, { scaleMax: Number(e.target.value) })}
                        className="w-16 px-2 py-1 rounded bg-slate-700 border border-slate-600 text-white"
                      />
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeQuestion(index)}
                  className="text-slate-400 hover:text-red-400 text-sm p-1"
                  title="Remove question"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
