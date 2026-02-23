import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';

const links = [
  { to: '', label: 'Dashboard', icon: '🏠' },
  { to: '/team', label: 'Team Overview', icon: '👥' },
  { to: '/feedback-viewer', label: 'Feedback Viewer', icon: '📝' },
  { to: '/review-discussions', label: 'Review Discussions', icon: '💬' },
  { to: '/my-feedback', label: 'My Feedback', icon: '📄' },
  { to: '/surveys', label: 'Participate in Surveys', icon: '📋' },
];

export function ManagerLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar
        title="Manager"
        basePath="/manager"
        links={links}
        roleLabel="MANAGER"
      />
      <main className="flex-1 overflow-auto">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
