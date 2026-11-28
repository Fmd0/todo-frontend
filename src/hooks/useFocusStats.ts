import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { fetchFocusStreak, fetchWeeklyFocusStats } from '@/features/profile/api'
import type { FocusStreak, WeeklyFocusStats } from '@/types/profile'

export const FOCUS_STATS_QUERY_ROOT = 'focus-stats'

export const focusStatsQueryKeys = {
  all: [FOCUS_STATS_QUERY_ROOT] as const,
  weekly: (owner: string) =>
    [FOCUS_STATS_QUERY_ROOT, 'weekly', owner] as const,
  streak: (owner: string) =>
    [FOCUS_STATS_QUERY_ROOT, 'streak', owner] as const,
}

/** 未登录时禁用查询；key 带用户 ID，退出后不会复用上一个用户的数据 */
function useFocusStatsSource(): {
  owner: string | null
  accessToken: string | null
} {
  const user = useAuthStore((state) => state.user)
  const accessToken = useAuthStore((state) => state.accessToken)
  if (user && accessToken) return { owner: user.id, accessToken }
  return { owner: null, accessToken: null }
}

export function useWeeklyFocusQuery(): UseQueryResult<WeeklyFocusStats, Error> {
  const { owner, accessToken } = useFocusStatsSource()

  return useQuery({
    queryKey: focusStatsQueryKeys.weekly(owner ?? 'guest'),
    queryFn: () => {
      if (!accessToken) throw new Error('登录已失效，请重新登录')
      return fetchWeeklyFocusStats(accessToken)
    },
    enabled: Boolean(owner && accessToken),
    // 专注结算与积分/天数最终一致，进入页面时重新读取
    staleTime: 0,
  })
}

export function useFocusStreakQuery(): UseQueryResult<FocusStreak, Error> {
  const { owner, accessToken } = useFocusStatsSource()

  return useQuery({
    queryKey: focusStatsQueryKeys.streak(owner ?? 'guest'),
    queryFn: () => {
      if (!accessToken) throw new Error('登录已失效，请重新登录')
      return fetchFocusStreak(accessToken)
    },
    enabled: Boolean(owner && accessToken),
    staleTime: 0,
  })
}
