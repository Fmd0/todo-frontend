import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query'
import {
  fetchMallOverview,
  redeemMallItem,
} from '@/features/mall/mock-api'
import type { MallOverview, MallProfile } from '@/types/mall'

export const MALL_QUERY_ROOT = 'mall'

export const mallQueryKeys = {
  all: [MALL_QUERY_ROOT] as const,
}

export function useMallOverviewQuery(): UseQueryResult<MallOverview, Error> {
  return useQuery({
    queryKey: mallQueryKeys.all,
    queryFn: fetchMallOverview,
  })
}

/** 兑换成功后即时更新积分余额，商品的可兑换状态会立刻同步 */
export function useRedeemMallItem(): UseMutationResult<
  MallProfile,
  Error,
  string
> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (itemId: string) => redeemMallItem(itemId),
    onSuccess: (profile) => {
      queryClient.setQueryData<MallOverview>(
        mallQueryKeys.all,
        (current) => (current ? { ...current, profile } : current),
      )
    },
  })
}
