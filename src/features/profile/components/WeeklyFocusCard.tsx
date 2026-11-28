import { Minus, RefreshCw, TrendingDown, TrendingUp } from 'lucide-react'
import { useWeeklyFocusQuery } from '@/hooks/useFocusStats'
import { formatDuration, formatWeekdayShort, fromDateKey } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { WeeklyFocusStats } from '@/types/profile'

const SKELETON_KEYS = [
  'weekly-skeleton-1',
  'weekly-skeleton-2',
  'weekly-skeleton-3',
  'weekly-skeleton-4',
  'weekly-skeleton-5',
  'weekly-skeleton-6',
  'weekly-skeleton-7',
]

/** 与上周对比：上周为 0 时不展示百分比 */
function WeekComparison({ stats }: { stats: WeeklyFocusStats }) {
  if (stats.previousWeekTotalSeconds <= 0) {
    return (
      <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-ink-muted">
        <Minus className="size-3" aria-hidden="true" />
        暂无对比
      </span>
    )
  }

  const percent = Math.round(
    ((stats.totalSeconds - stats.previousWeekTotalSeconds) /
      stats.previousWeekTotalSeconds) *
      100,
  )

  if (percent === 0) {
    return (
      <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-ink-muted">
        <Minus className="size-3" aria-hidden="true" />
        与上周持平
      </span>
    )
  }

  if (percent > 0) {
    return (
      <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-success">
        <TrendingUp className="size-3" aria-hidden="true" />
        比上周多 {percent}%
      </span>
    )
  }

  return (
    <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-danger">
      <TrendingDown className="size-3" aria-hidden="true" />
      比上周少 {Math.abs(percent)}%
    </span>
  )
}

function WeeklyFocusSkeleton() {
  return (
    <section
      aria-busy="true"
      className="rounded-[24px] bg-surface px-4 py-4 shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]"
    >
      <span className="sr-only">本周专注加载中</span>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <span className="block h-5 w-20 animate-pulse rounded-full bg-secondary" />
          <span className="block h-3 w-32 animate-pulse rounded-full bg-secondary/70" />
        </div>
        <div className="space-y-2 text-right">
          <span className="ml-auto block h-4 w-16 animate-pulse rounded-full bg-secondary" />
          <span className="ml-auto block h-3 w-20 animate-pulse rounded-full bg-secondary/70" />
        </div>
      </div>
      <div className="mt-4 flex items-end gap-2">
        {SKELETON_KEYS.map((key) => (
          <div
            key={key}
            className="flex flex-1 flex-col items-center gap-1.5"
          >
            <span className="h-[76px] w-full animate-pulse rounded-full bg-secondary/70" />
            <span className="h-2 w-3 animate-pulse rounded-full bg-secondary" />
          </div>
        ))}
      </div>
    </section>
  )
}

/** 本周专注的小柱状图 */
function WeeklyFocusCard() {
  const weeklyQuery = useWeeklyFocusQuery()

  if (weeklyQuery.isPending) return <WeeklyFocusSkeleton />

  if (weeklyQuery.isError) {
    return (
      <section className="rounded-[24px] bg-surface px-4 py-4 shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]">
        <h2 className="text-[17px] font-bold tracking-tight text-ink-strong">
          本周专注
        </h2>
        <div className="flex flex-col items-center gap-2 py-4 text-center">
          <p className="text-[13px] text-ink-muted">本周专注加载失败</p>
          <button
            type="button"
            onClick={() => {
              void weeklyQuery.refetch()
            }}
            className="inline-flex h-8 items-center gap-1 rounded-full bg-secondary px-3 text-[12px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            重新加载
          </button>
        </div>
      </section>
    )
  }

  const stats = weeklyQuery.data
  const maxMinutes = Math.max(1, ...stats.days.map((day) => day.focusMinutes))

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
            {formatDuration(stats.totalMinutes)}
          </p>
          <WeekComparison stats={stats} />
        </div>
      </div>

      <div className="mt-4 flex items-end gap-2">
        {stats.days.map((day) => {
          const height = Math.max(
            10,
            Math.round((day.focusMinutes / maxMinutes) * 100),
          )
          const isPeak = day.focusMinutes > 0 && day.focusMinutes === maxMinutes
          return (
            <div
              key={day.date}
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
              <span className="text-[10px] text-ink-muted">
                {formatWeekdayShort(fromDateKey(day.date))}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { WeeklyFocusCard }
