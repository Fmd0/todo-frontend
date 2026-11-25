import { Pencil } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { TaskIconTone } from '@/types/todo'
import { getTaskIconTone } from '../taskIcons'
import { TaskTitleInput } from './TaskTitleInput'

export interface TaskTitleFieldProps {
  title: string
  emoji: string
  iconTone: TaskIconTone
  readOnly: boolean
  onChange: (title: string) => void
  onCommitTitle: (title: string) => void
  onSubmit: () => void
  onOpenAppearance: () => void
}

/** 详细信息顶部的任务名称与可点击图标 */
function TaskTitleField({
  title,
  emoji,
  iconTone,
  readOnly,
  onChange,
  onCommitTitle,
  onSubmit,
  onOpenAppearance,
}: TaskTitleFieldProps) {
  const tone = getTaskIconTone(iconTone)

  return (
    <div className="relative flex h-[60px] items-center rounded-[28px] bg-surface pr-16 pl-5">
      <TaskTitleInput
        value={title}
        ariaLabel="任务名称"
        placeholder="请输入任务名称"
        readOnly={readOnly}
        className="h-full text-[18px]"
        onChange={onChange}
        onCommit={onCommitTitle}
        onEnter={onSubmit}
      />

      {readOnly ? (
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-1/2 right-4 grid size-8 -translate-y-1/2 place-items-center rounded-full text-[17px]',
            tone.className,
          )}
        >
          {emoji}
        </span>
      ) : (
        <button
          type="button"
          aria-label="更换任务图标"
          onClick={onOpenAppearance}
          className={cn(
            'absolute top-1/2 right-4 grid size-8 -translate-y-1/2 place-items-center rounded-full text-[17px] transition-transform active:scale-95',
            tone.className,
          )}
        >
          {emoji}
          <span className="absolute -right-1.5 -bottom-1 grid size-[19px] place-items-center rounded-full bg-brand/15 ring-2 ring-surface">
            <Pencil className="size-2.5 text-brand" strokeWidth={2.4} />
          </span>
        </button>
      )}
    </div>
  )
}

export { TaskTitleField }
