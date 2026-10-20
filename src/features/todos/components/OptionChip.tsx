import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface OptionChipProps {
  icon: LucideIcon
  label: string
  /** 展开态，用于高亮 */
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
        // 设计稿：高 32px、白底、无描边，内容左右各留 10px
        'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-surface px-2.5 text-[15px] font-medium text-ink transition-colors',
        'shadow-[0_1px_2px_rgba(24,20,40,0.06)]',
        active ? 'bg-secondary text-ink-strong' : 'hover:bg-secondary/70',
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {label}
    </button>
  )
}

export { OptionChip }
