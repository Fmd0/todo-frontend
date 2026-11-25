import type { ReactNode } from 'react'

export interface AuthShellProps {
  title: string
  subtitle: string
  children: ReactNode
}

/** 登录 / 注册共用的整屏外壳 */
function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="flex min-h-svh flex-col justify-center px-6 py-10">
      <div className="mx-auto w-full max-w-[340px]">
        <span
          aria-hidden="true"
          className="mascot-gradient grid size-16 place-items-center rounded-[22px] text-[34px] shadow-[0_14px_32px_-16px_rgba(24,20,40,0.35)]"
        >
          🐙
        </span>
        <h1 className="mt-5 text-[30px] leading-none font-bold tracking-tight text-ink-strong">
          {title}
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
          {subtitle}
        </p>
        {children}
      </div>
    </div>
  )
}

export { AuthShell }
