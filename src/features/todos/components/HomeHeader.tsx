import { formatDayTitle } from '@/lib/format'
import { HeaderTopBar } from './HeaderTopBar'
import { MonthPickerPopover } from './MonthPickerPopover'

export interface HomeHeaderProps {
  selectedDate: Date
  onAdd: () => void
  onSelectDate: (date: Date) => void
}

function HomeHeader({ selectedDate, onAdd, onSelectDate }: HomeHeaderProps) {
  return (
    <header className="space-y-4 pt-4">
      <HeaderTopBar onAdd={onAdd} />
      <div className="flex items-end justify-between gap-3">
        <h1 className="text-[30px] leading-none font-bold tracking-tight text-ink-strong">
          {formatDayTitle(selectedDate)}
        </h1>
        <MonthPickerPopover
          selectedDate={selectedDate}
          onSelect={onSelectDate}
        />
      </div>
    </header>
  )
}

export { HomeHeader }
