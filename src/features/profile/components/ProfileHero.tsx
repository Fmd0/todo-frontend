import { Pencil } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ProfileAvatarOption } from '@/types/profile'

export interface ProfileHeroProps {
  nickname: string
  avatar: ProfileAvatarOption
  onEdit: () => void
}

/** 个人资料卡：头像、昵称和编辑入口 */
function ProfileHero({ nickname, avatar, onEdit }: ProfileHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-pill-evening to-pill-afternoon px-5 py-5 shadow-[0_10px_28px_-18px_rgba(24,20,40,0.3)]">
      <span
        aria-hidden="true"
        className="absolute -top-10 -right-8 size-32 rounded-full bg-surface/40 blur-2xl"
      />

      <div className="relative flex items-center gap-4">
        <span
          aria-hidden="true"
          className={cn(
            'grid size-[72px] shrink-0 place-items-center rounded-[24px] text-[38px] ring-2 ring-surface',
            avatar.toneClass,
          )}
        >
          {avatar.emoji}
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-ink-muted">个人资料</p>
          <h2 className="mt-1 truncate text-[23px] leading-tight font-bold text-ink-strong">
            {nickname}
          </h2>
          <span className="mt-1.5 inline-flex rounded-full bg-surface/70 px-2 py-0.5 text-[10px] font-semibold text-ink-muted">
            专注生活家
          </span>
        </div>

        <button
          type="button"
          aria-label="编辑资料"
          onClick={onEdit}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-surface/80 text-ink shadow-[0_6px_16px_-12px_rgba(24,20,40,0.35)] transition-transform active:scale-95"
        >
          <Pencil className="size-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}

export { ProfileHero }
