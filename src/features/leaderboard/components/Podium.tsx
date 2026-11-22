import { formatDuration } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { LeaderboardEntry } from '@/types/leaderboard'
import { UserAvatar, type AvatarSize } from './UserAvatar'

interface PodiumStyle {
  order: string
  avatarSize: AvatarSize
  medalSize: string
  ring: string
}

/** 下标对应第 1 / 2 / 3 名，冠军居中且头像、奖牌更大 */
const PODIUM_STYLES: PodiumStyle[] = [
  {
    order: 'order-2',
    avatarSize: 'xl',
    medalSize: 'text-[32px]',
    ring: 'ring-rank-gold/70',
  },
  {
    order: 'order-1',
    avatarSize: 'lg',
    medalSize: 'text-[24px]',
    ring: 'ring-rank-silver/70',
  },
  {
    order: 'order-3',
    avatarSize: 'lg',
    medalSize: 'text-[24px]',
    ring: 'ring-rank-bronze/70',
  },
]

const MEDALS = ['🥇', '🥈', '🥉'] as const

export interface PodiumProps {
  entries: LeaderboardEntry[]
}

/** 榜单前三名：去掉领奖台底座，三人底部对齐 */
function Podium({ entries }: PodiumProps) {
  const topThree = entries.slice(0, 3)
  if (topThree.length === 0) return null

  return (
    <section
      aria-label="专注时长前三名"
      className="rounded-[28px] bg-surface px-4 py-5 shadow-[0_10px_28px_-16px_rgba(24,20,40,0.3)]"
    >
      <ol className="flex items-end justify-center gap-2">
        {topThree.map((entry, index) => {
          const style = PODIUM_STYLES[index]
          return (
            <li
              key={entry.id}
              className={cn(
                'flex min-w-0 flex-1 flex-col items-center',
                style.order,
              )}
            >
              <span
                aria-hidden="true"
                className={cn('leading-none', style.medalSize)}
              >
                {MEDALS[index]}
              </span>

              <span
                className={cn(
                  'relative mt-1.5 grid place-items-center rounded-full ring-2 ring-offset-2 ring-offset-surface',
                  style.ring,
                )}
              >
                <UserAvatar
                  emoji={entry.avatarEmoji}
                  tone={entry.avatarTone}
                  size={style.avatarSize}
                />
                <span className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full bg-ink-strong text-[11px] font-bold tabular-nums text-surface ring-2 ring-surface">
                  {entry.rank}
                </span>
              </span>

              <span className="mt-2.5 flex max-w-full items-center gap-1 text-[14px] font-semibold text-ink">
                <span className="truncate">{entry.name}</span>
                {entry.isCurrentUser && (
                  <span className="shrink-0 rounded-full bg-focus-track px-1.5 py-0.5 text-[10px] font-semibold text-focus-arrow">
                    我
                  </span>
                )}
              </span>
              <span className="mt-1 text-[12px] font-medium text-ink-muted">
                {formatDuration(entry.focusMinutes)}
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export { Podium }
