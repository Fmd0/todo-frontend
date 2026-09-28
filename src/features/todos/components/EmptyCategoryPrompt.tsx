import { AddCircleIcon } from './AddCircleButton'

export interface EmptyCategoryPromptProps {
  placeholder: string
  onAdd: () => void
  addAriaLabel: string
}

/**
 * 空分类下的虚线引导框，整块可点，点击即按该分类新增任务。
 * 内边距 / 圆角 / 图标尺寸都对齐 TodoCard，两者高度一致（含上下边框共 48px）。
 */
function EmptyCategoryPrompt({
  placeholder,
  onAdd,
  addAriaLabel,
}: EmptyCategoryPromptProps) {
  return (
    <button
      type="button"
      aria-label={addAriaLabel}
      onClick={onAdd}
      className="flex w-full items-center justify-between gap-2.5 rounded-[16px] border border-dashed border-line-dashed bg-surface/50 px-2.5 py-[7px] text-left transition-colors hover:border-ink-muted hover:bg-surface"
    >
      <span className="text-[15px] leading-tight text-ink-muted">
        {placeholder}
      </span>
      <AddCircleIcon className="size-8" />
    </button>
  )
}

export { EmptyCategoryPrompt }
