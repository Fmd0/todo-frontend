/** 登录用户；id 用作任务数据 owner，避免与访客冲突 */
export interface AuthUser {
  id: string
  username: string
}
