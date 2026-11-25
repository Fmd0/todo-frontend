import type { ReactNode } from 'react'

export interface AuthFieldProps {
  label: string
  children: ReactNode
}

/** 登录 / 注册表单的输入项外壳 */
function AuthField({ label, children }: AuthFieldProps) {
  return (
    <label className="block">
      <span className="text-[12px] font-medium text-ink-muted">{label}</span>
      <span className="mt-1.5 flex h-12 items-center rounded-[16px] border border-line bg-surface px-3.5">
        {children}
      </span>
    </label>
  )
}

export { AuthField }
