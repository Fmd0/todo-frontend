import type { MallArtTone } from './mall'

/** 个人中心可选头像 */
export interface ProfileAvatarOption {
  id: string
  emoji: string
  /** 头像底色的 Tailwind 类，复用现有 pill 色板 */
  toneClass: string
}

/** 已兑换礼品记录 */
export interface RedeemedGift {
  id: string
  itemId: string
  name: string
  emoji: string
  points: number
  tone: MallArtTone
  /** 兑换时间，ISO 字符串 */
  redeemedAt: string
}
