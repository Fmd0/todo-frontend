/** 后端服务地址，部署时可通过 VITE_API_BASE_URL 覆盖 */
const DEFAULT_API_BASE_URL = 'http://localhost:8080'

const envBaseUrl = import.meta.env.VITE_API_BASE_URL

export const API_BASE_URL = (
  typeof envBaseUrl === 'string' && envBaseUrl.trim()
    ? envBaseUrl
    : DEFAULT_API_BASE_URL
).replace(/\/+$/, '')

export interface ApiErrorInit {
  /** 0 表示请求没有到达服务端（网络错误、响应格式异常等） */
  status: number
  code: string
  message: string
  fields?: Record<string, string>
}

/** 后端统一错误结构，message 可直接展示给用户 */
export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly fields?: Record<string, string>

  constructor(init: ApiErrorInit) {
    super(init.message)
    this.name = 'ApiError'
    this.status = init.status
    this.code = init.code
    this.fields = init.fields
  }
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

type UnauthorizedHandler = () => void

let unauthorizedHandler: UnauthorizedHandler | null = null

/** 注册全局 401 处理：携带令牌的请求被判失效时清理登录态 */
export function setUnauthorizedHandler(
  handler: UnauthorizedHandler | null,
): void {
  unauthorizedHandler = handler
}

interface ErrorEnvelope {
  error: {
    code: string
    message: string
    fields?: Record<string, string>
  }
}

function isErrorEnvelope(value: unknown): value is ErrorEnvelope {
  if (!isRecord(value) || !isRecord(value.error)) return false

  const { code, message, fields } = value.error
  if (typeof code !== 'string' || typeof message !== 'string') return false
  if (fields === undefined) return true
  if (!isRecord(fields)) return false

  return Object.values(fields).every((field) => typeof field === 'string')
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  token?: string | null
  signal?: AbortSignal
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text()
  if (text.length === 0) return null

  try {
    return JSON.parse(text) as unknown
  } catch {
    return null
  }
}

/**
 * 统一请求入口：自动携带 JSON 头与 Bearer 令牌，
 * 失败时抛出带状态码、错误码和可展示文案的 ApiError。
 */
export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { method = 'GET', body, token, signal } = options
  const headers: Record<string, string> = { Accept: 'application/json' }

  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      signal,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new ApiError({
      status: 0,
      code: 'NETWORK_ERROR',
      message: '网络连接失败，请稍后重试',
    })
  }

  const payload = await readJson(response)

  if (!response.ok) {
    // 只有带令牌的请求才有「登录态失效」的含义；登录失败的 401 不清理会话
    if (response.status === 401 && token) unauthorizedHandler?.()

    if (isErrorEnvelope(payload)) {
      throw new ApiError({
        status: response.status,
        code: payload.error.code,
        message: payload.error.message,
        fields: payload.error.fields,
      })
    }
    throw new ApiError({
      status: response.status,
      code: 'INTERNAL_ERROR',
      message: '服务暂时不可用，请稍后重试',
    })
  }

  return payload as T
}
