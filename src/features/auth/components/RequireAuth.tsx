import type { ReactNode } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { AuthRequired } from './AuthRequired'

export interface RequireAuthProps {
  children: ReactNode
}

/** 受保护页面：未登录时展示登录提示，而不是渲染页面内容 */
function RequireAuth({ children }: RequireAuthProps) {
  const user = useAuthStore((state) => state.user)
  if (!user) return <AuthRequired />
  return <>{children}</>
}

export { RequireAuth }
