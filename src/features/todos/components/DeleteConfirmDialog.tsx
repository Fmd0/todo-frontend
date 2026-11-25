import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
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
    <ConfirmDialog
      title="删除任务"
      description="你确定要删掉这个吗？"
      cancelLabel="取消"
      confirmLabel="删除"
      cardClassName="bg-sheet-surface"
      isPending={isPending}
      onCancel={() => {
        if (!isPending) closeDeleteConfirm()
      }}
      onConfirm={handleConfirm}
    />
  )
}

export { DeleteConfirmDialog }
