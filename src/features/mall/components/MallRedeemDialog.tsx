import * as DialogPrimitive from '@radix-ui/react-dialog'
import { LoaderCircle } from 'lucide-react'
import type { MallItem } from '@/types/mall'

export interface MallRedeemDialogProps {
  item: MallItem
  /** 当前积分余额，用于展示兑换后的剩余积分 */
  balance: number
  isPending: boolean
  onCancel: () => void
  onConfirm: () => void
}

/**
 * 兑换前的二次确认：页面正中央的 modal。
 * 遮罩使用半透明黑色，Content 铺满全屏以拦截 modal 以外的点击；
 * 打开有淡入 + 缩放动画，关闭不配置退场动画，因此会立即消失。
 */
function MallRedeemDialog({
  item,
  balance,
  isPending,
  onCancel,
  onConfirm,
}: MallRedeemDialogProps) {
  const pointsLabel = item.points.toLocaleString('zh-CN')
  const remaining = Math.max(0, balance - item.points)
  const canRedeem = balance >= item.points

  return (
    <DialogPrimitive.Root
      open
      onOpenChange={(next) => {
        if (!next && !isPending) onCancel()
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-60 bg-black/40 data-[state=open]:animate-overlay-in" />

        <DialogPrimitive.Content className="fixed inset-0 z-60 grid place-items-center p-4 outline-none">
          <div className="max-h-[calc(100svh-32px)] w-[330px] max-w-full animate-dialog-in overflow-y-auto rounded-[32px] bg-surface p-5 shadow-[0_24px_64px_-20px_rgba(24,20,40,0.55)] ring-1 ring-black/5">
            <DialogPrimitive.Title className="sr-only">
              兑换确认
            </DialogPrimitive.Title>

            <div className="flex flex-col items-center text-center">
              <span
                aria-hidden="true"
                className="grid size-16 place-items-center rounded-[22px] bg-secondary text-[32px] leading-none"
              >
                {item.emoji}
              </span>

              <h2 className="mt-3 text-[19px] leading-tight font-bold text-ink-strong">
                兑换「{item.name}」？
              </h2>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink-muted">
                {item.description}
              </p>

              <div className="mt-4 w-full space-y-2 rounded-[18px] bg-secondary px-3.5 py-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-ink-muted">所需积分</span>
                  <span className="font-semibold text-ink-strong">
                    {pointsLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-ink-muted">兑换后余额</span>
                  <span className="font-semibold text-ink-strong">
                    {remaining.toLocaleString('zh-CN')}
                  </span>
                </div>
              </div>

              {!canRedeem && (
                <p className="mt-2 text-[12px] text-danger">
                  积分不足，先去专注赚点积分吧
                </p>
              )}

              <div className="mt-4 flex w-full gap-2">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={onCancel}
                  className="h-10 flex-1 rounded-full bg-secondary text-[14px] font-semibold text-ink transition-[filter] hover:enabled:brightness-[0.97] disabled:opacity-60"
                >
                  取消
                </button>
                <button
                  type="button"
                  disabled={!canRedeem || isPending}
                  aria-busy={isPending}
                  onClick={onConfirm}
                  className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-ink-strong text-[14px] font-semibold text-surface transition-opacity hover:enabled:opacity-90 disabled:opacity-60"
                >
                  {isPending && (
                    <LoaderCircle
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  {isPending ? '兑换中' : '确认兑换'}
                </button>
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { MallRedeemDialog }
