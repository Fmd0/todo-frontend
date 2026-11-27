import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { useFocusSessionStore } from '@/features/focus/store/useFocusSessionStore'
import { ApiError } from '@/lib/api-client'
import { resetGuestTodos } from '@/lib/mock-api'
import type { AuthSession, AuthUser, ProfileUpdateInput } from '@/types/auth'
import { login, register, updateCurrentUser } from '../api'
import { useAuthStore } from '../store/useAuthStore'

export interface Credentials {
  username: string
  password: string
}

type SignInResult = UseMutationResult<AuthSession, Error, Credentials>

/** 登录 / 注册成功后的统一处理：丢弃访客任务、重置专注、写入登录态 */
function useSignInMutation(
  mutationFn: (credentials: Credentials) => Promise<AuthSession>,
): SignInResult {
  return useMutation({
    mutationFn,
    onSuccess: (session) => {
      resetGuestTodos()
      useFocusSessionStore.getState().reset()
      useAuthStore.getState().setSession(session)
    },
  })
}

export function useLoginMutation(): SignInResult {
  return useSignInMutation(({ username, password }) => login(username, password))
}

export function useRegisterMutation(): SignInResult {
  return useSignInMutation(({ username, password }) =>
    register(username, password),
  )
}

export function useUpdateProfileMutation(): UseMutationResult<
  AuthUser,
  Error,
  ProfileUpdateInput
> {
  return useMutation({
    mutationFn: async (input: ProfileUpdateInput) => {
      const accessToken = useAuthStore.getState().accessToken
      if (!accessToken) {
        throw new ApiError({
          status: 401,
          code: 'UNAUTHORIZED',
          message: '登录已失效，请重新登录',
        })
      }
      return updateCurrentUser(accessToken, input)
    },
    onSuccess: (user) => {
      useAuthStore.getState().updateUser(user)
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === 401) {
        useAuthStore.getState().logout()
      }
    },
  })
}
