import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

function Dialog(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root {...props} />
}

export interface DialogContentProps
  extends ComponentProps<typeof DialogPrimitive.Content> {
  /** 无可见标题时提供的无障碍标题 */
  label: string
}

/** 贴屏幕底部浮起的小卡片弹窗，遮罩透明，保持下层弹窗可见 */
function DialogContent({
  className,
  children,
  label,
  ...props
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-60 bg-transparent" />
      <DialogPrimitive.Content
        className={cn(
          'fixed bottom-10 left-1/2 z-60 w-[250px] max-w-[calc(100%-32px)] -translate-x-1/2',
          'overflow-hidden rounded-[32px]',
          'bg-white/70 ring-1 ring-black/10 backdrop-blur-2xl',
          'shadow-[0_20px_50px_-12px_rgba(24,20,40,0.35)]',
          'outline-none',
          'data-[state=open]:animate-dialog-in data-[state=closed]:animate-dialog-out',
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

export { Dialog, DialogContent }
