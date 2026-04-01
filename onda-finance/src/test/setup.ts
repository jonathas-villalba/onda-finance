import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import { resetMockDatabase } from '@/services/api'
import { INITIAL_DASHBOARD_SNAPSHOT } from '@/services/mock-data'
import { useAccountStore } from '@/store/account-store'
import { useAuthStore } from '@/store/auth-store'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  resetMockDatabase(INITIAL_DASHBOARD_SNAPSHOT)
  useAccountStore.getState().reset()
  useAuthStore.getState().logout()
})

afterEach(() => {
  cleanup()
})
