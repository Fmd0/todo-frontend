import {
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import {
  FOCUS_MAX_MINUTES,
  FOCUS_MIN_MINUTES,
  RING_INNER_RADIUS,
  RING_OUTER_RADIUS,
  RING_VIEW_SIZE,
} from '../focusRing'
import { cn } from '@/lib/utils'
import { FocusRingVisual } from './FocusRingVisual'

export interface FocusRingInputProps {
  minutes: number
  onChange: (minutes: number) => void
  className?: string
}

/** 静心环：点击环上任意位置或拖动箭头，设置 1–60 分钟 */
function FocusRingInput({
  minutes,
  onChange,
  className,
}: FocusRingInputProps) {
  const ringRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)

  function pointToMinutes(event: PointerEvent<HTMLDivElement>): number {
    const node = ringRef.current
    if (!node) return minutes
    const rect = node.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    const angle = (Math.atan2(y, x) * 180) / Math.PI + 90
    const normalized = (angle + 360) % 360
    const next = Math.round(normalized / 6)
    return next === 0 ? FOCUS_MAX_MINUTES : Math.min(FOCUS_MAX_MINUTES, next)
  }

  function isOnRing(event: PointerEvent<HTMLDivElement>): boolean {
    const node = ringRef.current
    if (!node) return false
    const rect = node.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    const scale = rect.width / RING_VIEW_SIZE
    const distance = Math.hypot(x, y)
    return (
      distance >= (RING_INNER_RADIUS - 8) * scale &&
      distance <= (RING_OUTER_RADIUS + 8) * scale
    )
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (!isOnRing(event)) return
    draggingRef.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    onChange(pointToMinutes(event))
    event.preventDefault()
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>): void {
    if (!draggingRef.current) return
    onChange(pointToMinutes(event))
    event.preventDefault()
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>): void {
    draggingRef.current = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    const step = event.shiftKey ? 5 : 1
    let next = minutes
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      next = minutes + step
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      next = minutes - step
    } else if (event.key === 'PageUp') {
      next = minutes + 5
    } else if (event.key === 'PageDown') {
      next = minutes - 5
    } else if (event.key === 'Home') {
      next = FOCUS_MIN_MINUTES
    } else if (event.key === 'End') {
      next = FOCUS_MAX_MINUTES
    } else {
      return
    }
    event.preventDefault()
    onChange(Math.min(FOCUS_MAX_MINUTES, Math.max(FOCUS_MIN_MINUTES, next)))
  }

  return (
    <div
      ref={ringRef}
      role="slider"
      aria-label="专注时长"
      aria-valuemin={FOCUS_MIN_MINUTES}
      aria-valuemax={FOCUS_MAX_MINUTES}
      aria-valuenow={minutes}
      aria-valuetext={`${minutes}分钟`}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative size-[286px] cursor-grab touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent active:cursor-grabbing',
        className,
      )}
    >
      <FocusRingVisual minutes={minutes} />
    </div>
  )
}

export { FocusRingInput }
