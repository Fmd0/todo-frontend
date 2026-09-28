import { cn } from '@/lib/utils'

export interface OptionPanelOption<T extends string> {
  key: T
  label: string
}

export interface OptionPanelProps<T extends string> {
  label: string
  options: OptionPanelOption<T>[]
  value: T
  onChange: (key: T) => void
}

/**
 * chip 展开后的行内选项面板。
 * 刻意不用 Popover：弹窗本身是 Radix Dialog，行内展开可避免嵌套浮层。
 */
function OptionPanel<T extends string>({
  label,
  options,
  value,
  onChange,
}: OptionPanelProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex flex-wrap gap-2 rounded-[18px] bg-secondary/70 p-3"
    >
      {options.map((option) => {
        const selected = option.key === value
        return (
          <button
            key={option.key}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.key)}
            className={cn(
              'h-9 rounded-full px-3.5 text-[15px]',
              selected
                ? 'bg-ink-strong font-semibold text-surface'
                : 'bg-surface text-ink',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export { OptionPanel }
