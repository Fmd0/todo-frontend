import { isRecord } from '@/lib/api-client'
import type {
  DailyFocusDay,
  FocusStreak,
  WeeklyFocusStats,
} from '@/types/profile'

function isInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value)
}

function isDailyFocusDay(value: unknown): value is DailyFocusDay {
  return (
    isRecord(value) &&
    typeof value.date === 'string' &&
    isInteger(value.focusSeconds) &&
    isInteger(value.focusMinutes)
  )
}

export function isWeeklyFocusStats(value: unknown): value is WeeklyFocusStats {
  if (!isRecord(value)) return false

  return (
    typeof value.weekStart === 'string' &&
    typeof value.weekEnd === 'string' &&
    isInteger(value.totalSeconds) &&
    isInteger(value.totalMinutes) &&
    isInteger(value.previousWeekTotalSeconds) &&
    Array.isArray(value.days) &&
    value.days.every(isDailyFocusDay)
  )
}

export function isFocusStreak(value: unknown): value is FocusStreak {
  if (!isRecord(value)) return false

  return (
    isInteger(value.currentStreakDays) &&
    (value.lastQualifiedDate === null ||
      typeof value.lastQualifiedDate === 'string') &&
    isInteger(value.todayFocusSeconds) &&
    typeof value.todayQualified === 'boolean' &&
    isInteger(value.todayTargetSeconds)
  )
}
