import { Shuffle, Sparkles, X } from 'lucide-react'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import type { TaskIconTone } from '@/types/todo'
import {
  getTaskIconTone,
  randomTaskIcon,
  suggestTaskIcon,
  TASK_ICON_EMOJIS,
  TASK_ICON_TONES,
} from '../taskIcons'

export interface TaskAppearanceSheetProps {
  title: string
  emoji: string
  tone: TaskIconTone
  onEmojiChange: (emoji: string) => void
  onToneChange: (tone: TaskIconTone) => void
  onClose: () => void
}

/** 任务图标与图标背景编辑，浮在详细信息弹窗之上 */
function TaskAppearanceSheet({
  title,
  emoji,
  tone,
  onEmojiChange,
  onToneChange,
  onClose,
}: TaskAppearanceSheetProps) {
  const toneOption = getTaskIconTone(tone)
  return (
    <Sheet
      open
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
    >
      <SheetContent
        label="编辑任务图标"
        elevated
        className="max-h-[82svh] overflow-y-auto px-5 pt-5 pb-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] font-bold text-ink-strong">任务图标</h2>
          <button
            type="button"
            aria-label="关闭任务图标编辑"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-full bg-secondary text-ink transition-[filter] hover:brightness-[0.97]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-[22px] bg-surface p-3">
          <span
            aria-hidden="true"
            className={cn(
              'grid size-12 shrink-0 place-items-center rounded-[16px] text-[26px]',
              toneOption.className,
            )}
          >
            {emoji}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-ink-muted">当前图标</p>
            <p className="mt-1 truncate text-[15px] font-semibold text-ink-strong">
              {title.trim() || '新任务'}
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <p className="text-[12px] font-medium text-ink-muted">选择图标</p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onEmojiChange(suggestTaskIcon(title))}
              className="inline-flex h-7 items-center gap-1 rounded-full bg-secondary px-2.5 text-[11px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
            >
              <Sparkles className="size-3.5" aria-hidden="true" />
              智能
            </button>
            <button
              type="button"
              onClick={() => onEmojiChange(randomTaskIcon(emoji))}
              className="inline-flex h-7 items-center gap-1 rounded-full bg-secondary px-2.5 text-[11px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
            >
              <Shuffle className="size-3.5" aria-hidden="true" />
              随机
            </button>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-6 gap-1.5">
          {TASK_ICON_EMOJIS.map((option) => {
            const selected = option === emoji
            return (
              <button
                key={option}
                type="button"
                aria-label={`选择图标 ${option}`}
                aria-pressed={selected}
                onClick={() => onEmojiChange(option)}
                className={cn(
                  'grid h-10 place-items-center rounded-[13px] bg-sheet-surface text-[20px] transition-transform active:scale-95',
                  selected &&
                    'ring-2 ring-ink-strong ring-offset-2 ring-offset-white/80',
                )}
              >
                <span aria-hidden="true">{option}</span>
              </button>
            )
          })}
        </div>
        <p className="mt-4 text-[12px] font-medium text-ink-muted">图标背景</p>

        <div className="mt-2 flex items-center gap-2.5">
          {TASK_ICON_TONES.map((option) => {
            const selected = option.id === tone
            return (
              <button
                key={option.id}
                type="button"
                aria-label={`选择背景 ${option.label}`}
                aria-pressed={selected}
                onClick={() => onToneChange(option.id)}
                className={cn(
                  'size-9 rounded-full ring-offset-2 ring-offset-white/80 transition-transform active:scale-95',
                  option.className,
                  selected
                    ? 'ring-2 ring-ink-strong'
                    : 'ring-1 ring-line/60',
                )}
              />
            )
          })}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 h-11 w-full rounded-full bg-ink-strong text-[14px] font-semibold text-surface transition-opacity hover:opacity-90"
        >
          完成
        </button>
      </SheetContent>
    </Sheet>
  )
}
export { TaskAppearanceSheet }
