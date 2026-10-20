import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { Popover, PopoverTrigger } from '@/components/ui/popover'
import {
  SelectOptionList,
  type SelectOption,
} from '@/components/ui/select-option-list'
import { SelectPopoverContent } from '@/components/ui/select-popover'
import { cn } from '@/lib/utils'

export interface SimpleSelectChipProps<T extends string> {
  icon: LucideIcon
  label: string
  ariaLabel: string
  value: T
  options: SelectOption<T>[]
  onChange: (value: T) => void
}

/** 简单信息弹窗底部的时间 / 重复 chip，点开同样是统一 select 浮层 */
function SimpleSelectChip<T extends string>({
  icon: Icon,
  label,
  ariaLabel,
  value,
  options,
  onChange,
}: SimpleSelectChipProps<T>) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={ariaLabel}
          className={cn(
            'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-surface px-2.5 text-[15px] font-medium text-ink transition-colors',
            'shadow-[0_1px_2px_rgba(24,20,40,0.06)]',
            open ? 'bg-secondary text-ink-strong' : 'hover:bg-secondary/70',
          )}
        >
          <Icon className="size-3.5" aria-hidden="true" />
          {label}
        </button>
      </PopoverTrigger>
      <SelectPopoverContent
        side="top"
        align="start"
        sideOffset={10}
        tail={false}
        className="w-[251px] p-0"
      >
        <SelectOptionList
          ariaLabel={ariaLabel}
          options={options}
          value={value}
          onChange={(next) => {
            onChange(next)
            setOpen(false)
          }}
        />
      </SelectPopoverContent>
    </Popover>
  )
}

export { SimpleSelectChip }
