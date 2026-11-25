import { ApiError, apiRequest } from '@/lib/api-client'
import type { AuthSession, AuthUser, ProfileUpdateInput } from '@/types/auth'
import { isAuthSession, isAuthUser } from './guards'

function invalidResponse(): ApiError {
  return new ApiError({
    status: 0,
    code: 'INVALID_RESPONSE',
    message: '服务响应异常，请稍后重试',
  })
}

function parseSession(payload: unknown): AuthSession {
  if (!isAuthSession(payload)) throw invalidResponse()
  return payload
}

function parseUser(payload: unknown): AuthUser {
  if (!isAuthUser(payload)) throw invalidResponse()
  return payload
}

export async function login(
  username: string,
  password: string,
): Promise<AuthSession> {
  const payload = await apiRequest<unknown>('/api/auth/login', {
    method: 'POST',
    body: { username, password },
  })
  return parseSession(payload)
}

export async function register(
  username: string,
  password: string,
): Promise<AuthSession> {
  const payload = await apiRequest<unknown>('/api/auth/register', {
    method: 'POST',
    body: { username, password },
  })
  return parseSession(payload)
}

export async function fetchCurrentUser(accessToken: string): Promise<AuthUser> {
  const payload = await apiRequest<unknown>('/api/users/me', {
    token: accessToken,
  })
  return parseUser(payload)
}

export async function updateCurrentUser(
  accessToken: string,
  input: ProfileUpdateInput,
): Promise<AuthUser> {
  const payload = await apiRequest<unknown>('/api/users/me', {
    method: 'PATCH',
    token: accessToken,
    body: input,
  })
  return parseUser(payload)
}
