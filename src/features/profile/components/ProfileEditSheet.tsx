import { LoaderCircle, X } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { PROFILE_AVATARS } from '../constants'

export interface ProfileEditValues {
  nickname: string
  avatarId: string
}

export interface ProfileEditSheetProps {
  nickname: string
  avatarId: string
  pending: boolean
  error: string | null
  onClose: () => void
  onSave: (values: ProfileEditValues) => void
}

/** 昵称 / 头像编辑：底部浮层，选择头像后一起保存 */
function ProfileEditSheet({
  nickname,
  avatarId,
  pending,
  error,
  onClose,
  onSave,
}: ProfileEditSheetProps) {
  const [draftNickname, setDraftNickname] = useState(nickname)
  const [draftAvatarId, setDraftAvatarId] = useState(avatarId)

  const trimmedNickname = draftNickname.trim()
  const canSave = trimmedNickname.length > 0 && !pending

  function handleSave(): void {
    if (!canSave) return
    onSave({ nickname: trimmedNickname, avatarId: draftAvatarId })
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
          <span className="text-[12px] font-medium text-ink-muted">昵称</span>
          <span className="mt-2 flex h-11 items-center gap-2 rounded-[14px] border border-line bg-surface px-3">
            <Input
              value={draftNickname}
              onChange={(event) => setDraftNickname(event.target.value)}
              maxLength={16}
              placeholder="给自己起个昵称"
            />
            <span className="shrink-0 text-[10px] text-ink-muted">
              {draftNickname.length}/16
            </span>
          </span>
        </label>

        {error && (
          <p role="alert" className="mt-3 text-[12px] leading-relaxed text-danger">
            {error}
          </p>
        )}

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
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-ink-strong text-[14px] font-semibold text-surface transition-opacity hover:enabled:opacity-90 disabled:opacity-50"
          >
            {pending && (
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            )}
            {pending ? '保存中' : '保存'}
          </button>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export { ProfileEditSheet }
