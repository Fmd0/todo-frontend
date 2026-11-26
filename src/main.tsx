import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { toast } from 'sonner'
import { Toaster } from '@/components/ui/toaster'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { setUnauthorizedHandler } from '@/lib/api-client'
import { TOAST_MESSAGES } from '@/lib/constants'
import './index.css'
import { router } from './routes'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 接口出错就是出错，不重试
      retry: false,
      // 底部 Tab 来回切时不重新拉取，避免每次都闪一次骨架屏
      staleTime: 30_000,
    },
  },
})

// 任一携带令牌的接口返回 401 时，统一清理本地登录态
setUnauthorizedHandler(() => {
  if (!useAuthStore.getState().user) return
  useAuthStore.getState().logout()
  toast.error(TOAST_MESSAGES.sessionExpired)
})

// 启动时用本地令牌校验一次登录态；令牌失效时清空旧缓存
void useAuthStore
  .getState()
  .restoreSession()
  .then(() => {
    if (!useAuthStore.getState().user) queryClient.clear()
  })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster />
    </QueryClientProvider>
  </StrictMode>,
)
