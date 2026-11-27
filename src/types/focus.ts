import type { TaskIconTone } from './todo'

/** 前端专注页状态 */
export type FocusSessionStatus = 'idle' | 'running' | 'paused'

/** 服务端会话状态 */
export type FocusServerStatus = 'running' | 'paused' | 'completed' | 'terminated'

/** 服务端结束原因 */
export type FocusEndReason =
  | 'normal'
  | 'user_terminated'
  | 'new_session'
  | 'task_deleted'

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

/** 服务端专注会话对象 */
export interface FocusSession {
  id: string
  taskId: string | null
  status: FocusServerStatus
  plannedSeconds: number
  accumulatedSeconds: number
  taskCompleted: boolean
  startedAt: string
  endedAt: string | null
  endReason: FocusEndReason | null
  serverTime: string
}

/** 当前活跃会话查询结果；无活跃会话时 session/task 均为 null */
export interface ActiveFocusResponse {
  session: FocusSession | null
  /** 任务摘要；自由专注或任务不存在时为 null */
  task: FocusTask | null
}

/** 任务完成弹窗需要展示的信息 */
export interface CompletedTaskNotice {
  title: string
  focusedSeconds: number
}
