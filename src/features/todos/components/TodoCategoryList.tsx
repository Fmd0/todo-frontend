import { useAutoAnimate } from '@formkit/auto-animate/react'
import type { Todo, TimeType } from '@/types/todo'
import { LIST_ANIMATION, TIME_TYPE_CONFIG } from '../constants'
import { DoneCategorySection } from './DoneCategorySection'
import { TodoCategorySection } from './TodoCategorySection'

export interface TodoCategoryListProps {
  todos: Todo[]
  onOpenTodo: (todo: Todo) => void
  onToggleTodo: (todo: Todo) => void
  onAddTodo: (timeType: TimeType) => void
}

/** 按时间段分组渲染，另加一个「完成」分类 */
function TodoCategoryList({
  todos,
  onOpenTodo,
  onToggleTodo,
  onAddTodo,
}: TodoCategoryListProps) {
  const doneTodos = todos.filter((todo) => todo.completed)
  // auto-animate 只管自己直接子节点的增删，所以「完成」分类整体的出现 / 消失
  // 得在分类这一层接管；分类内部的卡片增删由各自的 <ul> 负责。
  const [listRef] = useAutoAnimate<HTMLDivElement>(LIST_ANIMATION)

  return (
    <div ref={listRef} className="space-y-5">
      {TIME_TYPE_CONFIG.map((config) => (
        <TodoCategorySection
          key={config.key}
          config={config}
          todos={todos.filter(
            (todo) => !todo.completed && todo.timeType === config.key,
          )}
          onOpenTodo={onOpenTodo}
          onToggleTodo={onToggleTodo}
          onAddTodo={onAddTodo}
        />
      ))}

      {/* 没有已完成任务时，整个分类不出现 */}
      {doneTodos.length > 0 && (
        <DoneCategorySection
          todos={doneTodos}
          onOpenTodo={onOpenTodo}
          onToggleTodo={onToggleTodo}
        />
      )}
    </div>
  )
}

export { TodoCategoryList }
