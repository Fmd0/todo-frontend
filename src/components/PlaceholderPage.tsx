export interface PlaceholderPageProps {
  title: string
  description: string
}

/** 设计稿未覆盖的 Tab 页占位 */
function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center gap-2 text-center">
      <h1 className="text-[28px] font-bold text-ink-strong">{title}</h1>
      <p className="text-[15px] text-ink-muted">{description}</p>
    </div>
  )
}

export { PlaceholderPage }
