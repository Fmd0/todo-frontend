import type { AuthSession } from '@/types/auth'
import { isAuthSession } from './guards'

const AUTH_SESSION_KEY = 'todo-auth-session'

/** 旧版纯前端登录态，升级后不再读取，仅用于清理 */
const LEGACY_AUTH_USER_KEY = 'todo-auth-user'

function clearLegacySession(): void {
  try {
    window.localStorage.removeItem(LEGACY_AUTH_USER_KEY)
  } catch {
    // localStorage 不可用时无需处理
  }
}

export function readStoredSession(): AuthSession | null {
  if (typeof window === 'undefined') return null

  try {
    const raw = window.localStorage.getItem(AUTH_SESSION_KEY)
    if (!raw) {
      clearLegacySession()
      return null
    }

    const parsed: unknown = JSON.parse(raw)
    if (isAuthSession(parsed)) return parsed

    window.localStorage.removeItem(AUTH_SESSION_KEY)
    return null
  } catch {
    return null
  }
}

export function persistSession(session: AuthSession | null): void {
  if (typeof window === 'undefined') return

  try {
    clearLegacySession()
    if (session) {
      window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session))
      return
    }
    window.localStorage.removeItem(AUTH_SESSION_KEY)
  } catch {
    // localStorage 不可用时退回内存态
  }
}
