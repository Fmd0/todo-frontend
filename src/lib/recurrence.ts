import { getDate, getDay, getDaysInMonth, getMonth } from 'date-fns'
import type { RepeatType } from '@/types/todo'
import { fromDateKey } from './format'

export interface RecurrenceRule {
  /** 系列起始日期，yyyy-MM-dd */
  date: string
  repeat: RepeatType
}

/**
 * 判断一条任务是否出现在某一天。
 *
 * - 所有重复规则都只在系列起始日期及之后生效。
 * - 「每周」对齐起始日期的星期几。
 * - 「每月 / 每年」按起始日期的“日”对齐；目标月份没有这一天时落在当月最后一天
 *   （例如 1 月 31 日的每月任务，2 月落在 28/29 日）。
 */
export function occursOn(rule: RecurrenceRule, dateKey: string): boolean {
  if (dateKey < rule.date) return false
  if (rule.repeat === 'none') return dateKey === rule.date
  if (rule.repeat === 'daily') return true

  const base = fromDateKey(rule.date)
  const target = fromDateKey(dateKey)

  switch (rule.repeat) {
    case 'weekday': {
      const weekday = getDay(target)
      return weekday >= 1 && weekday <= 5
    }
    case 'weekly':
      return getDay(target) === getDay(base)
    case 'weekend': {
      const weekday = getDay(target)
      return weekday === 0 || weekday === 6
    }
    case 'monthly': {
      const day = Math.min(getDate(base), getDaysInMonth(target))
      return getDate(target) === day
    }
    case 'yearly': {
      if (getMonth(target) !== getMonth(base)) return false
      const day = Math.min(getDate(base), getDaysInMonth(target))
      return getDate(target) === day
    }
    default:
      return false
  }
}
