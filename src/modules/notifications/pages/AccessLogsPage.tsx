import { DataTable } from '@/components/tables/DataTable';

const mockAccessLogs = [
  { id: 'al1', timestamp: '2025-02-15T10:00:00Z', user: 'Super Admin', action: 'Login', ip: '10.0.0.1', resource: 'Dashboard' },
  { id: 'al2', timestamp: '2025-02-15T09:30:00Z', user: 'HR Admin', action: 'View feedback', ip: '10.0.0.2', resource: 'Feedback' },
  { id: 'al3', timestamp: '2025-02-14T16:00:00Z', user: 'Manager', action: 'View feedback', ip: '10.0.0.3', resource: 'Team feedback' },
];

export function AccessLogsPage() {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Access Logs</h1>
      <p className="text-slate-400 mb-6">Tracks <strong>who viewed feedback</strong> (and other resources) and <strong>when</strong> changes happened.</p>
      <DataTable
        keyExtractor={(r) => r.id}
        data={mockAccessLogs}
        columns={[
          { key: 'timestamp', header: 'Time', render: (r) => new Date(r.timestamp).toLocaleString() },
          { key: 'user', header: 'User' },
          { key: 'action', header: 'Action' },
          { key: 'ip', header: 'IP' },
          { key: 'resource', header: 'Resource' },
        ]}
      />
    </div>
  );
}
