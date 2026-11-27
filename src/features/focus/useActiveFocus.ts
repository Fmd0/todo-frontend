import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import type { ActiveFocusResponse } from '@/types/focus'
import { fetchActiveFocusSession } from './api'
import { useFocusSessionStore } from './store/useFocusSessionStore'

export const FOCUS_QUERY_ROOT = 'focus'

export const focusQueryKeys = {
  all: [FOCUS_QUERY_ROOT] as const,
  active: [FOCUS_QUERY_ROOT, 'active'] as const,
}

/** 打开专注页时查询一次当前活跃会话；离开页面后缓存立即释放 */
export function useActiveFocusQuery(): UseQueryResult<
  ActiveFocusResponse,
  Error
> {
  const accessToken = useAuthStore((state) => state.accessToken)

  return useQuery({
    queryKey: focusQueryKeys.active,
    queryFn: async () => {
      if (!accessToken) throw new Error('登录已失效，请重新登录')
      const response = await fetchActiveFocusSession(accessToken)
      // 查询结果直接写回专注 store，页面只负责渲染恢复后的状态
      useFocusSessionStore.getState().restoreActive(response)
      return response
    },
    enabled: Boolean(accessToken),
    staleTime: Infinity,
    gcTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
}
