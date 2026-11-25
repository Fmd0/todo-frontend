import * as DialogPrimitive from '@radix-ui/react-dialog'

export interface ConfirmDialogProps {
  title: string
  description?: string
  cancelLabel?: string
  confirmLabel?: string
  onCancel: () => void
  onConfirm: () => void
}

/**
 * 通用二次确认：页面正中央的 modal。
 * 遮罩为半透明黑色，Content 铺满全屏以拦截 modal 以外的点击；
 * 打开有淡入 + 缩放动画，关闭不配置退场动画，因此会立即消失。
 */
function ConfirmDialog({
  title,
  description,
  cancelLabel = '取消',
  confirmLabel = '确认',
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <DialogPrimitive.Root
      open
      onOpenChange={(next) => {
        if (!next) onCancel()
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-60 bg-black/40 data-[state=open]:animate-overlay-in" />

        <DialogPrimitive.Content className="fixed inset-0 z-60 grid place-items-center p-4 outline-none">
          <div className="max-h-[calc(100svh-32px)] w-[320px] max-w-full animate-dialog-in overflow-y-auto rounded-[32px] bg-surface p-5 shadow-[0_24px_64px_-20px_rgba(24,20,40,0.55)] ring-1 ring-black/5">
            <DialogPrimitive.Title className="sr-only">
              {title}
            </DialogPrimitive.Title>

            <h2 className="text-center text-[17px] leading-snug font-semibold text-ink-strong">
              {title}
            </h2>
            {description && (
              <p className="mt-2 text-center text-[13px] leading-relaxed text-ink-muted">
                {description}
              </p>
            )}

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="h-10 flex-1 rounded-full bg-secondary text-[14px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="h-10 flex-1 rounded-full bg-ink-strong text-[14px] font-semibold text-surface transition-opacity hover:opacity-90"
              >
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
