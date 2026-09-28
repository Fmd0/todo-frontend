import type { ComponentProps } from 'react'
import { Toaster as SonnerToaster } from 'sonner'

export type ToasterProps = ComponentProps<typeof SonnerToaster>

/** 页面正上方的非模态提示 */
function Toaster(props: ToasterProps) {
  return (
    <SonnerToaster
      position="top-center"
      /* 设计稿只有浅色模式，避免跟随系统切到深色 */
      theme="light"
      offset={16}
      duration={2200}
      gap={8}
      visibleToasts={1}
      toastOptions={{
        classNames: {
          toast:
            'rounded-2xl border-0 bg-ink-strong text-surface text-sm shadow-[0_14px_36px_-12px_rgba(24,20,40,0.5)]',
          title: 'font-medium',
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
