import { useState } from 'react';
import { DataTable } from '@/components/tables/DataTable';

export interface ReviewDiscussion {
  id: string;
  employeeId: string;
  employeeName: string;
  scheduledDate: string;
  status: 'pending' | 'scheduled' | 'completed';
  agenda?: string;
  notes?: string;
  completedAt?: string;
}

const initialDiscussions: ReviewDiscussion[] = [
  { id: 'd1', employeeId: 'ajay.malisetti', employeeName: 'Ajay Malisetti', scheduledDate: '2025-02-20', status: 'scheduled', agenda: 'Q1 feedback, goals for Q2' },
  { id: 'd2', employeeId: 'deepika.patlolla', employeeName: 'Deepika Patlolla', scheduledDate: '2025-02-22', status: 'completed', agenda: 'Performance review', notes: 'Discussed improvement areas. Follow-up in 2 weeks.', completedAt: '2025-02-22T15:00:00Z' },
  { id: 'd3', employeeId: 'gowtham.gavara', employeeName: 'Gowtham Kumar Gavara', scheduledDate: '', status: 'pending' },
];

export function ReviewDiscussionsPage() {
  const [discussions, setDiscussions] = useState<ReviewDiscussion[]>(initialDiscussions);
  const [scheduleModal, setScheduleModal] = useState<ReviewDiscussion | null>(null);
  const [conductModal, setConductModal] = useState<ReviewDiscussion | null>(null);
  const [scheduleForm, setScheduleForm] = useState({ employeeName: '', scheduledDate: '', agenda: '' });
  const [conductNotes, setConductNotes] = useState('');

  const openSchedule = (d?: ReviewDiscussion) => {
    if (d) {
      setScheduleModal(d);
      setScheduleForm({
        employeeName: d.employeeName,
        scheduledDate: d.scheduledDate || '',
        agenda: d.agenda || '',
      });
    } else {
      setScheduleModal({ id: '', employeeId: '', employeeName: '', scheduledDate: '', status: 'pending' });
      setScheduleForm({ employeeName: '', scheduledDate: '', agenda: '' });
    }
  };

  const saveSchedule = () => {
    if (scheduleModal?.id) {
      setDiscussions((prev) =>
        prev.map((d) =>
          d.id === scheduleModal.id
            ? {
                ...d,
                employeeName: scheduleForm.employeeName || d.employeeName,
                scheduledDate: scheduleForm.scheduledDate,
                agenda: scheduleForm.agenda,
                status: scheduleForm.scheduledDate ? 'scheduled' : 'pending',
              }
            : d
        )
      );
    } else {
      setDiscussions((prev) => [
        ...prev,
        {
          id: `d-${Date.now()}`,
          employeeId: `emp-${Date.now()}`,
          employeeName: scheduleForm.employeeName,
          scheduledDate: scheduleForm.scheduledDate,
          status: scheduleForm.scheduledDate ? 'scheduled' : 'pending',
          agenda: scheduleForm.agenda,
        },
      ]);
    }
    setScheduleModal(null);
  };

  const openConduct = (d: ReviewDiscussion) => {
    setConductModal(d);
    setConductNotes(d.notes ?? '');
  };

  const completeDiscussion = () => {
    if (!conductModal) return;
    setDiscussions((prev) =>
      prev.map((d) =>
        d.id === conductModal.id
          ? {
              ...d,
              status: 'completed' as const,
              notes: conductNotes,
              completedAt: new Date().toISOString(),
            }
          : d
      )
    );
    setConductModal(null);
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Conduct review discussions</h1>
      <p className="text-slate-400 mb-6">
        Schedule and conduct 1:1 review discussions with your team. Use feedback summaries to drive the conversation.
      </p>

      <div className="mb-6">
        <button
          type="button"
          onClick={() => openSchedule()}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500"
        >
          + Schedule discussion
        </button>
      </div>

      <DataTable
        keyExtractor={(r) => r.id}
        data={discussions}
        columns={[
          { key: 'employeeName', header: 'Employee' },
          { key: 'scheduledDate', header: 'Scheduled', render: (r) => r.scheduledDate || '—' },
          { key: 'status', header: 'Status', render: (r) => <span className="capitalize">{r.status}</span> },
          {
            key: 'actions',
            header: 'Actions',
            render: (r) => (
              <div className="flex gap-2 flex-wrap">
                {r.status === 'pending' && (
                  <button
                    type="button"
                    onClick={() => openSchedule(r)}
                    className="text-indigo-400 hover:text-indigo-300 text-sm"
                  >
                    Schedule
                  </button>
                )}
                {r.status === 'scheduled' && (
                  <>
                    <button
                      type="button"
                      onClick={() => openConduct(r)}
                      className="text-green-400 hover:text-green-300 text-sm"
                    >
                      Conduct
                    </button>
                    <button
                      type="button"
                      onClick={() => openSchedule(r)}
                      className="text-amber-400 hover:text-amber-300 text-sm"
                    >
                      Reschedule
                    </button>
                  </>
                )}
                {r.status === 'completed' && (
                  <button
                    type="button"
                    onClick={() => openConduct(r)}
                    className="text-slate-400 hover:text-slate-300 text-sm"
                  >
                    View notes
                  </button>
                )}
              </div>
            ),
          },
        ]}
      />

      {/* Schedule / Reschedule modal */}
      {scheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold text-white mb-4">
              {scheduleModal.id ? 'Reschedule discussion' : 'Schedule discussion'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Employee</label>
                <input
                  value={scheduleForm.employeeName}
                  onChange={(e) => setScheduleForm((f) => ({ ...f, employeeName: e.target.value }))}
                  placeholder="Employee name"
                  className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Date & time</label>
                <input
                  type="datetime-local"
                  value={scheduleForm.scheduledDate}
                  onChange={(e) => setScheduleForm((f) => ({ ...f, scheduledDate: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Agenda (optional)</label>
                <textarea
                  value={scheduleForm.agenda}
                  onChange={(e) => setScheduleForm((f) => ({ ...f, agenda: e.target.value }))}
                  rows={3}
                  placeholder="e.g. Q1 feedback, goals, development plan"
                  className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button
                type="button"
                onClick={saveSchedule}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setScheduleModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Conduct discussion modal */}
      {conductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 w-full max-w-lg">
            <h2 className="text-lg font-semibold text-white mb-2">Conduct review discussion</h2>
            <p className="text-slate-400 text-sm mb-4">With {conductModal.employeeName}</p>
            {conductModal.agenda && (
              <div className="mb-4 p-3 rounded-lg bg-slate-700/50">
                <p className="text-slate-500 text-xs uppercase">Agenda</p>
                <p className="text-slate-200 text-sm">{conductModal.agenda}</p>
              </div>
            )}
            <div className="mb-4">
              <label className="block text-sm text-slate-400 mb-1">Discussion notes</label>
              <textarea
                value={conductNotes}
                onChange={(e) => setConductNotes(e.target.value)}
                rows={5}
                placeholder="Key points, action items, follow-ups..."
                className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500"
              />
            </div>
            <div className="flex gap-2">
              {conductModal.status === 'scheduled' && (
                <button
                  type="button"
                  onClick={completeDiscussion}
                  className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-500"
                >
                  Mark as completed
                </button>
              )}
              <button
                type="button"
                onClick={() => setConductModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300"
              >
                {conductModal.status === 'completed' ? 'Close' : 'Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
