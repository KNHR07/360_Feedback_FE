import { DataTable } from '@/components/tables/DataTable';

const mockExportLogs = [
  { id: 'ex1', timestamp: '2025-02-10T14:00:00Z', user: 'HR Admin', type: 'Cycle analytics', scope: 'c1' },
  { id: 'ex2', timestamp: '2025-02-08T11:00:00Z', user: 'Super Admin', type: 'Full feedback', scope: 'All' },
];

export function ExportLogsPage() {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Export Logs</h1>
      <p className="text-slate-400 mb-6">Tracks <strong>who exported data</strong>, what was exported, and <strong>when</strong>.</p>
      <DataTable
        keyExtractor={(r) => r.id}
        data={mockExportLogs}
        columns={[
          { key: 'timestamp', header: 'Time', render: (r) => new Date(r.timestamp).toLocaleString() },
          { key: 'user', header: 'User' },
          { key: 'type', header: 'Export type' },
          { key: 'scope', header: 'Scope' },
        ]}
      />
    </div>
  );
}
