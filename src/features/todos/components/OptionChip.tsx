import { ChevronDown, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface OptionChipProps {
  icon: LucideIcon
  label: string
  /** 展开态，用于高亮与箭头方向 */
  active: boolean
  onClick: () => void
  ariaLabel: string
}

/** 新增任务弹窗底部的时间 / 重复选择 chip */
function OptionChip({
  icon: Icon,
  label,
  active,
  onClick,
  ariaLabel,
}: OptionChipProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-expanded={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[15px] font-medium transition-colors',
        active
          ? 'border-ink bg-secondary text-ink-strong'
          : 'border-line bg-surface text-ink hover:border-ink-muted hover:bg-secondary/50',
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      {label}
      <ChevronDown
        aria-hidden="true"
        className={cn(
          'size-4 text-ink-muted transition-transform duration-200',
          active && 'rotate-180',
        )}
      />
    </button>
  )
}

export { OptionChip }
