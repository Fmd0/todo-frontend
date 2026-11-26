import { useState } from 'react'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import type { Todo, TimeType } from '@/types/todo'
import { useTodoForm } from '../hooks/useTodoForm'
import { useTodoModalStore } from '../store/useTodoModalStore'
import { TodoDetailSheet } from './TodoDetailSheet'
import { TaskTitleInput } from './TaskTitleInput'
import { TodoFormActions } from './TodoFormActions'

export interface AddTodoSheetProps {
  mode: 'create' | 'edit'
  /** 编辑模式下用于回填的任务 */
  todo: Todo | null
  /** 新增模式下预选的时间分类 */
  defaultTimeType: TimeType
  /** 任务的归属日期 */
  date: string
  /** 只读详情，用于查看已完成任务 */
  readOnly?: boolean
  /** 从详情弹窗直接开始任务专注 */
  onStartFocus?: (todo: Todo) => void
}

/** 新增 / 编辑任务弹窗：新增走简单信息，编辑直接进详细信息 */
function AddTodoSheet({
  mode,
  todo,
  defaultTimeType,
  date,
  readOnly = false,
  onStartFocus,
}: AddTodoSheetProps) {
  const closeForm = useTodoModalStore((state) => state.closeForm)
  const [detailOpen, setDetailOpen] = useState(false)
  const {
    values,
    isEdit,
    isPending,
    canSubmit,
    patch,
    commitTitle,
    submit,
    saveAndStartFocus,
  } = useTodoForm({
    mode,
    todo,
    defaultTimeType,
    date,
  })

  const detail = (
    <TodoDetailSheet
      mode={mode}
      todo={todo}
      values={values}
      isPending={isPending}
      canSubmit={canSubmit}
      readOnly={readOnly}
      onPatch={patch}
      onCommitTitle={commitTitle}
      onSubmit={submit}
      // 编辑态点「开始任务」先保存当前草稿，再用保存后的任务进入专注
      onStartFocus={
        onStartFocus ? () => saveAndStartFocus(onStartFocus) : undefined
      }
      // 编辑态是顶层入口，关闭直接收起表单；新增态回到下面的简单弹窗
      onClose={isEdit ? closeForm : () => setDetailOpen(false)}
    />
  )

  // 从操作列表进入编辑时不要再经过简单信息弹窗
  if (isEdit) return detail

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
          label="新增任务"
          className="space-y-6 px-5 pt-5 pb-[29px]"
        >
          <TaskTitleInput
            value={values.title}
            ariaLabel="任务内容"
            placeholder="请输入任务名称"
            className="h-6 px-3 text-2xl leading-none"
            onChange={(title) => patch({ title })}
            onCommit={commitTitle}
            onEnter={submit}
          />

          <TodoFormActions
            timeType={values.timeType}
            onTimeTypeChange={(timeType) => patch({ timeType })}
            onOpenDetail={() => setDetailOpen(true)}
            isPending={isPending}
            canSubmit={canSubmit}
            submitLabel="确定"
            onSubmit={submit}
          />
        </SheetContent>
      </Sheet>

      {detailOpen && detail}
    </>
  )
}

export { AddTodoSheet }
