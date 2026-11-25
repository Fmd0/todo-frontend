import { useState, type ComponentType, type MouseEvent } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { GuestLoginButton } from '@/features/auth/components/GuestLoginButton'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { getProfileAvatar } from '@/features/profile/constants'
import { useProfileStore } from '@/features/profile/store/useProfileStore'
import { useSettleTodoFocus } from '@/hooks/useTodos'
import { cn } from '@/lib/utils'
import {
  FocusNavIcon,
  LeaderboardNavIcon,
  ListNavIcon,
  MallNavIcon,
  type NavIconProps,
} from './nav-icons'

interface NavItem {
  to: string
  label: string
  icon: ComponentType<NavIconProps>
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '清单', icon: ListNavIcon },
  { to: '/focus', label: '专注', icon: FocusNavIcon },
  { to: '/leaderboard', label: '排行榜', icon: LeaderboardNavIcon },
  { to: '/mall', label: '积分商城', icon: MallNavIcon },
]

function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const focusStatus = useFocusSessionStore((state) => state.status)
  const pauseFocus = useFocusSessionStore((state) => state.pause)
  const avatarId = useProfileStore((state) => state.avatarId)
  const avatar = getProfileAvatar(avatarId)
  const { mutate: settleTodoFocus } = useSettleTodoFocus()
  const [pendingTo, setPendingTo] = useState<string | null>(null)

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    to: string,
  ): void {
    if (focusStatus !== 'running' || to === location.pathname || to === '/focus') {
      return
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    setPendingTo(to)
  }

  function handleConfirmLeave(): void {
    if (!pendingTo) return

    const settlement = pauseFocus()
    if (settlement && (settlement.elapsedSeconds > 0 || settlement.complete)) {
      settleTodoFocus(
        {
          id: settlement.taskId,
          elapsedSeconds: settlement.elapsedSeconds,
          completed: settlement.complete,
        },
        {
          onError: () => toast.error('专注时间保存失败'),
        },
      )
    }

    toast('专注已暂停')
    const nextPath = pendingTo
    setPendingTo(null)
    navigate(nextPath)
  }

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
        <div className="flex w-full max-w-[390px] items-center gap-2">
          <nav className="pointer-events-auto flex flex-1 items-center rounded-full bg-surface p-1.5 shadow-[0_14px_32px_-14px_rgba(24,20,40,0.4)]">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                aria-label={item.label}
                onClick={(event) => handleNavClick(event, item.to)}
                className={({ isActive }) =>
                  cn(
                    'grid h-[52px] flex-1 place-items-center rounded-[18px] transition-colors',
                    isActive
                      ? 'bg-secondary text-ink-strong'
                      : 'text-ink/70 hover:bg-secondary/60 hover:text-ink',
                  )
                }
              >
                <item.icon className="size-7" />
              </NavLink>
            ))}
          </nav>

          {user ? (
            <NavLink
              to="/profile"
              end
              aria-label="个人中心"
              onClick={(event) => handleNavClick(event, '/profile')}
              className={({ isActive }) =>
                cn(
                  'pointer-events-auto grid size-16 shrink-0 place-items-center rounded-full text-3xl shadow-[0_14px_32px_-14px_rgba(24,20,40,0.4)] transition-transform active:scale-95',
                  avatar.toneClass,
                  isActive &&
                    'ring-2 ring-brand/50 ring-offset-2 ring-offset-canvas',
                )
              }
            >
              <span aria-hidden="true">{avatar.emoji}</span>
            </NavLink>
          ) : (
            <GuestLoginButton />
          )}
        </div>
      </div>

      {pendingTo && (
        <ConfirmDialog
          title="要离开专注页面吗？"
          description="离开后当前专注会暂停，已专注的时间会先保存。"
          cancelLabel="继续专注"
          confirmLabel="离开并暂停"
          onCancel={() => setPendingTo(null)}
          onConfirm={handleConfirmLeave}
        />
      )}
    </>
  )
}

export { BottomNav }
