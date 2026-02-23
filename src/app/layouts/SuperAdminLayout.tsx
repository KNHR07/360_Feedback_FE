import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';

const links = [
  { to: '', label: 'Org Overview', icon: '📊' },
  { to: '/cycles', label: 'Review Cycles', icon: '🔄' },
  { to: '/cycle-monitoring', label: 'Cycle Monitoring', icon: '📈' },
  { to: '/surveys', label: 'Conduct Survey', icon: '📨' },
  { to: '/survey-results', label: 'Survey Results', icon: '📊' },
  { to: '/reviewer-approval', label: 'Reviewer Approval', icon: '✅' },
  { to: '/feedback-viewer', label: 'Feedback Viewer', icon: '📝' },
  { to: '/email-activity', label: 'Email Activity', icon: '📧' },
  { to: '/system-rules', label: 'System Rules', icon: '🔧' },
  { to: '/audit-logs', label: 'Audit Logs', icon: '📋' },
  { to: '/access-logs', label: 'Access Logs', icon: '🔐' },
  { to: '/export-logs', label: 'Export Logs', icon: '📤' },
  { to: '/settings-changes', label: 'Settings Changes', icon: '⚙️' },
  { to: '/users', label: 'Users', icon: '👥' },
];

export function SuperAdminLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar
        title="Super Admin"
        basePath="/super-admin"
        links={links}
        roleLabel="SUPER_ADMIN"
      />
      <main className="flex-1 overflow-auto">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
