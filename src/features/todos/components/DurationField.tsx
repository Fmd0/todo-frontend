import { Clock } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { formatDuration } from '@/lib/format'
import { cn } from '@/lib/utils'
import { DURATION_PRESET_MINUTES } from '../constants'

export interface DurationFieldProps {
  value: number
  onChange: (value: number) => void
}

/** 时长：快捷枚举 + 最后一项自定义分钟数 */
function DurationField({ value, onChange }: DurationFieldProps) {
  const [open, setOpen] = useState(false)
  const [customOpen, setCustomOpen] = useState(false)
  const [customValue, setCustomValue] = useState(String(value))

  function handleOpenChange(next: boolean): void {
    setOpen(next)
    if (!next) setCustomOpen(false)
  }

  function applyCustom(): void {
    const minutes = Number(customValue)
    if (!Number.isInteger(minutes) || minutes <= 0 || minutes > 1440) return
    onChange(minutes)
    setOpen(false)
    setCustomOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="选择任务时长"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-sheet-surface px-3.5 text-[18px] text-ink"
        >
          <Clock className="size-[18px]" aria-hidden="true" />
          <span className="whitespace-nowrap">{formatDuration(value)}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        // 详细信息弹窗是 z-60 的 Dialog，浮层必须再高一层
        className="z-[70] w-[200px] p-2"
      >
        <div role="listbox" aria-label="选择任务时长" className="space-y-0.5">
          {DURATION_PRESET_MINUTES.map((minutes) => {
            const selected = minutes === value
            return (
              <button
                key={minutes}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(minutes)
                  setOpen(false)
                }}
                className={cn(
                  'flex h-10 w-full items-center rounded-[13px] px-3 text-left text-[16px]',
                  selected
                    ? 'bg-ink-strong text-surface'
                    : 'text-ink hover:bg-secondary',
                )}
              >
                {formatDuration(minutes)}
              </button>
            )
          })}
        </div>

        <div className="my-1 h-px bg-line" />

        {customOpen ? (
          <form
            className="flex items-center gap-1.5 px-1 pb-1"
            onSubmit={(event) => {
              event.preventDefault()
              applyCustom()
            }}
          >
            <Input
              type="number"
              inputMode="numeric"
              min={1}
              max={1440}
              value={customValue}
              aria-label="自定义时长（分钟）"
              placeholder="分钟数"
              onChange={(event) => setCustomValue(event.target.value)}
              className="h-9 w-full rounded-full bg-secondary px-3 text-[15px]"
            />
            <Button type="submit" size="sm" className="h-9 px-3">
              确定
            </Button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => {
              setCustomValue(String(value))
              setCustomOpen(true)
            }}
            className="flex h-10 w-full items-center rounded-[13px] px-3 text-left text-[16px] text-ink hover:bg-secondary"
          >
            自定义时长…
          </button>
        )}
      </PopoverContent>
    </Popover>
  )
}

export { DurationField }
