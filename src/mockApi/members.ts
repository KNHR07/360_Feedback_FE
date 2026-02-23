/** Members by department for survey allocation - derived from users */

import { mockUsers } from '@/mockApi/users';
import type { DepartmentMember } from '@/types';

export type { DepartmentMember } from '@/types';

function getDepartmentMembersList(): DepartmentMember[] {
  return mockUsers.map((u) => ({
    id: u.id,
    name: u.name,
    departmentId: u.departmentId,
  }));
}

export const mockDepartmentMembers: DepartmentMember[] = getDepartmentMembersList();

export function getMembersByDepartment(departmentId: string): DepartmentMember[] {
  return getDepartmentMembersList().filter((m) => m.departmentId === departmentId);
}

export function getMemberById(id: string): DepartmentMember | undefined {
  return getDepartmentMembersList().find((m) => m.id === id);
}

export function getMembersByIds(ids: string[]): { id: string; name: string }[] {
  return ids
    .map((id) => getMemberById(id))
    .filter(Boolean)
    .map((m) => ({ id: m!.id, name: m!.name }));
}
