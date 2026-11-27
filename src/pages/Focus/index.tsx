import { LoaderCircle, RefreshCw, TimerReset } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { FocusRingInput } from '@/features/focus/components/FocusRingInput'
import { FocusSessionVisual } from '@/features/focus/components/FocusSessionVisual'
import { FocusTaskCard } from '@/features/focus/components/FocusTaskCard'
import { TaskCompleteDialog } from '@/features/focus/components/TaskCompleteDialog'
import {
  isFocusNotCompleteError,
  notifyFocusError,
} from '@/features/focus/focusErrors'
import { formatFocusClock, formatFocusCountdown } from '@/features/focus/focusFormat'
import { useActiveFocusQuery } from '@/features/focus/useActiveFocus'
import { useFocusHeartbeat } from '@/features/focus/useFocusHeartbeat'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { todoQueryKeys } from '@/hooks/useTodos'
import type { FocusSession } from '@/types/focus'

const DEFAULT_MINUTES = 15

/** 专注模式：准备专注 / 专注中（含任务专注与自由专注） */
function Focus() {
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES)
  const [confirmingEnd, setConfirmingEnd] = useState(false)
  const queryClient = useQueryClient()
  const activeQuery = useActiveFocusQuery()
  useFocusHeartbeat()

  const status = useFocusSessionStore((state) => state.status)
  const hasLocalSession = useFocusSessionStore(
    (state) => state.sessionId !== null,
  )
  const task = useFocusSessionStore((state) => state.task)
  const remainingMs = useFocusSessionStore((state) => state.remainingMs)
  const totalMs = useFocusSessionStore((state) => state.totalMs)
  const startedAt = useFocusSessionStore((state) => state.startedAt)
  const endsAt = useFocusSessionStore((state) => state.endsAt)
  const serverOffsetMs = useFocusSessionStore((state) => state.serverOffsetMs)
  const isBusy = useFocusSessionStore((state) => state.isBusy)
  const completedTask = useFocusSessionStore((state) => state.completedTask)
  const startFreeFocus = useFocusSessionStore((state) => state.startFreeFocus)
  const updateRemaining = useFocusSessionStore((state) => state.updateRemaining)
  const pause = useFocusSessionStore((state) => state.pause)
  const resume = useFocusSessionStore((state) => state.resume)
  const terminate = useFocusSessionStore((state) => state.terminate)
  const complete = useFocusSessionStore((state) => state.complete)
  const sendHeartbeat = useFocusSessionStore((state) => state.sendHeartbeat)
  const clearCompletedTask = useFocusSessionStore(
    (state) => state.clearCompletedTask,
  )

  // 进入专注页必须查询一次活跃会话，useActiveFocusQuery 会把结果写回 store
  const isRestoring = !hasLocalSession && activeQuery.isPending

  const invalidateTasks = useCallback((): void => {
    void queryClient.invalidateQueries({ queryKey: todoQueryKeys.all })
  }, [queryClient])

  const notifySessionResult = useCallback(
    (
      session: FocusSession | null,
      action: 'pause' | 'resume' | 'terminate' | 'complete',
    ): void => {
      if (!session) return

      if (session.status === 'completed') {
        // taskCompleted = true 时由完成弹窗提示，避免重复
        if (!session.taskCompleted) toast.success('本次专注已完成')
        return
      }
      if (session.status === 'terminated') {
        if (session.endReason === 'task_deleted') {
          toast.error('任务已被删除，专注已结束')
        } else if (session.endReason === 'new_session') {
          toast('当前专注已被新的专注替代')
        } else if (action === 'terminate' && !session.taskCompleted) {
          toast('已结束专注')
        }
      }
    },
    [],
  )

  const handleCountdownComplete = useCallback(async (): Promise<void> => {
    try {
      const session = await complete()
      if (session?.taskId) invalidateTasks()
      notifySessionResult(session, 'complete')
    } catch (error) {
      if (isFocusNotCompleteError(error)) {
        toast('专注时间未完成，请继续专注')
      } else {
        notifyFocusError(error, '完成专注失败')
      }
      // 与服务端重新对齐剩余时间，避免本地倒计时提前归零后卡住
      try {
        await sendHeartbeat()
      } catch {
        // 保持当前界面，用户仍可暂停或结束
      }
    }
  }, [complete, invalidateTasks, notifySessionResult, sendHeartbeat])

  useEffect(() => {
    if (status !== 'running' || endsAt === null) return

    const deadline = endsAt
    const offset = serverOffsetMs
    let frame = 0
    let completing = false

    function tick(): void {
      const left = Math.max(0, deadline - (Date.now() + offset))
      updateRemaining(left)
      if (left === 0) {
        if (!completing) {
          completing = true
          void handleCountdownComplete()
        }
        return
      }
      frame = window.requestAnimationFrame(tick)
    }

    tick()
    return () => window.cancelAnimationFrame(frame)
  }, [
    status,
    endsAt,
    serverOffsetMs,
    updateRemaining,
    handleCountdownComplete,
  ])

  const isActive = status !== 'idle'
  const progress =
    totalMs > 0
      ? Math.min(1, Math.max(0, (totalMs - remainingMs) / totalMs))
      : 0

  async function handleStart(): Promise<void> {
    if (isBusy) return
    try {
      await startFreeFocus(minutes)
    } catch (error) {
      notifyFocusError(error, '开始专注失败')
    }
  }

  async function handleEnd(): Promise<void> {
    if (isBusy) return
    try {
      const session = await terminate()
      if (session?.taskId) invalidateTasks()
      notifySessionResult(session, 'terminate')
    } catch (error) {
      notifyFocusError(error, '结束专注失败')
    }
  }

  async function togglePause(): Promise<void> {
    if (isBusy) return

    if (status === 'running') {
      try {
        const session = await pause()
        if (session?.taskId) invalidateTasks()
        notifySessionResult(session, 'pause')
      } catch (error) {
        notifyFocusError(error, '暂停失败')
      }
      return
    }

    if (status === 'paused' && remainingMs > 0) {
      try {
        const session = await resume()
        notifySessionResult(session, 'resume')
      } catch (error) {
        notifyFocusError(error, '继续失败')
      }
    }
  }

  if (!hasLocalSession && activeQuery.isError) {
    return (
      <div className="focus-gradient relative -mx-5 -mb-24 flex min-h-[100svh] flex-col items-center justify-center gap-4 bg-white px-6 text-center">
        <p className="text-[15px] text-ink-muted">无法恢复专注状态</p>
        <button
          type="button"
          onClick={() => {
            void activeQuery.refetch()
          }}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-secondary px-5 text-[14px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          重新加载
        </button>
      </div>
    )
  }

  if (isRestoring) {
    return (
      <div
        aria-busy="true"
        className="focus-gradient relative -mx-5 -mb-24 flex min-h-[100svh] flex-col items-center justify-center gap-3 bg-white"
      >
        <LoaderCircle
          className="size-6 animate-spin text-ink-muted"
          aria-hidden="true"
        />
        <p className="text-[14px] text-ink-muted">正在恢复专注状态</p>
      </div>
    )
  }

  return (
    <div className="focus-gradient relative -mx-5 -mb-24 flex min-h-[100svh] flex-col items-center overflow-hidden bg-white">
      {isActive && (
        <button
          type="button"
          disabled={isBusy}
          onClick={() => setConfirmingEnd(true)}
          className="absolute top-3 right-5 inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface/90 px-4 text-[16px] font-medium text-ink-strong shadow-[0_6px_16px_-10px_rgba(24,20,40,0.28)] disabled:opacity-50"
        >
          <TimerReset className="size-5" aria-hidden="true" />
          结束
        </button>
      )}

      <h1 className="mt-[100px] text-[30px] leading-[1.2] font-bold tracking-tight text-ink-strong">
        专注模式
      </h1>

      {isActive && (
        <FocusTaskCard
          task={task}
          status={status}
          remainingMs={remainingMs}
        />
      )}

      {!isActive ? (
        <>
          <FocusRingInput
            minutes={minutes}
            onChange={setMinutes}
            className="mt-[45px]"
          />

          <button
            type="button"
            onClick={() => {
              void handleStart()
            }}
            disabled={isBusy}
            className="mt-[18px] inline-flex h-12 w-[124px] items-center justify-center gap-2 rounded-full bg-focus-button text-[19px] font-semibold text-ink-strong transition-[filter] hover:brightness-[0.98] disabled:opacity-60 active:scale-[0.98]"
          >
            {isBusy ? (
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            ) : (
              <>
                开始
                <span
                  aria-hidden="true"
                  className="mt-0.5 size-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-ink-strong"
                />
              </>
            )}
          </button>
        </>
      ) : (
        <>
          <p className="mt-2 flex items-center gap-2 text-[16px] text-ink-muted">
            <span>{formatFocusClock(startedAt)}</span>
            <span aria-hidden="true">→</span>
            <span>{formatFocusClock(endsAt)}</span>
          </p>

          <FocusSessionVisual progress={progress} className="mt-[34px]" />

          <time
            className="mt-[22px] text-[44px] leading-none font-semibold tracking-tight text-ink-strong tabular-nums"
            aria-label={`剩余 ${formatFocusCountdown(remainingMs)}`}
          >
            {formatFocusCountdown(remainingMs)}
          </time>

          <div className="mt-[24px] flex items-center justify-center">
            <button
              type="button"
              onClick={() => {
                void togglePause()
              }}
              disabled={isBusy || (status === 'paused' && remainingMs === 0)}
              aria-label={status === 'running' ? '暂停专注' : '继续专注'}
              className="grid h-12 w-20 place-items-center rounded-full bg-ink-strong text-surface transition-opacity disabled:opacity-40"
            >
              {status === 'running' ? (
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="h-5 w-1 rounded-full bg-surface" />
                  <span className="h-5 w-1 rounded-full bg-surface" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="ml-0.5 size-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-surface"
                />
              )}
            </button>
          </div>
        </>
      )}

      {completedTask && (
        <TaskCompleteDialog task={completedTask} onClose={clearCompletedTask} />
      )}

      {confirmingEnd && isActive && !completedTask && (
        <ConfirmDialog
          title="要结束这次专注吗？"
          description="结束后会立即结算本次专注时间，未完成的任务会保留已专注的进度。"
          cancelLabel="继续专注"
          confirmLabel="结束专注"
          onCancel={() => setConfirmingEnd(false)}
          onConfirm={() => {
            setConfirmingEnd(false)
            void handleEnd()
          }}
        />
      )}
    </div>
  )
}

export default Focus
