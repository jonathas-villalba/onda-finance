import { useMutation } from '@tanstack/react-query'
import { login } from '@/services/auth-service'
import { useAuthStore } from '@/store/auth-store'

export function useLoginMutation() {
  const saveSession = useAuthStore((state) => state.login)

  return useMutation({
    mutationFn: login,
    onSuccess: (session) => {
      saveSession(session)
    },
  })
}
