import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { useSettleGuestTodoFocus } from '@/hooks/useTodos'
import { TOAST_MESSAGES } from '@/lib/constants'
import type { CompletedTaskNotice, FocusSettlement } from '@/types/focus'

/** 专注结算：访客写入本地任务库，登录用户的专注接口尚未接入，只做提示 */
export function useFocusSettlement(): {
  completedTask: CompletedTaskNotice | null
  handleSettlement: (settlement: FocusSettlement | null) => void
  clearCompletedTask: () => void
} {
  const user = useAuthStore((state) => state.user)
  const { mutate: settleGuestTodoFocus } = useSettleGuestTodoFocus()
  const stop = useFocusSessionStore((state) => state.stop)
  const [completedTask, setCompletedTask] =
    useState<CompletedTaskNotice | null>(null)

  const handleSettlement = useCallback(
    (settlement: FocusSettlement | null) => {
      if (!settlement) return
      if (settlement.elapsedSeconds <= 0 && !settlement.complete) return

      if (user) {
        toast(TOAST_MESSAGES.focusUnavailable)
        if (settlement.complete) stop()
        return
      }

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

      if (settlement.complete) {
        setCompletedTask({
          title: settlement.taskTitle,
          focusedSeconds: settlement.focusedSeconds,
        })
        stop()
      }
    },
    [settleGuestTodoFocus, stop, user],
  )

  return {
    completedTask,
    handleSettlement,
    clearCompletedTask: () => setCompletedTask(null),
  }
}
