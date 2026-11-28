import { LogOut } from 'lucide-react'
import { useState } from 'react'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useUpdateProfileMutation } from '@/features/auth/hooks/useAuthMutations'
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
import { useFocusStreakQuery } from '@/hooks/useFocusStats'
import { useRedemptionsQuery } from '@/hooks/useMall'

function Profile() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const redemptionsQuery = useRedemptionsQuery()
  const redeemedGifts = redemptionsQuery.data ?? []
  const streakQuery = useFocusStreakQuery()
  const streakDays = streakQuery.data?.currentStreakDays ?? 0
  const updateProfile = useUpdateProfileMutation()
  const [editing, setEditing] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [logoutOpen, setLogoutOpen] = useState(false)

  function handleLogout(): void {
    const focusStore = useFocusSessionStore.getState()
    if (focusStore.sessionId) void focusStore.terminate().catch(() => {})
    focusStore.reset()
    logout()
    queryClient.clear()
    toast('已退出登录')
    navigate('/', { replace: true })
  }

  function handleSave(values: ProfileEditValues): void {
    if (updateProfile.isPending) return

    setSaveError(null)
    updateProfile.mutate(values, {
      onSuccess: () => {
        setEditing(false)
        toast.success('资料已更新')
      },
      onError: (error) => {
        setSaveError(error.message)
      },
    })
  }

  if (!user) return null

  return (
    <div className="space-y-5">
      <ProfileHeader />

      <ProfileHero
        nickname={user.nickname}
        avatar={getProfileAvatar(user.avatarId)}
        onEdit={() => {
          setSaveError(null)
          setEditing(true)
        }}
      />

      <ProfileStats
        redeemedCount={redeemedGifts.length}
        streakDays={streakDays}
      />

      <WeeklyFocusCard />

      <RedeemedGiftList
        gifts={redeemedGifts}
        isPending={redemptionsQuery.isPending}
        isError={redemptionsQuery.isError}
        onRetry={() => {
          void redemptionsQuery.refetch()
        }}
      />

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
          nickname={user.nickname}
          avatarId={user.avatarId}
          pending={updateProfile.isPending}
          error={saveError}
          onClose={() => setEditing(false)}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

export default Profile
