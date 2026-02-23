import { BarChart } from '@/components/charts/BarChart';
import { PieChart } from '@/components/charts/PieChart';

const teamMembers = [
  { name: 'Ajay Malisetti', completion: 100, rating: 4.2 },
  { name: 'Deepika Patlolla', completion: 80, rating: 3.8 },
  { name: 'Sujith Polamuri', completion: 60, rating: 4.0 },
];
const barData = teamMembers.map((m) => ({ label: m.name.split(' ')[0], value: m.rating }));
const pieData = [
  { label: 'Completed', value: teamMembers.filter((m) => m.completion >= 80).length },
  { label: 'In progress', value: teamMembers.filter((m) => m.completion > 0 && m.completion < 80).length },
  { label: 'Not started', value: 0 },
];

export function TeamOverviewPage() {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Team Overview</h1>
      <p className="text-slate-400 mb-6">Team comparison and patterns across your team.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Team size</p>
          <p className="text-2xl font-bold text-white">{teamMembers.length}</p>
        </div>
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Avg rating</p>
          <p className="text-2xl font-bold text-indigo-400">
            {(teamMembers.reduce((s, m) => s + m.rating, 0) / teamMembers.length).toFixed(1)}
          </p>
        </div>
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Completion</p>
          <p className="text-2xl font-bold text-white">
            {Math.round(
              teamMembers.reduce((s, m) => s + m.completion, 0) / teamMembers.length
            )}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <BarChart data={barData} title="Team rating comparison" />
        <PieChart data={pieData} title="Completion status" />
      </div>

      <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Patterns across team</h2>
        <p className="text-slate-400 text-sm mb-3">Common themes and trends across your direct reports.</p>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          <li>Strongest area: Code quality (avg 4.0+)</li>
          <li>Focus area: Completion rates — 1 member below 80%</li>
          <li>Collaboration and communication consistently rated well</li>
        </ul>
      </div>
    </div>
  );
}
