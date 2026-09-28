import { Link } from 'react-router'

function NotFound() {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center gap-3 text-center">
      <p className="text-[56px] leading-none font-bold text-ink-strong">404</p>
      <p className="text-[15px] text-ink-muted">页面不存在</p>
      <Link
        to="/"
        className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-[15px] font-medium text-primary-foreground"
      >
        回到清单
      </Link>
    </div>
  )
}

export default NotFound
