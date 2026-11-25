const VIEW_SIZE = 36
const CENTER = VIEW_SIZE / 2
const RADIUS = 15
const STROKE = 2.5
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export interface TaskFocusButtonProps {
  title: string
  /** 已专注时间占任务所需时间的比例，0–1 */
  progress: number
  onClick: () => void
}

/** 任务行尾的开始专注按钮：浅紫底 + 外圈进度，和专注页的色板保持一致 */
function TaskFocusButton({ title, progress, onClick }: TaskFocusButtonProps) {
  const normalized = Math.min(1, Math.max(0, progress))

  return (
    <button
      type="button"
      aria-label={`开始专注「${title}」`}
      onClick={onClick}
      className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-focus-track/60 text-focus-arrow shadow-[0_4px_12px_-8px_rgba(124,92,224,0.55)] transition-[background-color,transform] hover:bg-focus-track active:scale-95"
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill="none"
          stroke="var(--line)"
          strokeWidth={STROKE}
        />
        {normalized > 0 && (
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="var(--focus-accent)"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${normalized * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          />
        )}
      </svg>

      <span
        aria-hidden="true"
        className="relative ml-0.5 size-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-focus-arrow"
      />
    </button>
  )
}

export { TaskFocusButton }
