import { Clock, LoaderCircle, Repeat } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OptionChip } from './OptionChip'

export type PickerKey = 'time' | 'repeat'

export interface TodoFormActionsProps {
  timeLabel: string
  repeatLabel: string
  /** 当前展开的行内选择器 */
  openPicker: PickerKey | null
  onSelectPicker: (key: PickerKey) => void
  isPending: boolean
  canSubmit: boolean
  submitLabel: string
  onSubmit: () => void
}

/** 表单底部操作条：时间 / 重复 chip、确定按钮 */
function TodoFormActions({
  timeLabel,
  repeatLabel,
  openPicker,
  onSelectPicker,
  isPending,
  canSubmit,
  submitLabel,
  onSubmit,
}: TodoFormActionsProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <OptionChip
          icon={Clock}
          label={timeLabel}
          active={openPicker === 'time'}
          ariaLabel="选择任务时间"
          onClick={() => onSelectPicker('time')}
        />
        <OptionChip
          icon={Repeat}
          label={repeatLabel}
          active={openPicker === 'repeat'}
          ariaLabel="选择重复方式"
          onClick={() => onSelectPicker('repeat')}
        />
      </div>

      <Button
        onClick={onSubmit}
        disabled={!canSubmit}
        aria-busy={isPending}
        className="h-10 min-w-[76px] px-5"
      >
        {isPending ? (
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          submitLabel
        )}
      </Button>
    </div>
  )
}

export { TodoFormActions }
