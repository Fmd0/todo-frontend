/** 商品插画底色，复用现有分类 pill 色板 */
export type MallArtTone = 'peach' | 'sky' | 'lilac' | 'lime' | 'sand' | 'stone'

/** 积分商城里的一件可兑换商品 */
export interface MallItem {
  id: string
  name: string
  /** 商品的一句话说明 */
  description: string
  /** 商品插画 emoji */
  emoji: string
  tone: MallArtTone
  /** 兑换所需积分 */
  points: number
  /** 角标，如「限量」「新品」 */
  tag?: string
}

/** 当前用户的积分概况 */
export interface MallProfile {
  points: number
  todayEarned: number
  weekEarned: number
}

export interface MallOverview {
  profile: MallProfile
  /** 已按积分从低到高排序 */
  items: MallItem[]
}

/** 已兑换礼品记录，字段为兑换时的礼品快照 */
export interface RedeemedGift {
  id: string
  itemId: string
  name: string
  emoji: string
  tone: MallArtTone
  points: number
  /** 兑换时间，ISO 8601 UTC */
  redeemedAt: string
}

/** 兑换成功后的最新积分概况与兑换记录 */
export interface RedemptionResult {
  profile: MallProfile
  redemption: RedeemedGift
}
