import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { MallItem } from '@/types/mall'
import { MallItemArtwork } from './MallItemArtwork'

export interface MallItemCardProps {
  item: MallItem
  affordable: boolean
  onRedeem: (item: MallItem) => void
}

/** 商品卡：插画 + 名称 + 说明 + 独立积分信息和兑换按钮 */
function MallItemCard({ item, affordable, onRedeem }: MallItemCardProps) {
  const pointsLabel = item.points.toLocaleString('zh-CN')

  return (
    <li className="flex flex-col rounded-[24px] bg-surface p-2.5 shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
      <MallItemArtwork item={item} />

      <div className="flex flex-1 flex-col px-1 pt-2.5 pb-0.5">
        <h3 className="text-[15px] leading-tight font-semibold text-ink-strong">
          {item.name}
        </h3>
        <p className="mt-1 line-clamp-2 min-h-[30px] text-[11px] leading-snug text-ink-muted">
          {item.description}
        </p>

        <div className="mt-auto pt-3">
          <p className="flex items-center gap-1 text-[12px] font-semibold text-ink-strong">
            <Sparkles className="size-3.5 text-brand" aria-hidden="true" />
            {pointsLabel}
            <span className="text-[10px] font-medium text-ink-muted">积分</span>
          </p>
          <button
            type="button"
            disabled={!affordable}
            aria-label={
              affordable
                ? `使用 ${pointsLabel} 积分兑换${item.name}`
                : `${item.name}，积分不足，需要 ${pointsLabel} 积分`
            }
            onClick={() => onRedeem(item)}
            className={cn(
              'mt-2 h-9 w-full rounded-full text-[12px] font-semibold transition-[background-color,opacity,transform]',
              affordable
                ? 'bg-ink-strong text-surface hover:opacity-90 active:scale-[0.98]'
                : 'bg-secondary text-ink-muted',
            )}
          >
            {affordable ? '兑换' : '积分不足'}
          </button>
        </div>
      </div>
    </li>
  )
}

export { MallItemCard }
