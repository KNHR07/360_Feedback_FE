import { useState } from 'react';
import { AnonymityDropdown } from '@/components/forms/AnonymityDropdown';
import { DataTable } from '@/components/tables/DataTable';
import type { AnonymityType, SemiAnonymousConfig, WhoGivesFeedback } from '@/types';
import { mockCycles } from '@/mockApi/org';
import { QUARTERS } from '@/config/quarterlyReview';

const defaultWho: WhoGivesFeedback = { self: true, manager: true, directReports: false, peers: true };

function getQuarterDates(quarterId: string, year: number) {
  const q = QUARTERS.find((x) => x.id === quarterId);
  if (!q) return null;
  const start = `${year}-${String(q.startMonth).padStart(2, '0')}-01`;
  const endDay = new Date(year, q.endMonth, 0).getDate();
  const end = `${year}-${String(q.endMonth).padStart(2, '0')}-${endDay}`;
  const lock = `${year}-${String(q.endMonth).padStart(2, '0')}-${Math.max(1, endDay - 7)}`;
  return { name: `${quarterId} ${year} (${q.label.replace(/^Q\d\s*/, '')})`, startDate: start, endDate: end, lockDate: lock };
}

export function ReviewCycleManagementPage() {
  const [cycles, setCycles] = useState(mockCycles);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    startDate: '',
    endDate: '',
    lockDate: '',
    anonymity: 'FULLY_ANONYMOUS' as AnonymityType,
    semiConfig: undefined as SemiAnonymousConfig | undefined,
    whoGivesFeedback: defaultWho,
  });

  const openCreate = () => {
    setEditingId(null);
    setForm({
      name: '',
      startDate: '',
      endDate: '',
      lockDate: '',
      anonymity: 'FULLY_ANONYMOUS',
      semiConfig: undefined,
      whoGivesFeedback: defaultWho,
    });
    setShowModal(true);
  };

  const openEdit = (id: string) => {
    const c = cycles.find((x) => x.id === id);
    if (!c) return;
    setEditingId(id);
    setForm({
      name: c.name,
      startDate: c.startDate,
      endDate: c.endDate,
      lockDate: c.lockDate ?? '',
      anonymity: c.anonymity,
      semiConfig: c.semiAnonymousConfig,
      whoGivesFeedback: c.whoGivesFeedback ?? defaultWho,
    });
    setShowModal(true);
  };

  const saveDraft = () => {
    if (editingId) {
      setCycles((prev) =>
        prev.map((c) =>
          c.id === editingId
            ? {
                ...c,
                name: form.name,
                startDate: form.startDate,
                endDate: form.endDate,
                lockDate: form.lockDate || undefined,
                anonymity: form.anonymity,
                semiAnonymousConfig: form.semiConfig,
                whoGivesFeedback: form.whoGivesFeedback,
                status: 'draft',
              }
            : c
        )
      );
    } else {
      setCycles((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          name: form.name,
          startDate: form.startDate,
          endDate: form.endDate,
          lockDate: form.lockDate || undefined,
          anonymity: form.anonymity,
          semiAnonymousConfig: form.semiConfig,
          whoGivesFeedback: form.whoGivesFeedback,
          reviewerWorkflowStatus: 'nomination',
          status: 'draft',
          completionPercent: 0,
          participantCount: 0,
        },
      ]);
    }
    setShowModal(false);
  };

  const activateCycle = (id: string) => {
    setCycles((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: 'active' as const, reviewerWorkflowStatus: 'review_open' as const } : c
      )
    );
  };

  const isLocked = (c: (typeof cycles)[0]) => c.status === 'active' || c.status === 'closed';

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Review Cycle Management</h1>
        <button
          type="button"
          onClick={openCreate}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500"
        >
          Create Cycle
        </button>
      </div>
      <p className="text-amber-200/90 text-sm mb-4">Once review starts: 🚫 Cannot add reviewers · 🚫 Cannot remove reviewers · Only feedback submission allowed.</p>

      <DataTable
        keyExtractor={(r) => r.id}
        data={cycles}
        columns={[
          { key: 'name', header: 'Name' },
          { key: 'status', header: 'Status', render: (r) => <span className="capitalize">{r.status}</span> },
          { key: 'startDate', header: 'Start' },
          { key: 'endDate', header: 'End' },
          { key: 'anonymity', header: 'Anonymity', render: (r) => r.anonymity.replace('_', ' ') },
          { key: 'completionPercent', header: 'Completion %', render: (r) => `${r.completionPercent}%` },
          { key: 'reviewerWorkflowStatus', header: 'Workflow', render: (r) => (r.reviewerWorkflowStatus ?? '—').replace('_', ' ') },
          {
            key: 'actions',
            header: 'Actions',
            render: (r) => (
              <div className="flex gap-2">
                {r.status === 'draft' && (
                  <>
                    <button type="button" onClick={() => openEdit(r.id)} className="text-indigo-400 hover:text-indigo-300 text-sm">Edit</button>
                    <button type="button" onClick={() => activateCycle(r.id)} className="text-green-400 hover:text-green-300 text-sm">Activate</button>
                  </>
                )}
                {isLocked(r) && <span className="text-slate-500 text-xs">Locked</span>}
              </div>
            ),
          },
        ]}
      />

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold text-white mb-4">
              {editingId ? 'Edit Cycle' : 'Create Cycle'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Quarterly preset (optional)</label>
                <div className="flex gap-2 flex-wrap">
                  <select
                    onChange={(e) => {
                      const q = e.target.value;
                      const y = form.startDate ? new Date(form.startDate).getFullYear() : new Date().getFullYear();
                      if (q) {
                        const d = getQuarterDates(q, y);
                        if (d) setForm((f) => ({ ...f, name: d.name, startDate: d.startDate, endDate: d.endDate, lockDate: d.lockDate }));
                      }
                    }}
                    className="px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white text-sm"
                  >
                    <option value="">None</option>
                    {QUARTERS.map((q) => (
                      <option key={q.id} value={q.id}>{q.label}</option>
                    ))}
                  </select>
                  <select
                    defaultValue={new Date().getFullYear()}
                    onChange={(e) => {
                      const y = Number(e.target.value);
                      const match = form.name.match(/^Q[1-4]/);
                      const q = match ? match[0] : 'Q1';
                      const d = getQuarterDates(q, y);
                      if (d) setForm((f) => ({ ...f, name: d.name, startDate: d.startDate, endDate: d.endDate, lockDate: d.lockDate }));
                    }}
                    className="px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white text-sm"
                  >
                    {[new Date().getFullYear(), new Date().getFullYear() + 1].map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
                  placeholder="e.g. Q1 2025 (Jan – Mar)"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Start</label>
                  <input type="date" value={form.startDate} onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">End</label>
                  <input type="date" value={form.endDate} onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Lock date (after this: no add/remove reviewers)</label>
                <input type="date" value={form.lockDate} onChange={(e) => setForm((f) => ({ ...f, lockDate: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white" />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Who gives feedback</label>
                <div className="space-y-2">
                  {(['self', 'manager', 'directReports', 'peers'] as const).map((key) => (
                    <label key={key} className="flex items-center gap-2 text-sm text-slate-300">
                      <input type="checkbox" checked={form.whoGivesFeedback[key]} onChange={(e) => setForm((f) => ({ ...f, whoGivesFeedback: { ...f.whoGivesFeedback, [key]: e.target.checked } }))} className="rounded border-slate-600 bg-slate-700 text-indigo-500" />
                      {key === 'self' && 'Self'}
                      {key === 'manager' && 'Manager'}
                      {key === 'directReports' && 'Direct reports'}
                      {key === 'peers' && 'Peers (nominated → approved by manager → locked)'}
                    </label>
                  ))}
                </div>
              </div>
              <AnonymityDropdown
                value={form.anonymity}
                semiConfig={form.semiConfig}
                onChange={(type, semi) => setForm((f) => ({ ...f, anonymity: type, semiConfig: semi }))}
              />
            </div>
            <div className="flex gap-2 mt-6">
              <button
                type="button"
                onClick={saveDraft}
                className="px-4 py-2 rounded-lg bg-slate-600 text-white hover:bg-slate-500"
              >
                Save Draft
              </button>
              {!editingId && (
                <button
                  type="button"
                  onClick={() => {
                    const newId = `c-${Date.now()}`;
                    setCycles((prev) => [
                      ...prev,
                      {
                        id: newId,
                        name: form.name,
                        startDate: form.startDate,
                        endDate: form.endDate,
                        lockDate: form.lockDate || undefined,
                        anonymity: form.anonymity,
                        semiAnonymousConfig: form.semiConfig,
                        whoGivesFeedback: form.whoGivesFeedback,
                        reviewerWorkflowStatus: 'review_open',
                        status: 'active',
                        completionPercent: 0,
                        participantCount: 0,
                      },
                    ]);
                    setShowModal(false);
                  }}
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
                >
                  Activate Cycle
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
