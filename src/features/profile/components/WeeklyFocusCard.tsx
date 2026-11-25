import { TrendingUp } from 'lucide-react'
import { formatDuration } from '@/lib/format'
import { cn } from '@/lib/utils'
import { WEEKLY_FOCUS_MINUTES } from '../constants'

/** 本周专注的小柱状图，给个人中心增加一点数据感 */
function WeeklyFocusCard() {
  const totalMinutes = WEEKLY_FOCUS_MINUTES.reduce(
    (sum, item) => sum + item.minutes,
    0,
  )
  const maxMinutes = Math.max(...WEEKLY_FOCUS_MINUTES.map((item) => item.minutes))

  return (
    <section className="rounded-[24px] bg-surface px-4 py-4 shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-bold tracking-tight text-ink-strong">
            本周专注
          </h2>
          <p className="mt-0.5 text-[11px] text-ink-muted">
            每天一点点，节奏刚刚好
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[15px] font-semibold text-ink-strong">
            {formatDuration(totalMinutes)}
          </p>
          <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-success">
            <TrendingUp className="size-3" aria-hidden="true" />
            比上周多 18%
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-end gap-2">
        {WEEKLY_FOCUS_MINUTES.map((item) => {
          const height = Math.max(
            10,
            Math.round((item.minutes / maxMinutes) * 100),
          )
          const isPeak = item.minutes === maxMinutes
          return (
            <div
              key={item.day}
              className="flex flex-1 flex-col items-center gap-1.5"
            >
              <div className="flex h-[76px] w-full items-end rounded-full bg-secondary/70">
                <span
                  className={cn(
                    'w-full rounded-full',
                    isPeak ? 'bg-brand' : 'bg-focus-accent/75',
                  )}
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="text-[10px] text-ink-muted">{item.day}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { WeeklyFocusCard }
