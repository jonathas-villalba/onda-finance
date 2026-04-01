import { apiClient } from '@/services/api'
import type { AuthSession, LoginPayload } from '@/types'

export async function login(payload: LoginPayload) {
  const response = await apiClient.post<AuthSession>('/auth/login', payload)
  return response.data
}
