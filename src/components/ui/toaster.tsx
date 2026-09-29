import { Check, X } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Toaster as SonnerToaster } from 'sonner'
import { cn } from '@/lib/utils'

export type ToasterProps = ComponentProps<typeof SonnerToaster>

interface ToastBadgeProps {
  /** 成功绿勾、失败红叉，沿用卡片勾选框那套「实心圆 + 粗描边」的图标语言 */
  tone: 'success' | 'danger'
}

function ToastBadge({ tone }: ToastBadgeProps) {
  const Icon = tone === 'success' ? Check : X
  return (
    <span
      className={cn(
        'grid size-5 shrink-0 place-items-center rounded-full text-surface',
        tone === 'success' ? 'bg-success' : 'bg-danger',
      )}
    >
      <Icon className="size-3" strokeWidth={3} aria-hidden="true" />
    </span>
  )
}

/**
 * 页面正上方的非模态提示。
 *
 * sonner 运行时把自己的样式直接插进 head，没有被 @layer 包裹，而 Tailwind 的 utilities
 * 都在 @layer utilities 里 —— 无层级样式一定赢，所以下面每处覆盖都带 `!`，否则整条
 * classNames 会被 sonner 默认样式（白色通栏、16px 内边距、8px 圆角）盖掉。
 *
 * 观感：一枚只占内容宽度的浅色胶囊，靠三层投影浮起来；圆角与投影色沿用卡片 / 底部导航
 * 那套（rgba(24,20,40,…)），字体色走 ink。
 */
function Toaster(props: ToasterProps) {
  return (
    <SonnerToaster
      position="top-center"
      /* 设计稿只有浅色模式，避免跟随系统切到深色 */
      theme="light"
      offset={16}
      /* 窄屏下 sonner 会按 --mobile-offset-* 摆位，置 0 让 toaster 占满屏宽、胶囊自己居中 */
      mobileOffset={{ top: 16, left: 0, right: 0 }}
      duration={2200}
      gap={8}
      visibleToasts={1}
      icons={{
        success: <ToastBadge tone="success" />,
        error: <ToastBadge tone="danger" />,
      }}
      toastOptions={{
        classNames: {
          toast: cn(
            // left/right 补 0：宽窗口下 sonner 不给 toast 定位，只剩 auto 边距会被算成 0，
            // 胶囊就会贴在容器的左边；补上之后两条布局分支都能按 mx-auto 居中
            'left-0! right-0! mx-auto! w-fit! max-w-[85vw]! rounded-full! border-0! px-3.5! py-2.5! gap-2!',
            'bg-surface! text-ink! text-sm!',
            // 立体感全靠投影：贴地的一层薄影 + 两圈越来越大、越来越淡的环境影
            'shadow-[0_1px_2px_rgb(24_20_40/0.08),0_10px_24px_-8px_rgb(24_20_40/0.24),0_24px_48px_-16px_rgb(24_20_40/0.26)]!',
          ),
          // sonner 给图标框定死 16px 并带负边距，这里让位给 20px 的徽标
          icon: 'mx-0! h-auto! w-auto!',
          title: 'font-medium',
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
