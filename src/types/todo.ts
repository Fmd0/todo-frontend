/** 任务所属时间段，同时用作分类 key */
export type TimeType = 'anytime' | 'morning' | 'afternoon' | 'evening'

/** 任务图标背景色，复用现有 pill 色板 */
export type TaskIconTone =
  | 'morning'
  | 'afternoon'
  | 'evening'
  | 'anytime'
  | 'neutral'

/** 列表分类：4 个时间段 + 完成 */
export type CategoryKey = TimeType | 'done'

export interface Todo {
  id: string
  title: string
  /** 预计时长（分钟），必填 */
  durationMinutes: number
  /** 任务图标 emoji，未设置则渲染占位图标 */
  emoji?: string
  /** 任务图标背景 */
  iconTone?: TaskIconTone
  timeType: TimeType
  /** 任务归属日期，格式 yyyy-MM-dd；任务只在当天有效 */
  date: string
  /** 备注，未填写则为 undefined */
  notes?: string
  /** 是否已完成 */
  completed: boolean
  /** 已累计的专注时间（秒） */
  focusedSeconds: number
}

/** 新增/编辑弹窗提交的字段，除备注/图标外全部必填 */
export interface TodoDraft {
  title: string
  durationMinutes: number
  emoji?: string
  iconTone?: TaskIconTone
  timeType: TimeType
  date: string
  notes?: string
}

/** 局部更新任务的字段 */
export type TodoPatch = Partial<TodoDraft>
