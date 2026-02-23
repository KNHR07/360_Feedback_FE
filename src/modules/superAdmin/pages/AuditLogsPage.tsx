import { useState } from 'react';
import { DataTable } from '@/components/tables/DataTable';
import { mockAuditLogs } from '@/mockApi/audit';

export function AuditLogsPage() {
  const [filter, setFilter] = useState('');
  const filtered = mockAuditLogs.filter(
    (e) =>
      !filter ||
      e.action.toLowerCase().includes(filter.toLowerCase()) ||
      e.actor.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Audit Logs</h1>
      <p className="text-slate-400 mb-2">Security (non-negotiable). The system tracks:</p>
      <ul className="text-slate-400 text-sm list-disc list-inside mb-4 space-y-0.5">
        <li>Who viewed feedback (role + timestamp)</li>
        <li>Who exported data (file type, scope, timestamp)</li>
        <li>Who changed system settings or cycle configurations</li>
        <li>Who modified role permissions</li>
        <li>Every identity access by Super Admin</li>
        <li>When changes happened — logs are immutable and non-editable</li>
      </ul>
      <p className="text-slate-500 text-sm mb-4">Access Logs, Export Logs, and Settings Changes pages provide detailed views.</p>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Filter by action or actor..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white w-72 max-w-full"
        />
      </div>
      <DataTable
        keyExtractor={(r) => r.id}
        data={filtered}
        columns={[
          { key: 'timestamp', header: 'Time', render: (r) => new Date(r.timestamp).toLocaleString() },
          { key: 'action', header: 'Action' },
          { key: 'actor', header: 'Actor' },
          { key: 'actorRole', header: 'Role' },
          { key: 'targetType', header: 'Target' },
          { key: 'targetId', header: 'Target ID' },
          { key: 'details', header: 'Details' },
        ]}
      />
    </div>
  );
}
