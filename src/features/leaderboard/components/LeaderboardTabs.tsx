import { cn } from '@/lib/utils'
import type { LeaderboardPeriod } from '@/types/leaderboard'

const PERIOD_OPTIONS: { value: LeaderboardPeriod; label: string }[] = [
  { value: 'daily', label: '日榜' },
  { value: 'weekly', label: '周榜' },
]

export interface LeaderboardTabsProps {
  value: LeaderboardPeriod
  onChange: (period: LeaderboardPeriod) => void
}

/** 日榜 / 周榜切换，选中项用白色胶囊浮在灰色轨道上 */
function LeaderboardTabs({ value, onChange }: LeaderboardTabsProps) {
  return (
    <div
      role="group"
      aria-label="排行榜时间范围"
      className="grid grid-cols-2 gap-1 rounded-full bg-secondary p-1"
    >
      {PERIOD_OPTIONS.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'h-10 rounded-full text-[15px] font-semibold transition-[background-color,color,box-shadow]',
              selected
                ? 'bg-surface text-ink-strong shadow-[0_4px_12px_-6px_rgba(24,20,40,0.3)]'
                : 'text-ink-muted hover:text-ink',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export { LeaderboardTabs }
