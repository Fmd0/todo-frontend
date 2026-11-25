import { X } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { PROFILE_AVATARS } from '../constants'

export interface ProfileEditValues {
  name: string
  avatarId: string
}

export interface ProfileEditSheetProps {
  name: string
  avatarId: string
  onClose: () => void
  onSave: (values: ProfileEditValues) => void
}

/** 用户名 / 头像编辑：底部浮层，选择头像后一起保存 */
function ProfileEditSheet({
  name,
  avatarId,
  onClose,
  onSave,
}: ProfileEditSheetProps) {
  const [draftName, setDraftName] = useState(name)
  const [draftAvatarId, setDraftAvatarId] = useState(avatarId)

  const canSave = draftName.trim().length > 0

  function handleSave(): void {
    if (!canSave) return
    onSave({ name: draftName.trim(), avatarId: draftAvatarId })
  }

  return (
    <Sheet
      open
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
    >
      <SheetContent label="编辑资料" className="px-5 pt-5 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] font-bold text-ink-strong">编辑资料</h2>
          <button
            type="button"
            aria-label="关闭"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-full bg-secondary text-ink transition-[filter] hover:brightness-[0.97]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-[12px] font-medium text-ink-muted">选择头像</p>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {PROFILE_AVATARS.map((avatar) => {
            const selected = avatar.id === draftAvatarId
            return (
              <button
                key={avatar.id}
                type="button"
                aria-label={`选择头像 ${avatar.emoji}`}
                aria-pressed={selected}
                onClick={() => setDraftAvatarId(avatar.id)}
                className={cn(
                  'grid h-14 place-items-center rounded-[18px] text-[26px] transition-transform active:scale-95',
                  avatar.toneClass,
                  selected &&
                    'ring-2 ring-ink-strong ring-offset-2 ring-offset-surface',
                )}
              >
                <span aria-hidden="true">{avatar.emoji}</span>
              </button>
            )
          })}
        </div>

        <label className="mt-4 block">
          <span className="text-[12px] font-medium text-ink-muted">用户名</span>
          <span className="mt-2 flex h-11 items-center gap-2 rounded-[14px] border border-line bg-surface px-3">
            <Input
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              maxLength={16}
              placeholder="给自己起个名字"
            />
            <span className="shrink-0 text-[10px] text-ink-muted">
              {draftName.length}/16
            </span>
          </span>
        </label>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-11 flex-1 rounded-full bg-secondary text-[14px] font-semibold text-ink transition-[filter] hover:brightness-[0.97]"
          >
            取消
          </button>
          <button
            type="button"
            disabled={!canSave}
            onClick={handleSave}
            className="h-11 flex-1 rounded-full bg-ink-strong text-[14px] font-semibold text-surface transition-opacity hover:enabled:opacity-90 disabled:opacity-50"
          >
            保存
          </button>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export { ProfileEditSheet }
