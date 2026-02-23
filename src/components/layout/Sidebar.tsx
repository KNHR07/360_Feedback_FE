import { NavLink, useNavigate } from 'react-router-dom';

export interface SidebarLink {
  to: string;
  label: string;
  icon?: string;
}

interface SidebarProps {
  title: string;
  basePath: string;
  links: SidebarLink[];
  roleLabel?: string;
}

export function Sidebar({ title, basePath, links, roleLabel }: SidebarProps) {
  const navigate = useNavigate();

  return (
    <aside className="w-64 min-h-screen bg-slate-800/90 border-r border-slate-700 flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="text-slate-400 hover:text-white text-sm"
        >
          ← Switch role
        </button>
        <h1 className="text-lg font-semibold text-white mt-2">{title}</h1>
        {roleLabel && (
          <span className="text-xs text-indigo-400 font-medium">{roleLabel}</span>
        )}
      </div>
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
        {links.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={basePath + to}
            end={to === '' || to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
              }`
            }
          >
            {icon && <span className="text-lg">{icon}</span>}
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
