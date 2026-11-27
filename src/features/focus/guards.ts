import { isRecord } from '@/lib/api-client'
import type {
  ActiveFocusResponse,
  FocusEndReason,
  FocusServerStatus,
  FocusSession,
  FocusTask,
} from '@/types/focus'

const SERVER_STATUSES: readonly string[] = [
  'running',
  'paused',
  'completed',
  'terminated',
]

const END_REASONS: readonly string[] = [
  'normal',
  'user_terminated',
  'new_session',
  'task_deleted',
]

const ICON_TONES: readonly string[] = [
  'morning',
  'afternoon',
  'evening',
  'anytime',
  'neutral',
]

function isServerStatus(value: unknown): value is FocusServerStatus {
  return typeof value === 'string' && SERVER_STATUSES.includes(value)
}

function isEndReason(value: unknown): value is FocusEndReason {
  return typeof value === 'string' && END_REASONS.includes(value)
}

function isInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value)
}

export function isFocusSession(value: unknown): value is FocusSession {
  if (!isRecord(value)) return false

  return (
    typeof value.id === 'string' &&
    (value.taskId === null || typeof value.taskId === 'string') &&
    isServerStatus(value.status) &&
    isInteger(value.plannedSeconds) &&
    isInteger(value.accumulatedSeconds) &&
    typeof value.taskCompleted === 'boolean' &&
    typeof value.startedAt === 'string' &&
    (value.endedAt === null || typeof value.endedAt === 'string') &&
    (value.endReason === null || isEndReason(value.endReason)) &&
    typeof value.serverTime === 'string'
  )
}

function isFocusTask(value: unknown): value is FocusTask {
  if (!isRecord(value)) return false

  return (
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    (value.emoji === undefined || typeof value.emoji === 'string') &&
    typeof value.iconTone === 'string' &&
    ICON_TONES.includes(value.iconTone) &&
    isInteger(value.durationMinutes) &&
    isInteger(value.focusedSeconds) &&
    typeof value.completed === 'boolean'
  )
}

export function isActiveFocusResponse(
  value: unknown,
): value is ActiveFocusResponse {
  return (
    isRecord(value) &&
    (value.session === null || isFocusSession(value.session)) &&
    (value.task === null || isFocusTask(value.task))
  )
}
