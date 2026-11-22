import { endOfWeek, format, startOfWeek } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import {
  DAILY_ENTRIES,
  PARTICIPANT_COUNTS,
  WEEKLY_ENTRIES,
} from '@/features/leaderboard/mock-data'
import type {
  LeaderboardBoard,
  LeaderboardPeriod,
} from '@/types/leaderboard'

/** 模拟网络延迟（毫秒） */
const LATENCY_MS = 450

/** 榜单只展示前 10 名 */
const TOP_ENTRY_LIMIT = 10

function delay(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, LATENCY_MS)
  })
}

/** 日榜展示当天日期，周榜展示本周一至本周日 */
function buildPeriodLabel(period: LeaderboardPeriod): string {
  const now = new Date()
  if (period === 'daily') {
    return format(now, 'M月d日 EEEE', { locale: zhCN })
  }

  const weekStart = startOfWeek(now, { weekStartsOn: 1 })
  const weekEnd = endOfWeek(now, { weekStartsOn: 1 })
  return `${format(weekStart, 'M月d日', { locale: zhCN })} - ${format(weekEnd, 'M月d日', { locale: zhCN })}`
}

export async function fetchLeaderboard(
  period: LeaderboardPeriod,
): Promise<LeaderboardBoard> {
  await delay()

  const source = period === 'daily' ? DAILY_ENTRIES : WEEKLY_ENTRIES
  const rankedEntries = [...source]
    .sort((left, right) => right.focusMinutes - left.focusMinutes)
    .map((entry, index) => ({ ...entry, rank: index + 1 }))

  const currentUserIndex = rankedEntries.findIndex(
    (entry) => entry.isCurrentUser,
  )

  return {
    period,
    periodLabel: buildPeriodLabel(period),
    participantCount: PARTICIPANT_COUNTS[period],
    entries: rankedEntries.slice(0, TOP_ENTRY_LIMIT),
    currentUserEntry:
      currentUserIndex >= 0 ? rankedEntries[currentUserIndex] : undefined,
    currentUserPreviousEntry:
      currentUserIndex > 0 ? rankedEntries[currentUserIndex - 1] : undefined,
  }
}
