import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query'
import { GUEST_OWNER } from '@/lib/constants'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  settleTodoFocus,
  updateTodo,
} from '../lib/mock-api'
import type { Todo, TodoDraft, TodoPatch } from '../types/todo'

export const TODO_QUERY_ROOT = 'todos'

export const todoQueryKeys = {
  all: [TODO_QUERY_ROOT] as const,
  byDate: (owner: string, date: string) =>
    [TODO_QUERY_ROOT, owner, date] as const,
}

function invalidateTodos(queryClient: QueryClient): Promise<void> {
  return queryClient.invalidateQueries({ queryKey: todoQueryKeys.all })
}

/** 未登录时使用访客库，登录后使用当前用户自己的库 */
function useTodoOwner(): string {
  const user = useAuthStore((state) => state.user)
  return user?.id ?? GUEST_OWNER
}

export function useTodosQuery(date: string): UseQueryResult<Todo[], Error> {
  const owner = useTodoOwner()
  return useQuery({
    queryKey: todoQueryKeys.byDate(owner, date),
    queryFn: () => fetchTodos(owner, date),
  })
}

export function useCreateTodo(): UseMutationResult<Todo, Error, TodoDraft> {
  const queryClient = useQueryClient()
  const owner = useTodoOwner()
  return useMutation({
    mutationFn: (draft: TodoDraft) => createTodo(owner, draft),
    onSuccess: () => invalidateTodos(queryClient),
  })
}

export interface UpdateTodoInput {
  id: string
  patch: TodoPatch
}

export function useUpdateTodo(): UseMutationResult<Todo, Error, UpdateTodoInput> {
  const queryClient = useQueryClient()
  const owner = useTodoOwner()
  return useMutation({
    mutationFn: ({ id, patch }: UpdateTodoInput) =>
      updateTodo(owner, id, patch),
    onSuccess: () => invalidateTodos(queryClient),
  })
}

export interface SettleTodoFocusInput {
  id: string
  elapsedSeconds: number
  completed: boolean
}

/** 专注暂停 / 结束后，把本次新增时长结算到任务 */
export function useSettleTodoFocus(): UseMutationResult<
  Todo,
  Error,
  SettleTodoFocusInput
> {
  const queryClient = useQueryClient()
  const owner = useTodoOwner()
  return useMutation({
    mutationFn: ({ id, elapsedSeconds, completed }: SettleTodoFocusInput) =>
      settleTodoFocus(owner, id, elapsedSeconds, completed),
    onSuccess: () => invalidateTodos(queryClient),
  })
}

export function useDeleteTodo(): UseMutationResult<void, Error, string> {
  const queryClient = useQueryClient()
  const owner = useTodoOwner()
  return useMutation({
    mutationFn: (id: string) => deleteTodo(owner, id),
    onSuccess: () => invalidateTodos(queryClient),
  })
}
