import { zodResolver } from '@hookform/resolvers/zod'
import { AxiosError } from 'axios'
import { AlertCircle, CircleCheckBig, Landmark, Wallet } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useTransferMutation } from '@/hooks/use-transfer'
import { formatCurrency } from '@/lib/formatters'
import { createTransferSchema, type TransferSchema } from '@/schemas/transfer-schema'
import { useAccountStore } from '@/store/account-store'

export function TransferForm() {
  const balance = useAccountStore((state) => state.balance)
  const schema = useMemo(() => createTransferSchema(balance), [balance])
  const mutation = useTransferMutation()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const form = useForm<TransferSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      recipient: '',
      amount: undefined,
      description: '',
    },
  })

  const values = useWatch({
    control: form.control,
  })

  const handleConfirmTransfer = form.handleSubmit(async (payload) => {
    setFeedback(null)

    try {
      const result = await mutation.mutateAsync(payload)
      setDialogOpen(false)
      form.reset()
      setFeedback({
        type: 'success',
        message: `Transferencia enviada para ${result.transaction.counterparty} com sucesso.`,
      })
    } catch (error) {
      const message =
        error instanceof AxiosError
          ? String(error.response?.data?.message ?? error.message)
          : 'Nao foi possivel concluir a transferencia.'

      setFeedback({
        type: 'error',
        message,
      })
    }
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nova transferencia</CardTitle>
        <CardDescription>
          Valide o formulario com Zod, confirme a acao e acompanhe o saldo em
          tempo real.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-4 rounded-[28px] border border-white/8 bg-slate-950/35 p-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-400">Saldo disponivel</p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-semibold text-white">
              <Wallet className="size-5 text-emerald-300" />
              {formatCurrency(balance)}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-400">Janela simulada</p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-semibold text-white">
              <Landmark className="size-5 text-sky-300" />
              TED instantanea mockada
            </p>
          </div>
        </div>

        {feedback ? (
          <Alert variant={feedback.type === 'success' ? 'success' : 'error'}>
            <div className="flex items-start gap-3">
              {feedback.type === 'success' ? (
                <CircleCheckBig className="mt-0.5 size-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
              )}
              <span>{feedback.message}</span>
            </div>
          </Alert>
        ) : null}

        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault()
            setFeedback(null)
            void form.trigger().then((valid) => {
              if (valid) {
                setDialogOpen(true)
              }
            })
          }}
        >
          <div className="space-y-2">
            <label htmlFor="recipient" className="text-sm font-medium text-slate-200">
              Destinatario
            </label>
            <Input
              id="recipient"
              placeholder="Ex: Ana Souza"
              {...form.register('recipient')}
            />
            {form.formState.errors.recipient ? (
              <p className="text-sm text-rose-300">
                {form.formState.errors.recipient.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="amount" className="text-sm font-medium text-slate-200">
              Valor
            </label>
            <Input
              id="amount"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0,00"
              {...form.register('amount', { valueAsNumber: true })}
            />
            {form.formState.errors.amount ? (
              <p className="text-sm text-rose-300">
                {form.formState.errors.amount.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium text-slate-200">
              Descricao
            </label>
            <Input
              id="description"
              placeholder="Ex: Aluguel de abril"
              {...form.register('description')}
            />
            {form.formState.errors.description ? (
              <p className="text-sm text-rose-300">
                {form.formState.errors.description.message}
              </p>
            ) : null}
          </div>

          <Button className="w-full" size="lg" type="submit">
            Revisar transferencia
          </Button>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirmar transferencia</DialogTitle>
                <DialogDescription>
                  Revise os dados abaixo antes de concluir a simulacao.
                </DialogDescription>
              </DialogHeader>

              <div className="mt-5 space-y-3 rounded-[24px] border border-white/8 bg-white/4 p-4">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-400">Destinatario</span>
                  <strong className="text-white">{values.recipient || '-'}</strong>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-400">Descricao</span>
                  <strong className="text-right text-white">
                    {values.description || '-'}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-400">Valor</span>
                  <strong className="text-white">
                    {formatCurrency(Number(values.amount || 0))}
                  </strong>
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setDialogOpen(false)}
                >
                  Voltar
                </Button>
                <Button
                  variant="success"
                  type="button"
                  onClick={() => void handleConfirmTransfer()}
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? 'Enviando...' : 'Confirmar envio'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </form>
      </CardContent>
    </Card>
  )
}
