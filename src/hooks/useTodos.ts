import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query'
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  setTodoCompleted,
  updateTodo,
} from '../lib/mock-api'
import type { Todo, TodoDraft, TodoPatch } from '../types/todo'

export const TODO_QUERY_ROOT = 'todos'

export const todoQueryKeys = {
  all: [TODO_QUERY_ROOT] as const,
  byDate: (date: string) => [TODO_QUERY_ROOT, date] as const,
}

function invalidateTodos(queryClient: QueryClient): Promise<void> {
  return queryClient.invalidateQueries({ queryKey: todoQueryKeys.all })
}

export function useTodosQuery(date: string): UseQueryResult<Todo[], Error> {
  return useQuery({
    queryKey: todoQueryKeys.byDate(date),
    queryFn: () => fetchTodos(date),
  })
}

export function useCreateTodo(): UseMutationResult<Todo, Error, TodoDraft> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (draft: TodoDraft) => createTodo(draft),
    onSuccess: () => invalidateTodos(queryClient),
  })
}

export interface UpdateTodoInput {
  id: string
  patch: TodoPatch
}

export function useUpdateTodo(): UseMutationResult<Todo, Error, UpdateTodoInput> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }: UpdateTodoInput) => updateTodo(id, patch),
    onSuccess: () => invalidateTodos(queryClient),
  })
}

export interface ToggleTodoInput {
  id: string
  date: string
  completed: boolean
}

/**
 * 勾选/取消勾选。先就地改写缓存让状态即时生效，失败或完成后 再以接口结果为准刷新。
 *
 * 任务在分类之间移动的淡入淡出交给列表容器上的 auto-animate（见 TodoCategorySection /
 * DoneCategorySection），这里只负责把数据改掉，组件不参与动画。
 */
export function useToggleTodo(): UseMutationResult<
  void,
  Error,
  ToggleTodoInput
> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, date, completed }: ToggleTodoInput) =>
      setTodoCompleted(id, date, completed),
    onMutate: async ({ id, date, completed }: ToggleTodoInput) => {
      // 先掐掉在飞的请求：上一轮 onSettled 触发的重取如果晚于这次点击返回，会用
      // 旧数据盖掉这次乐观更新，卡片先回弹、约 600ms 后再自己改回去。
      await queryClient.cancelQueries({ queryKey: todoQueryKeys.byDate(date) })

      queryClient.setQueryData<Todo[]>(todoQueryKeys.byDate(date), (todos) =>
        todos?.map((todo) => (todo.id === id ? { ...todo, completed } : todo)),
      )
    },
    onError: () => invalidateTodos(queryClient),
    onSettled: () => invalidateTodos(queryClient),
  })
}

export function useDeleteTodo(): UseMutationResult<void, Error, string> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onSuccess: () => invalidateTodos(queryClient),
  })
}
