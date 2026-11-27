import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'
import { toast } from 'sonner'
import { todoQueryKeys } from '@/hooks/useTodos'
import { notifyFocusError } from './focusErrors'
import { useFocusSessionStore } from './store/useFocusSessionStore'

/** 离开专注页时暂停：后端保留 paused 会话，任务进度立即刷新 */
export function useFocusLeave(): () => Promise<void> {
  const status = useFocusSessionStore((state) => state.status)
  const pause = useFocusSessionStore((state) => state.pause)
  const clearCompletedTask = useFocusSessionStore(
    (state) => state.clearCompletedTask,
  )
  const queryClient = useQueryClient()

  return useCallback(async () => {
    if (status !== 'running') {
      toast('专注已暂停')
      return
    }

    try {
      const session = await pause()
      if (session?.taskId) {
        await queryClient.invalidateQueries({ queryKey: todoQueryKeys.all })
      }

      if (session?.status === 'completed') {
        toast.success(session.taskCompleted ? '任务已完成' : '本次专注已完成')
        if (session.taskCompleted) clearCompletedTask()
        return
      }
      if (session?.status === 'timeout') {
        toast.error('专注已超时，已结束')
        return
      }
      if (session?.status === 'terminated') {
        if (session.endReason === 'task_deleted') {
          toast.error('任务已被删除，专注已结束')
        } else if (session.endReason === 'new_session') {
          toast('当前专注已被新的专注替代')
        } else {
          toast('专注已暂停')
        }
        return
      }

      toast('专注已暂停')
    } catch (error) {
      notifyFocusError(error, '暂停失败')
    }
  }, [status, pause, clearCompletedTask, queryClient])
}
