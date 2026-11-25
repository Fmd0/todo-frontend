import { Link, useLocation } from 'react-router'
import { authPath } from '../redirect'

const FEATURE_COPY: Record<string, { title: string; description: string }> = {
  '/focus': {
    title: '登录后开始专注',
    description: '登录后即可进入专注模式，把时间留给真正重要的事。',
  },
  '/leaderboard': {
    title: '登录后查看排行榜',
    description: '登录后即可查看专注榜单，和大家一起把专注变成习惯。',
  },
  '/mall': {
    title: '登录后逛积分商城',
    description: '登录后即可用专注积分兑换好物。',
  },
  '/profile': {
    title: '登录后进入个人中心',
    description: '登录后即可管理资料、查看专注数据和兑换记录。',
  },
}

/** 未登录访问受保护页面时的提示页 */
function AuthRequired() {
  const location = useLocation()
  const redirect = `${location.pathname}${location.search}`
  const copy = FEATURE_COPY[location.pathname] ?? {
    title: '登录后继续',
    description: '登录后即可使用完整功能。',
  }

  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center text-center">
      <span
        aria-hidden="true"
        className="grid size-16 place-items-center rounded-[26px] bg-pill-evening text-[30px]"
      >
        🔐
      </span>
      <h1 className="mt-5 text-[26px] leading-tight font-bold text-ink-strong">
        {copy.title}
      </h1>
      <p className="mt-2 max-w-[280px] text-[13px] leading-relaxed text-ink-muted">
        {copy.description}
      </p>

      <div className="mt-6 flex w-full max-w-[280px] flex-col gap-2">
        <Link
          to={authPath('/login', redirect)}
          className="inline-flex h-12 items-center justify-center rounded-full bg-ink-strong text-[15px] font-semibold text-surface transition-opacity hover:opacity-90"
        >
          去登录
        </Link>
        <Link
          to={authPath('/register', redirect)}
          className="inline-flex h-12 items-center justify-center rounded-full bg-secondary text-[15px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
        >
          注册新账号
        </Link>
        <Link
          to="/"
          className="pt-1 text-[12px] font-medium text-ink-muted transition-colors hover:text-ink"
        >
          先回任务页
        </Link>
      </div>
    </div>
  )
}

export { AuthRequired }
