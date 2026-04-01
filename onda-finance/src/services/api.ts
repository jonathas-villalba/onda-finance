import axios, { AxiosError, type AxiosAdapter, type AxiosResponse } from 'axios'
import {
  DEMO_CREDENTIALS,
  DEMO_USER,
  INITIAL_DASHBOARD_SNAPSHOT,
} from '@/services/mock-data'
import type {
  AuthSession,
  DashboardSnapshot,
  LoginPayload,
  TransferPayload,
  TransferResult,
} from '@/types'

type MockDatabase = DashboardSnapshot

let mockDatabase: MockDatabase = structuredClone(INITIAL_DASHBOARD_SNAPSHOT)

function sleep(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function response<T>(
  config: Parameters<AxiosAdapter>[0],
  data: T,
  status = 200,
): AxiosResponse<T> {
  return {
    data,
    status,
    statusText: 'OK',
    headers: {},
    config,
  }
}

function createTransfer(payload: TransferPayload): TransferResult {
  if (payload.amount > mockDatabase.balance) {
    throw new AxiosError(
      'Saldo insuficiente para concluir a transferencia.',
      'BALANCE_EXCEEDED',
      undefined,
      undefined,
      {
        data: { message: 'Saldo insuficiente para concluir a transferencia.' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {} as never,
      },
    )
  }

  const transaction = {
    id: `tx-${crypto.randomUUID()}`,
    type: 'expense' as const,
    title: 'Transferencia enviada',
    description: payload.description,
    amount: payload.amount,
    category: 'Pix',
    counterparty: payload.recipient,
    createdAt: new Date().toISOString(),
  }

  mockDatabase = {
    balance: Number((mockDatabase.balance - payload.amount).toFixed(2)),
    transactions: [transaction, ...mockDatabase.transactions],
  }

  return {
    balance: mockDatabase.balance,
    transaction,
  }
}

const mockAdapter: AxiosAdapter = async (config) => {
  await sleep(700)

  const method = config.method?.toLowerCase()

  if (config.url === '/auth/login' && method === 'post') {
    const payload = JSON.parse(String(config.data)) as LoginPayload

    if (
      payload.email !== DEMO_CREDENTIALS.email ||
      payload.password !== DEMO_CREDENTIALS.password
    ) {
      throw new AxiosError(
        'Credenciais invalidas. Use demo@onda.com e 123456.',
        'UNAUTHORIZED',
        config,
        undefined,
        response(config, { message: 'Credenciais invalidas.' }, 401),
      )
    }

    return response<AuthSession>(config, {
      token: 'onda-demo-token',
      user: DEMO_USER,
    })
  }

  if (config.url === '/dashboard' && method === 'get') {
    return response<DashboardSnapshot>(config, mockDatabase)
  }

  if (config.url === '/transfers' && method === 'post') {
    const payload = JSON.parse(String(config.data)) as TransferPayload
    return response<TransferResult>(config, createTransfer(payload), 201)
  }

  throw new AxiosError(
    `Rota mock nao encontrada: ${method?.toUpperCase()} ${config.url}`,
    'NOT_FOUND',
    config,
    undefined,
    response(config, { message: 'Not Found' }, 404),
  )
}

export const apiClient = axios.create({
  baseURL: '/mock-api',
  adapter: mockAdapter,
})

export function resetMockDatabase(snapshot?: DashboardSnapshot) {
  mockDatabase = structuredClone(snapshot ?? INITIAL_DASHBOARD_SNAPSHOT)
}
