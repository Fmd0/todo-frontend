import { formatDuration } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { FocusSessionStatus, FocusTask } from '@/types/focus'

export interface FocusTaskCardProps {
  task: FocusTask | null
  status: FocusSessionStatus
  remainingMs: number
}

/** 专注中的任务信息卡：有任务时展示任务，没有任务时展示自由专注 */
function FocusTaskCard({ task, status, remainingMs }: FocusTaskCardProps) {
  const completed = task?.completed ?? false
  const statusLabel =
    status === 'running'
      ? '专注中'
      : completed
        ? '已完成'
        : remainingMs === 0
          ? '已结束'
          : '已暂停'
  const statusClass =
    status === 'running'
      ? 'bg-focus-track text-focus-arrow'
      : completed
        ? 'bg-success/10 text-success'
        : 'bg-secondary text-ink-muted'

  return (
    <div className="mt-4 flex w-[300px] max-w-[85vw] items-center gap-3 rounded-[22px] bg-surface/75 px-3.5 py-2.5 text-left shadow-[0_10px_24px_-18px_rgba(24,20,40,0.3)] backdrop-blur-sm">
      <span
        aria-hidden="true"
        className={cn(
          'grid size-10 shrink-0 place-items-center rounded-[14px] text-[22px]',
          task ? 'bg-pill-morning' : 'bg-emoji-chip',
        )}
      >
        {task ? (task.emoji ?? '🎯') : '✨'}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] leading-tight font-semibold text-ink-strong">
          {task?.title ?? '自由专注'}
        </p>
        <p className="mt-1 text-[11px] leading-none text-ink-muted">
          {task
            ? `任务时长 ${formatDuration(task.durationMinutes)}`
            : '不关联任务，按自己的节奏来'}
        </p>
      </div>

      <span
        className={cn(
          'shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold',
          statusClass,
        )}
      >
        {statusLabel}
      </span>
    </div>
  )
}

export { FocusTaskCard }
