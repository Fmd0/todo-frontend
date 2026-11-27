import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { todoQueryKeys } from '@/hooks/useTodos'
import { ApiError } from '@/lib/api-client'
import {
  isUnauthorizedError,
  notifyFocusError,
} from './focusErrors'
import { useFocusSessionStore } from './store/useFocusSessionStore'

const HEARTBEAT_MS = 10_000

/** 运行中固定每 10 秒心跳一次，并用服务端状态校正本地计时 */
export function useFocusHeartbeat(): void {
  const status = useFocusSessionStore((state) => state.status)
  const sessionId = useFocusSessionStore((state) => state.sessionId)
  const sendHeartbeat = useFocusSessionStore((state) => state.sendHeartbeat)
  const reset = useFocusSessionStore((state) => state.reset)
  const queryClient = useQueryClient()
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (status !== 'running' || !sessionId) return

    const timer = window.setInterval(() => {
      void sendHeartbeat()
        .then((session) => {
          if (!session || !mountedRef.current) return

          if (session.taskId) {
            void queryClient.invalidateQueries({ queryKey: todoQueryKeys.all })
          }

          if (session.status === 'completed' && !session.taskCompleted) {
            toast.success('本次专注已完成')
          } else if (session.status === 'timeout') {
            toast.error('专注已超时，已结束')
          } else if (session.status === 'terminated') {
            if (session.endReason === 'task_deleted') {
              toast.error('任务已被删除，专注已结束')
            } else if (session.endReason === 'new_session') {
              toast('当前专注已被新的专注替代')
            }
          }
        })
        .catch((error) => {
          if (!mountedRef.current || isUnauthorizedError(error)) return
          if (error instanceof ApiError && error.code === 'FOCUS_SESSION_NOT_FOUND') {
            reset()
            notifyFocusError(error)
          }
          // 网络错误不打断本地计时，下一次心跳继续重试
        })
    }, HEARTBEAT_MS)

    return () => window.clearInterval(timer)
  }, [status, sessionId, sendHeartbeat, reset, queryClient])
}
