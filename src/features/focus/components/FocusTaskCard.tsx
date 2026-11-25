import { formatDuration } from '@/lib/format'
import { cn } from '@/lib/utils'
import { getTaskIconTone } from '@/features/todos/taskIcons'
import type { FocusSessionStatus, FocusTask } from '@/types/focus'

export interface FocusTaskCardProps {
  task: FocusTask | null
  status: FocusSessionStatus
  remainingMs: number
}

/** 专注中的任务信息：轻量胶囊，融入页面而不是独立卡片 */
function FocusTaskCard({ task, status, remainingMs }: FocusTaskCardProps) {
  const completed = task?.completed ?? false
  const statusLabel =
    completed
      ? '已完成'
      : remainingMs === 0
        ? '已结束'
        : '已暂停'
  const statusClass = completed
    ? 'bg-success/10 text-success'
    : 'bg-secondary text-ink-muted'
  const tone = getTaskIconTone(task?.iconTone)

  return (
    <div className="mt-3 inline-flex max-w-[86vw] items-center gap-2 rounded-full border border-surface/60 bg-surface/35 px-2.5 py-1.5 backdrop-blur-sm">
      <span
        aria-hidden="true"
        className={cn(
          'grid size-7 shrink-0 place-items-center rounded-full text-[15px]',
          tone.className,
        )}
      >
        {task ? (task.emoji ?? '🎯') : '✨'}
      </span>

      <span className="min-w-0 max-w-[170px] truncate text-[13px] font-medium text-ink-strong">
        {task?.title ?? '自由专注'}
      </span>

      <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-ink-muted/40" />

      <span className="shrink-0 text-[10px] text-ink-muted">
        {task ? formatDuration(task.durationMinutes) : '自由节奏'}
      </span>

      {status !== 'running' && (
        <span
          className={cn(
            'shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold',
            statusClass,
          )}
        >
          {statusLabel}
        </span>
      )}
    </div>
  )
}

export { FocusTaskCard }
