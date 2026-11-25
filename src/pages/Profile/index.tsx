import { useState } from 'react'
import { toast } from 'sonner'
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
  const name = useProfileStore((state) => state.name)
  const avatarId = useProfileStore((state) => state.avatarId)
  const redeemedGifts = useProfileStore((state) => state.redeemedGifts)
  const updateName = useProfileStore((state) => state.updateName)
  const updateAvatar = useProfileStore((state) => state.updateAvatar)
  const [editing, setEditing] = useState(false)

  const avatar = getProfileAvatar(avatarId)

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
