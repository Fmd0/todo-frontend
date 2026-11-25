import type { Todo, TodoDraft, TodoPatch } from '../types/todo'
import { GUEST_OWNER } from './constants'
import { toDateKey } from './format'

/** 模拟网络延迟（毫秒） */
const LATENCY_MS = 600

/** 标题包含该关键词时接口必定失败，用于演示失败提示 */
const FAILURE_KEYWORD = '失败'

/** 任务库按 owner 隔离：访客和每个登录用户都有自己的数据 */
const dbs: Record<string, Todo[]> = {}
let sequence = 0

function nextId(): string {
  sequence += 1
  return `todo-${sequence}`
}

/** 首屏种子数据，对齐设计稿：下午 1 项、完成 1 项、其余分类为空 */
function createSeedTodos(): Todo[] {
  const today = toDateKey(new Date())
  return [
    {
      id: 'seed-afternoon',
      title: '1',
      durationMinutes: 30,
      emoji: '🎯',
      iconTone: 'neutral',
      timeType: 'afternoon',
      date: today,
      completed: false,
      focusedSeconds: 600,
    },
    {
      id: 'seed-morning',
      title: '起床',
      durationMinutes: 5,
      emoji: '🌅',
      iconTone: 'morning',
      timeType: 'morning',
      date: today,
      completed: true,
      focusedSeconds: 300,
    },
  ]
}

function getDb(owner: string): Todo[] {
  dbs[owner] ??= createSeedTodos()
  return dbs[owner]
}

/** 登录时丢弃访客在未登录状态下编辑过的任务 */
export function resetGuestTodos(): void {
  dbs[GUEST_OWNER] = createSeedTodos()
}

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
  task: Pick<TodoDraft, 'title' | 'date' | 'durationMinutes' | 'timeType'>,
): void {
  if (!task.title.trim() || !task.date || !task.timeType) {
    throw new Error('任务信息不完整')
  }
  if (!Number.isFinite(task.durationMinutes) || task.durationMinutes <= 0) {
    throw new Error('任务信息不完整')
  }
}

export async function fetchTodos(owner: string, date: string): Promise<Todo[]> {
  await delay()
  return getDb(owner)
    .filter((todo) => todo.date === date)
    .map((todo) => ({ ...todo }))
}

export async function createTodo(
  owner: string,
  draft: TodoDraft,
): Promise<Todo> {
  await delay()
  if (isForcedFailure(draft.title)) {
    throw new Error('新增失败')
  }
  assertRequiredFields(draft)

  const record: Todo = {
    id: nextId(),
    ...draft,
    completed: false,
    focusedSeconds: 0,
  }
  dbs[owner] = [...getDb(owner), record]
  return { ...record }
}

export async function updateTodo(
  owner: string,
  id: string,
  patch: TodoPatch,
): Promise<Todo> {
  await delay()
  const current = getDb(owner).find((todo) => todo.id === id)
  if (!current) {
    throw new Error('任务不存在')
  }
  if (isForcedFailure(patch.title)) {
    throw new Error('保存失败')
  }

  const updated: Todo = { ...current, ...patch }
  assertRequiredFields(updated)
  dbs[owner] = getDb(owner).map((todo) => (todo.id === id ? updated : todo))
  return { ...updated }
}

/** 结算一次专注：累计专注秒数，计时结束时同时标记完成 */
export async function settleTodoFocus(
  owner: string,
  id: string,
  elapsedSeconds: number,
  completed: boolean,
): Promise<Todo> {
  await delay()
  const current = getDb(owner).find((todo) => todo.id === id)
  if (!current) {
    throw new Error('任务不存在')
  }

  const updated: Todo = {
    ...current,
    focusedSeconds:
      current.focusedSeconds + Math.max(0, Math.round(elapsedSeconds)),
    completed: completed || current.completed,
  }
  dbs[owner] = getDb(owner).map((todo) => (todo.id === id ? updated : todo))
  return { ...updated }
}

export async function deleteTodo(owner: string, id: string): Promise<void> {
  await delay()
  if (!getDb(owner).some((todo) => todo.id === id)) {
    throw new Error('任务不存在')
  }
  dbs[owner] = getDb(owner).filter((todo) => todo.id !== id)
}
