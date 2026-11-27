import { toast } from 'sonner'
import { ApiError } from '@/lib/api-client'

export function isUnauthorizedError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401
}

export function isFocusNotCompleteError(error: unknown): boolean {
  return error instanceof ApiError && error.code === 'FOCUS_NOT_COMPLETE'
}

export function focusErrorMessage(
  error: unknown,
  fallback = '专注操作失败，请重试',
): string {
  if (error instanceof ApiError) return error.message
  if (error instanceof Error) return error.message
  return fallback
}

/** 401 由全局登录态处理，这里不再弹重复提示 */
export function notifyFocusError(error: unknown, fallback?: string): void {
  if (isUnauthorizedError(error)) return
  toast.error(focusErrorMessage(error, fallback))
}
