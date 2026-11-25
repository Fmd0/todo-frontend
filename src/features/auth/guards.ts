import { isRecord } from '@/lib/api-client'
import type { AuthSession, AuthUser } from '@/types/auth'

export function isAuthUser(value: unknown): value is AuthUser {
  if (!isRecord(value)) return false

  return (
    typeof value.id === 'string' &&
    typeof value.username === 'string' &&
    typeof value.nickname === 'string' &&
    typeof value.avatarId === 'string' &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string'
  )
}

export function isAuthSession(value: unknown): value is AuthSession {
  return (
    isRecord(value) &&
    typeof value.accessToken === 'string' &&
    isAuthUser(value.user)
  )
}
