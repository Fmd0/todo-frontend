import { FocusRingArtwork } from './FocusRingArtwork'

export interface FocusRingVisualProps {
  minutes: number
}

/** 准备专注状态：圆环 + 中央分钟数 */
function FocusRingVisual({ minutes }: FocusRingVisualProps) {
  return (
    <>
      <FocusRingArtwork ratio={minutes / 60} showLabels />

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-semibold text-[56px] leading-none text-ink-strong">
          {minutes}
        </span>
        <span className="mt-2 text-[20px] font-semibold text-ink">分钟</span>
      </div>
    </>
  )
}

export { FocusRingVisual }
