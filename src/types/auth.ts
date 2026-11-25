/** 后端用户对象；id 用作任务数据 owner，避免与访客冲突 */
export interface AuthUser {
  id: string
  username: string
  nickname: string
  avatarId: string
  /** ISO 8601 UTC */
  createdAt: string
  /** ISO 8601 UTC */
  updatedAt: string
}

/** 注册 / 登录成功返回的认证对象 */
export interface AuthSession {
  accessToken: string
  user: AuthUser
}

/** 更新当前用户资料的字段，至少传一个 */
export interface ProfileUpdateInput {
  nickname?: string
  avatarId?: string
}
