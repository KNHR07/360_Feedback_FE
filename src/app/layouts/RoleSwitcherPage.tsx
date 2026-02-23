import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import type { Role } from '@/types';

const roleConfig: { role: Role; path: string; label: string; description: string; icon: string }[] = [
  {
    role: 'SUPER_ADMIN',
    path: '/super-admin',
    label: 'Super Admin (CEO / CTO / Sr HR Manager)',
    description: 'Full access: all feedback (including identity), conduct surveys, configure system rules, export data, audit logs',
    icon: '👑',
  },
  {
    role: 'HR_ADMIN',
    path: '/hr-admin',
    label: 'HR Admin',
    description: 'Create review cycles, conduct surveys, monitor completion, org analytics',
    icon: '🧑‍💼',
  },
  {
    role: 'MANAGER',
    path: '/manager',
    label: 'Manager',
    description: 'Team feedback, summaries & patterns, conduct review discussions. Participate in allocated surveys. Your feedback when released',
    icon: '👨‍💻',
  },
  {
    role: 'EMPLOYEE',
    path: '/employee',
    label: 'Employee',
    description: 'Give feedback, see own report, self reviews. Participate in allocated surveys. Your feedback when released',
    icon: '👤',
  },
];

export function RoleSwitcherPage() {
  const navigate = useNavigate();
  const { setRole } = useAuth();

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold text-indigo-400 mb-2">360° Feedback & Review Platform</h1>
      <p className="text-slate-400 mb-10">Select your role to open the dashboard</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
        {roleConfig.map(({ role, path, label, description, icon }) => (
          <button
            key={role}
            onClick={() => {
              setRole(role);
              navigate(path);
            }}
            className="p-6 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-indigo-500 hover:bg-slate-800 text-left transition-all"
          >
            <span className="text-3xl mb-3 block">{icon}</span>
            <h2 className="text-lg font-semibold text-white">{label}</h2>
            <p className="text-sm text-slate-400 mt-1">{description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
