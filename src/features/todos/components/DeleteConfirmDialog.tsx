import { LoaderCircle } from 'lucide-react'
import { toast } from 'sonner'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { useDeleteTodo } from '@/hooks/useTodos'
import { TOAST_MESSAGES } from '@/lib/constants'
import type { Todo } from '@/types/todo'
import { useTodoModalStore } from '../store/useTodoModalStore'

export interface DeleteConfirmDialogProps {
  todo: Todo
}

/** 删除任务的二次确认，叠在操作列表之上 */
function DeleteConfirmDialog({ todo }: DeleteConfirmDialogProps) {
  const closeDeleteConfirm = useTodoModalStore(
    (state) => state.closeDeleteConfirm,
  )
  const closeActions = useTodoModalStore((state) => state.closeActions)
  const deleteMutation = useDeleteTodo()
  const isPending = deleteMutation.isPending

  function handleConfirm(): void {
    if (isPending) return
    deleteMutation.mutate(todo.id, {
      onSuccess: () => {
        toast.success(TOAST_MESSAGES.deleteSuccess)
        // 一并收起下层的操作列表
        closeActions()
      },
      onError: () => {
        toast.error(TOAST_MESSAGES.deleteFailure)
      },
    })
  }

  return (
    <Dialog
      open
      onOpenChange={(next) => {
        if (!next && !isPending) closeDeleteConfirm()
      }}
    >
      <DialogContent label="删除任务确认" className="p-0 pt-3 pb-2.5">
        <p className="px-7 pb-3 text-[15px] leading-5 text-ink-muted">
          你确定要删掉这个吗?
        </p>
        <button
          type="button"
          disabled={isPending}
          onClick={closeDeleteConfirm}
          className="h-[46px] w-full px-7 text-left text-[18px] text-ink-strong transition-colors hover:enabled:bg-secondary disabled:opacity-50"
        >
          否
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={handleConfirm}
          className="flex h-[46px] w-full items-center gap-2 px-7 text-left text-[18px] text-danger transition-colors hover:enabled:bg-danger/10 disabled:opacity-60"
        >
          {isPending && (
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          )}
          是，删除
        </button>
      </DialogContent>
    </Dialog>
  )
}

export { DeleteConfirmDialog }
