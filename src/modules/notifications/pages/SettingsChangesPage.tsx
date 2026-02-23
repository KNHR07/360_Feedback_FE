import { DataTable } from '@/components/tables/DataTable';
import { getSettingsChanges } from '@/mockApi/settingsChanges';

export function SettingsChangesPage() {
  const settingsChanges = getSettingsChanges();
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Settings Changes</h1>
      <p className="text-slate-400 mb-6">Tracks <strong>who changed settings</strong>, what changed, and <strong>when</strong>.</p>
      <DataTable
        keyExtractor={(r) => r.id}
        data={settingsChanges}
        columns={[
          { key: 'timestamp', header: 'Time', render: (r) => new Date(r.timestamp).toLocaleString() },
          { key: 'user', header: 'User' },
          { key: 'setting', header: 'Setting' },
          { key: 'oldValue', header: 'Previous' },
          { key: 'newValue', header: 'New' },
        ]}
      />
    </div>
  );
}
