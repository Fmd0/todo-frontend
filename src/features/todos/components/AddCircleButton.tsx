import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AddCircleIconProps {
  className?: string
}

/** 纯视觉的圆形加号，供外层已是 button 的场景复用，避免按钮嵌套 */
function AddCircleIcon({ className }: AddCircleIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-ink-muted',
        className,
      )}
    >
      <Plus className="size-4" />
    </span>
  )
}

export interface AddCircleButtonProps {
  onClick: () => void
  ariaLabel: string
  className?: string
}

function AddCircleButton({ onClick, ariaLabel, className }: AddCircleButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className="group"
    >
      <AddCircleIcon
        className={cn('transition-colors group-hover:bg-line', className)}
      />
    </button>
  )
}

export { AddCircleButton, AddCircleIcon }
