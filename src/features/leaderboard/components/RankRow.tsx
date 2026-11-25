import { formatDuration } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { LeaderboardEntry } from '@/types/leaderboard'
import { UserAvatar } from './UserAvatar'

export interface RankRowProps {
  entry: LeaderboardEntry
}

/** 第 4 名及之后的榜单行 */
function RankRow({ entry }: RankRowProps) {
  return (
    <li
      className={cn(
        'flex items-center gap-3 px-3.5 py-3.5',
        entry.isCurrentUser && 'bg-focus-track/40',
      )}
    >
      <span className="w-6 shrink-0 text-center font-semibold text-[17px] leading-none tabular-nums text-ink-muted">
        {entry.rank}
      </span>

      <UserAvatar
        emoji={entry.avatarEmoji}
        tone={entry.avatarTone}
        size="sm"
      />

      <div className="flex min-w-0 flex-1 items-center gap-1.5">
        <span className="truncate text-[15px] leading-tight font-semibold text-ink">
          {entry.name}
        </span>
        {entry.isCurrentUser && (
          <span className="shrink-0 rounded-full bg-focus-track px-1.5 py-0.5 text-[10px] font-semibold text-focus-arrow">
            我
          </span>
        )}
      </div>

      <span className="shrink-0 text-right text-[14px] leading-tight font-semibold tabular-nums text-ink-strong">
        {formatDuration(entry.focusMinutes)}
      </span>
    </li>
  )
}

export { RankRow }
