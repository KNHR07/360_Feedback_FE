import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';

const links = [
  { to: '', label: 'Dashboard', icon: '🏠' },
  { to: '/request-feedback', label: 'Request Feedback', icon: '📩' },
  { to: '/give-feedback', label: 'Give Feedback', icon: '✍️' },
  { to: '/my-report', label: 'My Feedback Report', icon: '📄' },
  { to: '/self-review', label: 'Self Review', icon: '🪞' },
  { to: '/surveys', label: 'Participate in Surveys', icon: '📋' },
];

export function EmployeeLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar
        title="Employee"
        basePath="/employee"
        links={links}
        roleLabel="EMPLOYEE"
      />
      <main className="flex-1 overflow-auto">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
