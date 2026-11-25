import { TimerReset } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import { FocusRingInput } from '@/features/focus/components/FocusRingInput'
import { FocusSessionVisual } from '@/features/focus/components/FocusSessionVisual'
import { FocusTaskCard } from '@/features/focus/components/FocusTaskCard'
import {
  formatFocusClock,
  formatFocusCountdown,
} from '@/features/focus/focusFormat'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { useSettleTodoFocus } from '@/hooks/useTodos'
import { celebrateTaskDone } from '@/lib/confetti'
import type { FocusSettlement } from '@/types/focus'

const DEFAULT_MINUTES = 15

/** 专注模式：准备专注 / 专注中（含任务专注与自由专注） */
function Focus() {
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES)

  const status = useFocusSessionStore((state) => state.status)
  const task = useFocusSessionStore((state) => state.task)
  const remainingMs = useFocusSessionStore((state) => state.remainingMs)
  const totalMs = useFocusSessionStore((state) => state.totalMs)
  const startedAt = useFocusSessionStore((state) => state.startedAt)
  const endsAt = useFocusSessionStore((state) => state.endsAt)
  const startFreeFocus = useFocusSessionStore((state) => state.startFreeFocus)
  const updateRemaining = useFocusSessionStore((state) => state.updateRemaining)
  const pause = useFocusSessionStore((state) => state.pause)
  const resume = useFocusSessionStore((state) => state.resume)
  const stop = useFocusSessionStore((state) => state.stop)
  const complete = useFocusSessionStore((state) => state.complete)
  const { mutate: settleTodoFocus } = useSettleTodoFocus()

  const handleSettlement = useCallback(
    (settlement: FocusSettlement | null) => {
      if (!settlement) return
      if (settlement.elapsedSeconds <= 0 && !settlement.complete) return

      settleTodoFocus(
        {
          id: settlement.taskId,
          date: settlement.occurrenceDate,
          elapsedSeconds: settlement.elapsedSeconds,
          completed: settlement.complete,
        },
        {
          onSuccess: () => {
            if (settlement.complete) {
              toast.success(`任务「${settlement.taskTitle}」已完成`)
              void celebrateTaskDone()
            }
          },
          onError: () => {
            toast.error('专注时间保存失败')
          },
        },
      )
    },
    [settleTodoFocus],
  )

  useEffect(() => {
    if (status !== 'running' || endsAt === null) return

    let frame = 0
    function tick(): void {
      const left = Math.max(0, (endsAt ?? 0) - Date.now())
      updateRemaining(left)
      if (left === 0) {
        handleSettlement(complete())
        return
      }
      frame = window.requestAnimationFrame(tick)
    }

    tick()
    return () => window.cancelAnimationFrame(frame)
  }, [status, endsAt, updateRemaining, complete, handleSettlement])

  const isActive = status !== 'idle'
  const progress =
    totalMs > 0
      ? Math.min(1, Math.max(0, (totalMs - remainingMs) / totalMs))
      : 0

  function handleStart(): void {
    startFreeFocus(minutes)
  }

  function handleEnd(): void {
    handleSettlement(stop())
  }

  function togglePause(): void {
    if (status === 'running') {
      handleSettlement(pause())
      return
    }
    if (status === 'paused' && remainingMs > 0) {
      resume()
    }
  }

  return (
    <div className="focus-gradient relative -mx-5 -mb-24 flex min-h-[100svh] flex-col items-center overflow-hidden bg-white">
      {isActive && (
        <button
          type="button"
          onClick={handleEnd}
          className="absolute top-3 right-5 inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface/90 px-4 text-[16px] font-medium text-ink-strong shadow-[0_6px_16px_-10px_rgba(24,20,40,0.28)]"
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
            onClick={handleStart}
            className="mt-[18px] inline-flex h-12 w-[124px] items-center justify-center gap-2 rounded-full bg-focus-button text-[19px] font-semibold text-ink-strong transition-[filter] hover:brightness-[0.98] active:scale-[0.98]"
          >
            开始
            <span
              aria-hidden="true"
              className="mt-0.5 size-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-ink-strong"
            />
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
            className="mt-[22px] font-display text-[44px] leading-none tracking-tight text-ink-strong tabular-nums"
            aria-label={`剩余 ${formatFocusCountdown(remainingMs)}`}
          >
            {formatFocusCountdown(remainingMs)}
          </time>

          <div className="mt-[24px] flex items-center justify-center">
            <button
              type="button"
              onClick={togglePause}
              disabled={status === 'paused' && remainingMs === 0}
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
    </div>
  )
}

export default Focus
