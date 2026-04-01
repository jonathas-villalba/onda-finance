import { create } from 'zustand'
import type { DashboardSnapshot, Transaction } from '@/types'

interface AccountState {
  balance: number
  transactions: Transaction[]
  balanceHidden: boolean
  hasLoaded: boolean
  hydrateAccount: (snapshot: DashboardSnapshot) => void
  prependTransaction: (transaction: Transaction, balance: number) => void
  toggleBalanceVisibility: () => void
  reset: () => void
}

const initialState = {
  balance: 0,
  transactions: [],
  balanceHidden: false,
  hasLoaded: false,
}

export const useAccountStore = create<AccountState>((set) => ({
  ...initialState,
  hydrateAccount: (snapshot) =>
    set({
      balance: snapshot.balance,
      transactions: snapshot.transactions,
      hasLoaded: true,
    }),
  prependTransaction: (transaction, balance) =>
    set((state) => ({
      balance,
      transactions: [transaction, ...state.transactions],
      hasLoaded: true,
    })),
  toggleBalanceVisibility: () =>
    set((state) => ({ balanceHidden: !state.balanceHidden })),
  reset: () => set(initialState),
}))
