import { create } from 'zustand'
import { ApiError } from '@/lib/api-client'
import type { AuthSession, AuthUser } from '@/types/auth'
import { fetchCurrentUser } from '../api'
import { persistSession, readStoredSession } from '../session-storage'

const storedSession = readStoredSession()

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  /** 本地有令牌时，等待 GET /api/users/me 校验完成前为 false */
  sessionReady: boolean
  setSession: (session: AuthSession) => void
  updateUser: (user: AuthUser) => void
  logout: () => void
  restoreSession: () => Promise<void>
}

/** 应用启动时的会话恢复只跑一次，避免 StrictMode 或重复调用重复请求 */
let restorePromise: Promise<void> | null = null

export const useAuthStore = create<AuthState>((set, get) => ({
  user: storedSession?.user ?? null,
  accessToken: storedSession?.accessToken ?? null,
  sessionReady: storedSession === null,

  setSession: (session) => {
    persistSession(session)
    set({
      user: session.user,
      accessToken: session.accessToken,
      sessionReady: true,
    })
  },

  updateUser: (user) => {
    const accessToken = get().accessToken
    if (!accessToken) return

    persistSession({ accessToken, user })
    set({ user })
  },

  logout: () => {
    persistSession(null)
    set({ user: null, accessToken: null, sessionReady: true })
  },

  restoreSession: () => {
    const accessToken = get().accessToken
    if (!accessToken) {
      set({ sessionReady: true })
      return Promise.resolve()
    }
    if (restorePromise) return restorePromise

    restorePromise = (async () => {
      try {
        const user = await fetchCurrentUser(accessToken)
        get().updateUser(user)
      } catch (error) {
        // 令牌无效或过期时按未登录处理；网络错误保留本地登录态
        if (error instanceof ApiError && error.status === 401) {
          get().logout()
        }
      } finally {
        restorePromise = null
        set({ sessionReady: true })
      }
    })()

    return restorePromise
  },
}))
