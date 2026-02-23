import { useState } from 'react';
import type { Role } from '@/types';
import { getAllUsers, addUser } from '@/mockApi/users';
import { mockDepartments } from '@/mockApi/org';

const ROLE_LABELS: Record<Role, string> = {
  SUPER_ADMIN: 'Super Admin',
  HR_ADMIN: 'HR Admin',
  MANAGER: 'Manager',
  EMPLOYEE: 'Employee',
};

export function UsersPage() {
  const [users, setUsers] = useState(getAllUsers());
  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    jobTitle: '',
    role: 'EMPLOYEE' as Role,
    departmentId: 'd1',
  });

  const handleAdd = () => {
    if (!form.name.trim() || !form.email.trim() || !form.jobTitle.trim()) return;
    addUser(form);
    setUsers(getAllUsers());
    setShowAddModal(false);
    setForm({ name: '', email: '', jobTitle: '', role: 'EMPLOYEE', departmentId: 'd1' });
  };

  const deptName = (id: string) => mockDepartments.find((d) => d.id === id)?.name ?? id;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-white">Users</h1>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 transition-colors"
        >
          Add user
        </button>
      </div>

      <div className="rounded-xl bg-slate-800/60 border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/80">
                <th className="px-4 py-3 text-slate-300 font-medium">Name</th>
                <th className="px-4 py-3 text-slate-300 font-medium">Email</th>
                <th className="px-4 py-3 text-slate-300 font-medium">Job title</th>
                <th className="px-4 py-3 text-slate-300 font-medium">Role</th>
                <th className="px-4 py-3 text-slate-300 font-medium">Department</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-slate-700/60 hover:bg-slate-700/30">
                  <td className="px-4 py-3 text-white font-medium">{u.name}</td>
                  <td className="px-4 py-3 text-slate-300">{u.email}</td>
                  <td className="px-4 py-3 text-slate-300">{u.jobTitle}</td>
                  <td className="px-4 py-3">
                    <span className="text-indigo-300">{ROLE_LABELS[u.role]}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{deptName(u.departmentId)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="rounded-xl bg-slate-800 border border-slate-700 w-full max-w-md p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4">Add user</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-lg border border-slate-600 bg-slate-800 text-white px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                  placeholder="Full name"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full rounded-lg border border-slate-600 bg-slate-800 text-white px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                  placeholder="email@company.com"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Job title</label>
                <input
                  value={form.jobTitle}
                  onChange={(e) => setForm((f) => ({ ...f, jobTitle: e.target.value }))}
                  className="w-full rounded-lg border border-slate-600 bg-slate-800 text-white px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. Software Developer"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as Role }))}
                  className="w-full rounded-lg border border-slate-600 bg-slate-800 text-white px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                >
                  {(Object.entries(ROLE_LABELS) as [Role, string][]).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Department</label>
                <select
                  value={form.departmentId}
                  onChange={(e) => setForm((f) => ({ ...f, departmentId: e.target.value }))}
                  className="w-full rounded-lg border border-slate-600 bg-slate-800 text-white px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                >
                  {mockDepartments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-700 px-4 py-2 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 transition-colors"
              >
                Add user
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
