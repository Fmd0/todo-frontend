import { create } from 'zustand'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { ApiError } from '@/lib/api-client'
import type {
  ActiveFocusResponse,
  CompletedTaskNotice,
  FocusServerStatus,
  FocusSession,
  FocusSessionStatus,
  FocusTask,
  FocusTaskInput,
} from '@/types/focus'
import {
  completeFocusSession,
  heartbeatFocusSession,
  pauseFocusSession,
  resumeFocusSession,
  startFocusSession,
  terminateFocusSession,
} from '../api'

interface FocusSessionState {
  status: FocusSessionStatus
  sessionId: string | null
  task: FocusTask | null
  plannedSeconds: number
  accumulatedSeconds: number
  remainingMs: number
  totalMs: number
  /** 服务端 startedAt 的时间戳，用于展示开始时间 */
  startedAt: number | null
  /** 服务端时钟下的计划结束时间，倒计时按它换算 */
  endsAt: number | null
  /** 服务端时间 - 本地时间，用于按 serverTime 校正倒计时 */
  serverOffsetMs: number
  /** 最近一次已应用响应的 serverTime，避免旧响应覆盖新状态 */
  lastServerTimeMs: number
  taskCompleted: boolean
  isBusy: boolean
  completedTask: CompletedTaskNotice | null
  startFreeFocus: (minutes: number) => Promise<FocusSession | null>
  startTaskFocus: (task: FocusTaskInput) => Promise<FocusSession | null>
  sendHeartbeat: () => Promise<FocusSession | null>
  pause: () => Promise<FocusSession | null>
  resume: () => Promise<FocusSession | null>
  terminate: () => Promise<FocusSession | null>
  complete: () => Promise<FocusSession | null>
  updateRemaining: (remainingMs: number) => void
  /** 进入专注页时用 GET /active 的结果恢复会话 */
  restoreActive: (active: ActiveFocusResponse) => void
  reset: () => void
  clearCompletedTask: () => void
}

const INITIAL_STATE = {
  status: 'idle' as const,
  sessionId: null,
  task: null,
  plannedSeconds: 0,
  accumulatedSeconds: 0,
  remainingMs: 0,
  totalMs: 0,
  startedAt: null,
  endsAt: null,
  serverOffsetMs: 0,
  lastServerTimeMs: 0,
  taskCompleted: false,
  isBusy: false,
  completedTask: null,
}

function isActiveStatus(
  status: FocusServerStatus,
): status is 'running' | 'paused' {
  return status === 'running' || status === 'paused'
}

function tokenOrThrow(): string {
  const accessToken = useAuthStore.getState().accessToken
  if (!accessToken) {
    throw new ApiError({
      status: 401,
      code: 'UNAUTHORIZED',
      message: '登录已失效，请重新登录',
    })
  }
  return accessToken
}

