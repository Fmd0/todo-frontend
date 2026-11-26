import { useCallback } from 'react'
import { toast } from 'sonner'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { useSettleGuestTodoFocus } from '@/hooks/useTodos'
import { TOAST_MESSAGES } from '@/lib/constants'

/** 离开专注页时暂停并结算：访客写本地任务库，登录用户只提示专注接口未接入 */
export function useFocusLeave(): () => void {
  const user = useAuthStore((state) => state.user)
  const pauseFocus = useFocusSessionStore((state) => state.pause)
  const { mutate: settleGuestTodoFocus } = useSettleGuestTodoFocus()

  return useCallback(() => {
    const settlement = pauseFocus()
    const hasSettlement =
      settlement !== null &&
      (settlement.elapsedSeconds > 0 || settlement.complete)

    if (hasSettlement && user) {
      toast(TOAST_MESSAGES.pauseFocusUnavailable)
      return
    }

    if (hasSettlement) {
      settleGuestTodoFocus(
        {
          id: settlement.taskId,
          elapsedSeconds: settlement.elapsedSeconds,
          completed: settlement.complete,
        },
        {
          onError: () => toast.error('专注时间保存失败'),
        },
      )
    }
    toast('专注已暂停')
  }, [pauseFocus, settleGuestTodoFocus, user])
}
