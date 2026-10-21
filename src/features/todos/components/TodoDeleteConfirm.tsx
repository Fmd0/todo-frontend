import { LoaderCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useDeleteTodo } from '@/hooks/useTodos'
import { TOAST_MESSAGES } from '@/lib/constants'
import type { Todo } from '@/types/todo'
import { useTodoModalStore } from '../store/useTodoModalStore'

export interface TodoDeleteConfirmProps {
  todo: Todo
  onCancel: () => void
}

/** 详细信息弹窗里的删除二次确认：左下角浮出的小卡片，点空白处取消 */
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
    <div
      className="absolute inset-0 z-20"
      onClick={() => {
        if (!isPending) onCancel()
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label="删除任务确认"
        onClick={(event) => event.stopPropagation()}
        className="absolute bottom-[42px] left-[10px] w-[240px] rounded-[30px] bg-surface px-4 pt-7 pb-3 shadow-[0_18px_50px_-12px_rgba(24,20,40,0.28)] ring-1 ring-black/10"
      >
        <p className="text-center text-[18px] leading-relaxed text-ink-strong">
          你确定要删掉这个吗?
        </p>

        <button
          type="button"
          disabled={isPending}
          onClick={handleDelete}
          className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-line text-[18px] font-medium text-danger transition-colors hover:bg-line/80 disabled:opacity-60"
        >
          {isPending && (
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          )}
          是，删除
        </button>
      </div>
    </div>
  )
}

export { TodoDeleteConfirm }
