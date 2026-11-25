import { Timer } from 'lucide-react'
import { formatDuration, formatFocusTime } from '@/lib/format'
import { cn } from '@/lib/utils'
import { getTaskIconTone } from '../taskIcons'
import type { Todo } from '@/types/todo'
import { TaskFocusButton } from './TaskFocusButton'

interface TodoIconProps {
  todo: Todo
}

function TodoIcon({ todo }: TodoIconProps) {
  if (todo.emoji) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'grid size-8 shrink-0 place-items-center rounded-[10px] text-[17px]',
          getTaskIconTone(todo.iconTone).className,
        )}
      >
        {todo.emoji}
      </span>
    )
  }
  return (
    <span
      aria-hidden="true"
      className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand text-surface"
    >
      <Timer className="size-4" />
    </span>
  )
}

export interface TodoCardProps {
  todo: Todo
  onOpen: (todo: Todo) => void
  /** 已完成任务不展示开始专注入口 */
  onStartFocus?: (todo: Todo) => void
}

function TodoCard({ todo, onOpen, onStartFocus }: TodoCardProps) {
  const requiredSeconds = todo.durationMinutes * 60
  const focusProgress =
    requiredSeconds > 0
      ? Math.min(1, Math.max(0, todo.focusedSeconds / requiredSeconds))
      : 0

  return (
    <li>
      <div className="relative flex items-center gap-2.5 rounded-[16px] bg-surface px-2.5 py-2 shadow-[0_6px_16px_-10px_rgba(24,20,40,0.28)] transition-shadow hover:shadow-[0_10px_22px_-10px_rgba(24,20,40,0.32)]">
        <button
          type="button"
          onClick={() => onOpen(todo)}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
        >
          <TodoIcon todo={todo} />
          <span className="min-w-0 flex-1">
            <span
              className={
                todo.completed
                  ? 'block truncate text-[15px] leading-[1.15] font-semibold text-ink line-through'
                  : 'block truncate text-[15px] leading-[1.15] font-semibold text-ink'
              }
            >
              {todo.title}
            </span>
            <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[13px] leading-[1.15] text-ink-muted">
              <span>{formatDuration(todo.durationMinutes)}</span>
              {todo.completed ? (
                <span className="rounded-full bg-success/10 px-1.5 py-0.5 text-[10px] font-semibold text-success">
                  已完成
                </span>
              ) : (
                todo.focusedSeconds > 0 && (
                  <span className="rounded-full bg-focus-track/60 px-1.5 py-0.5 text-[10px] font-semibold text-focus-arrow">
                    已专注 {formatFocusTime(todo.focusedSeconds)}
                  </span>
                )
              )}
            </span>
          </span>
        </button>

        {/* 已完成的卡片盖一层白色蒙版压淡内容，pointer-events-none 让点击穿透 */}
        {todo.completed && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[16px] bg-white/30"
          />
        )}

        {!todo.completed && onStartFocus && (
          <TaskFocusButton
            title={todo.title}
            progress={focusProgress}
            onClick={() => onStartFocus(todo)}
          />
        )}
      </div>
    </li>
  )
}

export { TodoCard }
