import { LogOut } from 'lucide-react'
import { useState } from 'react'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import {
  ProfileEditSheet,
  type ProfileEditValues,
} from '@/features/profile/components/ProfileEditSheet'
import { ProfileHeader } from '@/features/profile/components/ProfileHeader'
import { ProfileHero } from '@/features/profile/components/ProfileHero'
import { ProfileStats } from '@/features/profile/components/ProfileStats'
import { RedeemedGiftList } from '@/features/profile/components/RedeemedGiftList'
import { WeeklyFocusCard } from '@/features/profile/components/WeeklyFocusCard'
import { getProfileAvatar } from '@/features/profile/constants'
import { useProfileStore } from '@/features/profile/store/useProfileStore'

function Profile() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const logout = useAuthStore((state) => state.logout)
  const name = useProfileStore((state) => state.name)
  const avatarId = useProfileStore((state) => state.avatarId)
  const redeemedGifts = useProfileStore((state) => state.redeemedGifts)
  const updateName = useProfileStore((state) => state.updateName)
  const updateAvatar = useProfileStore((state) => state.updateAvatar)
  const [editing, setEditing] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)

  const avatar = getProfileAvatar(avatarId)

  function handleLogout(): void {
    useFocusSessionStore.getState().stop()
    logout()
    queryClient.clear()
    toast('已退出登录')
    navigate('/', { replace: true })
  }

  function handleSave(values: ProfileEditValues): void {
    updateName(values.name)
    updateAvatar(values.avatarId)
    setEditing(false)
    toast.success('资料已更新')
  }

  return (
    <div className="space-y-5">
      <ProfileHeader />

      <ProfileHero
        name={name}
        avatar={avatar}
        onEdit={() => setEditing(true)}
      />

      <ProfileStats redeemedCount={redeemedGifts.length} />

      <WeeklyFocusCard />

      <RedeemedGiftList gifts={redeemedGifts} />

      <button
        type="button"
        onClick={() => setLogoutOpen(true)}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-[22px] bg-surface text-[14px] font-semibold text-ink-muted shadow-[0_8px_24px_-16px_rgba(24,20,40,0.3)] transition-colors hover:text-ink"
      >
        <LogOut className="size-4" aria-hidden="true" />
        退出登录
      </button>

      {logoutOpen && (
        <ConfirmDialog
          title="要退出登录吗？"
          description="退出后将回到访客模式，需要重新登录才能使用完整功能。"
          cancelLabel="取消"
          confirmLabel="退出登录"
          onCancel={() => setLogoutOpen(false)}
          onConfirm={() => {
            setLogoutOpen(false)
            handleLogout()
          }}
        />
      )}

      {editing && (
        <ProfileEditSheet
          name={name}
          avatarId={avatarId}
          onClose={() => setEditing(false)}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

export default Profile
