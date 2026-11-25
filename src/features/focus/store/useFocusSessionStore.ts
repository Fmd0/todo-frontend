import { create } from 'zustand'
import type {
  FocusSessionStatus,
  FocusSettlement,
  FocusTask,
  FocusTaskInput,
} from '@/types/focus'

interface FocusSessionState {
  status: FocusSessionStatus
  task: FocusTask | null
  remainingMs: number
  totalMs: number
  startedAt: number | null
  endsAt: number | null
  /** 当前 running 片段尚未结算的起点 */
  unsettledStartedAt: number | null
  startFreeFocus: (minutes: number) => void
  startTaskFocus: (task: FocusTaskInput) => void
  updateRemaining: (remainingMs: number) => void
  pause: () => FocusSettlement | null
  resume: () => void
  stop: () => FocusSettlement | null
  complete: () => FocusSettlement | null
}

interface SettlementResult {
  task: FocusTask
  settlement: FocusSettlement
}

function settleRunning(
  task: FocusTask | null,
  unsettledStartedAt: number | null,
  endsAt: number | null,
  complete: boolean,
): SettlementResult | null {
  if (!task || unsettledStartedAt === null) return null

  const now = Date.now()
  const effectiveEnd = Math.min(now, endsAt ?? now)
  const elapsedSeconds = Math.max(
    0,
    Math.round((effectiveEnd - unsettledStartedAt) / 1000),
  )
  const focusedSeconds = task.focusedSeconds + elapsedSeconds

  return {
    task: {
      ...task,
      focusedSeconds,
      completed: complete || task.completed,
    },
    settlement: {
      taskId: task.id,
      occurrenceDate: task.occurrenceDate,
      taskTitle: task.title,
      elapsedSeconds,
      focusedSeconds,
      complete,
    },
  }
}

const IDLE_STATE = {
  status: 'idle' as const,
  task: null,
  remainingMs: 0,
  totalMs: 0,
  startedAt: null,
  endsAt: null,
  unsettledStartedAt: null,
}

export const useFocusSessionStore = create<FocusSessionState>((set, get) => ({
  ...IDLE_STATE,

  startFreeFocus: (minutes) => {
    const durationMs = Math.max(1, Math.round(minutes)) * 60_000
    const now = Date.now()
    set({
      status: 'running',
      task: null,
      remainingMs: durationMs,
      totalMs: durationMs,
      startedAt: now,
      endsAt: now + durationMs,
      unsettledStartedAt: now,
    })
  },

  startTaskFocus: (task) => {
    const requiredSeconds = task.durationMinutes * 60
    const remainingSeconds = Math.max(1, requiredSeconds - task.focusedSeconds)
    const durationMs = remainingSeconds * 1000
    const now = Date.now()
    set({
      status: 'running',
      task: { ...task, completed: false },
      remainingMs: durationMs,
      totalMs: durationMs,
      startedAt: now,
      endsAt: now + durationMs,
      unsettledStartedAt: now,
    })
  },

  updateRemaining: (remainingMs) => {
    set({ remainingMs: Math.max(0, remainingMs) })
  },

  pause: () => {
    const state = get()
    if (state.status !== 'running') return null

    const now = Date.now()
    const ended = state.endsAt !== null && now >= state.endsAt
    const result = settleRunning(
      state.task,
      state.unsettledStartedAt,
      state.endsAt,
      ended,
    )

    set({
      status: 'paused',
      task: result?.task ?? state.task,
      remainingMs: Math.max(0, (state.endsAt ?? now) - now),
      unsettledStartedAt: null,
    })
    return result?.settlement ?? null
  },

  resume: () => {
    const state = get()
    if (state.status !== 'paused' || state.remainingMs <= 0) return

    const now = Date.now()
    set({
      status: 'running',
      startedAt: now,
      endsAt: now + state.remainingMs,
      unsettledStartedAt: now,
    })
  },

  stop: () => {
    const state = get()
    if (state.status === 'idle') return null

    let settlement: FocusSettlement | null = null
    if (state.status === 'running') {
      const now = Date.now()
      const ended = state.endsAt !== null && now >= state.endsAt
      const result = settleRunning(
        state.task,
        state.unsettledStartedAt,
        state.endsAt,
        ended,
      )
      settlement = result?.settlement ?? null
    }

    set({ ...IDLE_STATE })
    return settlement
  },

  complete: () => {
    const state = get()
    if (state.status !== 'running') return null

    const result = settleRunning(
      state.task,
      state.unsettledStartedAt,
      state.endsAt,
      true,
    )
    set({
      status: 'paused',
      task: result?.task ?? state.task,
      remainingMs: 0,
      unsettledStartedAt: null,
    })
    return result?.settlement ?? null
  },
}))
