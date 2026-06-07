export type UserRole =
  | 'STUDENT'
  | 'INSTRUCTOR'
  | 'TEACHING_ASSISTANT'
  | 'ADMIN'
  | 'TUTOR'
  | 'ORG_ADMIN'

export type User = {
  id: string
  clerkId: string
  email: string
  name: string
  role: UserRole
  avatarUrl?: string
  createdAt: Date
  updatedAt: Date
}
