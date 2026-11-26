import { Check, LoaderCircle, X } from 'lucide-react'
import { useState } from 'react'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import type { Todo } from '@/types/todo'
import type { TodoFormPatch, TodoFormValues } from '../hooks/useTodoForm'
import { TodoDeleteConfirm } from './TodoDeleteConfirm'
import { TodoDetailFields } from './TodoDetailFields'
import { TodoDetailFooter } from './TodoDetailFooter'
import { TaskAppearanceSheet } from './TaskAppearanceSheet'
import { TaskTitleField } from './TaskTitleField'

export interface TodoDetailSheetProps {
  mode: 'create' | 'edit'
  todo: Todo | null
  values: TodoFormValues
  isPending: boolean
  canSubmit: boolean
  readOnly?: boolean
  onPatch: (next: TodoFormPatch) => void
  onCommitTitle: (title: string) => void
  onSubmit: () => void
  /** 编辑态点击「开始任务」：先保存草稿，再由上层决定是否开始专注 */
  onStartFocus?: () => void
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
  onCommitTitle,
  onSubmit,
  onStartFocus,
  onClose,
}: TodoDetailSheetProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [appearanceOpen, setAppearanceOpen] = useState(false)
  const isEdit = mode === 'edit' && todo !== null
  const isReadOnly = isEdit && readOnly
  const showTrash = isEdit && !isReadOnly && !confirmingDelete
  const title = isReadOnly ? '任务详情' : isEdit ? '编辑任务' : '新增任务'
  const sheetLabel = isReadOnly ? '任务详情' : `${title}详细信息`
  const footerLabel = isEdit ? '开始任务' : '创建任务'

  function handleFooterAction(): void {
    if (isEdit && onStartFocus) {
      onStartFocus()
      return
    }
    onSubmit()
  }

  return (
    <>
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
          <TaskTitleField
            title={values.title}
            emoji={values.emoji}
            iconTone={values.iconTone}
            readOnly={isReadOnly}
            onChange={(title) => onPatch({ title })}
            onCommitTitle={onCommitTitle}
            onSubmit={onSubmit}
            onOpenAppearance={() => setAppearanceOpen(true)}
          />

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
            maxLength={2000}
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

      {appearanceOpen && !isReadOnly && (
        <TaskAppearanceSheet
          title={values.title}
          emoji={values.emoji}
          tone={values.iconTone}
          onEmojiChange={(nextEmoji) => onPatch({ emoji: nextEmoji })}
          onToneChange={(nextTone) => onPatch({ iconTone: nextTone })}
          onClose={() => setAppearanceOpen(false)}
        />
      )}
    </>
  )
}

export { TodoDetailSheet }
