import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { BottomNav } from '@/components/BottomNav'
import { PageFallback } from '@/components/PageFallback'

function AppLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      {/* 底部导航是浮层，留出 pb 避免遮住最后一条任务 */}
      <main className="flex-1 px-5 pb-24">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <BottomNav />
    </div>
  )
}

export default AppLayout
