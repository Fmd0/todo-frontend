import { ApiError, apiRequest } from '@/lib/api-client'
import type { ActiveFocusResponse, FocusSession } from '@/types/focus'
import { isActiveFocusResponse, isFocusSession } from './guards'

const FOCUS_PATH = '/api/focus-sessions'

function invalidResponse(): ApiError {
  return new ApiError({
    status: 0,
    code: 'INVALID_RESPONSE',
    message: '服务响应异常，请稍后重试',
  })
}

function parseSession(payload: unknown): FocusSession {
  if (!isFocusSession(payload)) throw invalidResponse()
  return payload
}

export interface StartFocusInput {
  taskId?: string
  plannedSeconds: number
}

export async function startFocusSession(
  accessToken: string,
  input: StartFocusInput,
): Promise<FocusSession> {
  const payload = await apiRequest<unknown>(`${FOCUS_PATH}/start`, {
    method: 'POST',
    token: accessToken,
    body: input,
  })
  return parseSession(payload)
}

export async function fetchActiveFocusSession(
  accessToken: string,
): Promise<ActiveFocusResponse> {
  const payload = await apiRequest<unknown>(`${FOCUS_PATH}/active`, {
    token: accessToken,
  })
  if (!isActiveFocusResponse(payload)) throw invalidResponse()
  return payload
}

async function sessionAction(
  accessToken: string,
  sessionId: string,
  action: 'heartbeat' | 'pause' | 'resume' | 'terminate' | 'complete',
): Promise<FocusSession> {
  const payload = await apiRequest<unknown>(
    `${FOCUS_PATH}/${encodeURIComponent(sessionId)}/${action}`,
    {
      method: 'POST',
      token: accessToken,
    },
  )
  return parseSession(payload)
}

export function heartbeatFocusSession(
  accessToken: string,
  sessionId: string,
): Promise<FocusSession> {
  return sessionAction(accessToken, sessionId, 'heartbeat')
}

export function pauseFocusSession(
  accessToken: string,
  sessionId: string,
): Promise<FocusSession> {
  return sessionAction(accessToken, sessionId, 'pause')
}

export function resumeFocusSession(
  accessToken: string,
  sessionId: string,
): Promise<FocusSession> {
  return sessionAction(accessToken, sessionId, 'resume')
}

export function terminateFocusSession(
  accessToken: string,
  sessionId: string,
): Promise<FocusSession> {
  return sessionAction(accessToken, sessionId, 'terminate')
}

export function completeFocusSession(
  accessToken: string,
  sessionId: string,
): Promise<FocusSession> {
  return sessionAction(accessToken, sessionId, 'complete')
}
