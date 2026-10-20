import { Clock } from 'lucide-react'
import { useState } from 'react'
import { Popover, PopoverTrigger } from '@/components/ui/popover'
import { SelectPopoverContent } from '@/components/ui/select-popover'
import { formatDuration } from '@/lib/format'
import { WheelColumn } from './WheelColumn'

const HOURS = Array.from({ length: 24 }, (_, index) => index)
const MINUTES = Array.from({ length: 12 }, (_, index) => index * 5)

export interface DurationFieldProps {
  value: number
  onChange: (value: number) => void
}

/** 时长：双列滚轮，选到任意小时 / 5 分钟组合 */
function DurationField({ value, onChange }: DurationFieldProps) {
  const [open, setOpen] = useState(false)
  const hours = Math.min(23, Math.floor(value / 60))
  const minutes = value % 60
  const fullMinutes = MINUTES.reduce(
    (closest, candidate) =>
      Math.abs(candidate - minutes) < Math.abs(closest - minutes)
        ? candidate
        : closest,
    MINUTES[0],
  )

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="选择任务时长"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-sheet-surface px-3.5 text-[17px] text-ink"
        >
          <Clock className="size-[18px]" aria-hidden="true" />
          <span className="whitespace-nowrap tabular-nums">
            {formatDuration(value)}
          </span>
        </button>
      </PopoverTrigger>
      <SelectPopoverContent
        side="top"
        align="end"
        alignOffset={16}
        sideOffset={18}
        className="h-[228px] w-[300px] p-0"
      >
        <div className="absolute inset-0 overflow-hidden rounded-[32px]">
          <div className="absolute inset-x-0 top-0 bottom-3">
            <div
              aria-hidden="true"
              className="absolute inset-x-[9px] top-1/2 h-[31px] -translate-y-1/2 rounded-full bg-select-track"
            />
            <div className="absolute inset-y-0 right-[33px] left-[9px] flex">
              <WheelColumn
                ariaLabel="选择小时"
                values={HOURS}
                value={hours}
                unit="小时"
                onChange={(nextHours) => onChange(nextHours * 60 + fullMinutes)}
              />
              <WheelColumn
                ariaLabel="选择分钟"
                values={MINUTES}
                value={fullMinutes}
                unit="分钟"
                onChange={(nextMinutes) => onChange(hours * 60 + nextMinutes)}
              />
            </div>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-surface to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface to-transparent"
          />
        </div>
      </SelectPopoverContent>
    </Popover>
  )
}

export { DurationField }
