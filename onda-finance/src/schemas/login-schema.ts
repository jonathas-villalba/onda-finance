import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .email('Digite um e-mail valido.')
    .min(1, 'O e-mail e obrigatorio.'),
  password: z
    .string()
    .min(1, 'A senha e obrigatoria.')
    .min(6, 'A senha deve ter pelo menos 6 caracteres.'),
})

export type LoginSchema = z.infer<typeof loginSchema>
