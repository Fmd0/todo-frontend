import {
  Clock,
  MoonStar,
  SquarePen,
  Sun,
  Sunrise,
  Trash,
  type LucideIcon,
} from 'lucide-react'
import type { AutoAnimateOptions } from '@formkit/auto-animate'
import type { RepeatType, TimeType } from '@/types/todo.ts'

/**
 * 任务在分类之间移动时的动画参数，缓存与入场的节奏和弹窗保持一致。
 * 卡片与空态提示同高（48px），所以「唯一一个任务被勾掉」时两者会叠在同一个位置
 * 交叉淡入淡出，看起来就是卡片变成了新增提示，反之亦然。
 */
export const LIST_ANIMATION: Partial<AutoAnimateOptions> = {
  duration: 240,
  easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
}

export interface TimeTypeConfig {
  key: TimeType
  label: string
  icon: LucideIcon
  /** 分类 pill 的 Tailwind 背景类 */
  pillClass: string
  /** 空分类下虚线输入框的占位文案 */
  placeholder: string
}

export const TIME_TYPE_CONFIG: TimeTypeConfig[] = [
  {
    key: 'anytime',
    label: '随时',
    icon: Clock,
    pillClass: 'bg-pill-anytime',
    placeholder: '今天随时都行',
  },
  {
    key: 'morning',
    label: '上午',
    icon: Sunrise,
    pillClass: 'bg-pill-morning',
    placeholder: '你早上有什么待办？',
  },
  {
    key: 'afternoon',
    label: '白天',
    icon: Sun,
    pillClass: 'bg-pill-daytime',
    placeholder: '你白天要做什么？',
  },
  {
    key: 'evening',
    label: '晚上',
    icon: MoonStar,
    pillClass: 'bg-pill-evening',
    placeholder: '以你喜欢的方式结束一天',
  },
]

export const TIME_TYPE_MAP: Record<TimeType, TimeTypeConfig> = {
  anytime: TIME_TYPE_CONFIG[0],
  morning: TIME_TYPE_CONFIG[1],
  afternoon: TIME_TYPE_CONFIG[2],
  evening: TIME_TYPE_CONFIG[3],
}

export interface RepeatTypeConfig {
  key: RepeatType
  /** 简单信息弹窗里的短标签 */
  label: string
  /** 详细信息弹窗里的完整标签 */
  detailLabel: string
}

export const REPEAT_TYPE_CONFIG: RepeatTypeConfig[] = [
  { key: 'daily', label: '每天', detailLabel: '每日' },
  { key: 'weekday', label: '工作日', detailLabel: '工作日' },
  { key: 'weekly', label: '每周', detailLabel: '每周' },
  { key: 'weekend', label: '周末', detailLabel: '周末' },
  { key: 'biweekly', label: '隔周', detailLabel: '每隔一周' },
  { key: 'monthly', label: '每月', detailLabel: '每月' },
  { key: 'yearly', label: '每年', detailLabel: '每年' },
  { key: 'custom', label: '自定义', detailLabel: '自定义' },
  { key: 'none', label: '否', detailLabel: '无重复' },
]

export const REPEAT_TYPE_MAP: Record<RepeatType, RepeatTypeConfig> = {
  daily: REPEAT_TYPE_CONFIG[0],
  weekday: REPEAT_TYPE_CONFIG[1],
  weekly: REPEAT_TYPE_CONFIG[2],
  weekend: REPEAT_TYPE_CONFIG[3],
  biweekly: REPEAT_TYPE_CONFIG[4],
  monthly: REPEAT_TYPE_CONFIG[5],
  yearly: REPEAT_TYPE_CONFIG[6],
  custom: REPEAT_TYPE_CONFIG[7],
  none: REPEAT_TYPE_CONFIG[8],
}

/** 完成分类的标题 */
export const DONE_CATEGORY_LABEL = '完成'

/**
 * 勾选完成后隔多久再报进度。礼花要先把视线拉到中下方，提示条紧跟着冒出来会打架，
 * 等第一波粒子散开后再出现，读起来是「庆祝 → 报进度」两个节拍。
 */
export const COMPLETE_TOAST_DELAY_MS = 600

/** 新增任务弹窗的默认值：时间「随时」、重复「否」（对齐设计稿） */
export const DEFAULT_TIME_TYPE: TimeType = 'anytime'
export const DEFAULT_REPEAT_TYPE: RepeatType = 'none'

/** 详细信息弹窗的默认时长，对齐设计稿的「5分钟」 */
export const DEFAULT_DURATION_MINUTES = 5

/** 时长快捷枚举，UI 末尾会再追加一个「自定义」输入 */
export const DURATION_PRESET_MINUTES = [5, 15, 25, 30, 45, 60, 90] as const

export interface ActionMenuItem {
  key: string
  label: string
  icon: LucideIcon
  /** 红色危险项 */
  danger?: boolean
}

/** 操作列表只保留已实现的两项，避免出现点了没反应的入口 */
export const ACTION_MENU_ITEMS: ActionMenuItem[] = [
  { key: 'edit', label: '编辑任务', icon: SquarePen },
  { key: 'delete', label: '删除任务', icon: Trash, danger: true },
]

export const ACTION_MENU_EDIT_KEY = 'edit'
export const ACTION_MENU_DELETE_KEY = 'delete'
