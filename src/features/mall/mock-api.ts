import type { MallItem, MallOverview, MallProfile } from '@/types/mall'

/** 模拟网络延迟（毫秒） */
const LATENCY_MS = 450

const INITIAL_PROFILE: MallProfile = {
  points: 36_800,
  todayEarned: 1_800,
  weekEarned: 12_600,
}

/** 按积分从低到高排列，保证两列网格的阅读顺序与价格顺序一致 */
const MALL_ITEMS: MallItem[] = [
  {
    id: 'makeup-card',
    name: '补签卡',
    description: '补回一次漏签，连续记录不断档',
    emoji: '🎟️',
    tone: 'peach',
    points: 2_000,
  },
  {
    id: 'sticker-pack',
    name: '章鱼贴纸包',
    description: '6 枚专注主题贴纸，贴在水杯和电脑上',
    emoji: '🐙',
    tone: 'lime',
    points: 4_800,
  },
  {
    id: 'playing-cards',
    name: '定制扑克牌',
    description: '限定配色，手感和颜值都在线',
    emoji: '🃏',
    tone: 'sky',
    points: 9_600,
  },
  {
    id: 'baseball-cap',
    name: '棒球帽',
    description: '刺绣小章鱼 logo，四季百搭',
    emoji: '🧢',
    tone: 'lilac',
    points: 16_800,
    tag: '限量',
  },
  {
    id: 'laptop-bag',
    name: '帆布电脑包',
    description: '加厚内衬，通勤装下 14 寸电脑',
    emoji: '🎒',
    tone: 'sand',
    points: 24_000,
  },
  {
    id: 'scented-candle',
    name: '香薰蜡烛',
    description: '木质香调，给专注时刻一点仪式感',
    emoji: '🕯️',
    tone: 'stone',
    points: 32_000,
    tag: '新品',
  },
]

let profile: MallProfile = { ...INITIAL_PROFILE }

function delay(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, LATENCY_MS)
  })
}

export async function fetchMallOverview(): Promise<MallOverview> {
  await delay()
  return {
    profile: { ...profile },
    items: [...MALL_ITEMS].sort((left, right) => left.points - right.points),
  }
}

/** 扣减积分并返回最新概况；商品不存在或积分不足时抛出可展示的错误 */
export async function redeemMallItem(itemId: string): Promise<MallProfile> {
  await delay()

  const item = MALL_ITEMS.find((entry) => entry.id === itemId)
  if (!item) {
    throw new Error('商品不存在')
  }
  if (profile.points < item.points) {
    throw new Error('积分不足')
  }

  profile = { ...profile, points: profile.points - item.points }
  return { ...profile }
}
