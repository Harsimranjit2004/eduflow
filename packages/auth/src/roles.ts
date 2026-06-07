import type { UserRole } from '@eduflow/types'

export const ROLES: Record<UserRole, UserRole> = {
  STUDENT: 'STUDENT',
  INSTRUCTOR: 'INSTRUCTOR',
  TEACHING_ASSISTANT: 'TEACHING_ASSISTANT',
  ADMIN: 'ADMIN',
  TUTOR: 'TUTOR',
  ORG_ADMIN: 'ORG_ADMIN',
}

export function hasRole(userRole: UserRole, requiredRole: UserRole): boolean {
  const hierarchy: UserRole[] = [
    'STUDENT',
    'TEACHING_ASSISTANT',
    'TUTOR',
    'INSTRUCTOR',
    'ADMIN',
    'ORG_ADMIN',
  ]
  return hierarchy.indexOf(userRole) >= hierarchy.indexOf(requiredRole)
}

export function canCreateCourse(role: UserRole): boolean {
  return hasRole(role, 'INSTRUCTOR')
}

export function canManageUsers(role: UserRole): boolean {
  return hasRole(role, 'ADMIN')
}

export function canAccessAnalytics(role: UserRole): boolean {
  return hasRole(role, 'INSTRUCTOR')
}
