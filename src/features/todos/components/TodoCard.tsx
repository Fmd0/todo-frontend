import { Check, Timer } from 'lucide-react'
import { formatDuration } from '@/lib/format'
import type { Todo } from '@/types/todo'

interface TodoIconProps {
  todo: Todo
}

function TodoIcon({ todo }: TodoIconProps) {
  if (todo.emoji) {
    return (
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-pill-morning text-[17px]"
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
  onToggle: (todo: Todo) => void
}

function TodoCard({ todo, onOpen, onToggle }: TodoCardProps) {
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
            {todo.durationMinutes !== undefined && (
              <span className="block text-[13px] leading-[1.15] text-ink-muted">
                {formatDuration(todo.durationMinutes)}
              </span>
            )}
          </span>
        </button>

        {/* 已完成的卡片盖一层白色蒙版压淡内容，pointer-events-none 让点击穿透 */}
        {todo.completed && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[16px] bg-white/30"
          />
        )}

        <button
          type="button"
          aria-label={
            todo.completed
              ? `将「${todo.title}」标记为未完成`
              : `将「${todo.title}」标记为完成`
          }
          onClick={(event) => {
            // 结尾按钮只切换完成状态，不冒泡去打开任务操作弹窗
            event.stopPropagation()
            onToggle(todo)
          }}
          // z-10 让按钮浮在蒙版之上，颜色不被压淡也不被挡住
          className="relative z-10 grid size-7 shrink-0 place-items-center"
        >
          {todo.completed ? (
            <span className="grid size-5 place-items-center rounded-full bg-check-done text-surface">
              <Check className="size-3" strokeWidth={3} aria-hidden="true" />
            </span>
          ) : (
            <span className="size-5 rounded-full border-2 border-ink" />
          )}
        </button>
      </div>
    </li>
  )
}

export { TodoCard }
