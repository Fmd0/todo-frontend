import { addMonths, getDay, getDaysInMonth, startOfMonth } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import {
  formatDayNumber,
  formatDayTitle,
  formatMonthTitle,
  isSameDateKey,
} from '@/lib/format'
import { cn } from '@/lib/utils'

const WEEKDAY_LABELS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

/** 每月首日之前最多 6 个占位格子，用固定 key 而不是数组下标 */
const LEADING_BLANK_KEYS = [
  'leading-0',
  'leading-1',
  'leading-2',
  'leading-3',
  'leading-4',
  'leading-5',
]

export interface MonthCalendarProps {
  selectedDate: Date
  onSelect: (date: Date) => void
}

/** 日期选择弹窗里的月历，可翻月并选中任意一天 */
function MonthCalendar({ selectedDate, onSelect }: MonthCalendarProps) {
  const [visibleMonth, setVisibleMonth] = useState(() =>
    startOfMonth(selectedDate),
  )
  const monthStart = startOfMonth(visibleMonth)
  // 首日之前的空格数，0 表示周日
  const leadingBlanks = getDay(monthStart)
  const dayCount = getDaysInMonth(visibleMonth)

  return (
    <div className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[21px] font-bold text-ink-strong">
          {formatMonthTitle(visibleMonth)}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="上一个月"
            onClick={() => setVisibleMonth((month) => addMonths(month, -1))}
            className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-secondary"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="下一个月"
            onClick={() => setVisibleMonth((month) => addMonths(month, 1))}
            className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-secondary"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {WEEKDAY_LABELS.map((label) => (
          <span
            key={label}
            className="pb-2 text-center text-[13px] text-ink-muted"
          >
            {label}
          </span>
        ))}

        {LEADING_BLANK_KEYS.slice(0, leadingBlanks).map((key) => (
          <span key={key} />
        ))}

        {Array.from({ length: dayCount }, (_, index) => {
          const day = new Date(
            monthStart.getFullYear(),
            monthStart.getMonth(),
            index + 1,
          )
          const selected = isSameDateKey(day, selectedDate)
          return (
            <button
              key={day.toISOString()}
              type="button"
              aria-current={selected ? 'date' : undefined}
              aria-label={`${formatDayNumber(day)}日 ${formatDayTitle(day)}`}
              onClick={() => onSelect(day)}
              className="group/day grid place-items-center py-0.5"
            >
              <span
                className={cn(
                  'grid size-9 place-items-center rounded-full text-[17px] transition-colors',
                  selected
                    ? 'bg-brand font-semibold text-surface'
                    : 'text-ink group-hover/day:bg-secondary',
                )}
              >
                {index + 1}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { MonthCalendar }
