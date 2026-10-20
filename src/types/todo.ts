/** 任务所属时间段，同时用作分类 key */
export type TimeType = 'anytime' | 'morning' | 'afternoon' | 'evening'

/** 任务重复规则 */
export type RepeatType =
  | 'daily'
  | 'weekday'
  | 'weekly'
  | 'weekend'
  | 'biweekly'
  | 'monthly'
  | 'yearly'
  | 'custom'
  | 'none'

/** 列表分类：4 个时间段 + 完成 */
export type CategoryKey = TimeType | 'done'

export interface Todo {
  id: string
  title: string
  /** 预计时长（分钟），未设置则为 undefined */
  durationMinutes?: number
  /** 任务图标 emoji，未设置则渲染占位图标 */
  emoji?: string
  timeType: TimeType
  repeat: RepeatType
  /** 归属日期，格式 yyyy-MM-dd */
  date: string
  /** 备注，未填写则为 undefined */
  notes?: string
  completed: boolean
}

/** 新增/编辑弹窗提交的字段 */
export interface TodoDraft {
  title: string
  durationMinutes?: number
  emoji?: string
  timeType: TimeType
  repeat: RepeatType
  date: string
  notes?: string
}

/** 局部更新任务的字段 */
export type TodoPatch = Partial<TodoDraft & Pick<Todo, 'completed'>>
