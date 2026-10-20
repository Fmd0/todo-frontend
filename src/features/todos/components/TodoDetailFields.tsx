import { Calendar, Repeat } from 'lucide-react'
import type { ReactNode } from 'react'
import { formatDateLabel, fromDateKey } from '@/lib/format'
import type { RepeatType, TimeType } from '@/types/todo'
import {
  REPEAT_TYPE_CONFIG,
  TIME_TYPE_CONFIG,
  TIME_TYPE_MAP,
} from '../constants'
import { DetailSelectField, type FieldOption } from './DetailSelectField'
import { DurationField } from './DurationField'

export interface TodoDetailFieldsProps {
  timeType: TimeType
  repeat: RepeatType
  durationMinutes: number
  date: string
  onTimeTypeChange: (value: TimeType) => void
  onRepeatChange: (value: RepeatType) => void
  onDurationChange: (value: number) => void
}

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex h-[60px] items-center justify-between gap-3 px-4">
      <span className="shrink-0 text-[18px] text-ink-strong">{label}</span>
      {children}
    </div>
  )
}

/** 详细信息弹窗里的「具体时段 / 日期 / 时长 / 重复」四行 */
function TodoDetailFields({
  timeType,
  repeat,
  durationMinutes,
  date,
  onTimeTypeChange,
  onRepeatChange,
  onDurationChange,
}: TodoDetailFieldsProps) {
  const timeOptions: FieldOption<TimeType>[] = TIME_TYPE_CONFIG.map((item) => ({
    key: item.key,
    label: item.label,
    icon: item.icon,
  }))
  const repeatOptions: FieldOption<RepeatType>[] = REPEAT_TYPE_CONFIG.map(
    (item) => ({ key: item.key, label: item.label }),
  )

  return (
    <div className="mt-3 divide-y divide-line rounded-[28px] bg-surface">
      <DetailRow label="具体时段">
        <DetailSelectField
          ariaLabel="选择具体时段"
          value={timeType}
          options={timeOptions}
          triggerIcon={TIME_TYPE_MAP[timeType].icon}
          triggerClassName={TIME_TYPE_MAP[timeType].pillClass}
          side="bottom"
          onChange={onTimeTypeChange}
        />
      </DetailRow>

      <DetailRow label="日期">
        <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-sheet-surface px-3.5 text-[18px] text-ink">
          <Calendar className="size-[18px]" aria-hidden="true" />
          <span className="whitespace-nowrap">
            {formatDateLabel(fromDateKey(date))}
          </span>
        </span>
      </DetailRow>

      <DetailRow label="时长">
        <DurationField value={durationMinutes} onChange={onDurationChange} />
      </DetailRow>

      <DetailRow label="重复">
        <DetailSelectField
          ariaLabel="选择重复方式"
          value={repeat}
          options={repeatOptions}
          triggerIcon={Repeat}
          triggerClassName="bg-sheet-surface"
          side="top"
          onChange={onRepeatChange}
        />
      </DetailRow>
    </div>
  )
}

export { TodoDetailFields }
