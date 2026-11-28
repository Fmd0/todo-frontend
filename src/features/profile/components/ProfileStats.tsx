import { PROFILE_STATS } from '../constants'

export interface ProfileStatsProps {
  redeemedCount: number
  streakDays: number
}

/** 三个简洁的个人数据，撑起页面中段 */
function ProfileStats({ redeemedCount, streakDays }: ProfileStatsProps) {
  const stats = [
    { label: '累计专注', value: PROFILE_STATS.totalFocusHours, unit: '小时' },
    { label: '连续专注', value: streakDays, unit: '天' },
    { label: '已兑换', value: redeemedCount, unit: '件' },
  ]

  return (
    <section
      aria-label="个人数据"
      className="grid grid-cols-3 divide-x divide-line rounded-[24px] bg-surface py-3.5 shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col items-center gap-1 px-2 text-center"
        >
          <p className="flex items-baseline gap-0.5">
            <span className="font-semibold text-[24px] leading-none text-ink-strong tabular-nums">
              {stat.value}
            </span>
            <span className="text-[10px] text-ink-muted">{stat.unit}</span>
          </p>
          <span className="text-[11px] text-ink-muted">{stat.label}</span>
        </div>
      ))}
    </section>
  )
}

export { ProfileStats }
