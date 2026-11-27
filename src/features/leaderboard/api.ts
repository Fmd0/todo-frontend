import { ApiError, apiRequest } from '@/lib/api-client'
import type { LeaderboardBoard, LeaderboardPeriod } from '@/types/leaderboard'
import { isLeaderboardBoard } from './guards'

export async function fetchLeaderboard(
  accessToken: string,
  period: LeaderboardPeriod,
): Promise<LeaderboardBoard> {
  const payload = await apiRequest<unknown>(
    `/api/leaderboard?period=${period}`,
    { token: accessToken },
  )
  if (!isLeaderboardBoard(payload)) {
    throw new ApiError({
      status: 0,
      code: 'INVALID_RESPONSE',
      message: '服务响应异常，请稍后重试',
    })
  }
  return payload
}
