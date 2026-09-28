import { useState } from 'react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { useCreateTodo, useUpdateTodo } from '@/hooks/useTodos'
import { TOAST_MESSAGES } from '@/lib/constants'
import type { RepeatType, TimeType, Todo, TodoDraft } from '@/types/todo'
import {
  DEFAULT_REPEAT_TYPE,
  REPEAT_TYPE_CONFIG,
  REPEAT_TYPE_MAP,
  TIME_TYPE_CONFIG,
  TIME_TYPE_MAP,
} from '../constants'
import { useTodoModalStore } from '../store/useTodoModalStore'
import { OptionPanel } from './OptionPanel'
import { TodoFormActions, type PickerKey } from './TodoFormActions'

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
  const [title, setTitle] = useState(todo?.title ?? '')
  const [timeType, setTimeType] = useState<TimeType>(
    todo?.timeType ?? defaultTimeType,
  )
  const [repeat, setRepeat] = useState<RepeatType>(
    todo?.repeat ?? DEFAULT_REPEAT_TYPE,
  )
  const [openPicker, setOpenPicker] = useState<PickerKey | null>(null)

  const createMutation = useCreateTodo()
  const updateMutation = useUpdateTodo()
  const isPending = createMutation.isPending || updateMutation.isPending

  const trimmedTitle = title.trim()
  const canSubmit = trimmedTitle.length > 0 && !isPending
  const isEdit = mode === 'edit' && todo !== null

  function handleSubmit(): void {
    if (!canSubmit) return
    const draft: TodoDraft = {
      title: trimmedTitle,
      timeType,
      repeat,
      date,
      emoji: todo?.emoji,
    }

    if (isEdit && todo) {
      updateMutation.mutate(
        { id: todo.id, patch: draft },
        {
          onSuccess: () => {
            toast.success(TOAST_MESSAGES.updateSuccess)
            closeForm()
          },
          onError: () => {
            toast.error(TOAST_MESSAGES.updateFailure)
          },
        },
      )
      return
    }

    createMutation.mutate(draft, {
      onSuccess: () => {
        toast.success(TOAST_MESSAGES.createSuccess)
        closeForm()
      },
      onError: () => {
        toast.error(TOAST_MESSAGES.createFailure)
      },
    })
  }

  return (
    <Sheet
      open
      onOpenChange={(next) => {
        // 提交中不允许关闭，避免请求还在飞就丢掉结果
        if (!next && !isPending) closeForm()
      }}
    >
      <SheetContent
        label={isEdit ? '编辑任务' : '新增任务'}
        // 新增/编辑弹窗比操作列表窄一些（设计稿左右内缩 19px）
        className="inset-x-5 space-y-4 p-5"
      >
        <Input
          value={title}
          aria-label="任务内容"
          placeholder="请输入任务"
          onChange={(event) => setTitle(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') handleSubmit()
          }}
          className="h-11 text-[21px]"
        />

        <TodoFormActions
          timeLabel={TIME_TYPE_MAP[timeType].label}
          repeatLabel={REPEAT_TYPE_MAP[repeat].label}
          openPicker={openPicker}
          onSelectPicker={(key) =>
            setOpenPicker((current) => (current === key ? null : key))
          }
          isPending={isPending}
          canSubmit={canSubmit}
          submitLabel={isEdit ? '保存' : '确定'}
          onSubmit={handleSubmit}
        />

        {openPicker === 'time' && (
          <OptionPanel
            label="选择任务时间"
            options={TIME_TYPE_CONFIG}
            value={timeType}
            onChange={(key) => {
              setTimeType(key)
              setOpenPicker(null)
            }}
          />
        )}

        {openPicker === 'repeat' && (
          <OptionPanel
            label="选择重复方式"
            options={REPEAT_TYPE_CONFIG}
            value={repeat}
            onChange={(key) => {
              setRepeat(key)
              setOpenPicker(null)
            }}
          />
        )}
      </SheetContent>
    </Sheet>
  )
}

export { AddTodoSheet }
