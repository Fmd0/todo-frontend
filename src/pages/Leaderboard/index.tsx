import { useSearchParams } from 'react-router'
import { LeaderboardHeader } from '@/features/leaderboard/components/LeaderboardHeader'
import { LeaderboardTabs } from '@/features/leaderboard/components/LeaderboardTabs'
import {
  LeaderboardEmpty,
  LeaderboardError,
  LeaderboardSkeleton,
} from '@/features/leaderboard/components/LeaderboardStates'
import { LeaderboardTopTen } from '@/features/leaderboard/components/LeaderboardTopTen'
import { MyRankCard } from '@/features/leaderboard/components/MyRankCard'
import { useLeaderboardQuery } from '@/hooks/useLeaderboard'
import type { LeaderboardPeriod } from '@/types/leaderboard'

function readPeriod(value: string | null): LeaderboardPeriod {
  return value === 'weekly' ? 'weekly' : 'daily'
}

function Leaderboard() {
  // 当前榜单放 URL，刷新后仍停留在日榜 / 周榜
  const [searchParams, setSearchParams] = useSearchParams()
  const period = readPeriod(searchParams.get('period'))
  const leaderboardQuery = useLeaderboardQuery(period)

  const board = leaderboardQuery.data
  const myEntry = board?.currentUserEntry
  const previousEntry = board?.currentUserPreviousEntry

  function handlePeriodChange(next: LeaderboardPeriod): void {
    setSearchParams((current) => {
      const params = new URLSearchParams(current)
      if (next === 'daily') {
        params.delete('period')
      } else {
        params.set('period', next)
      }
      return params
    })
  }

  return (
    <div className="space-y-4">
      <LeaderboardHeader />

      <LeaderboardTabs value={period} onChange={handlePeriodChange} />

      <div className="space-y-4">
        {leaderboardQuery.isPending ? (
          <LeaderboardSkeleton />
        ) : leaderboardQuery.isError ? (
          <LeaderboardError
            onRetry={() => {
              void leaderboardQuery.refetch()
            }}
          />
        ) : board && board.entries.length > 0 ? (
          <>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <p className="text-[13px] font-semibold text-ink">
                  {board.periodLabel}
                </p>
                <p className="text-[11px] text-ink-muted">
                  {board.participantCount.toLocaleString('zh-CN')} 人参与
                </p>
              </div>

              {myEntry && (
                <MyRankCard entry={myEntry} previousEntry={previousEntry} />
              )}
            </div>

            <LeaderboardTopTen entries={board.entries} />
          </>
        ) : (
          <LeaderboardEmpty />
        )}
      </div>
    </div>
  )
}

export default Leaderboard
