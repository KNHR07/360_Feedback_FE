import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';

const links = [
  { to: '', label: 'Cycle Monitoring', icon: '📊' },
  { to: '/cycles', label: 'Create Review Cycles', icon: '🔄' },
  { to: '/surveys', label: 'Conduct Survey', icon: '📨' },
  { to: '/survey-results', label: 'Survey Results', icon: '📋' },
  { to: '/feedback-viewer', label: 'Feedback Viewer', icon: '📝' },
  { to: '/analytics', label: 'Org Analytics', icon: '📈' },
  { to: '/access-logs', label: 'Access Logs', icon: '🔐' },
  { to: '/export-logs', label: 'Export Logs', icon: '📤' },
  { to: '/settings-changes', label: 'Settings Changes', icon: '⚙️' },
];

export function HRAdminLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar
        title="HR Admin"
        basePath="/hr-admin"
        links={links}
        roleLabel="HR_ADMIN"
      />
      <main className="flex-1 overflow-auto">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
