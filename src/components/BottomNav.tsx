import type { ComponentType } from 'react'
import { NavLink, useSearchParams } from 'react-router'
import { toast } from 'sonner'
import { COMING_SOON_MESSAGE } from '@/lib/constants'
import { formatDayNumber, fromDateKey, toDateKey } from '@/lib/format'
import { cn } from '@/lib/utils'
import {
  CalendarNavIcon,
  FocusNavIcon,
  LeaderboardNavIcon,
  ListNavIcon,
  type NavIconProps,
} from './nav-icons'

interface NavItem {
  to: string
  label: string
  icon: ComponentType<NavIconProps>
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '清单', icon: ListNavIcon },
  { to: '/calendar', label: '日历', icon: CalendarNavIcon },
  { to: '/focus', label: '专注', icon: FocusNavIcon },
  { to: '/leaderboard', label: '排行榜', icon: LeaderboardNavIcon },
]

function BottomNav() {
  const [searchParams] = useSearchParams()
  const selectedDateKey = searchParams.get('date') ?? toDateKey(new Date())
  const day = formatDayNumber(fromDateKey(selectedDateKey))

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
      <div className="flex w-full max-w-[390px] items-center gap-2">
        <nav className="pointer-events-auto flex flex-1 items-center rounded-full bg-surface p-1.5 shadow-[0_14px_32px_-14px_rgba(24,20,40,0.4)]">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              aria-label={item.label}
              className={({ isActive }) =>
                cn(
                  'grid h-[52px] flex-1 place-items-center rounded-[18px] transition-colors',
                  isActive
                    ? 'bg-secondary text-ink-strong'
                    : 'text-ink/70 hover:bg-secondary/60 hover:text-ink',
                )
              }
            >
              <item.icon day={day} className="size-7" />
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label="AI 助手"
          onClick={() => toast(COMING_SOON_MESSAGE)}
          className="mascot-gradient pointer-events-auto grid size-16 shrink-0 place-items-center rounded-full text-3xl shadow-[0_14px_32px_-14px_rgba(24,20,40,0.4)] transition-transform active:scale-95"
        >
          <span aria-hidden="true">🙂</span>
        </button>
      </div>
    </div>
  )
}

export { BottomNav }
