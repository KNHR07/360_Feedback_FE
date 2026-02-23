import { useState, useMemo } from 'react';
import { DataTable } from '@/components/tables/DataTable';
import { mockReviewerRequests } from '@/mockApi/feedback';
import { mockUsers } from '@/mockApi/users';
import type { ReviewerRequest } from '@/types';

type Action = 'approve' | 'modify' | 'send_survey' | null;
const MAX_REVIEWERS = 5;

export function ReviewerApprovalPage() {
  const [requests, setRequests] = useState(mockReviewerRequests);
  const [actionModal, setActionModal] = useState<{ id: string; action: Action } | null>(null);
  const [modifyDraft, setModifyDraft] = useState<{ reviewerIds: string[]; reviewerNames: string[] } | null>(null);

  const requestToModify = actionModal?.action === 'modify' ? requests.find((r) => r.id === actionModal.id) : null;
  const eligibleReviewers = useMemo(() => {
    if (!requestToModify) return [];
    return mockUsers.filter((u) => u.id !== requestToModify.employeeId);
  }, [requestToModify]);

  const handleApprove = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'approved' as const } : r))
    );
    setActionModal(null);
  };

  const openModify = (r: ReviewerRequest) => {
    setActionModal({ id: r.id, action: 'modify' });
    setModifyDraft({ reviewerIds: [...r.reviewerIds], reviewerNames: [...r.reviewerNames] });
  };

  const toggleModifyReviewer = (id: string, name: string) => {
    setModifyDraft((d) => {
      if (!d) return d;
      const has = d.reviewerIds.includes(id);
      if (has) {
        return {
          reviewerIds: d.reviewerIds.filter((x) => x !== id),
          reviewerNames: d.reviewerNames.filter((_, i) => d.reviewerIds[i] !== id),
        };
      }
      if (d.reviewerIds.length >= MAX_REVIEWERS) return d;
      return {
        reviewerIds: [...d.reviewerIds, id],
        reviewerNames: [...d.reviewerNames, name],
      };
    });
  };

  const saveModifiedReviewers = () => {
    if (!actionModal || actionModal.action !== 'modify' || !modifyDraft) return;
    setRequests((prev) =>
      prev.map((r) =>
        r.id === actionModal.id
          ? {
              ...r,
              reviewerIds: modifyDraft.reviewerIds,
              reviewerNames: modifyDraft.reviewerNames,
              status: 'pending' as const,
            }
          : r
      )
    );
    setActionModal(null);
    setModifyDraft(null);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Reviewer Request Approval</h1>
      <p className="text-slate-400 mb-6">
        Employees select 1–3 reviewers; requests appear here for Super Admin to approve, modify, or send survey.
      </p>

      <DataTable
        keyExtractor={(r) => r.id}
        data={requests}
        columns={[
          { key: 'employeeName', header: 'Employee' },
          {
            key: 'reviewerNames',
            header: 'Reviewers',
            render: (r) => r.reviewerNames.join(', '),
          },
          { key: 'anonymity', header: 'Anonymity', render: (r) => r.anonymity.replace('_', ' ') },
          { key: 'status', header: 'Status', render: (r) => <span className="capitalize">{r.status}</span> },
          { key: 'requestedAt', header: 'Requested', render: (r) => new Date(r.requestedAt).toLocaleDateString() },
          {
            key: 'actions',
            header: 'Actions',
            render: (r) => (
              <div className="flex gap-2 flex-wrap">
                {r.status === 'pending' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActionModal({ id: r.id, action: 'approve' })}
                      className="text-green-400 hover:text-green-300 text-sm"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => openModify(r)}
                      className="text-amber-400 hover:text-amber-300 text-sm"
                    >
                      Modify
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActionModal({ id: r.id, action: 'send_survey' })}
                  className="text-indigo-400 hover:text-indigo-300 text-sm"
                >
                  Send survey
                </button>
              </div>
            ),
          },
        ]}
      />

      {actionModal?.action === 'modify' && requestToModify && modifyDraft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-md w-full max-h-[90vh] overflow-auto">
            <h2 className="text-lg font-semibold text-white mb-2">Modify reviewers</h2>
            <p className="text-slate-400 text-sm mb-2">Employee: <strong className="text-white">{requestToModify.employeeName}</strong></p>
            <p className="text-slate-400 text-sm mb-4">Select 1–{MAX_REVIEWERS} reviewers (e.g. seniors and peers). Save to update the request, then you can Approve.</p>
            <div className="space-y-2 mb-6 max-h-64 overflow-y-auto">
              {eligibleReviewers.map((u) => (
                <label
                  key={u.id}
                  className="flex items-center gap-3 p-2 rounded-lg bg-slate-700/50 border border-slate-600 cursor-pointer hover:border-slate-500"
                >
                  <input
                    type="checkbox"
                    checked={modifyDraft.reviewerIds.includes(u.id)}
                    onChange={() => toggleModifyReviewer(u.id, u.name)}
                    disabled={!modifyDraft.reviewerIds.includes(u.id) && modifyDraft.reviewerIds.length >= MAX_REVIEWERS}
                    className="rounded border-slate-600 bg-slate-700 text-indigo-500"
                  />
                  <span className="text-slate-200">{u.name}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={saveModifiedReviewers}
                disabled={modifyDraft.reviewerIds.length < 1}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => { setActionModal(null); setModifyDraft(null); }}
                className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {actionModal && actionModal.action !== 'modify' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-sm w-full">
            <h2 className="text-lg font-semibold text-white mb-2">Confirm</h2>
            <p className="text-slate-400 text-sm mb-4">
              {actionModal.action === 'approve' && 'Approve selected reviewers for this request?'}
              {actionModal.action === 'send_survey' && 'Send survey to selected reviewers? (Email will be simulated.)'}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  if (actionModal.action === 'approve') handleApprove(actionModal.id);
                  if (actionModal.action === 'send_survey') setActionModal(null);
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setActionModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300"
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
