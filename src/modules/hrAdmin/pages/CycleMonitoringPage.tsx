import { useState } from 'react';
import { BarChart } from '@/components/charts/BarChart';
import { mockCycles, mockDepartments, getEmployeeProgressByCycle } from '@/mockApi/org';

const deptData = mockDepartments.map((d) => ({
  label: d.name,
  value: d.completionPercent,
}));

const cyclesForSelect = mockCycles.filter((c) => c.status !== 'draft');

export function CycleMonitoringPage() {
  const [selectedCycleId, setSelectedCycleId] = useState<string>(cyclesForSelect[0]?.id ?? '');
  const employeeProgress = selectedCycleId ? getEmployeeProgressByCycle(selectedCycleId) : [];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Cycle Monitoring</h1>
      <p className="text-slate-400 mb-6">Completion rates by cycle and by department.</p>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-slate-200 mb-4">Cycle progress</h2>
        <div className="space-y-4">
          {cyclesForSelect.map((c) => (
            <div key={c.id} className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
              <div className="flex justify-between mb-2">
                <span className="text-white font-medium">{c.name}</span>
                <span className="text-slate-400">{c.completionPercent}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all"
                  style={{ width: `${c.completionPercent}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {c.participantCount} participants · {c.status}
              </p>
            </div>
          ))}
        </div>
      </div>

      <BarChart data={deptData} title="Department completion %" />

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-slate-200 mb-4">Employee progress</h2>
        <p className="text-sm text-slate-400 mb-3">
          Per-employee completion for the selected cycle: self-review, feedback given, and surveys.
        </p>
        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-300 mb-1">Cycle</label>
          <select
            value={selectedCycleId}
            onChange={(e) => setSelectedCycleId(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-800 text-white px-3 py-2 min-w-[240px] focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {cyclesForSelect.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/80">
                  <th className="px-4 py-3 text-slate-300 font-medium">Employee</th>
                  <th className="px-4 py-3 text-slate-300 font-medium">Department</th>
                  <th className="px-4 py-3 text-slate-300 font-medium">Self review</th>
                  <th className="px-4 py-3 text-slate-300 font-medium">Feedback</th>
                  <th className="px-4 py-3 text-slate-300 font-medium">Surveys</th>
                  <th className="px-4 py-3 text-slate-300 font-medium">Progress</th>
                </tr>
              </thead>
              <tbody>
                {employeeProgress.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center text-slate-500">
                      No employee progress data for this cycle.
                    </td>
                  </tr>
                ) : (
                  employeeProgress.map((p) => (
                    <tr key={`${p.cycleId}-${p.employeeId}`} className="border-b border-slate-700/60 hover:bg-slate-700/30">
                      <td className="px-4 py-3 text-white font-medium">{p.employeeName}</td>
                      <td className="px-4 py-3 text-slate-300">{p.departmentName}</td>
                      <td className="px-4 py-3">
                        {p.selfReviewDone ? (
                          <span className="text-emerald-400">Done</span>
                        ) : (
                          <span className="text-amber-400">Pending</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-300">{p.feedbackGiven}/{p.feedbackExpected}</td>
                      <td className="px-4 py-3 text-slate-300">{p.surveysCompleted}/{p.surveysTotal}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 rounded-full bg-slate-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-indigo-500"
                              style={{ width: `${p.progressPercent}%` }}
                            />
                          </div>
                          <span className="text-slate-300 text-sm">{p.progressPercent}%</span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
