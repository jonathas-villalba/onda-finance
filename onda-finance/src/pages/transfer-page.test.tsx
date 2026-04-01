import { fireEvent, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TransferPage } from '@/pages/transfer-page'
import { INITIAL_DASHBOARD_SNAPSHOT } from '@/services/mock-data'
import { useAccountStore } from '@/store/account-store'
import { renderWithProviders } from '@/test/test-utils'

describe('TransferPage', () => {
  it('valida o valor e conclui uma transferencia com sucesso', async () => {
    useAccountStore.getState().hydrateAccount(INITIAL_DASHBOARD_SNAPSHOT)

    renderWithProviders(<TransferPage />)

    fireEvent.change(screen.getByLabelText(/destinatario/i), {
      target: { value: 'Ana Souza' },
    })
    fireEvent.change(screen.getByLabelText(/valor/i), {
      target: { value: '20000' },
    })
    fireEvent.change(screen.getByLabelText(/descricao/i), {
      target: { value: 'Pagamento teste' },
    })
    fireEvent.click(screen.getByRole('button', { name: /revisar transferencia/i }))

    expect(
      await screen.findByText(/o valor nao pode ser maior que o saldo disponivel/i),
    ).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/valor/i), {
      target: { value: '150' },
    })
    fireEvent.click(screen.getByRole('button', { name: /revisar transferencia/i }))

    expect(await screen.findByText(/confirmar transferencia/i)).toBeInTheDocument()
    expect(screen.getByText(/ana souza/i)).toBeInTheDocument()
    expect(screen.getByText(/r\$ 150,00/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /confirmar envio/i }))

    expect(await screen.findByText(/transferencia enviada para ana souza com sucesso/i)).toBeInTheDocument()

    await waitFor(() => {
      expect(useAccountStore.getState().balance).toBe(10756.84)
    })

    expect(useAccountStore.getState().transactions[0]?.counterparty).toBe('Ana Souza')
  })
})
