/** 任务所属时间段，同时用作分类 key */
export type TimeType = 'anytime' | 'morning' | 'afternoon' | 'evening'

/** 任务重复规则 */
export type RepeatType =
  | 'daily'
  | 'weekday'
  | 'weekly'
  | 'weekend'
  | 'monthly'
  | 'yearly'
  | 'none'

/** 列表分类：4 个时间段 + 完成 */
export type CategoryKey = TimeType | 'done'

export interface Todo {
  id: string
  title: string
  /** 预计时长（分钟），必填 */
  durationMinutes: number
  /** 任务图标 emoji，未设置则渲染占位图标 */
  emoji?: string
  timeType: TimeType
  repeat: RepeatType
  /** 系列起始日期，格式 yyyy-MM-dd */
  date: string
  /**
   * 当前实例对应的日期。重复任务会在多个日期各返回一份 Todo，
   * 完成状态按这个日期区分，而不是按系列起始日期。
   */
  occurrenceDate: string
  /** 备注，未填写则为 undefined */
  notes?: string
  /** 当前 occurrenceDate 是否已完成 */
  completed: boolean
  /** 当前 occurrenceDate 已累计的专注时间（秒） */
  focusedSeconds: number
}

/** 新增/编辑弹窗提交的字段，除备注/图标外全部必填 */
export interface TodoDraft {
  title: string
  durationMinutes: number
  emoji?: string
  timeType: TimeType
  repeat: RepeatType
  date: string
  notes?: string
}

/** 局部更新任务的字段 */
export type TodoPatch = Partial<TodoDraft>
