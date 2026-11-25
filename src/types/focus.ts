import type { TaskIconTone } from './todo'

/** 专注会话状态 */

export type FocusSessionStatus = 'idle' | 'running' | 'paused'

/** 从任务进入专注时携带的快照 */
export interface FocusTaskInput {
  id: string
  title: string
  emoji?: string
  iconTone?: TaskIconTone
  durationMinutes: number
  focusedSeconds: number
}

export interface FocusTask extends FocusTaskInput {
  completed: boolean
}

/** 一次结算的产物，由调用方写入任务接口 */
export interface FocusSettlement {
  taskId: string
  taskTitle: string
  elapsedSeconds: number
  /** 结算后任务累计已专注秒数 */
  focusedSeconds: number
  /** 是否因计时结束而需要把任务标记为完成 */
  complete: boolean
}

/** 任务完成弹窗需要展示的信息 */
export interface CompletedTaskNotice {
  title: string
  focusedSeconds: number
}
