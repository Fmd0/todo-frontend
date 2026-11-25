import { useState } from 'react'
import { toast } from 'sonner'
import { MallBalanceCard } from '@/features/mall/components/MallBalanceCard'
import { MallHeader } from '@/features/mall/components/MallHeader'
import { MallItemCard } from '@/features/mall/components/MallItemCard'
import { MallRedeemDialog } from '@/features/mall/components/MallRedeemDialog'
import {
  MallEmpty,
  MallError,
  MallSkeleton,
} from '@/features/mall/components/MallStates'
import { useProfileStore } from '@/features/profile/store/useProfileStore'
import { useMallOverviewQuery, useRedeemMallItem } from '@/hooks/useMall'
import type { MallItem } from '@/types/mall'

function Mall() {
  const mallQuery = useMallOverviewQuery()
  const redeemMutation = useRedeemMallItem()
  const addRedeemedGift = useProfileStore((state) => state.addRedeemedGift)
  const [redeemTarget, setRedeemTarget] = useState<MallItem | null>(null)

  const overview = mallQuery.data

  function handleConfirmRedeem(): void {
    if (!redeemTarget || redeemMutation.isPending) return

    const item = redeemTarget
    redeemMutation.mutate(item.id, {
      onSuccess: () => {
        addRedeemedGift({
          id: `${item.id}-${Date.now()}`,
          itemId: item.id,
          name: item.name,
          emoji: item.emoji,
          points: item.points,
          tone: item.tone,
          redeemedAt: new Date().toISOString(),
        })
        toast.success(`已兑换「${item.name}」`)
        setRedeemTarget(null)
      },
      onError: (error) => toast.error(error.message),
    })
  }

  return (
    <div className="space-y-5">
      <MallHeader />

      {mallQuery.isPending ? (
        <MallSkeleton />
      ) : mallQuery.isError ? (
        <MallError
          onRetry={() => {
            void mallQuery.refetch()
          }}
        />
      ) : overview && overview.items.length > 0 ? (
        <>
          <MallBalanceCard profile={overview.profile} />

          <ul aria-label="可兑换好物" className="grid grid-cols-2 gap-3">
            {overview.items.map((item) => (
              <MallItemCard
                key={item.id}
                item={item}
                affordable={overview.profile.points >= item.points}
                onRedeem={(next) => setRedeemTarget(next)}
              />
            ))}
          </ul>

          {redeemTarget && (
            <MallRedeemDialog
              item={redeemTarget}
              balance={overview.profile.points}
              isPending={redeemMutation.isPending}
              onCancel={() => {
                if (!redeemMutation.isPending) setRedeemTarget(null)
              }}
              onConfirm={handleConfirmRedeem}
            />
          )}
        </>
      ) : (
        <MallEmpty />
      )}
    </div>
  )
}

export default Mall
