/** 排行榜统计周期 */
export type LeaderboardPeriod = 'daily' | 'weekly'

/** 头像底色，复用现有分类 pill 色板 */
export type AvatarTone = 'morning' | 'afternoon' | 'evening' | 'anytime'

/** 榜单中的一位用户 */
export interface LeaderboardEntry {
  id: string
  /** 从 1 开始的排名，接口按专注时长排序后写入 */
  rank: number
  name: string
  avatarEmoji: string
  avatarTone: AvatarTone
  /** 周期内累计专注分钟数 */
  focusMinutes: number
  /** 当前登录用户，列表中高亮展示 */
  isCurrentUser?: boolean
}

/** 一个榜单周期的完整数据 */
export interface LeaderboardBoard {
  period: LeaderboardPeriod
  /** 如「11月22日 星期日」或「11月16日 - 11月22日」 */
  periodLabel: string
  participantCount: number
  /** 展示用榜单，只包含前 10 名 */
  entries: LeaderboardEntry[]
  /** 当前用户的完整排名，即使不在前 10 也保留 */
  currentUserEntry?: LeaderboardEntry
  /** 当前用户的上一名，用于计算差距 */
  currentUserPreviousEntry?: LeaderboardEntry
}

/** 模拟数据源，排名由接口按专注时长排序后生成 */
export type LeaderboardSeed = Omit<LeaderboardEntry, 'rank'>
