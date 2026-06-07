import { createClerkClient } from '@clerk/backend'
import type { UserRole } from '@eduflow/types'

export function getClerkClient() {
  const secretKey = process.env.CLERK_SECRET_KEY
  if (!secretKey) throw new Error('CLERK_SECRET_KEY is not defined')
  return createClerkClient({ secretKey })
}

export async function getUserRole(clerkId: string): Promise<UserRole> {
  const clerk = getClerkClient()
  const user = await clerk.users.getUser(clerkId)
  const role = user.publicMetadata?.role as UserRole | undefined
  return role ?? 'STUDENT'
}

export async function setUserRole(clerkId: string, role: UserRole) {
  const clerk = getClerkClient()
  await clerk.users.updateUserMetadata(clerkId, {
    publicMetadata: { role },
  })
}

export function verifyServiceToken(token: string): boolean {
  const serviceSecret = process.env.SERVICE_SECRET
  if (!serviceSecret) throw new Error('SERVICE_SECRET is not defined')
  return token === serviceSecret
}
