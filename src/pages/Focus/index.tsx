import { format } from 'date-fns'
import { TimerReset } from 'lucide-react'
import { useEffect, useState } from 'react'
import { FocusRingInput } from '@/features/focus/components/FocusRingInput'
import { FocusSessionVisual } from '@/features/focus/components/FocusSessionVisual'

type FocusStatus = 'ready' | 'running' | 'paused'

const DEFAULT_MINUTES = 15

function formatCountdown(remainingMs: number): string {
  const totalSeconds = Math.ceil(remainingMs / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function formatClock(timestamp: number | null): string {
  return timestamp === null ? '--:--' : format(new Date(timestamp), 'HH:mm')
}

/** 专注模式：准备专注 / 专注中两种状态 */
function Focus() {
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES)
  const [status, setStatus] = useState<FocusStatus>('ready')
  const [remainingMs, setRemainingMs] = useState(DEFAULT_MINUTES * 60_000)
  const [totalMs, setTotalMs] = useState(DEFAULT_MINUTES * 60_000)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [endsAt, setEndsAt] = useState<number | null>(null)

  useEffect(() => {
    if (status !== 'running' || endsAt === null) return

    let frame = 0
    function tick(): void {
      const left = Math.max(0, (endsAt ?? 0) - Date.now())
      setRemainingMs(left)
      if (left === 0) {
        setStatus('paused')
        return
      }
      frame = window.requestAnimationFrame(tick)
    }

    tick()
    return () => window.cancelAnimationFrame(frame)
  }, [endsAt, status])

  const isActive = status !== 'ready'
  const progress =
    totalMs > 0
      ? Math.min(1, Math.max(0, (totalMs - remainingMs) / totalMs))
      : 0

  function handleStart(): void {
    const durationMs = minutes * 60_000
    const now = Date.now()
    setStartedAt(now)
    setEndsAt(now + durationMs)
    setRemainingMs(durationMs)
    setTotalMs(durationMs)
    setStatus('running')
  }

  function handleEnd(): void {
    setStatus('ready')
    setStartedAt(null)
    setEndsAt(null)
    setRemainingMs(minutes * 60_000)
    setTotalMs(minutes * 60_000)
  }

  function togglePause(): void {
    if (status === 'running') {
      setRemainingMs(Math.max(0, (endsAt ?? Date.now()) - Date.now()))
      setStatus('paused')
      return
    }
    if (status === 'paused' && remainingMs > 0) {
      setEndsAt(Date.now() + remainingMs)
      setStatus('running')
    }
  }

  function addMinute(): void {
    setTotalMs((current) => current + 60_000)
    if (status === 'running') {
      setEndsAt((current) => (current ?? Date.now()) + 60_000)
      return
    }
    setRemainingMs((current) => current + 60_000)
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
            <span>{formatClock(startedAt)}</span>
            <span aria-hidden="true">→</span>
            <span>{formatClock(endsAt)}</span>
          </p>

          <FocusSessionVisual progress={progress} className="mt-[44px]" />

          <time
            className="mt-[22px] font-display text-[44px] leading-none tracking-tight text-ink-strong tabular-nums"
            aria-label={`剩余 ${formatCountdown(remainingMs)}`}
          >
            {formatCountdown(remainingMs)}
          </time>

          <div className="mt-[24px] flex items-center gap-4">
            <button
              type="button"
              onClick={addMinute}
              className="text-[18px] font-semibold text-ink-strong"
            >
              +1分钟
            </button>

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
