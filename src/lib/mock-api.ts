import type { Todo, TodoDraft, TodoPatch } from '../types/todo'
import { toDateKey } from './format'
import { occursOn } from './recurrence'

/** 模拟网络延迟（毫秒） */
const LATENCY_MS = 600

/** 标题包含该关键词时接口必定失败，用于演示失败提示 */
const FAILURE_KEYWORD = '失败'

/**
 * 数据库里存的是任务系列本身：
 * - date 是系列起始日期；
 * - completedDates 记录每个 occurrence 的完成状态，避免重复任务互相影响。
 */
interface TodoRecord extends Omit<Todo, 'occurrenceDate' | 'completed'> {
  completedDates: string[]
}

let sequence = 0

function nextId(): string {
  sequence += 1
  return `todo-${sequence}`
}

/** 首屏种子数据，对齐设计稿：下午 1 项、完成 1 项、其余分类为空 */
function createSeedTodos(): TodoRecord[] {
  const today = toDateKey(new Date())
  return [
    {
      id: 'seed-afternoon',
      title: '1',
      durationMinutes: 30,
      timeType: 'afternoon',
      repeat: 'daily',
      date: today,
      completedDates: [],
    },
    {
      id: 'seed-morning',
      title: '起床',
      durationMinutes: 5,
      emoji: '🌅',
      timeType: 'morning',
      repeat: 'daily',
      date: today,
      completedDates: [today],
    },
  ]
}

let db: TodoRecord[] = createSeedTodos()

function delay(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, LATENCY_MS)
  })
}

/** 标题含「失败」时判定为失败；其余一律成功，保证演示可复现 */
function isForcedFailure(title: string | undefined): boolean {
  return title?.includes(FAILURE_KEYWORD) ?? false
}

/** 必填字段兜底：标题 / 日期 / 时长不合法时不写库 */
function assertRequiredFields(
  task: Pick<
    TodoDraft,
    'title' | 'date' | 'durationMinutes' | 'timeType' | 'repeat'
  >,
): void {
  if (!task.title.trim() || !task.date || !task.timeType || !task.repeat) {
    throw new Error('任务信息不完整')
  }
  if (!Number.isFinite(task.durationMinutes) || task.durationMinutes <= 0) {
    throw new Error('任务信息不完整')
  }
}

/** 把系列记录投影成某一天的实例 */
function toOccurrence(record: TodoRecord, date: string): Todo {
  const { completedDates, ...task } = record
  return {
    ...task,
    occurrenceDate: date,
    completed: completedDates.includes(date),
  }
}

export async function fetchTodos(date: string): Promise<Todo[]> {
  await delay()
  return db
    .filter((record) => occursOn(record, date))
    .map((record) => toOccurrence(record, date))
}

export async function createTodo(draft: TodoDraft): Promise<Todo> {
  await delay()
  if (isForcedFailure(draft.title)) {
    throw new Error('新增失败')
  }
  assertRequiredFields(draft)

  const record: TodoRecord = {
    id: nextId(),
    title: draft.title,
    durationMinutes: draft.durationMinutes,
    emoji: draft.emoji,
    timeType: draft.timeType,
    repeat: draft.repeat,
    date: draft.date,
    notes: draft.notes,
    completedDates: [],
  }
  db = [...db, record]
  return toOccurrence(record, record.date)
}

export async function updateTodo(id: string, patch: TodoPatch): Promise<Todo> {
  await delay()
  const current = db.find((todo) => todo.id === id)
  if (!current) {
    throw new Error('任务不存在')
  }
  if (isForcedFailure(patch.title)) {
    throw new Error('保存失败')
  }

  const updated: TodoRecord = { ...current, ...patch }
  assertRequiredFields(updated)
  db = db.map((todo) => (todo.id === id ? updated : todo))
  return toOccurrence(updated, updated.date)
}

/** 只更新某一天的完成状态，不碰系列里其他日期 */
export async function setTodoCompleted(
  id: string,
  date: string,
  completed: boolean,
): Promise<void> {
  await delay()
  const current = db.find((todo) => todo.id === id)
  if (!current) {
    throw new Error('任务不存在')
  }

  const completedDates = completed
    ? Array.from(new Set([...current.completedDates, date]))
    : current.completedDates.filter((item) => item !== date)

  db = db.map((todo) =>
    todo.id === id ? { ...todo, completedDates } : todo,
  )
}

export async function deleteTodo(id: string): Promise<void> {
  await delay()
  const exists = db.some((todo) => todo.id === id)
  if (!exists) {
    throw new Error('任务不存在')
  }
  db = db.filter((todo) => todo.id !== id)
}
