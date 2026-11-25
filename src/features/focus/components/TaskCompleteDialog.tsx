import { Check } from 'lucide-react'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { celebrateTaskDone } from '@/lib/confetti'
import { formatFocusTime } from '@/lib/format'
import type { CompletedTaskNotice } from '@/types/focus'

export interface TaskCompleteDialogProps {
  task: CompletedTaskNotice
  onClose: () => void
}

/** 任务计时完成后的完成提示，确认后回到专注准备态 */
function TaskCompleteDialog({ task, onClose }: TaskCompleteDialogProps) {
  return (
    <ConfirmDialog
      title="任务已完成"
      description={`「${task.title}」已经完成，累计专注 ${formatFocusTime(task.focusedSeconds)}。`}
      confirmLabel="知道了"
      icon={<Check className="size-6" strokeWidth={2.5} aria-hidden="true" />}
      onConfirm={() => {
        onClose()
        void celebrateTaskDone()
      }}
    />
  )
}

export { TaskCompleteDialog }
