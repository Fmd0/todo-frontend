import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

export interface FieldOption<T extends string> {
  key: T
  label: string
  icon?: LucideIcon
}

export interface DetailSelectFieldProps<T extends string> {
  ariaLabel: string
  value: T
  options: FieldOption<T>[]
  triggerIcon: LucideIcon
  triggerClassName?: string
  /** 浮层优先向上还是向下展开 */
  side?: 'top' | 'bottom'
  onChange: (value: T) => void
}

/** 行内胶囊下拉：点开后在浮层里列枚举值 */
function DetailSelectField<T extends string>({
  ariaLabel,
  value,
  options,
  triggerIcon: TriggerIcon,
  triggerClassName,
  side = 'bottom',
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
          className={cn(
            'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[18px] text-ink',
            triggerClassName,
          )}
        >
          <TriggerIcon className="size-[18px]" aria-hidden="true" />
          <span className="whitespace-nowrap">{current.label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        side={side}
        align="end"
        // 详细信息弹窗是 z-60 的 Dialog，浮层必须再高一层
        className="z-[70] w-[180px] p-2"
      >
        <div role="listbox" aria-label={ariaLabel} className="space-y-0.5">
          {options.map((option) => {
            const selected = option.key === value
            return (
              <button
                key={option.key}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(option.key)
                  setOpen(false)
                }}
                className={cn(
                  'flex h-10 w-full items-center gap-2 rounded-[13px] px-3 text-left text-[16px]',
                  selected
                    ? 'bg-ink-strong text-surface'
                    : 'text-ink hover:bg-secondary',
                )}
              >
                {option.icon && (
                  <option.icon className="size-4" aria-hidden="true" />
                )}
                {option.label}
              </button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { DetailSelectField }
