import { ApiError, apiRequest } from '@/lib/api-client'
import type { Todo, TodoDraft } from '@/types/todo'
import { isTodo, isTodoList } from './guards'

function invalidResponse(): ApiError {
  return new ApiError({
    status: 0,
    code: 'INVALID_RESPONSE',
    message: '服务响应异常，请稍后重试',
  })
}

function parseTodo(payload: unknown): Todo {
  if (!isTodo(payload)) throw invalidResponse()
  return payload
}

export async function fetchTasks(
  accessToken: string,
  date: string,
): Promise<Todo[]> {
  const payload = await apiRequest<unknown>(
    `/api/tasks?date=${encodeURIComponent(date)}`,
    { token: accessToken },
  )
  if (!isTodoList(payload)) throw invalidResponse()
  return payload
}

export async function createTask(
  accessToken: string,
  draft: TodoDraft,
): Promise<Todo> {
  const payload = await apiRequest<unknown>('/api/tasks', {
    method: 'POST',
    token: accessToken,
    body: draft,
  })
  return parseTodo(payload)
}

export async function updateTask(
  accessToken: string,
  id: string,
  draft: TodoDraft,
): Promise<Todo> {
  const payload = await apiRequest<unknown>(
    `/api/tasks/${encodeURIComponent(id)}`,
    {
      method: 'PUT',
      token: accessToken,
      body: draft,
    },
  )
  return parseTodo(payload)
}

export async function deleteTask(
  accessToken: string,
  id: string,
): Promise<void> {
  await apiRequest<unknown>(`/api/tasks/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    token: accessToken,
  })
}
