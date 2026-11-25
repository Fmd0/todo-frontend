import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { Popover, PopoverTrigger } from '@/components/ui/popover'
import {
  SelectOptionList,
  type SelectOption,
} from '@/components/ui/select-option-list'
import { SelectPopoverContent } from '@/components/ui/select-popover'
import { cn } from '@/lib/utils'

export type DetailSelectOption<T extends string> = SelectOption<T>

export interface DetailSelectFieldProps<T extends string> {
  ariaLabel: string
  value: T
  options: DetailSelectOption<T>[]
  triggerIcon: LucideIcon
  triggerClassName?: string
  disabled?: boolean
  onChange: (value: T) => void
}

/** 行内胶囊下拉：点开后用统一 select 浮层列出枚举值 */
function DetailSelectField<T extends string>({
  ariaLabel,
  value,
  options,
  triggerIcon: TriggerIcon,
  triggerClassName,
  disabled = false,
  onChange,
}: DetailSelectFieldProps<T>) {
  const [open, setOpen] = useState(false)
  const current = options.find((option) => option.key === value) ?? options[0]

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={ariaLabel}
          disabled={disabled}
          className={cn(
            'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[17px] text-ink disabled:opacity-60',
            triggerClassName,
          )}
        >
          <TriggerIcon className="size-[18px]" aria-hidden="true" />
          <span className="whitespace-nowrap">{current.label}</span>
        </button>
      </PopoverTrigger>
      <SelectPopoverContent
        side="bottom"
        align="end"
        alignOffset={40}
        // 负偏移让浮层压住触发行，和设计稿一样从行顶开始
        sideOffset={-52}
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

export { DetailSelectField }
