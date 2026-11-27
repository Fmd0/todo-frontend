import { getProfileAvatar } from '@/features/profile/constants'
import { cn } from '@/lib/utils'

const SIZE_CLASS = {
  sm: 'size-9 text-[19px]',
  md: 'size-12 text-[26px]',
  lg: 'size-16 text-[34px]',
  xl: 'size-20 text-[40px]',
} as const

export type AvatarSize = keyof typeof SIZE_CLASS

export interface UserAvatarProps {
  avatarId: string
  size?: AvatarSize
  className?: string
}

/** 榜单用户头像：用预置 avatarId 映射 emoji 与底色 */
function UserAvatar({
  avatarId,
  size = 'md',
  className,
}: UserAvatarProps) {
  const avatar = getProfileAvatar(avatarId)

  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid shrink-0 place-items-center rounded-full',
        avatar.toneClass,
        SIZE_CLASS[size],
        className,
      )}
    >
      {avatar.emoji}
    </span>
  )
}

export { UserAvatar }
