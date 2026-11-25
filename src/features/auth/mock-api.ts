import type { AuthUser } from '@/types/auth'
import { TEST_ACCOUNT } from './constants'

/** 模拟网络延迟（毫秒） */
const LATENCY_MS = 450

interface Account {
  username: string
  password: string
}

const accounts = new Map<string, Account>([
  [TEST_ACCOUNT.username, { ...TEST_ACCOUNT }],
])

function delay(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, LATENCY_MS)
  })
}

function toUser(username: string): AuthUser {
  // 加前缀，避免和访客 owner 或未来其他保留 id 冲突
  return { id: `user:${username}`, username }
}

export async function loginWithPassword(
  username: string,
  password: string,
): Promise<AuthUser> {
  await delay()
  const name = username.trim()
  const account = accounts.get(name)
  if (!account || account.password !== password) {
    throw new Error('用户名或密码错误')
  }
  return toUser(account.username)
}

export async function registerWithPassword(
  username: string,
  password: string,
): Promise<AuthUser> {
  await delay()
  const name = username.trim()
  if (name.length < 2) {
    throw new Error('用户名至少需要 2 个字符')
  }
  if (password.length < 6) {
    throw new Error('密码至少需要 6 位')
  }
  if (accounts.has(name)) {
    throw new Error('该用户名已被注册')
  }

  accounts.set(name, { username: name, password })
  return toUser(name)
}
