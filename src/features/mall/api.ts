import { ApiError, apiRequest } from '@/lib/api-client'
import type {
  MallOverview,
  RedeemedGift,
  RedemptionResult,
} from '@/types/mall'
import {
  isMallOverview,
  isRedeemedGiftList,
  isRedemptionResult,
} from './guards'

function invalidResponse(): ApiError {
  return new ApiError({
    status: 0,
    code: 'INVALID_RESPONSE',
    message: '服务响应异常，请稍后重试',
  })
}

export async function fetchMallOverview(
  accessToken: string,
): Promise<MallOverview> {
  const payload = await apiRequest<unknown>('/api/mall/overview', {
    token: accessToken,
  })
  if (!isMallOverview(payload)) throw invalidResponse()
  return payload
}

export async function redeemMallItem(
  accessToken: string,
  itemId: string,
): Promise<RedemptionResult> {
  const payload = await apiRequest<unknown>(
    `/api/mall/items/${encodeURIComponent(itemId)}/redemptions`,
    {
      method: 'POST',
      token: accessToken,
    },
  )
  if (!isRedemptionResult(payload)) throw invalidResponse()
  return payload
}

export async function fetchRedemptions(
  accessToken: string,
): Promise<RedeemedGift[]> {
  const payload = await apiRequest<unknown>('/api/mall/redemptions', {
    token: accessToken,
  })
  if (!isRedeemedGiftList(payload)) throw invalidResponse()
  return payload
}
