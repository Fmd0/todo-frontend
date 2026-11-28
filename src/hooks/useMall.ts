import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import {
  fetchMallOverview,
  fetchRedemptions,
  redeemMallItem,
} from '@/features/mall/api'
import type {
  MallOverview,
  RedeemedGift,
  RedemptionResult,
} from '@/types/mall'

export const MALL_QUERY_ROOT = 'mall'

export const mallQueryKeys = {
  all: [MALL_QUERY_ROOT] as const,
  overview: [MALL_QUERY_ROOT, 'overview'] as const,
  redemptions: [MALL_QUERY_ROOT, 'redemptions'] as const,
}

function tokenOrThrow(accessToken: string | null): string {
  if (!accessToken) throw new Error('登录已失效，请重新登录')
  return accessToken
}

function useMallToken(): string | null {
  return useAuthStore((state) => state.accessToken)
}

export function useMallOverviewQuery(): UseQueryResult<MallOverview, Error> {
  const accessToken = useMallToken()
  return useQuery({
    queryKey: mallQueryKeys.overview,
    queryFn: () => fetchMallOverview(tokenOrThrow(accessToken)),
    enabled: Boolean(accessToken),
    // 专注奖励经 Kafka 最终一致，进入商城时重新读取最新余额
    staleTime: 0,
  })
}

export function useRedemptionsQuery(): UseQueryResult<RedeemedGift[], Error> {
  const accessToken = useMallToken()
  return useQuery({
    queryKey: mallQueryKeys.redemptions,
    queryFn: () => fetchRedemptions(tokenOrThrow(accessToken)),
    enabled: Boolean(accessToken),
  })
}

/** 兑换成功后用响应直接更新余额与历史，不需要再次查询 */
export function useRedeemMallItem(): UseMutationResult<
  RedemptionResult,
  Error,
  string
> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (itemId: string) =>
      redeemMallItem(tokenOrThrow(useAuthStore.getState().accessToken), itemId),
    onSuccess: (result) => {
      queryClient.setQueryData<MallOverview>(
        mallQueryKeys.overview,
        (current) =>
          current ? { ...current, profile: result.profile } : current,
      )
      queryClient.setQueryData<RedeemedGift[]>(
        mallQueryKeys.redemptions,
        (current) =>
          current ? [result.redemption, ...current] : current,
      )
    },
    onError: () => {
      // 兑换失败可能因为余额或礼品价格变化，刷新一次概况
      void queryClient.invalidateQueries({ queryKey: mallQueryKeys.overview })
    },
  })
}
