import { Clock, LoaderCircle, MoreHorizontal, Repeat } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OptionChip } from './OptionChip'

export type PickerKey = 'time' | 'repeat'

export interface TodoFormActionsProps {
  timeLabel: string
  repeatLabel: string
  /** 当前展开的行内选择器 */
  openPicker: PickerKey | null
  onSelectPicker: (key: PickerKey) => void
  /** 打开详细信息弹窗 */
  onOpenDetail: () => void
  isPending: boolean
  canSubmit: boolean
  submitLabel: string
  onSubmit: () => void
}

/** 表单底部操作条：时间 / 重复 chip、更多、确定按钮 */
function TodoFormActions({
  timeLabel,
  repeatLabel,
  openPicker,
  onSelectPicker,
  onOpenDetail,
  isPending,
  canSubmit,
  submitLabel,
  onSubmit,
}: TodoFormActionsProps) {
  return (
    <div className="flex items-center justify-between gap-2 px-0.5">
      <div className="flex items-center gap-1.5">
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
        <button
          type="button"
          aria-label="打开详细信息"
          onClick={onOpenDetail}
          className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-ink shadow-[0_1px_2px_rgba(24,20,40,0.06)] transition-colors hover:bg-secondary/70"
        >
          <MoreHorizontal className="size-4" aria-hidden="true" />
        </button>
      </div>

      <Button
        onClick={onSubmit}
        disabled={!canSubmit}
        aria-busy={isPending}
        title={canSubmit ? undefined : '请先输入任务内容'}
        // 设计稿右下角是黑色胶囊：高 32px
        className="h-8 min-w-[64px] px-[18px] text-[15px] disabled:bg-ink-strong disabled:text-surface/80 disabled:opacity-100"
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
