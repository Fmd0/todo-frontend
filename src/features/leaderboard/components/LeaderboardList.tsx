import type { LeaderboardEntry } from '@/types/leaderboard'
import { RankRow } from './RankRow'

export interface LeaderboardListProps {
  entries: LeaderboardEntry[]
}

/** 前三名之外的第 4–10 名 */
function LeaderboardList({ entries }: LeaderboardListProps) {
  const rest = entries.slice(3)
  if (rest.length === 0) return null

  return (
    <ol
      aria-label="第 4 到第 10 名"
      className="divide-y divide-line overflow-hidden rounded-[24px] bg-surface shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)]"
    >
      {rest.map((entry) => (
        <RankRow key={entry.userId} entry={entry} />
      ))}
    </ol>
  )
}

export { LeaderboardList }
