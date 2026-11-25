import { LoaderCircle, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface TodoDetailFooterProps {
  readOnly: boolean
  showTrash: boolean
  isPending: boolean
  canSubmit: boolean
  label: string
  onDelete: () => void
  onAction: () => void
}

/** 详细信息底部：只读提示，或删除 + 开始/创建任务 */
function TodoDetailFooter({
  readOnly,
  showTrash,
  isPending,
  canSubmit,
  label,
  onDelete,
  onAction,
}: TodoDetailFooterProps) {
  if (readOnly) {
    return (
      <footer className="flex shrink-0 items-center justify-center px-6 pt-4 pb-7">
        <span className="inline-flex h-10 items-center rounded-full bg-secondary px-4 text-[13px] font-medium text-ink-muted">
          已完成任务 · 仅供查看
        </span>
      </footer>
    )
  }

  return (
    <footer
      className={cn(
        'flex shrink-0 items-center px-6 pt-4 pb-7',
        showTrash ? 'justify-between' : 'justify-end',
      )}
    >
      {showTrash && (
        <button
          type="button"
          aria-label="删除任务"
          disabled={isPending}
          onClick={onDelete}
          className="grid size-12 place-items-center rounded-full border border-line bg-surface/70 text-danger transition-colors hover:bg-danger/10 disabled:opacity-50"
        >
          <Trash2 className="size-5" aria-hidden="true" />
        </button>
      )}

      <Button
        onClick={onAction}
        disabled={!canSubmit}
        className="h-12 bg-surface px-4 text-[17px] font-medium text-ink-strong shadow-[0_1px_2px_rgba(24,20,40,0.06)] hover:bg-surface/80 disabled:opacity-60"
      >
        {isPending ? (
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          label
        )}
      </Button>
    </footer>
  )
}

export { TodoDetailFooter }
