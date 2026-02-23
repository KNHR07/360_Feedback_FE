import { useState } from 'react';
import { BarChart } from '@/components/charts/BarChart';
import { LineChart } from '@/components/charts/LineChart';
import { PieChart } from '@/components/charts/PieChart';
import { HeatmapPlaceholder } from '@/components/charts/HeatmapPlaceholder';
import { mockDepartments, mockCycles } from '@/mockApi/org';
import { getUsersByRole } from '@/mockApi/users';

const ratingByDept = mockDepartments.map((d) => ({ label: d.name, value: d.avgRating }));
const riskTrendData = [
  { label: 'Oct', value: 1 },
  { label: 'Nov', value: 0 },
  { label: 'Dec', value: 2 },
  { label: 'Jan', value: 1 },
  { label: 'Feb', value: 2 },
];
const feedbackDistribution = [
  { label: 'Engineering', value: 120 },
  { label: 'Product', value: 45 },
  { label: 'Sales', value: 80 },
  { label: 'HR', value: 25 },
];

const managerOptions = getUsersByRole('MANAGER').map((u) => u.name);
const cycleOptions = mockCycles.filter((c) => c.status !== 'draft');

export function OrgAnalyticsPage() {
  const [department, setDepartment] = useState('all');
  const [manager, setManager] = useState('all');
  const [roleLevel, setRoleLevel] = useState('all');
  const [reviewCycle, setReviewCycle] = useState('all');
  const [competency, setCompetency] = useState('all');
  const [timePeriod, setTimePeriod] = useState('all');

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Org Analytics</h1>
      <p className="text-slate-400 mb-4">Org-level trends, department patterns, risk signals, and completion. Use filters below.</p>
      <div className="flex flex-wrap gap-4 mb-6">
        <select value={department} onChange={(e) => setDepartment(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white text-sm" title="Filter by department">
          <option value="all">Department</option>
          {mockDepartments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        <select value={manager} onChange={(e) => setManager(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white text-sm" title="Filter by manager">
          <option value="all">Manager</option>
          {managerOptions.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
        <select value={roleLevel} onChange={(e) => setRoleLevel(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white text-sm" title="Filter by role level">
          <option value="all">Role level</option>
          <option value="ic">Individual contributor</option>
          <option value="manager">Manager</option>
          <option value="senior">Senior</option>
        </select>
        <select value={reviewCycle} onChange={(e) => setReviewCycle(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white text-sm" title="Filter by review cycle">
          <option value="all">Review cycle</option>
          {cycleOptions.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select value={competency} onChange={(e) => setCompetency(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white text-sm" title="Filter by competency">
          <option value="all">Competency</option>
          <option value="collab">Collaboration</option>
          <option value="comm">Communication</option>
          <option value="leadership">Leadership</option>
        </select>
        <select value={timePeriod} onChange={(e) => setTimePeriod(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white text-sm" title="Filter by time period">
          <option value="all">Time period</option>
          <option value="3m">Last quarter</option>
          <option value="6m">Last 6 months</option>
          <option value="12m">Last 12 months</option>
        </select>
      </div>

      <h2 className="text-lg font-semibold text-slate-200 mb-3">Org-level trends</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <BarChart data={ratingByDept} title="Avg rating by department" />
        <LineChart data={riskTrendData} title="Risk trend (count)" color="#ef4444" />
      </div>

      <h2 className="text-lg font-semibold text-slate-200 mb-3">Department patterns</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <PieChart data={feedbackDistribution} title="Feedback by department" />
        <HeatmapPlaceholder
          title="Department × Cycle"
          rows={mockDepartments.map((d) => d.name)}
          columns={['Q1 2025', 'Q4 2024']}
        />
      </div>

      </div>
  );
}
