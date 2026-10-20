import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/** 滚轮半径 / 每格角度：由设计稿的 5 行透视压缩反推 */
const WHEEL_RADIUS = 90
const WHEEL_ANGLE = Math.PI / 9
const WHEEL_VISIBLE_OFFSET = 4
const WHEEL_ITEM_HEIGHT = 28

function nearestIndex(values: number[], value: number): number {
  let result = 0
  for (let index = 1; index < values.length; index += 1) {
    if (
      Math.abs(values[index] - value) < Math.abs(values[result] - value)
    ) {
      result = index
    }
  }
  return result
}

interface WheelColumnProps {
  ariaLabel: string
  values: number[]
  value: number
  unit: string
  onChange: (value: number) => void
}

/** 单列滚轮：按与选中项的距离做正弦位移 + 缩放 / 淡出 */
function WheelColumn({
  ariaLabel,
  values,
  value,
  unit,
  onChange,
}: WheelColumnProps) {
  const selectedIndex = nearestIndex(values, value)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragStartY = useRef<number | null>(null)
  const didDrag = useRef(false)

  function step(delta: number): void {
    const nextIndex = Math.min(
      Math.max(selectedIndex + delta, 0),
      values.length - 1,
    )
    if (nextIndex !== selectedIndex) onChange(values[nextIndex])
  }

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    function handleWheel(event: WheelEvent): void {
      event.preventDefault()
      const nextIndex = Math.min(
        Math.max(selectedIndex + (event.deltaY > 0 ? 1 : -1), 0),
        values.length - 1,
      )
      if (nextIndex !== selectedIndex) onChange(values[nextIndex])
    }

    node.addEventListener('wheel', handleWheel, { passive: false })
    return () => node.removeEventListener('wheel', handleWheel)
  }, [onChange, selectedIndex, values])

  return (
    <div
      ref={containerRef}
      role="listbox"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowUp') {
          event.preventDefault()
          step(-1)
        }
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          step(1)
        }
      }}
      onPointerDown={(event) => {
        dragStartY.current = event.clientY
        didDrag.current = false
      }}
      onPointerUp={(event) => {
        if (dragStartY.current === null) return
        const delta = event.clientY - dragStartY.current
        dragStartY.current = null
        if (Math.abs(delta) < WHEEL_ITEM_HEIGHT / 2) return
        didDrag.current = true
        const steps = Math.min(
          3,
          Math.max(1, Math.round(Math.abs(delta) / WHEEL_ITEM_HEIGHT)),
        )
        step(delta < 0 ? steps : -steps)
      }}
      onClickCapture={(event) => {
        // 拖动结束后浏览器还会补一个 click，别让它再选中松手处的数字
        if (!didDrag.current) return
        event.preventDefault()
        event.stopPropagation()
        didDrag.current = false
      }}
      className="relative h-full w-1/2 touch-none outline-none select-none"
    >
      {values.map((item, index) => {
        const offset = index - selectedIndex
        if (Math.abs(offset) > WHEEL_VISIBLE_OFFSET) return null
        const distance = Math.abs(offset)
        const y = WHEEL_RADIUS * Math.sin(offset * WHEEL_ANGLE)
        const isSelected = offset === 0

        return (
          <button
            key={item}
            type="button"
            role="option"
            aria-selected={isSelected}
            tabIndex={-1}
            onClick={() => onChange(item)}
            style={{
              transform: `translate(-50%, -50%) translateY(${y}px) scale(${1 - distance * 0.04})`,
              opacity: Math.max(0.08, 1 - distance * 0.24),
              fontSize: isSelected ? 20 : 18,
              fontWeight: isSelected ? 600 : 400,
            }}
            className={cn(
              'absolute top-1/2 left-1/2 whitespace-nowrap transition-[transform,opacity,font-size] duration-200',
              isSelected ? 'text-ink-strong' : 'text-ink-muted',
            )}
          >
            <span className="relative inline-block">
              {item}
              {isSelected && (
                <span className="absolute top-1/2 left-full ml-1.5 -translate-y-1/2">
                  {unit}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { WheelColumn }
