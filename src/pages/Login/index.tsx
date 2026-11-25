import { LoaderCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  Link,
  Navigate,
  useNavigate,
  useSearchParams,
} from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { AuthField } from '@/features/auth/components/AuthField'
import { AuthShell } from '@/features/auth/components/AuthShell'
import { loginWithPassword } from '@/features/auth/mock-api'
import { authPath, readAuthRedirect } from '@/features/auth/redirect'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { resetGuestTodos } from '@/lib/mock-api'

function Login() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const user = useAuthStore((state) => state.user)
  const setUser = useAuthStore((state) => state.setUser)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  const redirectTo = readAuthRedirect(searchParams.get('redirect'))
  if (user) return <Navigate to={redirectTo} replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    if (pending) return

    setPending(true)
    setError(null)
    try {
      const nextUser = await loginWithPassword(username, password)
      resetGuestTodos()
      useFocusSessionStore.getState().stop()
      queryClient.clear()
      setUser(nextUser)
      toast.success('登录成功')
      navigate(redirectTo, { replace: true })
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : '登录失败，请重试',
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <AuthShell title="欢迎回来" subtitle="登录后继续你的专注旅程。">
      <form className="mt-7 space-y-3.5" onSubmit={handleSubmit}>
        <AuthField label="用户名">
          <Input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="请输入用户名"
            className="h-full text-[15px]"
          />
        </AuthField>

        <AuthField label="密码">
          <Input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            autoComplete="current-password"
            placeholder="请输入密码"
            className="h-full text-[15px]"
          />
        </AuthField>

        {error && (
          <p role="alert" className="text-[12px] leading-relaxed text-danger">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink-strong text-[16px] font-semibold text-surface transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending && (
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          )}
          {pending ? '登录中' : '登录'}
        </button>
      </form>

      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        <Link
          to={authPath('/register', redirectTo)}
          className="text-[13px] font-medium text-ink-strong transition-colors hover:text-brand"
        >
          还没有账号？去注册
        </Link>
        <Link
          to="/"
          className="text-[12px] font-medium text-ink-muted transition-colors hover:text-ink"
        >
          先以访客身份使用
        </Link>
      </div>
    </AuthShell>
  )
}

export default Login
