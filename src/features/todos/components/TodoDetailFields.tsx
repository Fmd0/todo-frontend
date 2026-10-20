import { Repeat } from 'lucide-react'
import type { ReactNode } from 'react'
import type { RepeatType, TimeType } from '@/types/todo'
import {
  REPEAT_TYPE_CONFIG,
  TIME_TYPE_CONFIG,
  TIME_TYPE_MAP,
} from '../constants'
import {
  DetailSelectField,
  type DetailSelectOption,
} from './DetailSelectField'
import { DateField } from './DateField'
import { DurationField } from './DurationField'

export interface TodoDetailFieldsProps {
  timeType: TimeType
  repeat: RepeatType
  durationMinutes: number
  date: string
  onTimeTypeChange: (value: TimeType) => void
  onRepeatChange: (value: RepeatType) => void
  onDurationChange: (value: number) => void
  onDateChange: (value: string) => void
}

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex h-[60px] items-center justify-between gap-3 px-4">
      <span className="shrink-0 text-[17px] text-ink-strong">{label}</span>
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
  onDateChange,
}: TodoDetailFieldsProps) {
  const timeOptions: DetailSelectOption<TimeType>[] = TIME_TYPE_CONFIG.map(
    (item) => ({ key: item.key, label: item.label }),
  )
  const repeatOptions: DetailSelectOption<RepeatType>[] = REPEAT_TYPE_CONFIG.map(
    (item) => ({ key: item.key, label: item.detailLabel }),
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
          onChange={onTimeTypeChange}
        />
      </DetailRow>

      <DetailRow label="日期">
        <DateField date={date} onSelect={onDateChange} />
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
          onChange={onRepeatChange}
        />
      </DetailRow>
    </div>
  )
}

export { TodoDetailFields }
