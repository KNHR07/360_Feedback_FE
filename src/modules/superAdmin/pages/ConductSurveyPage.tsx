import { useState } from 'react';
import { AnonymityDropdown } from '@/components/forms/AnonymityDropdown';
import { SurveyQuestionBuilder } from '@/components/forms/SurveyQuestionBuilder';
import { SurveyParticipantSelector } from '@/components/forms/SurveyParticipantSelector';
import { DataTable } from '@/components/tables/DataTable';
import type { AnonymityType, SemiAnonymousConfig } from '@/types';
import type { SurveyQuestion } from '@/types';
import { mockSurveys, addSurveyAllocations } from '@/mockApi/surveys';
import { getMembersByIds } from '@/mockApi/members';

export function ConductSurveyPage() {
  const [surveys, setSurveys] = useState(mockSurveys);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    startDate: '',
    endDate: '',
    anonymity: 'FULLY_ANONYMOUS' as AnonymityType,
    semiConfig: undefined as SemiAnonymousConfig | undefined,
    questions: [] as SurveyQuestion[],
    departmentId: '',
    selectedMemberIds: [] as string[],
  });

  const openCreate = () => {
    setForm({
      name: '',
      startDate: '',
      endDate: '',
      anonymity: 'FULLY_ANONYMOUS',
      semiConfig: undefined,
      questions: [],
      departmentId: '',
      selectedMemberIds: [],
    });
    setShowModal(true);
  };

  const sendSurvey = (id: string) => {
    const survey = surveys.find((s) => s.id === id);
    if (!survey) return;
    const participantIds = survey.selectedParticipantIds ?? [];
    if (participantIds.length > 0) {
      const members = getMembersByIds(participantIds);
      addSurveyAllocations(survey.id, survey.name, members);
    }
    setSurveys((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'active' as const } : s))
    );
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Conduct Survey</h1>
        <button
          type="button"
          onClick={openCreate}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500"
        >
          Create Survey
        </button>
      </div>
      <p className="text-slate-400 mb-6">
        Create surveys and send to reviewers. Allocated participants can complete them under &quot;Participate in allocated surveys&quot;.
      </p>

      <DataTable
        keyExtractor={(r) => r.id}
        data={surveys}
        columns={[
          { key: 'name', header: 'Survey name' },
          { key: 'status', header: 'Status', render: (r) => <span className="capitalize">{r.status}</span> },
          { key: 'startDate', header: 'Start' },
          { key: 'endDate', header: 'End' },
          { key: 'anonymity', header: 'Anonymity', render: (r) => r.anonymity.replace('_', ' ') },
          {
            key: 'actions',
            header: 'Actions',
            render: (r) => (
              r.status === 'draft' ? (
                <button
                  type="button"
                  onClick={() => sendSurvey(r.id)}
                  className="text-indigo-400 hover:text-indigo-300 text-sm"
                >
                  Send to participants
                </button>
              ) : (
                <span className="text-slate-500 text-sm">—</span>
              )
            ),
          },
        ]}
      />

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 w-full max-w-lg my-8">
            <h2 className="text-lg font-semibold text-white mb-4">Create Survey</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Survey name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
                  placeholder="e.g. Q1 Engagement Survey"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Start</label>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">End</label>
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
                  />
                </div>
              </div>
              <AnonymityDropdown
                value={form.anonymity}
                semiConfig={form.semiConfig}
                onChange={(type, semi) => setForm((f) => ({ ...f, anonymity: type, semiConfig: semi }))}
              />
              <SurveyQuestionBuilder
                questions={form.questions}
                onChange={(questions) => setForm((f) => ({ ...f, questions }))}
              />
              <SurveyParticipantSelector
                selectedDepartmentId={form.departmentId}
                selectedMemberIds={form.selectedMemberIds}
                onDepartmentChange={(departmentId) => setForm((f) => ({ ...f, departmentId, selectedMemberIds: [] }))}
                onMembersChange={(selectedMemberIds) => setForm((f) => ({ ...f, selectedMemberIds }))}
              />
            </div>
            <div className="flex gap-2 mt-6">
              <button
                type="button"
                onClick={() => {
                  setSurveys((prev) => [
                    ...prev,
                    {
                      id: `sv-${Date.now()}`,
                      name: form.name,
                      startDate: form.startDate,
                      endDate: form.endDate,
                      anonymity: form.anonymity,
                      semiAnonymousConfig: form.semiConfig,
                      status: 'draft',
                      questions: form.questions,
                      createdBy: 'SUPER_ADMIN',
                      departmentId: form.departmentId || undefined,
                      selectedParticipantIds: form.selectedMemberIds.length ? form.selectedMemberIds : undefined,
                    },
                  ]);
                  setShowModal(false);
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
              >
                Save draft
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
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
