import { Check, LoaderCircle, Lock, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import type { Todo } from '@/types/todo'
import type { TodoFormPatch, TodoFormValues } from '../hooks/useTodoForm'
import { TodoDeleteConfirm } from './TodoDeleteConfirm'
import { TodoDetailFields } from './TodoDetailFields'

export interface TodoDetailSheetProps {
  mode: 'create' | 'edit'
  todo: Todo | null
  values: TodoFormValues
  isPending: boolean
  canSubmit: boolean
  onPatch: (next: TodoFormPatch) => void
  onSubmit: () => void
  /** 关闭详细信息：新增态回到简单弹窗，编辑态直接收起表单 */
  onClose: () => void
}

/** 详细信息弹窗：对齐设计稿的整屏抽屉，去掉警报、子任务和多余加号 */
function TodoDetailSheet({
  mode,
  todo,
  values,
  isPending,
  canSubmit,
  onPatch,
  onSubmit,
  onClose,
}: TodoDetailSheetProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const isEdit = mode === 'edit' && todo !== null
  const showTrash = isEdit && !confirmingDelete
  const title = isEdit ? '编辑任务' : '新增任务'
  const emoji = todo?.emoji ?? '🌅'

  return (
    <Sheet
      open
      onOpenChange={(next) => {
        if (!next && !isPending) onClose()
      }}
    >
      <SheetContent variant="full" label={`${title}详细信息`}>
        <header className="flex shrink-0 items-center justify-between px-5 pt-4 pb-[26px]">
          <button
            type="button"
            aria-label="关闭详细信息"
            disabled={isPending}
            onClick={onClose}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface/60 text-ink-strong transition-colors hover:bg-secondary disabled:opacity-50"
          >
            <X className="size-5" strokeWidth={2.2} aria-hidden="true" />
          </button>

          <h2 className="translate-y-[3px] text-[19px] font-semibold text-ink-strong">
            {title}
          </h2>

          <button
            type="button"
            aria-label={isEdit ? '保存任务' : '创建任务'}
            disabled={!canSubmit}
            onClick={onSubmit}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-ink-strong text-surface transition-colors hover:bg-ink disabled:bg-line disabled:text-white"
          >
            {isPending ? (
              <LoaderCircle
                className="size-5 animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Check className="size-6" strokeWidth={2.6} aria-hidden="true" />
            )}
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">
          <div className="relative flex h-[60px] items-center rounded-[28px] bg-surface pr-16 pl-5">
            <Input
              value={values.title}
              aria-label="任务名称"
              placeholder="输入任务名称"
              onChange={(event) => onPatch({ title: event.target.value })}
              onKeyDown={(event) => {
                if (event.key === 'Enter') onSubmit()
              }}
              className="h-full text-[18px]"
            />

            <span
              aria-hidden="true"
              className="absolute top-1/2 right-4 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-emoji-chip text-[17px]"
            >
              {emoji}
              <span className="absolute -right-1.5 -bottom-1 grid size-[19px] place-items-center rounded-full bg-brand/15 ring-2 ring-surface">
                <Lock className="size-2.5 text-brand" strokeWidth={2.4} />
              </span>
            </span>
          </div>

          <TodoDetailFields
            timeType={values.timeType}
            repeat={values.repeat}
            durationMinutes={values.durationMinutes}
            date={values.date}
            onTimeTypeChange={(timeType) => onPatch({ timeType })}
            onRepeatChange={(repeat) => onPatch({ repeat })}
            onDurationChange={(durationMinutes) => onPatch({ durationMinutes })}
            onDateChange={(date) => onPatch({ date })}
          />

          <textarea
            value={values.notes}
            aria-label="任务备注"
            placeholder="在此输入笔记........"
            onChange={(event) => onPatch({ notes: event.target.value })}
            className="mt-3 h-[100px] w-full resize-none rounded-[28px] bg-surface p-4 text-[17px] leading-relaxed text-ink outline-none placeholder:text-ink-placeholder"
          />
        </div>

        <footer
          className={cn(
            'flex shrink-0 items-center px-6 pt-4 pb-7',
            showTrash ? 'justify-between' : 'justify-end',
          )}
        >
          {showTrash && (
            <button
              type="button"
              aria-label="删除任务"
              disabled={isPending}
              onClick={() => setConfirmingDelete(true)}
              className="grid size-12 place-items-center rounded-full border border-line bg-surface/70 text-danger transition-colors hover:bg-danger/10 disabled:opacity-50"
            >
              <Trash2 className="size-5" aria-hidden="true" />
            </button>
          )}

          <Button
            onClick={onSubmit}
            disabled={!canSubmit}
            className="h-12 bg-surface px-4 text-[17px] font-medium text-ink-strong shadow-[0_1px_2px_rgba(24,20,40,0.06)] hover:bg-surface/80 disabled:opacity-60"
          >
            {isPending ? (
              <LoaderCircle
                className="size-5 animate-spin"
                aria-hidden="true"
              />
            ) : (
              '开始任务'
            )}
          </Button>
        </footer>

        {confirmingDelete && todo && (
          <TodoDeleteConfirm
            todo={todo}
            onCancel={() => setConfirmingDelete(false)}
          />
        )}
      </SheetContent>
    </Sheet>
  )
}

export { TodoDetailSheet }
