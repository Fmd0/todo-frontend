import { Clock } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Popover, PopoverTrigger } from '@/components/ui/popover'
import { SelectPopoverContent } from '@/components/ui/select-popover'
import { formatDuration } from '@/lib/format'

const MAX_HOURS = 99
const MAX_MINUTES = 59

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export interface DurationFieldProps {
  value: number
  disabled?: boolean
  onChange: (value: number) => void
}

/** 时长：两个原生数字输入框，分别接收小时和分钟，确定后写回并关闭 */
function DurationField({ value, disabled = false, onChange }: DurationFieldProps) {
  const [open, setOpen] = useState(false)
  const [hoursText, setHoursText] = useState('')
  const [minutesText, setMinutesText] = useState('')

  const hours = Math.floor(value / 60)
  const minutes = value % 60
  const hoursValue = clamp(Number(hoursText) || 0, 0, MAX_HOURS)
  const minutesValue = clamp(Number(minutesText) || 0, 0, MAX_MINUTES)
  const totalMinutes = hoursValue * 60 + minutesValue
  const canConfirm = totalMinutes > 0

  function handleOpenChange(next: boolean): void {
    setOpen(next)
    if (next) {
      setHoursText(String(hours))
      setMinutesText(String(minutes))
    }
  }

  function confirm(): void {
    if (!canConfirm) return
    onChange(totalMinutes)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="选择任务时长"
          disabled={disabled}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-sheet-surface px-3.5 text-[17px] text-ink disabled:opacity-60"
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
        className="w-[268px] p-0"
      >
        <div className="p-4">
          <div className="flex items-stretch gap-2">
            <label className="flex-1 rounded-[18px] bg-secondary px-3 py-2 text-center">
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={MAX_HOURS}
                value={hoursText}
                aria-label="小时"
                onFocus={(event) => event.currentTarget.select()}
                onChange={(event) => setHoursText(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter') return
                  event.preventDefault()
                  confirm()
                }}
                className="w-full bg-transparent text-center text-[24px] font-semibold tabular-nums text-ink-strong outline-none"
              />
              <span className="text-[13px] text-ink-muted">小时</span>
            </label>

            <label className="flex-1 rounded-[18px] bg-secondary px-3 py-2 text-center">
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={MAX_MINUTES}
                value={minutesText}
                aria-label="分钟"
                onFocus={(event) => event.currentTarget.select()}
                onChange={(event) => setMinutesText(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter') return
                  event.preventDefault()
                  confirm()
                }}
                className="w-full bg-transparent text-center text-[24px] font-semibold tabular-nums text-ink-strong outline-none"
              />
              <span className="text-[13px] text-ink-muted">分钟</span>
            </label>
          </div>

          <Button
            onClick={confirm}
            disabled={!canConfirm}
            className="mt-4 h-10 w-full rounded-full text-[16px]"
          >
            确定
          </Button>
        </div>
      </SelectPopoverContent>
    </Popover>
  )
}

export { DurationField }
