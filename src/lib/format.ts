import { addDays, format, parseISO, startOfWeek } from 'date-fns'
import { zhCN } from 'date-fns/locale'

/** 星期几，如「星期一」 */
export function formatDayTitle(date: Date): string {
  return format(date, 'EEEE', { locale: zhCN })
}

/** 年 + 月，如「2026年9月」 */
export function formatMonthTitle(date: Date): string {
  return format(date, 'yyyy年M月')
}

/** 详细信息弹窗里的完整日期，如「2026年9月29日」 */
export function formatDateLabel(date: Date): string {
  return format(date, 'yyyy年M月d日')
}

/** 日期条上方的星期字，如「一」 */
export function formatWeekdayShort(date: Date): string {
  return format(date, 'EEEEE', { locale: zhCN })
}

/** 日期条上的日号，如「28」 */
export function formatDayNumber(date: Date): string {
  return format(date, 'd')
}

/** 接口与 URL 用的日期键，格式 yyyy-MM-dd */
export function toDateKey(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

export function fromDateKey(key: string): Date {
  return parseISO(key)
}

export function isSameDateKey(left: Date, right: Date): boolean {
  return toDateKey(left) === toDateKey(right)
}

/** 选中日期所在自然周的 7 天（周日 → 周六） */
export function buildWeekDays(date: Date): Date[] {
  const weekStart = startOfWeek(date, { weekStartsOn: 0 })
  return Array.from({ length: 7 }, (_, offset) => addDays(weekStart, offset))
}

/** 时长展示，如「30分钟」「1小时30分钟」 */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}分钟`
  if (rest === 0) return `${hours}小时`
  return `${hours}小时${rest}分钟`
}

/** 已专注时长展示，如「45秒」「12分钟」「1小时5分」 */
export function formatFocusTime(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const rest = total % 60

  if (hours > 0) {
    if (minutes === 0) return `${hours}小时`
    return `${hours}小时${minutes}分`
  }
  if (minutes > 0) {
    if (rest === 0) return `${minutes}分钟`
    return `${minutes}分${rest}秒`
  }
  return `${rest}秒`
}
