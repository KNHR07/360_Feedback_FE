import { useMemo } from 'react';
import { mockDepartments } from '@/mockApi/org';
import { getMembersByDepartment } from '@/mockApi/members';

interface SurveyParticipantSelectorProps {
  selectedDepartmentId: string;
  selectedMemberIds: string[];
  onDepartmentChange: (departmentId: string) => void;
  onMembersChange: (memberIds: string[]) => void;
}

export function SurveyParticipantSelector({
  selectedDepartmentId,
  selectedMemberIds,
  onDepartmentChange,
  onMembersChange,
}: SurveyParticipantSelectorProps) {
  const members = useMemo(
    () => (selectedDepartmentId ? getMembersByDepartment(selectedDepartmentId) : []),
    [selectedDepartmentId]
  );

  const toggleMember = (id: string) => {
    if (selectedMemberIds.includes(id)) {
      onMembersChange(selectedMemberIds.filter((m) => m !== id));
    } else {
      onMembersChange([...selectedMemberIds, id]);
    }
  };

  const selectAll = () => {
    if (selectedMemberIds.length === members.length) {
      onMembersChange([]);
    } else {
      onMembersChange(members.map((m) => m.id));
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">Department</label>
        <select
          value={selectedDepartmentId}
          onChange={(e) => {
            onDepartmentChange(e.target.value);
            onMembersChange([]);
          }}
          className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
        >
          <option value="">Select department</option>
          {mockDepartments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
      </div>

      {selectedDepartmentId && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-slate-300">Select members (only selected can participate)</label>
            <button
              type="button"
              onClick={selectAll}
              className="text-indigo-400 hover:text-indigo-300 text-sm"
            >
              {selectedMemberIds.length === members.length ? 'Deselect all' : 'Select all'}
            </button>
          </div>
          <div className="max-h-48 overflow-y-auto rounded-lg border border-slate-600 bg-slate-700/50 p-2 space-y-1">
            {members.length === 0 ? (
              <p className="text-slate-500 text-sm">No members in this department.</p>
            ) : (
              members.map((m) => (
                <label
                  key={m.id}
                  className="flex items-center gap-2 p-2 rounded hover:bg-slate-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedMemberIds.includes(m.id)}
                    onChange={() => toggleMember(m.id)}
                    className="rounded border-slate-600 bg-slate-700 text-indigo-500"
                  />
                  <span className="text-slate-200 text-sm">{m.name}</span>
                </label>
              ))
            )}
          </div>
          <p className="text-slate-500 text-xs mt-1">
            {selectedMemberIds.length} member(s) selected — only they will be able to participate.
          </p>
        </div>
      )}
    </div>
  );
}
