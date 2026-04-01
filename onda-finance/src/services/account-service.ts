import { apiClient } from '@/services/api'
import type { DashboardSnapshot, TransferPayload, TransferResult } from '@/types'

export async function fetchDashboardSnapshot() {
  const response = await apiClient.get<DashboardSnapshot>('/dashboard')
  return response.data
}

export async function createTransfer(payload: TransferPayload) {
  const response = await apiClient.post<TransferResult>('/transfers', payload)
  return response.data
}
