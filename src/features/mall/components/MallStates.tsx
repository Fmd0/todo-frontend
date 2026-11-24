import { RefreshCw } from 'lucide-react'

const SKELETON_KEYS = [
  'mall-skeleton-1',
  'mall-skeleton-2',
  'mall-skeleton-3',
  'mall-skeleton-4',
]

/** 商城加载中的骨架，保留余额卡和两列商品卡的大致轮廓 */
function MallSkeleton() {
  return (
    <div aria-busy="true" className="space-y-5">
      <span className="sr-only">积分商城加载中</span>

      <div className="h-[132px] animate-pulse rounded-[28px] bg-surface/80" />

      <div className="grid grid-cols-2 gap-3">
        {SKELETON_KEYS.map((key) => (
          <div
            key={key}
            className="h-[268px] animate-pulse rounded-[24px] bg-surface/80"
          />
        ))}
      </div>
    </div>
  )
}

export interface MallErrorProps {
  onRetry: () => void
}

function MallError({ onRetry }: MallErrorProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[24px] bg-surface py-10 shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
      <span aria-hidden="true" className="text-[32px] leading-none">
        🛍️
      </span>
      <p className="text-[15px] text-ink-muted">商城加载失败</p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-secondary px-4 text-[15px] text-ink transition-[filter] hover:brightness-[0.97]"
      >
        <RefreshCw className="size-4" aria-hidden="true" />
        重新加载
      </button>
    </div>
  )
}

function MallEmpty() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[24px] bg-surface py-12 text-center shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
      <span aria-hidden="true" className="text-[32px] leading-none">
        🎁
      </span>
      <p className="text-[15px] font-semibold text-ink">商城正在上新</p>
      <p className="text-[13px] text-ink-muted">先去专注攒点积分，好物马上就来</p>
    </div>
  )
}

export { MallSkeleton, MallError, MallEmpty }
