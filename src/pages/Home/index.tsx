import { useSearchParams } from 'react-router'
import { HomeHeader } from '@/features/todos/components/HomeHeader'
import { AddTodoSheet } from '@/features/todos/components/AddTodoSheet'
import { DeleteConfirmDialog } from '@/features/todos/components/DeleteConfirmDialog'
import { TodoActionSheet } from '@/features/todos/components/TodoActionSheet'
import { TodoCategoryList } from '@/features/todos/components/TodoCategoryList'
import { WeekStrip } from '@/features/todos/components/WeekStrip'
import { DEFAULT_TIME_TYPE } from '@/features/todos/constants'
import { useTodoModalStore } from '@/features/todos/store/useTodoModalStore'
import { useTodosQuery, useToggleTodo } from '@/hooks/useTodos'
import { celebrateTaskDone } from '@/lib/confetti'
import { fromDateKey, toDateKey } from '@/lib/format'
import type { TimeType, Todo } from '@/types/todo'
import { ErrorState, LoadingState } from './HomeStates'

function Home() {
  // 选中日期放 URL，刷新和分享都能保留
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedDateKey = searchParams.get('date') ?? toDateKey(new Date())
  const selectedDate = fromDateKey(selectedDateKey)

  const todosQuery = useTodosQuery(selectedDateKey)
  const toggleMutation = useToggleTodo()

  const actionTodo = useTodoModalStore((state) => state.actionTodo)
  const formSheet = useTodoModalStore((state) => state.formSheet)
  const deleteTarget = useTodoModalStore((state) => state.deleteTarget)
  const openActions = useTodoModalStore((state) => state.openActions)
  const openCreateForm = useTodoModalStore((state) => state.openCreateForm)

  function handleSelectDate(date: Date): void {
    setSearchParams({ date: toDateKey(date) })
  }

  function handleToggle(todo: Todo): void {
    // 只在「未完成 → 完成」时撒花；取消勾选不庆祝
    if (!todo.completed) celebrateTaskDone()

    toggleMutation.mutate({
      id: todo.id,
      date: todo.date,
      completed: !todo.completed,
    })
  }

  function handleAddTodo(timeType: TimeType): void {
    openCreateForm(timeType)
  }

  return (
    <div className="space-y-5">
      <HomeHeader
        selectedDate={selectedDate}
        onAdd={() => openCreateForm(DEFAULT_TIME_TYPE)}
        onSelectDate={handleSelectDate}
      />

      <WeekStrip selectedDate={selectedDate} onSelect={handleSelectDate} />

      {todosQuery.isPending ? (
        <LoadingState />
      ) : todosQuery.isError ? (
        <ErrorState
          onRetry={() => {
            void todosQuery.refetch()
          }}
        />
      ) : (
        <TodoCategoryList
          todos={todosQuery.data}
          onOpenTodo={openActions}
          onToggleTodo={handleToggle}
          onAddTodo={handleAddTodo}
        />
      )}

      {actionTodo && <TodoActionSheet todo={actionTodo} />}

      {formSheet && (
        <AddTodoSheet
          mode={formSheet.mode}
          todo={formSheet.todo}
          defaultTimeType={formSheet.defaultTimeType}
          date={selectedDateKey}
        />
      )}

      {deleteTarget && <DeleteConfirmDialog todo={deleteTarget} />}
    </div>
  )
}

export default Home
