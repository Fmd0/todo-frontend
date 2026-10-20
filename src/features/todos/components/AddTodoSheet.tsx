import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import type { Todo, TimeType } from '@/types/todo'
import { useTodoForm } from '../hooks/useTodoForm'
import { useTodoModalStore } from '../store/useTodoModalStore'
import { TodoDetailSheet } from './TodoDetailSheet'
import { TodoFormActions } from './TodoFormActions'

export interface AddTodoSheetProps {
  mode: 'create' | 'edit'
  /** 编辑模式下用于回填的任务 */
  todo: Todo | null
  /** 新增模式下预选的时间分类 */
  defaultTimeType: TimeType
  /** 任务的归属日期 */
  date: string
}

/** 新增 / 编辑任务弹窗，两种模式复用同一套字段 */
function AddTodoSheet({
  mode,
  todo,
  defaultTimeType,
  date,
}: AddTodoSheetProps) {
  const closeForm = useTodoModalStore((state) => state.closeForm)
  const openDeleteConfirm = useTodoModalStore((state) => state.openDeleteConfirm)
  const [detailOpen, setDetailOpen] = useState(false)
  const { values, isEdit, isPending, canSubmit, patch, submit } = useTodoForm({
    mode,
    todo,
    defaultTimeType,
    date,
  })

  function handleDiscard(): void {
    // 编辑态直接把当前任务交给删除确认；新增态只丢弃这份草稿
    closeForm()
    if (mode === 'edit' && todo) openDeleteConfirm(todo)
  }

  return (
    <>
      <Sheet
        open
        onOpenChange={(next) => {
          // 提交中不允许关闭，避免请求还在飞就丢掉结果
          if (!next && !isPending) closeForm()
        }}
      >
        <SheetContent
          label={isEdit ? '编辑任务' : '新增任务'}
          className="space-y-6 px-5 pt-5 pb-[29px]"
        >
          <Input
            value={values.title}
            aria-label="任务内容"
            placeholder="仅此一项"
            onChange={(event) => patch({ title: event.target.value })}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submit()
            }}
            className="h-6 px-3 text-2xl leading-none"
          />

          <TodoFormActions
            timeType={values.timeType}
            repeat={values.repeat}
            onTimeTypeChange={(timeType) => patch({ timeType })}
            onRepeatChange={(repeat) => patch({ repeat })}
            onOpenDetail={() => setDetailOpen(true)}
            isPending={isPending}
            canSubmit={canSubmit}
            submitLabel={isEdit ? '保存' : '确定'}
            onSubmit={submit}
          />
        </SheetContent>
      </Sheet>

      {detailOpen && (
        <TodoDetailSheet
          mode={mode}
          todo={todo}
          values={values}
          isPending={isPending}
          canSubmit={canSubmit}
          onPatch={patch}
          onSubmit={submit}
          onClose={() => setDetailOpen(false)}
          onDiscard={handleDiscard}
        />
      )}
    </>
  )
}

export { AddTodoSheet }
