import {
  buildWeekDays,
  formatDayNumber,
  formatDayTitle,
  formatWeekdayShort,
  isSameDateKey,
} from '@/lib/format'
import { cn } from '@/lib/utils'

export interface WeekStripProps {
  selectedDate: Date
  onSelect: (date: Date) => void
}

/** 顶部近一周日期条，用于在选中日期所在自然周内切换 */
function WeekStrip({ selectedDate, onSelect }: WeekStripProps) {
  const days = buildWeekDays(selectedDate)

  return (
    // 日期条比正文内容更宽：正文左右 20px，这里收成 12px
    <div className="-mx-2 flex items-stretch">
      {days.map((day) => {
        const selected = isSameDateKey(day, selectedDate)
        return (
          <button
            key={day.toISOString()}
            type="button"
            aria-current={selected ? 'date' : undefined}
            aria-label={`${formatDayNumber(day)}日 ${formatDayTitle(day)}`}
            onClick={() => onSelect(day)}
            className={cn(
              'flex flex-1 flex-col items-center gap-1.5 rounded-[20px] py-[9px] transition-colors',
              selected ? 'bg-date-selected/80' : 'hover:bg-date-selected/50',
            )}
          >
            <span
              className={cn(
                'text-[11px] leading-none',
                selected ? 'text-ink' : 'text-ink-muted',
              )}
            >
              {formatWeekdayShort(day)}
            </span>
            <span
              className={cn(
                'text-[21px] leading-none tracking-tight',
                selected
                  ? 'font-semibold text-ink-strong'
                  : 'text-ink-muted',
              )}
            >
              {formatDayNumber(day)}
            </span>
            <span
              className={cn(
                'h-[3px] w-6 rounded-full',
                selected ? 'bg-ink' : 'bg-transparent',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}

export { WeekStrip }
