import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { fetchLeaderboard } from '@/features/leaderboard/mock-api'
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

export function useLeaderboardQuery(
  period: LeaderboardPeriod,
): UseQueryResult<LeaderboardBoard, Error> {
  return useQuery({
    queryKey: leaderboardQueryKeys.byPeriod(period),
    queryFn: () => fetchLeaderboard(period),
  })
}
