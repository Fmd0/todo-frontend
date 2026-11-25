/** 只允许站内路径，避免登录后跳转到外部地址或认证页 */
export function readAuthRedirect(value: string | null): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return '/'
  if (value.startsWith('/login') || value.startsWith('/register')) return '/'
  return value
}

export function authPath(path: '/login' | '/register', redirect: string): string {
  return `${path}?redirect=${encodeURIComponent(redirect)}`
}
