import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Popover, PopoverTrigger } from '@/components/ui/popover'
import { SelectPopoverContent } from '@/components/ui/select-popover'
import { formatMonthTitle } from '@/lib/format'
import { cn } from '@/lib/utils'
import { MonthCalendar } from './MonthCalendar'

export interface MonthPickerPopoverProps {
  selectedDate: Date
  onSelect: (date: Date) => void
}

/** 顶部右侧按钮：打开月历以跳转到任意日期 */
function MonthPickerPopover({
  selectedDate,
  onSelect,
}: MonthPickerPopoverProps) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="选择日期"
          className="inline-flex shrink-0 items-center gap-1 text-[15px] font-medium text-ink transition-opacity hover:opacity-70"
        >
          {formatMonthTitle(selectedDate)}
          <ChevronRight
            aria-hidden="true"
            className={cn(
              'size-4 text-ink-muted transition-transform duration-200',
              open && 'rotate-90',
            )}
          />
        </button>
      </PopoverTrigger>
      <SelectPopoverContent
        side="bottom"
        align="end"
        className="w-[350px] max-w-[88vw] p-0"
      >
        <MonthCalendar
          selectedDate={selectedDate}
          onSelect={(date) => {
            onSelect(date)
            setOpen(false)
          }}
        />
      </SelectPopoverContent>
    </Popover>
  )
}

export { MonthPickerPopover }
