import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { AddTodoSheet } from '@/features/todos/components/AddTodoSheet'
import { DeleteConfirmDialog } from '@/features/todos/components/DeleteConfirmDialog'
import { HomeHeader } from '@/features/todos/components/HomeHeader'
import { TodoActionSheet } from '@/features/todos/components/TodoActionSheet'
import { TodoCategoryList } from '@/features/todos/components/TodoCategoryList'
import { WeekStrip } from '@/features/todos/components/WeekStrip'
import { DEFAULT_TIME_TYPE } from '@/features/todos/constants'
import { useTodoModalStore } from '@/features/todos/store/useTodoModalStore'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { useTodosQuery } from '@/hooks/useTodos'
import { fromDateKey, toDateKey } from '@/lib/format'
import type { TimeType, Todo } from '@/types/todo'
import { ErrorState, LoadingState } from './HomeStates'

function Home() {
  // 选中日期放 URL，刷新和分享都能保留
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedDateKey = searchParams.get('date') ?? toDateKey(new Date())
  const selectedDate = fromDateKey(selectedDateKey)

  const navigate = useNavigate()
  const todosQuery = useTodosQuery(selectedDateKey)
  const startTaskFocus = useFocusSessionStore((state) => state.startTaskFocus)

  const [focusTodo, setFocusTodo] = useState<Todo | null>(null)

  const actionTodo = useTodoModalStore((state) => state.actionTodo)
  const formSheet = useTodoModalStore((state) => state.formSheet)
  const deleteTarget = useTodoModalStore((state) => state.deleteTarget)
  const openActions = useTodoModalStore((state) => state.openActions)
  const openCreateForm = useTodoModalStore((state) => state.openCreateForm)
  const openReadOnlyForm = useTodoModalStore((state) => state.openReadOnlyForm)
  const closeForm = useTodoModalStore((state) => state.closeForm)

  function handleSelectDate(date: Date): void {
    setSearchParams({ date: toDateKey(date) })
  }

  function handleAddTodo(timeType: TimeType): void {
    openCreateForm(timeType)
  }

  function handleOpenTodo(todo: Todo): void {
    if (todo.completed) {
      openReadOnlyForm(todo)
      return
    }
    openActions(todo)
  }

  function handleConfirmStartFocus(): void {
    if (!focusTodo) return

    startTaskFocus({
      id: focusTodo.id,
      title: focusTodo.title,
      emoji: focusTodo.emoji,
      durationMinutes: focusTodo.durationMinutes,
      focusedSeconds: focusTodo.focusedSeconds,
    })
    setFocusTodo(null)
    closeForm()
    navigate('/focus')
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
          onOpenTodo={handleOpenTodo}
          onStartFocus={setFocusTodo}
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
          readOnly={formSheet.readOnly}
          onStartFocus={setFocusTodo}
        />
      )}

      {deleteTarget && <DeleteConfirmDialog todo={deleteTarget} />}

      {focusTodo && (
        <ConfirmDialog
          title="要开始专注吗？"
          description={`接下来会进入专注模式，专心做「${focusTodo.title}」。`}
          cancelLabel="再想想"
          confirmLabel="开始专注"
          onCancel={() => setFocusTodo(null)}
          onConfirm={handleConfirmStartFocus}
        />
      )}
    </div>
  )
}

export default Home
