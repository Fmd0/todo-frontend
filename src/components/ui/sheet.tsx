import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

function Sheet(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root {...props} />
}

function SheetTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger {...props} />
}

function SheetClose(props: ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close {...props} />
}

/** floating：贴底的小卡片；full：详细信息用的全宽高弹窗 */
export type SheetVariant = 'floating' | 'full'

export interface SheetContentProps
  extends ComponentProps<typeof DialogPrimitive.Content> {
  /** 无可见标题时提供的无障碍标题 */
  label: string
  variant?: SheetVariant
  /** 嵌套在 full sheet 之上时使用更高的层级 */
  elevated?: boolean
}

const SHEET_VARIANT_CLASS: Record<SheetVariant, string> = {
  // 设计稿是贴着屏幕底部浮起的玻璃卡片：四周内缩 8px，圆角 36px
  floating:
    'inset-x-2 bottom-2 max-w-[414px] rounded-[36px] bg-white/75 p-5 ring-1 ring-black/10 backdrop-blur-2xl shadow-[0_18px_50px_-12px_rgba(24,20,40,0.28)]',
  // 设计稿详细信息：顶部留 28px，左右铺满手机框，只有上面两角是圆的
  full: 'inset-x-0 bottom-0 h-[calc(100svh-28px)] max-w-[430px] rounded-t-[36px] bg-sheet-surface shadow-[0_-18px_50px_-24px_rgba(24,20,40,0.24)]',
}

/** 底部浮层。floating 带毛玻璃；full 是详细信息那类整屏抽屉 */
function SheetContent({
  className,
  children,
  label,
  variant = 'floating',
  elevated = false,
  ...props
}: SheetContentProps) {
  const isFull = variant === 'full'
  const layerClass = elevated ? 'z-[70]' : isFull ? 'z-60' : 'z-50'

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className={cn(
          'fixed inset-0 bg-black/20',
          layerClass,
          'data-[state=open]:animate-overlay-in data-[state=closed]:animate-overlay-out',
        )}
      />
      <DialogPrimitive.Content
        className={cn(
          // Portal 挂到 body 上，用 mx-auto + max-w 把它收在手机框内
          'fixed mx-auto outline-none',
          layerClass,
          SHEET_VARIANT_CLASS[variant],
          isFull && 'flex flex-col',
          'data-[state=open]:animate-sheet-in data-[state=closed]:animate-sheet-out',
          className,
        )}
        {...props}
      >
        <DialogPrimitive.Title className="sr-only">
          {label}
        </DialogPrimitive.Title>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export { Sheet, SheetTrigger, SheetClose, SheetContent }
