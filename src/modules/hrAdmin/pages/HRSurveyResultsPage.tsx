import { useState } from 'react';
import { DataTable } from '@/components/tables/DataTable';
import { mockSurveys, getSurveyResults } from '@/mockApi/surveys';

export function HRSurveyResultsPage() {
  const [selectedSurveyId, setSelectedSurveyId] = useState<string | null>(null);
  const results = selectedSurveyId ? getSurveyResults(selectedSurveyId, 'HR_ADMIN') : null;

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Survey results</h1>
      <p className="text-slate-500 text-sm mb-6">
        View responses with anonymity applied per question (Fully Anonymous / Semi / Transparent).
      </p>

      <DataTable
        keyExtractor={(r) => r.id}
        data={mockSurveys}
        columns={[
          { key: 'name', header: 'Survey name' },
          { key: 'status', header: 'Status', render: (r) => <span className="capitalize">{r.status}</span> },
          { key: 'startDate', header: 'Start' },
          { key: 'endDate', header: 'End' },
          {
            key: 'actions',
            header: 'Actions',
            render: (r) => (
              <button
                type="button"
                onClick={() => setSelectedSurveyId(r.id)}
                className="text-indigo-400 hover:text-indigo-300 text-sm"
              >
                View results
              </button>
            ),
          },
        ]}
      />

      {results && (
        <div className="mt-8 rounded-xl bg-slate-800/60 border border-slate-700 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">{results.surveyName}</h2>
            <button
              type="button"
              onClick={() => setSelectedSurveyId(null)}
              className="text-slate-400 hover:text-white text-sm"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-slate-700/50">
              <p className="text-slate-500 text-sm">Total participants</p>
              <p className="text-xl font-semibold text-white">{results.totalParticipants}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-700/50">
              <p className="text-slate-500 text-sm">Responded</p>
              <p className="text-xl font-semibold text-indigo-400">{results.respondedCount}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-slate-300 mb-2">Who answered which question (respondent shown per anonymity)</h3>
            <div className="rounded-lg border border-slate-600 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-700/80 border-b border-slate-600">
                    <th className="px-3 py-2 text-left font-semibold text-slate-300">Respondent</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-300">Question</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-300">Answer</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-300">Responded at</th>
                  </tr>
                </thead>
                <tbody>
                  {results.responseRows.map((r) => (
                    <tr key={r.id} className="border-b border-slate-700/80 hover:bg-slate-700/30">
                      <td className="px-3 py-2 text-slate-200">{r.respondentName}</td>
                      <td className="px-3 py-2 text-slate-300">{r.questionLabel}</td>
                      <td className="px-3 py-2 text-slate-200">{r.answer}</td>
                      <td className="px-3 py-2 text-slate-500 text-xs">{new Date(r.respondedAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-lg border border-slate-600 bg-slate-700/30 p-4">
            <h3 className="text-sm font-medium text-slate-200 mb-3">Summary</h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>• Total participants: <strong>{results.totalParticipants}</strong> · Responded: <strong>{results.respondedCount}</strong></li>
              {results.questionResults.map((q) => (
                <li key={q.questionId}>
                  • <strong>{q.questionLabel}</strong> — {q.summary} ({q.responseCount} response{q.responseCount !== 1 ? 's' : ''})
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
