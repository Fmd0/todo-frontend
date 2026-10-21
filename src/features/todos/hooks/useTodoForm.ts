import { useState } from 'react'
import { toast } from 'sonner'
import { useCreateTodo, useUpdateTodo } from '@/hooks/useTodos'
import { TOAST_MESSAGES } from '@/lib/constants'
import type { RepeatType, TimeType, Todo, TodoDraft } from '@/types/todo'
import {
  DEFAULT_DURATION_MINUTES,
  DEFAULT_REPEAT_TYPE,
} from '../constants'
import { useTodoModalStore } from '../store/useTodoModalStore'

export interface TodoFormValues {
  title: string
  timeType: TimeType
  repeat: RepeatType
  durationMinutes: number
  notes: string
  /** 任务归属日期，格式 yyyy-MM-dd */
  date: string
}

export type TodoFormPatch = Partial<TodoFormValues>

export interface UseTodoFormOptions {
  mode: 'create' | 'edit'
  todo: Todo | null
  defaultTimeType: TimeType
  date: string
}

export interface UseTodoFormResult {
  values: TodoFormValues
  isEdit: boolean
  isPending: boolean
  canSubmit: boolean
  patch: (next: TodoFormPatch) => void
  submit: () => void
}

/** 新增 / 编辑共用的表单状态与提交逻辑，简单弹窗和详细信息弹窗共享同一份草稿 */
export function useTodoForm({
  mode,
  todo,
  defaultTimeType,
  date,
}: UseTodoFormOptions): UseTodoFormResult {
  const closeForm = useTodoModalStore((state) => state.closeForm)
  const [values, setValues] = useState<TodoFormValues>(() => ({
    title: todo?.title ?? '',
    timeType: todo?.timeType ?? defaultTimeType,
    repeat: todo?.repeat ?? DEFAULT_REPEAT_TYPE,
    durationMinutes: todo?.durationMinutes ?? DEFAULT_DURATION_MINUTES,
    notes: todo?.notes ?? '',
    date: todo?.date ?? date,
  }))

  const createMutation = useCreateTodo()
  const updateMutation = useUpdateTodo()
  const isPending = createMutation.isPending || updateMutation.isPending
  const isEdit = mode === 'edit' && todo !== null
  const canSubmit =
    values.title.trim().length > 0 &&
    values.durationMinutes > 0 &&
    values.date.length > 0 &&
    !isPending

  function patch(next: TodoFormPatch): void {
    setValues((current) => ({ ...current, ...next }))
  }

  function submit(): void {
    const title = values.title.trim()
    if (!title || isPending) return

    const draft: TodoDraft = {
      title,
      timeType: values.timeType,
      repeat: values.repeat,
      durationMinutes: values.durationMinutes,
      notes: values.notes.trim() || undefined,
      date: values.date,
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

  return { values, isEdit, isPending, canSubmit, patch, submit }
}
