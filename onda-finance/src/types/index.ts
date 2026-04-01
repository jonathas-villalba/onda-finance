export type TransactionType = 'income' | 'expense'

export interface User {
  id: string
  name: string
  email: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface AuthSession {
  token: string
  user: User
}

export interface Transaction {
  id: string
  type: TransactionType
  title: string
  description: string
  amount: number
  category: string
  counterparty: string
  createdAt: string
}

export interface DashboardSnapshot {
  balance: number
  transactions: Transaction[]
}

export interface TransferPayload {
  recipient: string
  amount: number
  description: string
}

export interface TransferResult {
  balance: number
  transaction: Transaction
}
