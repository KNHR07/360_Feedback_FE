import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Role } from '@/types';
import { getUsersByRole } from '@/mockApi/users';

interface AuthContextValue {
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

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const defaultSuperAdmin = getDefaultUser('SUPER_ADMIN');
  const [role, setRoleState] = useState<Role>('SUPER_ADMIN');
  const [userId, setUserId] = useState(defaultSuperAdmin.id);
  const [userName, setUserName] = useState(defaultSuperAdmin.name);

  const setRole = useCallback((r: Role) => {
    setRoleState(r);
    const d = getDefaultUser(r);
    setUserId(d.id);
    setUserName(d.name);
  }, []);

  const setUser = useCallback((id: string, name: string) => {
    setUserId(id);
    setUserName(name);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ role, userId, userName, setRole, setUser }),
    [role, userId, userName, setRole, setUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
