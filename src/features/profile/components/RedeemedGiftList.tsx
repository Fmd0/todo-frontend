import { ChevronRight, RefreshCw, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { MALL_TONE_CLASS } from '@/features/mall/mallTone'
import { formatDateLabel } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { RedeemedGift } from '@/types/mall'

const GIFT_SKELETON_KEYS = ['gift-skeleton-1', 'gift-skeleton-2']

export interface RedeemedGiftListProps {
  gifts: RedeemedGift[]
  isPending?: boolean
  isError?: boolean
  onRetry?: () => void
}

/** 已兑换礼品：数量、兑换日期和消耗积分 */
function RedeemedGiftList({
  gifts,
  isPending = false,
  isError = false,
  onRetry,
}: RedeemedGiftListProps) {
  const countLabel = isPending ? '加载中' : isError ? '—' : `${gifts.length} 件`

  return (
    <section aria-label="我的礼品" className="space-y-2.5">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-baseline gap-2">
          <h2 className="text-[17px] font-bold tracking-tight text-ink-strong">
            我的礼品
          </h2>
          <span className="text-[11px] text-ink-muted">{countLabel}</span>
        </div>
        <Link
          to="/mall"
          className="inline-flex items-center gap-0.5 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink"
        >
          去商城
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {isPending ? (
        <div aria-busy="true" className="space-y-2">
          <span className="sr-only">礼品记录加载中</span>
          {GIFT_SKELETON_KEYS.map((key) => (
            <div
              key={key}
              className="h-[68px] animate-pulse rounded-[24px] bg-surface/80"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center gap-3 rounded-[24px] bg-surface py-8 text-center shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
          <span aria-hidden="true" className="text-[30px] leading-none">
            🎁
          </span>
          <p className="text-[14px] font-semibold text-ink">礼品记录加载失败</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-secondary px-4 text-[13px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              重新加载
            </button>
          )}
        </div>
      ) : gifts.length === 0 ? (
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
