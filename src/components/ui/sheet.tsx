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

export interface SheetContentProps
  extends ComponentProps<typeof DialogPrimitive.Content> {
  /** 无可见标题时提供的无障碍标题 */
  label: string
}

/** 贴底的悬浮卡片式底部弹窗 */
function SheetContent({
  className,
  children,
  label,
  ...props
}: SheetContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className={cn(
          'fixed inset-0 z-50 bg-black/20',
          'data-[state=open]:animate-overlay-in data-[state=closed]:animate-overlay-out',
        )}
      />
      <DialogPrimitive.Content
        className={cn(
          // Portal 挂到 body 上，用 mx-auto + max-w 把它收在手机框内
          // 设计稿是贴着屏幕底部浮起的玻璃卡片：四周内缩 8px，圆角 36px
          'fixed inset-x-2 bottom-2 z-50 mx-auto max-w-[414px] rounded-[36px] p-5',
          'bg-white/75 ring-1 ring-black/10 backdrop-blur-2xl',
          'shadow-[0_18px_50px_-12px_rgba(24,20,40,0.28)]',
          'outline-none',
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
