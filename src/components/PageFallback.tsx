import { LoaderCircle } from 'lucide-react'

/** 懒加载页面的占位 */
function PageFallback() {
  return (
    <div className="grid min-h-[50svh] place-items-center">
      <LoaderCircle
        className="size-6 animate-spin text-ink-muted"
        aria-hidden="true"
      />
      <span className="sr-only">加载中</span>
    </div>
  )
}

export { PageFallback }
