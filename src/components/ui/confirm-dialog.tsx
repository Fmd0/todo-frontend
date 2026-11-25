import * as DialogPrimitive from '@radix-ui/react-dialog'
import { LoaderCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface ConfirmDialogProps {
  title: string
  description?: string
  icon?: ReactNode
  cancelLabel?: string
  confirmLabel?: string
  /** 额外覆盖卡片底色，例如删除任务用暖灰 */
  cardClassName?: string
  isPending?: boolean
  onCancel?: () => void
  onConfirm: () => void
}

/**
 * 通用确认 / 通知 modal：页面正中央。
 * 遮罩为半透明黑色，Content 铺满全屏以拦截 modal 以外的点击；
 * 打开有淡入 + 缩放动画，关闭不配置退场动画，因此会立即消失。
 */
function ConfirmDialog({
  title,
  description,
  icon,
  cancelLabel = '取消',
  confirmLabel = '确认',
  cardClassName,
  isPending = false,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  const hasCancel = Boolean(onCancel)

  return (
    <DialogPrimitive.Root
      open
      onOpenChange={(next) => {
        if (next || isPending) return
        const close = onCancel ?? onConfirm
        close()
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-60 bg-black/40 data-[state=open]:animate-overlay-in" />

        <DialogPrimitive.Content className="fixed inset-0 z-60 grid place-items-center p-4 outline-none">
          <div
            className={cn(
              'max-h-[calc(100svh-32px)] w-[320px] max-w-full animate-dialog-in overflow-y-auto rounded-[32px] bg-surface p-5 shadow-[0_24px_64px_-20px_rgba(24,20,40,0.55)] ring-1 ring-black/5',
              cardClassName,
            )}
          >
            <DialogPrimitive.Title className="sr-only">
              {title}
            </DialogPrimitive.Title>

            {icon && (
              <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-success/10 text-success">
                {icon}
              </div>
            )}

            <h2 className="text-center text-[17px] leading-snug font-semibold text-ink-strong">
              {title}
            </h2>
            {description && (
              <p className="mt-2 text-center text-[13px] leading-relaxed text-ink-muted">
                {description}
              </p>
            )}

            <div className="mt-5 flex gap-2">
              {onCancel && (
                <button
                  type="button"
                  disabled={isPending}
                  onClick={onCancel}
                  className="h-10 flex-1 rounded-full bg-secondary text-[14px] font-semibold text-ink transition-[filter] hover:enabled:brightness-[0.97] disabled:opacity-60"
                >
                  {cancelLabel}
                </button>
              )}
              <button
                type="button"
                disabled={isPending}
                onClick={onConfirm}
                className={cn(
                  'flex h-10 items-center justify-center gap-1.5 rounded-full bg-ink-strong text-[14px] font-semibold text-surface transition-opacity hover:enabled:opacity-90 disabled:opacity-60',
                  hasCancel ? 'flex-1' : 'w-full',
                )}
              >
                {isPending && (
                  <LoaderCircle
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {confirmLabel}
              </button>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { ConfirmDialog }
