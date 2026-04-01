import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createTransfer } from '@/services/account-service'
import { useAccountStore } from '@/store/account-store'

export function useTransferMutation() {
  const queryClient = useQueryClient()
  const prependTransaction = useAccountStore((state) => state.prependTransaction)

  return useMutation({
    mutationFn: createTransfer,
    onSuccess: (result) => {
      prependTransaction(result.transaction, result.balance)
      queryClient.setQueryData(['dashboard'], (current) => {
        if (!current || typeof current !== 'object') {
          return current
        }

        return {
          ...(current as Record<string, unknown>),
          balance: result.balance,
          transactions: [
            result.transaction,
            ...((current as { transactions?: unknown[] }).transactions ?? []),
          ],
        }
      })
    },
  })
}
