import { create } from 'zustand'
import type { AuthUser } from '@/types/auth'

const AUTH_STORAGE_KEY = 'todo-auth-user'

function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' && typeof candidate.username === 'string'
  )
}

function readStoredUser(): AuthUser | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    return isAuthUser(parsed) ? parsed : null
  } catch {
    return null
  }
}

function persistUser(user: AuthUser | null): void {
  if (typeof window === 'undefined') return
  try {
    if (user) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
      return
    }
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
  } catch {
    // localStorage 不可用时退回内存态
  }
}

interface AuthState {
  user: AuthUser | null
  setUser: (user: AuthUser) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: readStoredUser(),
  setUser: (user) => {
    persistUser(user)
    set({ user })
  },
  logout: () => {
    persistUser(null)
    set({ user: null })
  },
}))
