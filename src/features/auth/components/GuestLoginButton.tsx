import { Link, useLocation } from 'react-router'
import { UserNavIcon } from '@/components/nav-icons'

/** 未登录时底部右侧的登录入口，登录后回到当前页面 */
function GuestLoginButton() {
  const location = useLocation()
  const redirect = `${location.pathname}${location.search}`
  const loginTo = `/login?redirect=${encodeURIComponent(redirect)}`

  return (
    <Link
      to={loginTo}
      aria-label="登录或注册"
      className="pointer-events-auto grid size-16 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink-strong shadow-[0_14px_32px_-14px_rgba(24,20,40,0.28)] transition-transform active:scale-95"
    >
      <UserNavIcon className="size-7" />
    </Link>
  )
}

export { GuestLoginButton }
