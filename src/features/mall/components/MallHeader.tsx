import { MallInfoTip } from './MallInfoTip'

function MallHeader() {
  return (
    <header className="flex items-start justify-between gap-3 pt-4">
      <div className="min-w-0">
        <h1 className="text-[30px] leading-none font-bold tracking-tight text-ink-strong">
          积分商城
        </h1>
        <p className="mt-2 text-[13px] leading-snug text-ink-muted">
          把专注攒成积分，换点喜欢的小东西
        </p>
      </div>
      <MallInfoTip />
    </header>
  )
}

export { MallHeader }
