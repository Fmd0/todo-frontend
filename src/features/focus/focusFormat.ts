import { format } from 'date-fns'

/** 专注倒计时，如「19:59」 */
export function formatFocusCountdown(remainingMs: number): string {
  const totalSeconds = Math.ceil(remainingMs / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/** 专注起止时间，如「13:40」 */
export function formatFocusClock(timestamp: number | null): string {
  return timestamp === null ? '--:--' : format(new Date(timestamp), 'HH:mm')
}
