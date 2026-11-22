import type {
  AvatarTone,
  LeaderboardPeriod,
  LeaderboardSeed,
} from '@/types/leaderboard'

/**
 * 按 id / 昵称 / 头像 / 底色 / 专注分钟 / 是否本人
 * 生成种子数据，避免每条都重复字段名。
 */
function seed(
  id: string,
  name: string,
  avatarEmoji: string,
  avatarTone: AvatarTone,
  focusMinutes: number,
  isCurrentUser = false,
): LeaderboardSeed {
  return {
    id,
    name,
    avatarEmoji,
    avatarTone,
    focusMinutes,
    ...(isCurrentUser ? { isCurrentUser: true } : {}),
  }
}

export const DAILY_ENTRIES: LeaderboardSeed[] = [
  seed('daily-xiaoman', '小满', '🦊', 'morning', 312),
  seed('daily-amian', '阿眠', '🐳', 'afternoon', 286),
  seed('daily-youzi', '柚子', '🍊', 'evening', 254),
  seed('daily-ache', '阿澈', '🐱', 'anytime', 221),
  seed('daily-yiketao', '一颗桃', '🍑', 'morning', 198),
  seed('daily-mumu', '木木', '🐰', 'afternoon', 176),
  seed('daily-xiaxia', '夏夏', '🌻', 'evening', 154),
  seed('daily-me', '小章鱼', '🐙', 'anytime', 132, true),
  seed('daily-abei', '阿北', '🐧', 'morning', 118),
  seed('daily-xiaolu', '小鹿', '🦌', 'afternoon', 96),
  seed('daily-juzihai', '橘子海', '🌊', 'evening', 82),
  seed('daily-wanfeng', '晚风', '🌙', 'anytime', 64),
]

export const WEEKLY_ENTRIES: LeaderboardSeed[] = [
  seed('weekly-amian', '阿眠', '🐳', 'afternoon', 1680),
  seed('weekly-xiaoman', '小满', '🦊', 'morning', 1545),
  seed('weekly-mumu', '木木', '🐰', 'evening', 1420),
  seed('weekly-youzi', '柚子', '🍊', 'anytime', 1336),
  seed('weekly-xiaxia', '夏夏', '🌻', 'morning', 1218),
  seed('weekly-ache', '阿澈', '🐱', 'afternoon', 1104),
  seed('weekly-me', '小章鱼', '🐙', 'anytime', 986, true),
  seed('weekly-yiketao', '一颗桃', '🍑', 'morning', 920),
  seed('weekly-xiaolu', '小鹿', '🦌', 'evening', 845),
  seed('weekly-wanfeng', '晚风', '🌙', 'afternoon', 760),
  seed('weekly-abei', '阿北', '🐧', 'anytime', 702),
  seed('weekly-juzihai', '橘子海', '🌊', 'morning', 640),
]

export const PARTICIPANT_COUNTS: Record<LeaderboardPeriod, number> = {
  daily: 1286,
  weekly: 8642,
}
