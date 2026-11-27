import { formatDuration } from '@/lib/format'
import type { LeaderboardEntry } from '@/types/leaderboard'

export interface MyRankCardProps {
  entry: LeaderboardEntry
  previousEntry?: LeaderboardEntry
}

/** 当前用户排名摘要：突出名次，并给出与上一名的差距 */
function MyRankCard({ entry, previousEntry }: MyRankCardProps) {
  const gapText = previousEntry
    ? `距上一名还差 ${formatDuration(previousEntry.focusMinutes - entry.focusMinutes)}`
    : '暂列榜首，继续保持'

  return (
    <section
      aria-label="我的排名"
      className="flex items-center gap-3 rounded-[24px] bg-linear-to-r from-pill-evening to-pill-afternoon px-4 py-3.5 shadow-[0_8px_24px_-18px_rgba(24,20,40,0.3)]"
    >
      <span
        aria-hidden="true"
        className="grid size-12 shrink-0 place-items-center rounded-full bg-surface font-semibold text-[21px] leading-none text-ink-strong shadow-[0_4px_12px_-8px_rgba(24,20,40,0.35)]"
      >
        {entry.rank}
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] leading-none text-ink-muted">我的排名</p>
        <p className="mt-1 truncate text-[16px] leading-tight font-bold text-ink-strong">
          第 {entry.rank} 名 · {entry.nickname}
        </p>
        <p className="mt-1 truncate text-[11px] leading-none text-ink-muted">
          {gapText}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-[11px] leading-none text-ink-muted">专注时长</p>
        <p className="mt-1 text-[15px] leading-tight font-semibold tabular-nums text-ink-strong">
          {formatDuration(entry.focusMinutes)}
        </p>
      </div>
    </section>
  )
}

export { MyRankCard }
