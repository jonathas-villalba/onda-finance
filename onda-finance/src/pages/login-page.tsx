import { Navigate } from 'react-router-dom'
import { LoginForm } from '@/components/login-form'
import { useAuthStore } from '@/store/auth-store'

export function LoginPage() {
  const session = useAuthStore((state) => state.session)

  if (session) {
    return <Navigate to="/dashboard" replace />
  }

  return <LoginForm />
}
