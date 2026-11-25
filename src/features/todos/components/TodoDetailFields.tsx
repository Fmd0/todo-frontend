import type { ReactNode } from 'react'
import type { TimeType } from '@/types/todo'
import { TIME_TYPE_CONFIG, TIME_TYPE_MAP } from '../constants'
import {
  DetailSelectField,
  type DetailSelectOption,
} from './DetailSelectField'
import { DateField } from './DateField'
import { DurationField } from './DurationField'

export interface TodoDetailFieldsProps {
  timeType: TimeType
  durationMinutes: number
  date: string
  readOnly?: boolean
  onTimeTypeChange: (value: TimeType) => void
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

/** 详细信息弹窗里的「具体时段 / 日期 / 时长」三行 */
function TodoDetailFields({
  timeType,
  durationMinutes,
  date,
  readOnly = false,
  onTimeTypeChange,
  onDurationChange,
  onDateChange,
}: TodoDetailFieldsProps) {
  const timeOptions: DetailSelectOption<TimeType>[] = TIME_TYPE_CONFIG.map(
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
          disabled={readOnly}
          onChange={onTimeTypeChange}
        />
      </DetailRow>

      <DetailRow label="日期">
        <DateField date={date} disabled={readOnly} onSelect={onDateChange} />
      </DetailRow>

      <DetailRow label="时长">
        <DurationField
          value={durationMinutes}
          disabled={readOnly}
          onChange={onDurationChange}
        />
      </DetailRow>

    </div>
  )
}

export { TodoDetailFields }
