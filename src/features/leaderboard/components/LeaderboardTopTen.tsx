import type { LeaderboardEntry } from '@/types/leaderboard'
import { LeaderboardList } from './LeaderboardList'
import { Podium } from './Podium'

export interface LeaderboardTopTenProps {
  entries: LeaderboardEntry[]
}

/** 前十名完整区块：标题 + 前三名 + 第 4–10 名 */
function LeaderboardTopTen({ entries }: LeaderboardTopTenProps) {
  return (
    <section aria-label="前十名榜单" className="space-y-3">
      <div className="flex items-end justify-between px-1">
        <h2 className="text-[17px] font-bold tracking-tight text-ink-strong">
          TOP 10
        </h2>
        <span className="text-[11px] text-ink-muted">仅展示前 10 名</span>
      </div>

      <Podium entries={entries} />
      <LeaderboardList entries={entries} />
    </section>
  )
}

export { LeaderboardTopTen }
