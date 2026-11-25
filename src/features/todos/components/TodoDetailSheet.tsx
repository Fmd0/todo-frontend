import { Check, LoaderCircle, Lock, X } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import type { Todo } from '@/types/todo'
import type { TodoFormPatch, TodoFormValues } from '../hooks/useTodoForm'
import { TodoDeleteConfirm } from './TodoDeleteConfirm'
import { TodoDetailFields } from './TodoDetailFields'
import { TodoDetailFooter } from './TodoDetailFooter'

export interface TodoDetailSheetProps {
  mode: 'create' | 'edit'
  todo: Todo | null
  values: TodoFormValues
  isPending: boolean
  canSubmit: boolean
  readOnly?: boolean
  onPatch: (next: TodoFormPatch) => void
  onSubmit: () => void
  /** 编辑态点击「开始任务」：走和任务行尾按钮相同的专注入口 */
  onStartFocus?: (todo: Todo) => void
  /** 关闭详细信息：新增态回到简单弹窗，编辑态直接收起表单 */
  onClose: () => void
}

/** 详细信息弹窗：编辑 / 已完成任务的只读查看 */
function TodoDetailSheet({
  mode,
  todo,
  values,
  isPending,
  canSubmit,
  readOnly = false,
  onPatch,
  onSubmit,
  onStartFocus,
  onClose,
}: TodoDetailSheetProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const isEdit = mode === 'edit' && todo !== null
  const isReadOnly = isEdit && readOnly
  const showTrash = isEdit && !isReadOnly && !confirmingDelete
  const title = isReadOnly ? '任务详情' : isEdit ? '编辑任务' : '新增任务'
  const sheetLabel = isReadOnly ? '任务详情' : `${title}详细信息`
  const emoji = todo?.emoji ?? '🌅'
  const footerLabel = isEdit ? '开始任务' : '创建任务'

  function handleFooterAction(): void {
    if (isEdit && onStartFocus) {
      onStartFocus(todo)
      return
    }
    onSubmit()
  }

  return (
    <Sheet
      open
      onOpenChange={(next) => {
        if (!next && !isPending) onClose()
      }}
    >
      <SheetContent variant="full" label={sheetLabel}>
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

          {isReadOnly ? (
            <span aria-hidden="true" className="size-11 shrink-0" />
          ) : (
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
          )}
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">
          <div className="relative flex h-[60px] items-center rounded-[28px] bg-surface pr-16 pl-5">
            <Input
              value={values.title}
              aria-label="任务名称"
              readOnly={isReadOnly}
              placeholder="请输入任务名称"
              onChange={
                isReadOnly
                  ? undefined
                  : (event) => onPatch({ title: event.target.value })
              }
              onKeyDown={(event) => {
                if (!isReadOnly && event.key === 'Enter') onSubmit()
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
            durationMinutes={values.durationMinutes}
            date={values.date}
            readOnly={isReadOnly}
            onTimeTypeChange={(timeType) => onPatch({ timeType })}
            onDurationChange={(durationMinutes) => onPatch({ durationMinutes })}
            onDateChange={(date) => onPatch({ date })}
          />

          <textarea
            value={values.notes}
            aria-label="任务备注"
            readOnly={isReadOnly}
            placeholder={isReadOnly ? '暂无备注' : '在此输入笔记........'}
            onChange={
              isReadOnly
                ? undefined
                : (event) => onPatch({ notes: event.target.value })
            }
            className="mt-3 h-[100px] w-full resize-none rounded-[28px] bg-surface p-4 text-[17px] leading-relaxed text-ink outline-none placeholder:text-ink-placeholder"
          />
        </div>

        <TodoDetailFooter
          readOnly={isReadOnly}
          showTrash={showTrash}
          isPending={isPending}
          canSubmit={canSubmit}
          label={footerLabel}
          onDelete={() => setConfirmingDelete(true)}
          onAction={handleFooterAction}
        />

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
