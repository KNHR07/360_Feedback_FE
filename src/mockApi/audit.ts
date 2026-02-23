import type { AuditLogEntry } from '@/types';

export const mockAuditLogs: AuditLogEntry[] = [
  { id: 'a1', action: 'RELEASE_FEEDBACK', actor: 'Super Admin', actorRole: 'SUPER_ADMIN', targetType: 'Cycle', targetId: 'c1', timestamp: '2025-02-15T10:00:00Z', details: 'Released feedback for 120 employees' },
  { id: 'a2', action: 'ACTIVATE_CYCLE', actor: 'Super Admin', actorRole: 'SUPER_ADMIN', targetType: 'Cycle', targetId: 'c1', timestamp: '2025-02-01T09:00:00Z' },
  { id: 'a3', action: 'APPROVE_REVIEWERS', actor: 'Super Admin', actorRole: 'SUPER_ADMIN', targetType: 'ReviewerRequest', targetId: 'rr2', timestamp: '2025-02-05T15:00:00Z' },
  { id: 'a4', action: 'VIEW_FEEDBACK', actor: 'HR Admin', actorRole: 'HR_ADMIN', targetType: 'Feedback', targetId: 'fb1', timestamp: '2025-02-14T11:30:00Z' },
  { id: 'a5', action: 'EXPORT_DATA', actor: 'HR Admin', actorRole: 'HR_ADMIN', targetType: 'Export', timestamp: '2025-02-10T14:00:00Z', details: 'Exported cycle c1 analytics' },
  { id: 'a6', action: 'EXPORT_DATA', actor: 'Super Admin', actorRole: 'SUPER_ADMIN', targetType: 'Export', timestamp: '2025-02-08T11:00:00Z', details: 'Exported full feedback' },
  { id: 'a7', action: 'CHANGE_SETTINGS', actor: 'Super Admin', actorRole: 'SUPER_ADMIN', targetType: 'Settings', targetId: 'default_anonymity', timestamp: '2025-02-15T09:00:00Z', details: 'Default anonymity: TRANSPARENT → FULLY_ANONYMOUS' },
  { id: 'a8', action: 'IDENTITY_ACCESS', actor: 'Super Admin', actorRole: 'SUPER_ADMIN', targetType: 'Feedback', targetId: 'fb1', timestamp: '2025-02-16T10:00:00Z', details: 'Viewed reviewer identity in Full Feedback Viewer' },
  { id: 'a9', action: 'MODIFY_ROLE_PERMISSIONS', actor: 'Super Admin', actorRole: 'SUPER_ADMIN', targetType: 'User', targetId: 'user-1', timestamp: '2025-02-14T12:00:00Z', details: 'Role changed: EMPLOYEE → MANAGER' },
];

export function pushAuditLog(entry: Omit<AuditLogEntry, 'id'>): void {
  mockAuditLogs.unshift({
    ...entry,
    id: `a-${Date.now()}`,
  });
}
