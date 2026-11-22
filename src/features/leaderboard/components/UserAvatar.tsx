import { cn } from '@/lib/utils'
import type { AvatarTone } from '@/types/leaderboard'

const TONE_CLASS: Record<AvatarTone, string> = {
  morning: 'bg-pill-morning',
  afternoon: 'bg-pill-afternoon',
  evening: 'bg-pill-evening',
  anytime: 'bg-pill-anytime',
}

const SIZE_CLASS = {
  sm: 'size-9 text-[19px]',
  md: 'size-12 text-[26px]',
  lg: 'size-16 text-[34px]',
  xl: 'size-20 text-[40px]',
} as const

export type AvatarSize = keyof typeof SIZE_CLASS

export interface UserAvatarProps {
  emoji: string
  tone: AvatarTone
  size?: AvatarSize
  className?: string
}

/** 榜单用户头像：emoji + 分类色圆底，和任务卡片的图标语言保持一致 */
function UserAvatar({
  emoji,
  tone,
  size = 'md',
  className,
}: UserAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid shrink-0 place-items-center rounded-full',
        TONE_CLASS[tone],
        SIZE_CLASS[size],
        className,
      )}
    >
      {emoji}
    </span>
  )
}

export { UserAvatar }
