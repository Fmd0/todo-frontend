import type { MallArtTone } from '@/types/mall'

/** 商品插画底色，个人中心的礼品记录也复用这份映射 */
export const MALL_TONE_CLASS: Record<MallArtTone, string> = {
  peach: 'bg-pill-morning',
  sky: 'bg-pill-afternoon',
  lilac: 'bg-pill-evening',
  lime: 'bg-emoji-chip',
  sand: 'bg-focus-inner',
  stone: 'bg-pill-anytime',
}
