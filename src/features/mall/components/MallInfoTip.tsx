import { Info, Timer } from 'lucide-react'

/** 头部右侧的积分规则说明：hover / 键盘聚焦时展开 */
function MallInfoTip() {
  return (
    <div className="group relative shrink-0">
      <button
        type="button"
        aria-label="查看积分规则"
        aria-describedby="mall-points-rule"
        className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink-muted transition-colors hover:text-ink focus-visible:text-ink"
      >
        <Info className="size-5" aria-hidden="true" />
      </button>

      <div
        id="mall-points-rule"
        role="tooltip"
        className="pointer-events-none invisible absolute top-full right-0 z-30 mt-2 w-60 rounded-[20px] border border-line bg-surface p-3.5 opacity-0 shadow-[0_18px_46px_-18px_rgba(24,20,40,0.32)] transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        <p className="text-[13px] font-semibold text-ink-strong">积分规则</p>
        <p className="mt-1.5 text-[12px] leading-relaxed text-ink-muted">
          每专注 1 秒可获得 10 积分，专注结束后自动入账。
        </p>
        <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-ink">
          <Timer className="size-3" aria-hidden="true" />
          专注 1 秒 = 10 积分
        </span>
      </div>
    </div>
  )
}

export { MallInfoTip }
