import { isRecord } from '@/lib/api-client'
import type { TaskIconTone, TimeType, Todo } from '@/types/todo'

const TIME_TYPES: readonly string[] = [
  'anytime',
  'morning',
  'afternoon',
  'evening',
]

const ICON_TONES: readonly string[] = [
  'morning',
  'afternoon',
  'evening',
  'anytime',
  'neutral',
]

function isTimeType(value: unknown): value is TimeType {
  return typeof value === 'string' && TIME_TYPES.includes(value)
}

function isIconTone(value: unknown): value is TaskIconTone {
  return typeof value === 'string' && ICON_TONES.includes(value)
}

/** 校验后端任务对象；createdAt / updatedAt 等前端不用的字段直接忽略 */
export function isTodo(value: unknown): value is Todo {
  if (!isRecord(value)) return false

  return (
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.durationMinutes === 'number' &&
    isTimeType(value.timeType) &&
    typeof value.date === 'string' &&
    (value.emoji === undefined || typeof value.emoji === 'string') &&
    (value.notes === undefined || typeof value.notes === 'string') &&
    isIconTone(value.iconTone) &&
    typeof value.completed === 'boolean' &&
    typeof value.focusedSeconds === 'number'
  )
}

export function isTodoList(value: unknown): value is Todo[] {
  return Array.isArray(value) && value.every(isTodo)
}
