function LeaderboardHeader() {
  return (
    <header className="flex items-start justify-between gap-3 pt-4">
      <div className="min-w-0">
        <h1 className="text-[30px] leading-none font-bold tracking-tight text-ink-strong">
          排行榜
        </h1>
        <p className="mt-2 text-[13px] leading-snug text-ink-muted">
          按专注时长排名，和自律的人一起进步
        </p>
      </div>
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-[16px] bg-emoji-chip text-[22px] shadow-[0_6px_16px_-10px_rgba(24,20,40,0.28)]"
      >
        🏆
      </span>
    </header>
  )
}

export { LeaderboardHeader }
