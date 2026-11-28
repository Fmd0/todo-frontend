import { Flame, Plus } from 'lucide-react'
import { useFocusStreakQuery } from '@/hooks/useFocusStats'

export interface HeaderTopBarProps {
  onAdd: () => void
}

/** 顶部栏：左侧连续打卡天数，右侧新增任务 */
function HeaderTopBar({ onAdd }: HeaderTopBarProps) {
  const streakQuery = useFocusStreakQuery()
  const streakDays = streakQuery.data?.currentStreakDays ?? 0

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="group relative shrink-0">
        <button
          type="button"
          aria-label={`连续打卡 ${streakDays} 天`}
          aria-describedby="streak-tooltip"
          className="flex h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 shadow-[0_6px_16px_-12px_rgba(24,20,40,0.28)] transition-colors hover:bg-secondary focus-visible:bg-secondary"
        >
          <Flame
            className="size-5 fill-brand/10 text-brand"
            strokeWidth={2.2}
            aria-hidden="true"
          />
          <span className="text-[15px] leading-none font-semibold text-ink-strong tabular-nums">
            {streakDays}
          </span>
          <span className="text-[11px] leading-none font-medium text-ink-muted">
            天
          </span>
        </button>

        <div
          id="streak-tooltip"
          role="tooltip"
          className="pointer-events-none invisible absolute top-1/2 left-full z-30 ml-2 w-max max-w-[200px] -translate-y-1/2 rounded-[16px] border border-line bg-surface px-3 py-2 opacity-0 shadow-[0_18px_46px_-18px_rgba(24,20,40,0.32)] transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
        >
          <p className="text-[12px] font-semibold text-ink-strong">
            连续打卡 {streakDays} 天
          </p>
          <p className="mt-0.5 text-[10px] leading-relaxed text-ink-muted">
            每天专注 2 分钟即可延续记录
          </p>
        </div>
      </div>

      <div className="flex h-11 shrink-0 items-center rounded-full border border-line bg-surface p-0.5 shadow-[0_6px_16px_-12px_rgba(24,20,40,0.28)]">
        <button
          type="button"
          aria-label="新增任务"
          onClick={onAdd}
          className="grid size-10 place-items-center rounded-full text-ink-strong transition-colors hover:bg-secondary"
        >
          <Plus className="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export { HeaderTopBar }
