import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { fetchLeaderboard } from '@/features/leaderboard/api'
import type {
  LeaderboardBoard,
  LeaderboardPeriod,
} from '@/types/leaderboard'

export const LEADERBOARD_QUERY_ROOT = 'leaderboard'

export const leaderboardQueryKeys = {
  all: [LEADERBOARD_QUERY_ROOT] as const,
  byPeriod: (period: LeaderboardPeriod) =>
    [LEADERBOARD_QUERY_ROOT, period] as const,
}

/** 刷新周期与后端定时任务一致：页面停留时每 20 秒重新读取缓存 */
const REFRESH_INTERVAL_MS = 20_000

export function useLeaderboardQuery(
  period: LeaderboardPeriod,
): UseQueryResult<LeaderboardBoard, Error> {
  const accessToken = useAuthStore((state) => state.accessToken)

  return useQuery({
    queryKey: leaderboardQueryKeys.byPeriod(period),
    queryFn: () => {
      if (!accessToken) throw new Error('登录已失效，请重新登录')
      return fetchLeaderboard(accessToken, period)
    },
    enabled: Boolean(accessToken),
    // 切换日榜/周榜时立即重新读取，不复用 30 秒的全局 staleTime
    staleTime: 0,
    refetchInterval: REFRESH_INTERVAL_MS,
    refetchOnWindowFocus: true,
  })
}
