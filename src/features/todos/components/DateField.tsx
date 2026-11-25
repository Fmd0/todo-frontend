import { Calendar } from 'lucide-react'
import { useState } from 'react'
import { Popover, PopoverTrigger } from '@/components/ui/popover'
import { SelectPopoverContent } from '@/components/ui/select-popover'
import { formatDateLabel, fromDateKey, toDateKey } from '@/lib/format'
import { MonthCalendar } from './MonthCalendar'

export interface DateFieldProps {
  /** 任务日期，格式 yyyy-MM-dd */
  date: string
  disabled?: boolean
  onSelect: (date: string) => void
}

/** 日期：复用月历组件，套上统一的 select 浮层 */
function DateField({ date, disabled = false, onSelect }: DateFieldProps) {
  const [open, setOpen] = useState(false)
  const selectedDate = fromDateKey(date)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="选择任务日期"
          disabled={disabled}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-sheet-surface px-3.5 text-[17px] text-ink disabled:opacity-60"
        >
          <Calendar className="size-[18px]" aria-hidden="true" />
          <span className="whitespace-nowrap tabular-nums">
            {formatDateLabel(selectedDate)}
          </span>
        </button>
      </PopoverTrigger>
      <SelectPopoverContent
        side="bottom"
        align="end"
        alignOffset={16}
        className="w-[350px] max-w-[calc(100vw-24px)] p-0"
      >
        <MonthCalendar
          selectedDate={selectedDate}
          onSelect={(next) => {
            onSelect(toDateKey(next))
            setOpen(false)
          }}
        />
      </SelectPopoverContent>
    </Popover>
  )
}

export { DateField }
