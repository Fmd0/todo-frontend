import { useState } from 'react'
import {
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { notifyFocusError } from '@/features/focus/focusErrors'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { AddTodoSheet } from '@/features/todos/components/AddTodoSheet'
import { DeleteConfirmDialog } from '@/features/todos/components/DeleteConfirmDialog'
import { HomeHeader } from '@/features/todos/components/HomeHeader'
import { TodoActionSheet } from '@/features/todos/components/TodoActionSheet'
import { TodoCategoryList } from '@/features/todos/components/TodoCategoryList'
import { WeekStrip } from '@/features/todos/components/WeekStrip'
import { DEFAULT_TIME_TYPE } from '@/features/todos/constants'
import { useTodoModalStore } from '@/features/todos/store/useTodoModalStore'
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
  const location = useLocation()
  const user = useAuthStore((state) => state.user)
  const todosQuery = useTodosQuery(selectedDateKey)
  const startTaskFocus = useFocusSessionStore((state) => state.startTaskFocus)

  const [focusTodo, setFocusTodo] = useState<Todo | null>(null)
  const [startingFocus, setStartingFocus] = useState(false)
  const [loginPromptOpen, setLoginPromptOpen] = useState(false)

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

  function handleRequestStartFocus(todo: Todo): void {
    if (!user) {
      setLoginPromptOpen(true)
      return
    }
    setFocusTodo(todo)
  }

  async function handleConfirmStartFocus(): Promise<void> {
    if (!focusTodo || startingFocus) return

    setStartingFocus(true)
    try {
      await startTaskFocus({
        id: focusTodo.id,
        title: focusTodo.title,
        emoji: focusTodo.emoji,
        iconTone: focusTodo.iconTone,
        durationMinutes: focusTodo.durationMinutes,
        focusedSeconds: focusTodo.focusedSeconds,
      })
      setFocusTodo(null)
      closeForm()
      navigate('/focus')
    } catch (error) {
      notifyFocusError(error, '开始专注失败')
      void todosQuery.refetch()
    } finally {
      setStartingFocus(false)
    }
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
          onStartFocus={handleRequestStartFocus}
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
          onStartFocus={handleRequestStartFocus}
        />
      )}

      {deleteTarget && <DeleteConfirmDialog todo={deleteTarget} />}

      {loginPromptOpen && (
        <ConfirmDialog
          title="登录后开始专注"
          description="登录后即可开始专注任务。访客模式下对任务的修改不会保存。"
          cancelLabel="先不登录"
          confirmLabel="去登录"
          onCancel={() => setLoginPromptOpen(false)}
          onConfirm={() => {
            setLoginPromptOpen(false)
            closeForm()
            navigate(
              `/login?redirect=${encodeURIComponent(`${location.pathname}${location.search}`)}`,
            )
          }}
        />
      )}

      {focusTodo && (
        <ConfirmDialog
          title="要开始专注吗？"
          description={`接下来会进入专注模式，专心做「${focusTodo.title}」。`}
          cancelLabel="再想想"
          confirmLabel="开始专注"
          isPending={startingFocus}
          onCancel={() => {
            if (!startingFocus) setFocusTodo(null)
          }}
          onConfirm={handleConfirmStartFocus}
        />
      )}
    </div>
  )
}

export default Home
