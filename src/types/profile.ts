/** 个人中心可选头像 */
export interface ProfileAvatarOption {
  id: string
  emoji: string
  /** 头像底色的 Tailwind 类，复用现有 pill 色板 */
  toneClass: string
}

/** 单日专注统计 */
export interface DailyFocusDay {
  /** 日期，格式 yyyy-MM-dd */
  date: string
  focusSeconds: number
  focusMinutes: number
}

/** 当前自然周专注统计 */
export interface WeeklyFocusStats {
  /** 本周周一，格式 yyyy-MM-dd */
  weekStart: string
  /** 本周周日，格式 yyyy-MM-dd */
  weekEnd: string
  totalSeconds: number
  totalMinutes: number
  previousWeekTotalSeconds: number
  /** 固定 7 条，周一至周日 */
  days: DailyFocusDay[]
}

/** 连续专注天数与今日进度 */
export interface FocusStreak {
  /** 服务端按当前日期计算后的有效连续天数 */
  currentStreakDays: number
  lastQualifiedDate: string | null
  todayFocusSeconds: number
  todayQualified: boolean
  todayTargetSeconds: number
}
