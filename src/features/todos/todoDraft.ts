import type { TaskIconTone, TimeType, Todo, TodoDraft } from '@/types/todo'
import { suggestIconTone, suggestTaskIcon } from './taskIcons'

export interface TodoDraftValues {
  title: string
  timeType: TimeType
  durationMinutes: number
  notes: string
  emoji: string
  iconTone: TaskIconTone
  date: string
}

export interface TodoDraftOptions {
  isEdit: boolean
  emojiManuallySet: boolean
  iconToneManuallySet: boolean
}

/** 把表单草稿转换成提交给接口的完整任务快照 */
export function buildTodoDraft(
  values: TodoDraftValues,
  options: TodoDraftOptions,
): TodoDraft | null {
  const title = values.title.trim()
  if (!title) return null

  const emoji =
    !options.isEdit && !options.emojiManuallySet
      ? suggestTaskIcon(title)
      : values.emoji || suggestTaskIcon(title)
  const iconTone =
    !options.isEdit && !options.iconToneManuallySet
      ? suggestIconTone(emoji)
      : values.iconTone

  return {
    title,
    timeType: values.timeType,
    durationMinutes: values.durationMinutes,
    notes: values.notes.trim() || undefined,
    date: values.date,
    emoji,
    iconTone,
  }
}

/** 判断表单是否真的改过，避免「开始任务」时发多余的 PUT */
export function hasTodoChanges(
  values: TodoDraftValues,
  current: Todo,
): boolean {
  return (
    values.title.trim() !== current.title ||
    values.timeType !== current.timeType ||
    values.durationMinutes !== current.durationMinutes ||
    values.date !== current.date ||
    (values.notes.trim() || undefined) !== current.notes ||
    values.emoji !== current.emoji ||
    values.iconTone !== current.iconTone
  )
}
