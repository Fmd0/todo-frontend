import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { useDeleteTodo } from '@/hooks/useTodos'
import { TOAST_MESSAGES } from '@/lib/constants'
import type { Todo } from '@/types/todo'
import { useTodoModalStore } from '../store/useTodoModalStore'

export interface TodoDeleteConfirmProps {
  todo: Todo
  onCancel: () => void
}

/** 详细信息弹窗里的删除二次确认 */
function TodoDeleteConfirm({ todo, onCancel }: TodoDeleteConfirmProps) {
  const closeForm = useTodoModalStore((state) => state.closeForm)
  const closeActions = useTodoModalStore((state) => state.closeActions)
  const deleteMutation = useDeleteTodo()
  const isPending = deleteMutation.isPending

  function handleDelete(): void {
    if (isPending) return
    deleteMutation.mutate(todo.id, {
      onSuccess: () => {
        toast.success(TOAST_MESSAGES.deleteSuccess)
        closeForm()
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
        if (!isPending) onCancel()
      }}
      onConfirm={handleDelete}
    />
  )
}

export { TodoDeleteConfirm }
