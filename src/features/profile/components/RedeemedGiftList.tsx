import { ChevronRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { MALL_TONE_CLASS } from '@/features/mall/mallTone'
import { formatDateLabel } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { RedeemedGift } from '@/types/profile'

export interface RedeemedGiftListProps {
  gifts: RedeemedGift[]
}

/** 已兑换礼品：数量、兑换日期和消耗积分 */
function RedeemedGiftList({ gifts }: RedeemedGiftListProps) {
  return (
    <section aria-label="我的礼品" className="space-y-2.5">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-baseline gap-2">
          <h2 className="text-[17px] font-bold tracking-tight text-ink-strong">
            我的礼品
          </h2>
          <span className="text-[11px] text-ink-muted">{gifts.length} 件</span>
        </div>
        <Link
          to="/mall"
          className="inline-flex items-center gap-0.5 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink"
        >
          去商城
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {gifts.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-[24px] bg-surface py-10 text-center shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
          <span aria-hidden="true" className="text-[32px] leading-none">
            🎁
          </span>
          <p className="text-[15px] font-semibold text-ink">还没有兑换礼品</p>
          <Link
            to="/mall"
            className="mt-1 inline-flex h-9 items-center rounded-full bg-secondary px-4 text-[13px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
          >
            去积分商城看看
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-[24px] bg-surface shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
          {gifts.map((gift) => (
            <li key={gift.id} className="flex items-center gap-3 px-3.5 py-3">
              <span
                aria-hidden="true"
                className={cn(
                  'grid size-11 shrink-0 place-items-center rounded-[14px] text-[22px]',
                  MALL_TONE_CLASS[gift.tone],
                )}
              >
                {gift.emoji}
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold text-ink-strong">
                  {gift.name}
                </p>
                <p className="mt-1 text-[11px] text-ink-muted">
                  {formatDateLabel(new Date(gift.redeemedAt))} 兑换
                </p>
              </div>

              <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-ink-muted">
                <Sparkles className="size-3 text-brand" aria-hidden="true" />
                {gift.points.toLocaleString('zh-CN')}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export { RedeemedGiftList }
