import { useState } from 'react'
import type { Todo } from '@/types/todo'
import { DONE_CATEGORY_LABEL, LIST_ANIMATION } from '../constants'
import { useListAnimation } from '../useListAnimation'
import { CategoryPill } from './CategoryPill'
import { CollapsibleList } from './CollapsibleList'
import { TodoCard } from './TodoCard'

export interface DoneCategorySectionProps {
  todos: Todo[]
  onOpenTodo: (todo: Todo) => void
  onToggleTodo: (todo: Todo) => void
}

/** 完成分类，只展示已完成任务，不能直接往里新增 */
function DoneCategorySection({
  todos,
  onOpenTodo,
  onToggleTodo,
}: DoneCategorySectionProps) {
  const [collapsed, setCollapsed] = useState(false)
  // 取消勾选时任务从这里飞走，交给 auto-animate 做淡出
  const listRef = useListAnimation<HTMLUListElement>(LIST_ANIMATION)

  return (
    <section>
      <CategoryPill
        label={DONE_CATEGORY_LABEL}
        count={todos.length}
        pillClassName="bg-pill-done"
        collapsed={collapsed}
        onToggle={() => setCollapsed((value) => !value)}
      />

      <CollapsibleList collapsed={collapsed} listRef={listRef}>
        {todos.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            onOpen={onOpenTodo}
            onToggle={onToggleTodo}
          />
        ))}
      </CollapsibleList>
    </section>
  )
}

export { DoneCategorySection }
