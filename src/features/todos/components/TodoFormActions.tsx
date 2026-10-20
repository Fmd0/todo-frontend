import { Clock, LoaderCircle, MoreHorizontal, Repeat } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { RepeatType, TimeType } from '@/types/todo'
import {
  REPEAT_TYPE_CONFIG,
  REPEAT_TYPE_MAP,
  TIME_TYPE_CONFIG,
  TIME_TYPE_MAP,
} from '../constants'
import { SimpleSelectChip } from './SimpleSelectChip'

export interface TodoFormActionsProps {
  timeType: TimeType
  repeat: RepeatType
  onTimeTypeChange: (timeType: TimeType) => void
  onRepeatChange: (repeat: RepeatType) => void
  /** 打开详细信息弹窗 */
  onOpenDetail: () => void
  isPending: boolean
  canSubmit: boolean
  submitLabel: string
  onSubmit: () => void
}

/** 表单底部操作条：时间 / 重复 chip、更多、确定按钮 */
function TodoFormActions({
  timeType,
  repeat,
  onTimeTypeChange,
  onRepeatChange,
  onOpenDetail,
  isPending,
  canSubmit,
  submitLabel,
  onSubmit,
}: TodoFormActionsProps) {
  return (
    <div className="flex items-center justify-between gap-2 px-0.5">
      <div className="flex items-center gap-1.5">
        <SimpleSelectChip
          icon={Clock}
          label={TIME_TYPE_MAP[timeType].label}
          ariaLabel="选择任务时间"
          value={timeType}
          options={TIME_TYPE_CONFIG.map((item) => ({
            key: item.key,
            label: item.label,
          }))}
          onChange={onTimeTypeChange}
        />
        <SimpleSelectChip
          icon={Repeat}
          label={REPEAT_TYPE_MAP[repeat].label}
          ariaLabel="选择重复方式"
          value={repeat}
          options={REPEAT_TYPE_CONFIG.map((item) => ({
            key: item.key,
            label: item.label,
          }))}
          onChange={onRepeatChange}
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
