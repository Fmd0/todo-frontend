import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { useCreateTodo, useUpdateTodo } from '@/hooks/useTodos'
import { TOAST_MESSAGES } from '@/lib/constants'
import type { TaskIconTone, TimeType, Todo, TodoDraft } from '@/types/todo'
import { DEFAULT_DURATION_MINUTES } from '../constants'
import { suggestIconTone, suggestTaskIcon } from '../taskIcons'
import { useTodoModalStore } from '../store/useTodoModalStore'

export interface TodoFormValues {
  title: string
  timeType: TimeType
  durationMinutes: number
  notes: string
  emoji: string
  iconTone: TaskIconTone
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
  commitTitle: (title: string) => void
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
  const iconManuallySetRef = useRef(false)
  const iconToneManuallySetRef = useRef(false)
  const initialEmoji = todo?.emoji ?? suggestTaskIcon('')
  const [values, setValues] = useState<TodoFormValues>(() => ({
    title: todo?.title ?? '',
    timeType: todo?.timeType ?? defaultTimeType,
    durationMinutes: todo?.durationMinutes ?? DEFAULT_DURATION_MINUTES,
    notes: todo?.notes ?? '',
    emoji: initialEmoji,
    iconTone: todo?.iconTone ?? suggestIconTone(initialEmoji),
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
    const hasEmoji = 'emoji' in next
    const hasTone = 'iconTone' in next
    if (hasEmoji) iconManuallySetRef.current = true
    if (hasTone) iconToneManuallySetRef.current = true

    setValues((current) => {
      const merged = { ...current, ...next }
      if (hasEmoji && !hasTone && !iconToneManuallySetRef.current) {
        merged.iconTone = suggestIconTone(merged.emoji)
      }
      return merged
    })
  }

  /** 输入停顿 / 中文选词结束后再智能选图，避免拼音阶段频繁切换 */
  function commitTitle(title: string): void {
    if (isEdit || iconManuallySetRef.current) return
    const nextEmoji = suggestTaskIcon(title)
    setValues((current) => {
      const nextTone = iconToneManuallySetRef.current
        ? current.iconTone
        : suggestIconTone(nextEmoji)
      if (current.emoji === nextEmoji && current.iconTone === nextTone) {
        return current
      }
      return { ...current, emoji: nextEmoji, iconTone: nextTone }
    })
  }

  function submit(): void {
    const title = values.title.trim()
    if (!title || isPending) return

    const emoji =
      !isEdit && !iconManuallySetRef.current
        ? suggestTaskIcon(title)
        : values.emoji || suggestTaskIcon(title)
    const iconTone =
      !isEdit && !iconToneManuallySetRef.current
        ? suggestIconTone(emoji)
        : values.iconTone

    const draft: TodoDraft = {
      title,
      timeType: values.timeType,
      durationMinutes: values.durationMinutes,
      notes: values.notes.trim() || undefined,
      date: values.date,
      emoji,
      iconTone,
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

  return {
    values,
    isEdit,
    isPending,
    canSubmit,
    patch,
    commitTitle,
    submit,
  }
}
