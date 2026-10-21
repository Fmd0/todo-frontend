import { useSearchParams } from 'react-router'
import { toast } from 'sonner'
import { HomeHeader } from '@/features/todos/components/HomeHeader'
import { AddTodoSheet } from '@/features/todos/components/AddTodoSheet'
import { DeleteConfirmDialog } from '@/features/todos/components/DeleteConfirmDialog'
import { TodoActionSheet } from '@/features/todos/components/TodoActionSheet'
import { TodoCategoryList } from '@/features/todos/components/TodoCategoryList'
import { WeekStrip } from '@/features/todos/components/WeekStrip'
import {
  COMPLETE_TOAST_DELAY_MS,
  DEFAULT_TIME_TYPE,
} from '@/features/todos/constants'
import { useTodoModalStore } from '@/features/todos/store/useTodoModalStore'
import { useTodosQuery, useToggleTodo } from '@/hooks/useTodos'
import { celebrateTaskDone } from '@/lib/confetti'
import { completedProgressMessage } from '@/lib/constants'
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
    if (!todo.completed) {
      // 数量按点击这一刻的列表算：乐观更新紧接着就会改写缓存，晚点再读已经是勾上之后的样子，
      // 而这条提示要报的正是「刚完成的这条也算进去」
      const list = todosQuery.data ?? []
      const completed = list.filter((item) => item.completed).length + 1

      // 等礼花真的画出来再开始计时：首次勾选要现拉 confetti 的分包，直接定时会抢在粒子前面
      void celebrateTaskDone().then(() =>
        window.setTimeout(() => {
          toast.success(completedProgressMessage(completed, list.length))
        }, COMPLETE_TOAST_DELAY_MS),
      )
    }

    toggleMutation.mutate({
      id: todo.id,
      date: todo.occurrenceDate,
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
