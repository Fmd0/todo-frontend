import { cn } from '@/lib/utils'
import type { MallArtTone, MallItem } from '@/types/mall'

const TONE_CLASS: Record<MallArtTone, string> = {
  peach: 'bg-pill-morning',
  sky: 'bg-pill-afternoon',
  lilac: 'bg-pill-evening',
  lime: 'bg-emoji-chip',
  sand: 'bg-focus-inner',
  stone: 'bg-pill-anytime',
}

export interface MallItemArtworkProps {
  item: MallItem
}

/** 商品插画：色块背景 + 大号 emoji，延续项目里 emoji 图标的语言 */
function MallItemArtwork({ item }: MallItemArtworkProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative aspect-[4/3] overflow-hidden rounded-[20px]',
        TONE_CLASS[item.tone],
      )}
    >
      <span className="absolute -top-4 -left-3 size-14 rounded-full bg-surface/50" />
      <span className="absolute -right-2 -bottom-5 size-16 rounded-full bg-surface/40" />

      {/* 用绝对定位铺满整块画布，保证 emoji 在水平和垂直方向都居中 */}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="text-[52px] leading-none drop-shadow-[0_8px_10px_rgba(24,20,40,0.14)]">
          {item.emoji}
        </span>
      </span>

      {item.tag && (
        <span className="absolute top-2 left-2 rounded-full bg-surface/85 px-2 py-0.5 text-[10px] font-semibold text-ink">
          {item.tag}
        </span>
      )}
    </div>
  )
}

export { MallItemArtwork }
