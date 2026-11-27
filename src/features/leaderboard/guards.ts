import { isRecord } from '@/lib/api-client'
import type {
  LeaderboardBoard,
  LeaderboardEntry,
  LeaderboardPeriod,
} from '@/types/leaderboard'

const PERIODS: readonly string[] = ['daily', 'weekly']

function isPeriod(value: unknown): value is LeaderboardPeriod {
  return typeof value === 'string' && PERIODS.includes(value)
}

function isInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value)
}

function isEntry(value: unknown): value is LeaderboardEntry {
  return (
    isRecord(value) &&
    typeof value.userId === 'string' &&
    isInteger(value.rank) &&
    typeof value.nickname === 'string' &&
    typeof value.avatarId === 'string' &&
    isInteger(value.focusSeconds) &&
    isInteger(value.focusMinutes) &&
    typeof value.isCurrentUser === 'boolean'
  )
}

export function isLeaderboardBoard(value: unknown): value is LeaderboardBoard {
  if (!isRecord(value)) return false

  return (
    isPeriod(value.period) &&
    typeof value.periodLabel === 'string' &&
    isInteger(value.participantCount) &&
    Array.isArray(value.entries) &&
    value.entries.every(isEntry) &&
    (value.currentUserEntry === undefined || isEntry(value.currentUserEntry)) &&
    (value.currentUserPreviousEntry === undefined ||
      isEntry(value.currentUserPreviousEntry))
  )
}
