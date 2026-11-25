import { LoaderCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { PageFallback } from '@/components/PageFallback'
import { Input } from '@/components/ui/input'
import { AuthField } from '@/features/auth/components/AuthField'
import { AuthShell } from '@/features/auth/components/AuthShell'
import { useRegisterMutation } from '@/features/auth/hooks/useAuthMutations'
import { authPath, readAuthRedirect } from '@/features/auth/redirect'
import { useAuthStore } from '@/features/auth/store/useAuthStore'

function Register() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const user = useAuthStore((state) => state.user)
  const sessionReady = useAuthStore((state) => state.sessionReady)
  const registerMutation = useRegisterMutation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const redirectTo = readAuthRedirect(searchParams.get('redirect'))

  if (!sessionReady) return <PageFallback />
  if (user) return <Navigate to={redirectTo} replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    if (registerMutation.isPending) return

    setError(null)
    try {
      await registerMutation.mutateAsync({ username, password })
      queryClient.clear()
      toast.success('注册成功')
      navigate(redirectTo, { replace: true })
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : '注册失败，请重试',
      )
    }
  }

  return (
    <AuthShell
      title="创建账号"
      subtitle="注册一个账号，把每一次专注都记录下来。"
    >
      <form className="mt-7 space-y-3.5" onSubmit={handleSubmit}>
        <AuthField label="用户名">
          <Input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="至少 2 个字符"
            className="h-full text-[15px]"
          />
        </AuthField>

        <AuthField label="密码">
          <Input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            autoComplete="new-password"
            placeholder="至少 6 位"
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
          disabled={registerMutation.isPending}
          className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink-strong text-[16px] font-semibold text-surface transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {registerMutation.isPending && (
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          )}
          {registerMutation.isPending ? '注册中' : '注册并登录'}
        </button>
      </form>

      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        <Link
          to={authPath('/login', redirectTo)}
          className="text-[13px] font-medium text-ink-strong transition-colors hover:text-brand"
        >
          已有账号？去登录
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

export default Register
