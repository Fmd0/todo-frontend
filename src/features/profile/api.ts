import { ApiError, apiRequest } from '@/lib/api-client'
import type { FocusStreak, WeeklyFocusStats } from '@/types/profile'
import { isFocusStreak, isWeeklyFocusStats } from './guards'

function invalidResponse(): ApiError {
  return new ApiError({
    status: 0,
    code: 'INVALID_RESPONSE',
    message: '服务响应异常，请稍后重试',
  })
}

export async function fetchWeeklyFocusStats(
  accessToken: string,
): Promise<WeeklyFocusStats> {
  const payload = await apiRequest<unknown>(
    '/api/users/me/focus-stats/weekly',
    { token: accessToken },
  )
  if (!isWeeklyFocusStats(payload)) throw invalidResponse()
  return payload
}

export async function fetchFocusStreak(
  accessToken: string,
): Promise<FocusStreak> {
  const payload = await apiRequest<unknown>('/api/users/me/focus-streak', {
    token: accessToken,
  })
  if (!isFocusStreak(payload)) throw invalidResponse()
  return payload
}
