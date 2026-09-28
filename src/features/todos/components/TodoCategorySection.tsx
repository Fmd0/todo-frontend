import { useAutoAnimate } from '@formkit/auto-animate/react'
import { useState } from 'react'
import type { Todo, TimeType } from '@/types/todo'
import { LIST_ANIMATION, type TimeTypeConfig } from '../constants'
import { AddCircleButton } from './AddCircleButton'
import { CategoryPill } from './CategoryPill'
import { EmptyCategoryPrompt } from './EmptyCategoryPrompt'
import { TodoCard } from './TodoCard'

export interface TodoCategorySectionProps {
  config: TimeTypeConfig
  todos: Todo[]
  onOpenTodo: (todo: Todo) => void
  onToggleTodo: (todo: Todo) => void
  onAddTodo: (timeType: TimeType) => void
}

/** 一个时间段分类：胶囊标题 + 空态引导框 或 任务列表 */
function TodoCategorySection({
  config,
  todos,
  onOpenTodo,
  onToggleTodo,
  onAddTodo,
}: TodoCategorySectionProps) {
  const [collapsed, setCollapsed] = useState(false)
  // 任务在分类之间移动时的淡入淡出由这里驱动：auto-animate 监听 <ul> 子节点的增删与位移
  const [listRef] = useAutoAnimate<HTMLUListElement>(LIST_ANIMATION)
  const isEmpty = todos.length === 0
  // 空分类没有内容可折叠，且「先收起、后清空」时不该卡在收起态
  const isCollapsed = collapsed && !isEmpty
  const addAriaLabel = `在「${config.label}」新增任务`

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <CategoryPill
          label={config.label}
          count={todos.length}
          icon={config.icon}
          pillClassName={config.pillClass}
          collapsed={isCollapsed}
          onToggle={isEmpty ? undefined : () => setCollapsed((value) => !value)}
        />
        {!isEmpty && !isCollapsed && (
          <AddCircleButton
            ariaLabel={addAriaLabel}
            onClick={() => onAddTodo(config.key)}
          />
        )}
      </div>

      {!isCollapsed && (
        // 空态提示和卡片放在同一个容器里：auto-animate 会把「移除卡片」和「加入提示」
        // 当作同一次增删，在同一个位置交叉淡入淡出 —— 两者同高，看着就是互相转化。
        <ul ref={listRef} className="space-y-2.5">
          {isEmpty ? (
            <li>
              <EmptyCategoryPrompt
                placeholder={config.placeholder}
                addAriaLabel={addAriaLabel}
                onAdd={() => onAddTodo(config.key)}
              />
            </li>
          ) : (
            todos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onOpen={onOpenTodo}
                onToggle={onToggleTodo}
              />
            ))
          )}
        </ul>
      )}
    </section>
  )
}

export { TodoCategorySection }
