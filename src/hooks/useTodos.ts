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
  settleTodoFocus,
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

export interface SettleTodoFocusInput {
  id: string
  date: string
  elapsedSeconds: number
  completed: boolean
}

/** 专注暂停 / 结束后，把本次新增时长结算到任务 occurrence */
export function useSettleTodoFocus(): UseMutationResult<
  Todo,
  Error,
  SettleTodoFocusInput
> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      date,
      elapsedSeconds,
      completed,
    }: SettleTodoFocusInput) =>
      settleTodoFocus(id, date, elapsedSeconds, completed),
    onSuccess: () => invalidateTodos(queryClient),
  })
}

export function useDeleteTodo(): UseMutationResult<void, Error, string> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onSuccess: () => invalidateTodos(queryClient),
  })
}
