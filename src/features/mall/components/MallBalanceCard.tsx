import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import type { MallProfile } from '@/types/mall'

export interface MallBalanceCardProps {
  profile: MallProfile
}

/** 商城顶部的积分余额卡，给页面一个明确的数据焦点 */
function MallBalanceCard({ profile }: MallBalanceCardProps) {
  return (
    <section
      aria-label="我的积分"
      className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-pill-evening to-pill-afternoon px-5 py-4 shadow-[0_10px_28px_-18px_rgba(24,20,40,0.3)]"
    >
      <span
        aria-hidden="true"
        className="absolute -top-10 -right-8 size-32 rounded-full bg-surface/40 blur-2xl"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] font-medium text-ink-muted">我的积分</p>
          <p className="mt-1 flex items-baseline gap-1">
            <span className="font-semibold text-[36px] leading-none tracking-tight text-ink-strong tabular-nums">
              {profile.points.toLocaleString('zh-CN')}
            </span>
            <span className="text-[12px] font-medium text-ink-muted">积分</span>
          </p>
        </div>

        <Link
          to="/focus"
          aria-label="去专注赚积分"
          className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-surface/80 px-3 text-[12px] font-semibold text-ink shadow-[0_6px_16px_-12px_rgba(24,20,40,0.35)] transition-transform active:scale-95"
        >
          去专注
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="relative mt-3 flex items-center gap-2 text-[11px] text-ink-muted">
        <span className="inline-flex items-center gap-1">
          <Sparkles className="size-3" aria-hidden="true" />
          今日 +{profile.todayEarned.toLocaleString('zh-CN')}
        </span>
        <span aria-hidden="true" className="size-1 rounded-full bg-line" />
        <span>本周 +{profile.weekEarned.toLocaleString('zh-CN')}</span>
      </div>
    </section>
  )
}

export { MallBalanceCard }
