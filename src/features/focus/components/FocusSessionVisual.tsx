import { cn } from '@/lib/utils'
import { FocusRingArtwork } from './FocusRingArtwork'

export interface FocusSessionVisualProps {
  /** 已专注时长占整场专注的比例，0–1 */
  progress: number
  className?: string
}

/** 专注中状态：与准备专注同款的进度环 + 中央沙漏 */
function FocusSessionVisual({
  progress,
  className,
}: FocusSessionVisualProps) {
  return (
    <div aria-hidden="true" className={cn('relative size-[286px]', className)}>
      <FocusRingArtwork
        ratio={progress}
        showArrow={progress > 0}
        showTicks={false}
      />

      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="grid size-[188px] place-items-center rounded-full bg-focus-inner">
          <span className="text-[92px] leading-none">⏳</span>
        </div>
      </div>
    </div>
  )
}

export { FocusSessionVisual }
