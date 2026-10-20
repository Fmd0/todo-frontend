import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SelectOption<T extends string> {
  key: T
  label: string
}

export interface SelectOptionListProps<T extends string> {
  ariaLabel: string
  options: SelectOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
}

/**
 * select 浮层里的选项列表。设计稿规则：
 * 行高 46px、文字 20px、左内边距 46px、选中项左侧打勾，没有整行高亮。
 */
function SelectOptionList<T extends string>({
  ariaLabel,
  options,
  value,
  onChange,
  className,
}: SelectOptionListProps<T>) {
  return (
    <div
      role="listbox"
      aria-label={ariaLabel}
      className={cn('py-[11px]', className)}
    >
      {options.map((option) => {
        const selected = option.key === value
        return (
          <button
            key={option.key}
            type="button"
            role="option"
            aria-selected={selected}
            onClick={() => onChange(option.key)}
            className="relative flex h-[46px] w-full items-center pr-6 pl-[46px] text-left text-[20px] text-ink-strong transition-colors hover:bg-secondary/40"
          >
            {selected && (
              <Check
                className="absolute left-6 size-5 text-ink-strong"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export { SelectOptionList }
