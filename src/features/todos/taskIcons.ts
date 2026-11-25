import type { TaskIconTone } from '@/types/todo'

export interface TaskIconToneOption {
  id: TaskIconTone
  label: string
  className: string
}

export const TASK_ICON_TONES: TaskIconToneOption[] = [
  { id: 'morning', label: '蜜桃', className: 'bg-pill-morning' },
  { id: 'afternoon', label: '雾蓝', className: 'bg-pill-afternoon' },
  { id: 'evening', label: '薰衣草', className: 'bg-pill-evening' },
  { id: 'anytime', label: '浅灰', className: 'bg-pill-anytime' },
  { id: 'neutral', label: '青柠', className: 'bg-emoji-chip' },
]

export function getTaskIconTone(tone?: TaskIconTone): TaskIconToneOption {
  return TASK_ICON_TONES.find((item) => item.id === tone) ?? TASK_ICON_TONES[0]
}

const ICON_TONE_MAP: Record<string, TaskIconTone> = {
  '🌅': 'morning',
  '🍱': 'morning',
  '🎨': 'morning',
  '❤️': 'morning',
  '💻': 'afternoon',
  '📝': 'afternoon',
  '📞': 'afternoon',
  '🧳': 'afternoon',
  '📚': 'evening',
  '🧘': 'evening',
  '🌙': 'evening',
  '🎧': 'evening',
  '🏃': 'anytime',
  '💧': 'anytime',
  '🧹': 'anytime',
  '🛒': 'anytime',
  '✨': 'neutral',
  '🎯': 'neutral',
}

/** 默认给不同图标配更合适的背景，用户仍可在编辑面板里覆盖 */
export function suggestIconTone(emoji?: string): TaskIconTone {
  if (!emoji) return 'neutral'
  return ICON_TONE_MAP[emoji] ?? 'neutral'
}

export const TASK_ICON_EMOJIS = [
  '✨',
  '🎯',
  '📝',
  '💻',
  '📚',
  '🏃',
  '🧘',
  '🍱',
  '💧',
  '🌙',
  '🧹',
  '🛒',
  '🎨',
  '🎧',
  '🧳',
  '📞',
  '🌅',
  '❤️',
] as const

interface KeywordIcon {
  keywords: string[]
  emoji: string
}

const KEYWORD_ICONS: KeywordIcon[] = [
  { keywords: ['起床', '早安', '晨', 'sunrise', 'morning'], emoji: '🌅' },
  { keywords: ['运动', '跑步', '健身', '锻炼', '瑜伽', 'run', 'gym'], emoji: '🏃' },
  { keywords: ['冥想', '呼吸', '放松', 'meditat'], emoji: '🧘' },
  {
    keywords: ['工作', '上班', '会议', '项目', '文档', '代码', 'work', 'meeting'],
    emoji: '💻',
  },
  {
    keywords: ['学习', '读书', '阅读', '背单词', '课程', '复习', 'study', 'read'],
    emoji: '📚',
  },
  {
    keywords: ['早餐', '午餐', '晚餐', '吃饭', '做饭', 'lunch', 'dinner'],
    emoji: '🍱',
  },
  { keywords: ['喝水', '水', 'water'], emoji: '💧' },
  { keywords: ['睡觉', '晚安', '午休', '休息', 'sleep'], emoji: '🌙' },
  { keywords: ['打扫', '整理', '家务', '洗', 'clean'], emoji: '🧹' },
  { keywords: ['购物', '买', '超市', 'shop', 'buy'], emoji: '🛒' },
  { keywords: ['电话', '沟通', '联系', 'call'], emoji: '📞' },
  { keywords: ['画', '设计', '创作', 'art', 'design'], emoji: '🎨' },
  { keywords: ['音乐', '练琴', '听歌', 'music'], emoji: '🎧' },
  { keywords: ['旅行', '出门', '出发', 'travel'], emoji: '🧳' },
  { keywords: ['计划', '目标', '完成', 'todo', 'plan'], emoji: '🎯' },
]

function hashTitle(title: string): number {
  let hash = 0
  for (const char of title) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  }
  return hash
}

/** 根据任务名匹配图标；没有命中关键词时稳定地从图标池中挑一个 */
export function suggestTaskIcon(title: string): string {
  const text = title.trim().toLowerCase()
  if (!text) return '✨'

  const matched = KEYWORD_ICONS.find((item) =>
    item.keywords.some((keyword) => text.includes(keyword)),
  )
  if (matched) return matched.emoji

  return TASK_ICON_EMOJIS[hashTitle(text) % TASK_ICON_EMOJIS.length]
}

/** 换一个随机图标，避免和当前图标重复 */
export function randomTaskIcon(current?: string): string {
  const candidates = TASK_ICON_EMOJIS.filter((emoji) => emoji !== current)
  return (
    candidates[Math.floor(Math.random() * candidates.length)] ??
    TASK_ICON_EMOJIS[0]
  )
}
