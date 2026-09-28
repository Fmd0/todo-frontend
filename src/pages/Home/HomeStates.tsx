import { RefreshCw } from 'lucide-react'

const SKELETON_KEYS = ['skeleton-1', 'skeleton-2', 'skeleton-3']

/** 任务列表加载中的骨架 */
function LoadingState() {
  return (
    <div aria-busy="true" className="space-y-2.5">
      <span className="sr-only">任务加载中</span>
      {SKELETON_KEYS.map((key) => (
        <div
          key={key}
          className="h-12 animate-pulse rounded-[16px] bg-surface/70"
        />
      ))}
    </div>
  )
}

export interface ErrorStateProps {
  onRetry: () => void
}

function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[16px] bg-surface py-8">
      <p className="text-[15px] text-ink-muted">任务加载失败</p>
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

export { LoadingState, ErrorState }
