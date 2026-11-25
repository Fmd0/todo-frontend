import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { useSettleTodoFocus } from '@/hooks/useTodos'
import type { CompletedTaskNotice, FocusSettlement } from '@/types/focus'

/** 专注结算：暂停 / 结束 / 计时完成时写入任务，并在任务完成时切换回准备态 */
export function useFocusSettlement(): {
  completedTask: CompletedTaskNotice | null
  handleSettlement: (settlement: FocusSettlement | null) => void
  clearCompletedTask: () => void
} {
  const { mutate: settleTodoFocus } = useSettleTodoFocus()
  const stop = useFocusSessionStore((state) => state.stop)
  const [completedTask, setCompletedTask] =
    useState<CompletedTaskNotice | null>(null)

  const handleSettlement = useCallback(
    (settlement: FocusSettlement | null) => {
      if (!settlement) return
      if (settlement.elapsedSeconds <= 0 && !settlement.complete) return

      settleTodoFocus(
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
    [settleTodoFocus, stop],
  )

  return {
    completedTask,
    handleSettlement,
    clearCompletedTask: () => setCompletedTask(null),
  }
}
