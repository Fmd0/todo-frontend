/** 排行榜统计周期 */
export type LeaderboardPeriod = 'daily' | 'weekly'

/** 榜单中的一位用户 */
export interface LeaderboardEntry {
  userId: string
  /** 从 1 开始的排名 */
  rank: number
  nickname: string
  /** 预置头像 ID，由前端映射 emoji 与底色 */
  avatarId: string
  /** 周期内专注秒数，排名依据 */
  focusSeconds: number
  /** 周期内专注分钟数 */
  focusMinutes: number
  /** 当前登录用户，列表中高亮展示 */
  isCurrentUser: boolean
}

/** 一个榜单周期的完整数据 */
export interface LeaderboardBoard {
  period: LeaderboardPeriod
  /** 如「11月27日 星期五」或「11月23日 - 11月29日」 */
  periodLabel: string
  participantCount: number
  /** 展示用榜单，只包含前 10 名 */
  entries: LeaderboardEntry[]
  /** 当前用户的完整排名，即使不在前 10 也保留 */
  currentUserEntry?: LeaderboardEntry
  /** 当前用户的上一名，用于计算差距 */
  currentUserPreviousEntry?: LeaderboardEntry
}
