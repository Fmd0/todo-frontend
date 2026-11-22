import { RefreshCw } from 'lucide-react'

const SKELETON_ROWS = [
  'rank-skeleton-1',
  'rank-skeleton-2',
  'rank-skeleton-3',
  'rank-skeleton-4',
  'rank-skeleton-5',
]

/** 榜单加载中的骨架，保留我的排名和前十名区块的大致轮廓 */
function LeaderboardSkeleton() {
  return (
    <div aria-busy="true" className="space-y-4">
      <span className="sr-only">排行榜加载中</span>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <span className="h-3 w-28 animate-pulse rounded-full bg-surface/80" />
          <span className="h-3 w-16 animate-pulse rounded-full bg-surface/80" />
        </div>
        <div className="h-[76px] animate-pulse rounded-[24px] bg-surface/80" />
      </div>

      <div className="space-y-3">
        <span className="mx-1 block h-4 w-24 animate-pulse rounded-full bg-surface/80" />
        <div className="h-[208px] animate-pulse rounded-[28px] bg-surface/80" />
        <div className="overflow-hidden rounded-[24px] bg-surface/80">
          {SKELETON_ROWS.map((key) => (
            <div
              key={key}
              className="h-[64px] animate-pulse border-b border-line/40 last:border-b-0"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export interface LeaderboardErrorProps {
  onRetry: () => void
}

function LeaderboardError({ onRetry }: LeaderboardErrorProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[24px] bg-surface py-10 shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
      <span aria-hidden="true" className="text-[32px] leading-none">
        🏆
      </span>
      <p className="text-[15px] text-ink-muted">排行榜加载失败</p>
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

function LeaderboardEmpty() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[24px] bg-surface py-12 text-center shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
      <span aria-hidden="true" className="text-[32px] leading-none">
        🌱
      </span>
      <p className="text-[15px] font-semibold text-ink">还没有人上榜</p>
      <p className="text-[13px] text-ink-muted">完成一次专注，成为第一个上榜的人</p>
    </div>
  )
}

export { LeaderboardSkeleton, LeaderboardError, LeaderboardEmpty }
