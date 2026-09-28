import { ChevronDown, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CategoryPillProps {
  label: string
  count: number
  /** 「完成」分类没有图标 */
  icon?: LucideIcon
  pillClassName: string
  collapsed: boolean
  /** 不传表示该分类不可收起（空分类没有内容可折叠），此时不渲染箭头 */
  onToggle?: () => void
}

function CategoryPill({
  label,
  count,
  icon: Icon,
  pillClassName,
  collapsed,
  onToggle,
}: CategoryPillProps) {
  const collapsible = onToggle !== undefined
  const className = cn(
    'inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[15px] font-semibold text-ink',
    collapsible && 'transition-[filter] hover:brightness-[0.97]',
    pillClassName,
  )
  const content = (
    <>
      {Icon && <Icon className="size-3.5" aria-hidden="true" />}
      <span>
        {label} ({count})
      </span>
      {collapsible && (
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-3.5 transition-transform duration-200',
            collapsed && '-rotate-90',
          )}
        />
      )}
    </>
  )

  // 不可收起时用非交互元素，避免出现点了没反应的按钮
  if (!collapsible) {
    return <span className={className}>{content}</span>
  }

  return (
    <button
      type="button"
      aria-expanded={!collapsed}
      onClick={onToggle}
      className={className}
    >
      {content}
    </button>
  )
}

export { CategoryPill }
