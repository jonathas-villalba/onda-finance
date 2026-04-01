import { z } from 'zod'

export const createTransferSchema = (balance: number) =>
  z.object({
    recipient: z
      .string()
      .min(2, 'Informe o destinatario.')
      .max(60, 'Use no maximo 60 caracteres.'),
    amount: z
      .number({
        error: 'Informe um valor valido.',
      })
      .positive('O valor precisa ser maior que zero.')
      .max(balance, 'O valor nao pode ser maior que o saldo disponivel.'),
    description: z
      .string()
      .min(3, 'Adicione uma descricao curta.')
      .max(80, 'Use no maximo 80 caracteres.'),
  })

export type TransferSchema = z.infer<ReturnType<typeof createTransferSchema>>
