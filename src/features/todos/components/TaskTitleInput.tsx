import { Input } from '@/components/ui/input'
import { useTaskTitleInput } from '../hooks/useTaskTitleInput'

export interface TaskTitleInputProps {
  value: string
  ariaLabel: string
  placeholder: string
  readOnly?: boolean
  className?: string
  onChange: (title: string) => void
  onCommit: (title: string) => void
  onEnter?: () => void
}

/** 带中文输入法处理与防抖智能选图的任务标题输入框 */
function TaskTitleInput({
  value,
  ariaLabel,
  placeholder,
  readOnly = false,
  className,
  onChange,
  onCommit,
  onEnter,
}: TaskTitleInputProps) {
  const handlers = useTaskTitleInput({ onChange, onCommit })

  return (
    <Input
      value={value}
      aria-label={ariaLabel}
      readOnly={readOnly}
      placeholder={placeholder}
      maxLength={200}
      onChange={readOnly ? undefined : handlers.onChange}
      onBlur={readOnly ? undefined : handlers.onBlur}
      onCompositionStart={readOnly ? undefined : handlers.onCompositionStart}
      onCompositionEnd={readOnly ? undefined : handlers.onCompositionEnd}
      onKeyDown={(event) => {
        if (!readOnly && event.key === 'Enter') onEnter?.()
      }}
      className={className}
    />
  )
}

export { TaskTitleInput }
