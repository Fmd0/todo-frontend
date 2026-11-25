import { create } from 'zustand'
import type { RedeemedGift } from '@/types/profile'

function daysAgo(days: number): string {
  return new Date(Date.now() - days * 86_400_000).toISOString()
}

const SEED_GIFTS: RedeemedGift[] = [
  {
    id: 'seed-gift-makeup',
    itemId: 'makeup-card',
    name: '补签卡',
    emoji: '🎟️',
    points: 2_000,
    tone: 'peach',
    redeemedAt: daysAgo(2),
  },
  {
    id: 'seed-gift-sticker',
    itemId: 'sticker-pack',
    name: '章鱼贴纸包',
    emoji: '🐙',
    points: 4_800,
    tone: 'lime',
    redeemedAt: daysAgo(6),
  },
  {
    id: 'seed-gift-cards',
    itemId: 'playing-cards',
    name: '定制扑克牌',
    emoji: '🃏',
    points: 9_600,
    tone: 'sky',
    redeemedAt: daysAgo(12),
  },
]

interface ProfileState {
  name: string
  avatarId: string
  redeemedGifts: RedeemedGift[]
  updateName: (name: string) => void
  updateAvatar: (avatarId: string) => void
  addRedeemedGift: (gift: RedeemedGift) => void
}

export const useProfileStore = create<ProfileState>((set) => ({
  name: '小章鱼',
  avatarId: 'octopus',
  redeemedGifts: SEED_GIFTS,

  updateName: (name) => {
    const trimmed = name.trim()
    if (trimmed) set({ name: trimmed })
  },

  updateAvatar: (avatarId) => set({ avatarId }),

  addRedeemedGift: (gift) =>
    set((state) => ({ redeemedGifts: [gift, ...state.redeemedGifts] })),
}))
