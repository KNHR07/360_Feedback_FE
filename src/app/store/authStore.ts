import type { Role } from '@/types';
import { getUsersByRole } from '@/mockApi/users';

export interface AuthState {
  role: Role;
  userId: string;
  userName: string;
  setRole: (role: Role) => void;
  setUser: (userId: string, userName: string) => void;
}

function getDefaultUser(role: Role): { id: string; name: string } {
  const users = getUsersByRole(role);
  if (users.length > 0) return { id: users[0].id, name: users[0].name };
  return { id: role.toLowerCase(), name: role.replace('_', ' ') };
}

export const createAuthStore = (): AuthState => {
  const defaultSuperAdmin = getDefaultUser('SUPER_ADMIN');
  let role: Role = 'SUPER_ADMIN';
  let userId = defaultSuperAdmin.id;
  let userName = defaultSuperAdmin.name;

  return {
    get role() { return role; },
    get userId() { return userId; },
    get userName() { return userName; },
    setRole(r: Role) {
      role = r;
      const d = getDefaultUser(r);
      userId = d.id;
      userName = d.name;
    },
    setUser(id: string, name: string) {
      userId = id;
      userName = name;
    },
  };
};

// Singleton for React (we'll use React context to hold this)
export const authStore = createAuthStore();