export const useFocusSessionStore = create<FocusSessionState>((set, get) => {
  function applyActive(session: FocusSession, task: FocusTask | null): void {
    const receivedAt = Date.now()
    const serverTimeMs = Date.parse(session.serverTime)
    const remainingMs = Math.max(
      0,
      (session.plannedSeconds - session.accumulatedSeconds) * 1000,
    )

    set({
      status: session.status === 'paused' ? 'paused' : 'running',
      sessionId: session.id,
      task: task ? { ...task, completed: session.taskCompleted } : null,
      plannedSeconds: session.plannedSeconds,
      accumulatedSeconds: session.accumulatedSeconds,
      remainingMs,
      totalMs: session.plannedSeconds * 1000,
      startedAt: Date.parse(session.startedAt),
      endsAt: serverTimeMs + remainingMs,
      serverOffsetMs: serverTimeMs - receivedAt,
      lastServerTimeMs: serverTimeMs,
      taskCompleted: session.taskCompleted,
      completedTask: null,
    })
  }

  function applyTerminal(session: FocusSession, task: FocusTask | null): void {
    const completedTask =
      task !== null && session.taskCompleted
        ? {
            title: task.title,
            focusedSeconds: task.focusedSeconds + session.accumulatedSeconds,
          }
        : get().completedTask

    set({
      ...INITIAL_STATE,
      lastServerTimeMs: Date.parse(session.serverTime),
      taskCompleted: session.taskCompleted,
      completedTask,
    })
  }

  function apply(session: FocusSession, task: FocusTask | null): void {
    if (isActiveStatus(session.status)) {
      applyActive(session, task)
      return
    }
    applyTerminal(session, task)
  }

  function fail(error: unknown): never {
    // 登录态失效时立即停止本地计时，后续由全局 401 处理清理登录态
    if (error instanceof ApiError && error.status === 401) get().reset()
    throw error
  }

  return {
    ...INITIAL_STATE,

    startFreeFocus: async (minutes) => {
      if (get().isBusy) return null
      set({ isBusy: true })
      try {
        const normalized = Math.min(60, Math.max(1, Math.round(minutes)))
        const session = await startFocusSession(tokenOrThrow(), {
          plannedSeconds: normalized * 60,
        })
        apply(session, null)
        return session
      } catch (error) {
        fail(error)
      } finally {
        set({ isBusy: false })
      }
    },

    startTaskFocus: async (task) => {
      if (get().isBusy) return null
      set({ isBusy: true })
      try {
        const remainingSeconds = Math.max(
          1,
          task.durationMinutes * 60 - task.focusedSeconds,
        )
        const session = await startFocusSession(tokenOrThrow(), {
          taskId: task.id,
          plannedSeconds: remainingSeconds,
        })
        apply(session, { ...task, completed: false })
        return session
      } catch (error) {
        fail(error)
      } finally {
        set({ isBusy: false })
      }
    },

    sendHeartbeat: async () => {
      const state = get()
      if (!state.sessionId || state.status !== 'running' || state.isBusy) {
        return null
      }

      const sessionId = state.sessionId
      try {
        const session = await heartbeatFocusSession(tokenOrThrow(), sessionId)
        const current = get()
        // 心跳返回期间用户可能已暂停/终止，过期响应不能把状态改回 running
        if (current.sessionId !== sessionId) return session
        if (current.status === 'idle') return session
        if (current.status === 'paused' && session.status === 'running') {
          return session
        }
        // 并发心跳乱序返回时，已累计秒数不能回退
        if (
          (session.status === 'running' || session.status === 'paused') &&
          session.accumulatedSeconds < current.accumulatedSeconds
        ) {
          return session
        }
        apply(session, current.task)
        return session
      } catch (error) {
        fail(error)
      }
    },

    pause: async () => {
      const state = get()
      if (!state.sessionId || state.status !== 'running' || state.isBusy) {
        return null
      }

      const sessionId = state.sessionId
      set({ isBusy: true })
      try {
        const session = await pauseFocusSession(tokenOrThrow(), sessionId)
        if (get().sessionId === sessionId) apply(session, get().task)
        return session
      } catch (error) {
        fail(error)
      } finally {
        set({ isBusy: false })
      }
    },

    resume: async () => {
      const state = get()
      if (!state.sessionId || state.status !== 'paused' || state.isBusy) {
        return null
      }

      const sessionId = state.sessionId
      set({ isBusy: true })
      try {
        const session = await resumeFocusSession(tokenOrThrow(), sessionId)
        if (get().sessionId === sessionId) apply(session, get().task)
        return session
      } catch (error) {
        fail(error)
      } finally {
        set({ isBusy: false })
      }
    },

    terminate: async () => {
      const state = get()
      if (!state.sessionId || state.isBusy) return null

      const sessionId = state.sessionId
      set({ isBusy: true })
      try {
        const session = await terminateFocusSession(tokenOrThrow(), sessionId)
        if (get().sessionId === sessionId) apply(session, get().task)
        return session
      } catch (error) {
        fail(error)
      } finally {
        set({ isBusy: false })
      }
    },

    complete: async () => {
      const state = get()
      if (!state.sessionId || state.status !== 'running' || state.isBusy) {
        return null
      }

      const sessionId = state.sessionId
      set({ isBusy: true })
      try {
        const session = await completeFocusSession(tokenOrThrow(), sessionId)
        if (get().sessionId === sessionId) apply(session, get().task)
        return session
      } catch (error) {
        fail(error)
      } finally {
        set({ isBusy: false })
      }
    },

    updateRemaining: (remainingMs) => {
      set({ remainingMs: Math.max(0, remainingMs) })
    },

    restoreActive: (active) => {
      const { session, task } = active

      if (!session) {
        if (get().status === 'idle' && get().sessionId === null) return
        get().reset()
        return
      }

      const current = get()
      const serverTimeMs = Date.parse(session.serverTime)
      // 刷新时本地为空，正常应用；本地已有更新状态时，旧 active 快照不能覆盖
      if (serverTimeMs < current.lastServerTimeMs) return
      if (
        current.sessionId === session.id &&
        current.accumulatedSeconds > session.accumulatedSeconds
      ) {
        return
      }

      // task = null 且 session 带 taskId：任务已被删除，不展示旧标题
      const snapshot =
        task ??
        (session.taskId
          ? {
              id: session.taskId,
              title: '任务已不存在',
              emoji: '⚠️',
              iconTone: 'neutral' as const,
              durationMinutes: Math.max(
                1,
                Math.round(session.plannedSeconds / 60),
              ),
              focusedSeconds: 0,
              completed: session.taskCompleted,
            }
          : null)

      apply(session, snapshot)
    },

    reset: () => {
      set({ ...INITIAL_STATE })
    },

    clearCompletedTask: () => {
      set({ completedTask: null })
    },
  }
})
