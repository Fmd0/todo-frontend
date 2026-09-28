import { Plus } from 'lucide-react'

export interface HeaderTopBarProps {
  onAdd: () => void
}

/** 顶部栏：左侧成就计数、中间 PRO 入口、右侧更多与新增 */
function HeaderTopBar({ onAdd }: HeaderTopBarProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex shrink-0 items-center gap-2.5">
        <span className="flex items-center gap-1 text-[15px] font-semibold text-ink">
          <span aria-hidden="true" className="text-xl">
            🦑
          </span>
          0
        </span>
        <span className="flex items-center gap-1 text-[15px] font-semibold text-ink">
          <span aria-hidden="true" className="text-xl">
            ⭐
          </span>
          0
        </span>
      </div>

      <div className="flex shrink-0 items-center rounded-full border border-line bg-surface p-0.5">
        <button
          type="button"
          aria-label="新增任务"
          onClick={onAdd}
          className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-secondary"
        >
          <Plus className="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export { HeaderTopBar }
