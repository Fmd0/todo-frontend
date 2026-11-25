import type { ReactNode } from 'react'
import { PageFallback } from '@/components/PageFallback'
import { useAuthStore } from '../store/useAuthStore'
import { AuthRequired } from './AuthRequired'

export interface RequireAuthProps {
  children: ReactNode
}

/** 受保护页面：会话恢复中先占位，未登录时展示登录提示 */
function RequireAuth({ children }: RequireAuthProps) {
  const user = useAuthStore((state) => state.user)
  const sessionReady = useAuthStore((state) => state.sessionReady)

  if (!sessionReady) return <PageFallback />
  if (!user) return <AuthRequired />
  return <>{children}</>
}

export { RequireAuth }
