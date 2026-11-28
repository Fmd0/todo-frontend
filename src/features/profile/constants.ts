import type { ProfileAvatarOption } from '@/types/profile'

export const PROFILE_AVATARS: ProfileAvatarOption[] = [
  { id: 'octopus', emoji: '🐙', toneClass: 'bg-pill-evening' },
  { id: 'fox', emoji: '🦊', toneClass: 'bg-pill-morning' },
  { id: 'whale', emoji: '🐳', toneClass: 'bg-pill-afternoon' },
  { id: 'cat', emoji: '🐱', toneClass: 'bg-emoji-chip' },
  { id: 'rabbit', emoji: '🐰', toneClass: 'bg-pill-anytime' },
  { id: 'sunflower', emoji: '🌻', toneClass: 'bg-emoji-chip' },
  { id: 'penguin', emoji: '🐧', toneClass: 'bg-pill-afternoon' },
  { id: 'moon', emoji: '🌙', toneClass: 'bg-pill-evening' },
]

export function getProfileAvatar(avatarId: string): ProfileAvatarOption {
  return (
    PROFILE_AVATARS.find((avatar) => avatar.id === avatarId) ??
    PROFILE_AVATARS[0]
  )
}

/** 个人中心展示用的静态资料数字 */
export const PROFILE_STATS = {
  totalFocusHours: 128,
} as const
