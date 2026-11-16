import type { ReactNode, RefObject } from 'react'
import { cn } from '@/lib/utils'

export interface CollapsibleListProps {
  collapsed: boolean
  /** 交给 auto-animate 的列表节点；收起时仍保持挂载，避免动画实例失联 */
  listRef: RefObject<HTMLUListElement | null>
  children: ReactNode
}

/**
 * 可折叠的任务列表。
 *
 * 不用条件渲染卸载 <ul>，而是用 grid-template-rows 1fr → 0fr 做高度过渡：
 * - <ul> 始终是同一个 DOM 节点，auto-animate 的 observer 不会丢；
 * - 收起的 300ms 里高度、透明度、与标题的间距一起过渡；
 * - 收起后通过 inert/aria-hidden 禁止焦点和交互。
 */
function CollapsibleList({
  collapsed,
  listRef,
  children,
}: CollapsibleListProps) {
  return (
    <div
      data-state={collapsed ? 'collapsed' : 'expanded'}
      aria-hidden={collapsed}
      inert={collapsed}
      className={cn(
        'grid transition-[grid-template-rows,opacity,margin-top] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]',
        collapsed
          ? 'mt-0 grid-rows-[0fr] opacity-0'
          : 'mt-3 grid-rows-[1fr] opacity-100',
      )}
    >
      <div className="-mx-2 min-h-0 overflow-hidden px-2">
        <ul ref={listRef} className="space-y-2.5">
          {children}
        </ul>
      </div>
    </div>
  )
}

export { CollapsibleList }
