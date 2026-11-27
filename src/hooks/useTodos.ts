import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask,
} from '@/features/todos/api'
import { GUEST_OWNER } from '@/lib/constants'
import {
  createTodo as createGuestTodo,
  deleteTodo as deleteGuestTodo,
  fetchTodos as fetchGuestTodos,
  updateTodo as updateGuestTodo,
} from '@/lib/mock-api'
import type { Todo, TodoDraft } from '@/types/todo'

export const TODO_QUERY_ROOT = 'todos'

export const todoQueryKeys = {
  all: [TODO_QUERY_ROOT] as const,
  byDate: (owner: string, date: string) =>
    [TODO_QUERY_ROOT, owner, date] as const,
}

interface TaskSource {
  /** 查询缓存隔离键：登录用户用 user.id，访客用固定 key */
  owner: string
  /** 有令牌才走任务后端，否则继续用本地访客任务库 */
  accessToken: string | null
}

function useTaskSource(): TaskSource {
  const user = useAuthStore((state) => state.user)
  const accessToken = useAuthStore((state) => state.accessToken)
  if (user && accessToken) return { owner: user.id, accessToken }
  return { owner: GUEST_OWNER, accessToken: null }
}

function invalidateTodos(queryClient: QueryClient): Promise<void> {
  return queryClient.invalidateQueries({ queryKey: todoQueryKeys.all })
}

export function useTodosQuery(date: string): UseQueryResult<Todo[], Error> {
  const { owner, accessToken } = useTaskSource()
  return useQuery({
    queryKey: todoQueryKeys.byDate(owner, date),
    queryFn: () =>
      accessToken
        ? fetchTasks(accessToken, date)
        : fetchGuestTodos(GUEST_OWNER, date),
  })
}

export function useCreateTodo(): UseMutationResult<Todo, Error, TodoDraft> {
  const queryClient = useQueryClient()
  const { accessToken } = useTaskSource()
  return useMutation({
    mutationFn: (draft: TodoDraft) =>
      accessToken
        ? createTask(accessToken, draft)
        : createGuestTodo(GUEST_OWNER, draft),
    onSuccess: () => invalidateTodos(queryClient),
  })
}

export interface UpdateTodoInput {
  id: string
  /** 编辑接口按全量快照提交 */
  draft: TodoDraft
}

export function useUpdateTodo(): UseMutationResult<Todo, Error, UpdateTodoInput> {
  const queryClient = useQueryClient()
  const { accessToken } = useTaskSource()
  return useMutation({
    mutationFn: ({ id, draft }: UpdateTodoInput) =>
      accessToken
        ? updateTask(accessToken, id, draft)
        : updateGuestTodo(GUEST_OWNER, id, draft),
    onSuccess: () => invalidateTodos(queryClient),
  })
}

export function useDeleteTodo(): UseMutationResult<void, Error, string> {
  const queryClient = useQueryClient()
  const { accessToken } = useTaskSource()
  return useMutation({
    mutationFn: (id: string) =>
      accessToken
        ? deleteTask(accessToken, id)
        : deleteGuestTodo(GUEST_OWNER, id),
    onSuccess: () => invalidateTodos(queryClient),
  })
}
