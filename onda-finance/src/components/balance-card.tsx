import { Eye, EyeOff, TrendingDown, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { formatCurrency } from '@/lib/formatters'
import { useAccountStore } from '@/store/account-store'

export function BalanceCard() {
  const balance = useAccountStore((state) => state.balance)
  const transactions = useAccountStore((state) => state.transactions)
  const balanceHidden = useAccountStore((state) => state.balanceHidden)
  const toggleBalanceVisibility = useAccountStore(
    (state) => state.toggleBalanceVisibility,
  )

  const income = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((accumulator, transaction) => accumulator + transaction.amount, 0)

  const expense = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((accumulator, transaction) => accumulator + transaction.amount, 0)

  return (
    <Card className="overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_40%),linear-gradient(135deg,rgba(15,23,42,0.92),rgba(8,15,29,0.98))]">
      <CardHeader className="gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge variant="neutral" className="mb-3">
              Conta principal
            </Badge>
            <CardTitle className="text-2xl sm:text-3xl">Seu saldo total</CardTitle>
            <CardDescription>
              Atualizado em tempo real com as transferencias da simulacao.
            </CardDescription>
          </div>
          <Button
            variant="secondary"
            size="icon"
            onClick={toggleBalanceVisibility}
            aria-label={balanceHidden ? 'Mostrar saldo' : 'Ocultar saldo'}
          >
            {balanceHidden ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
            Saldo disponivel
          </p>
          <p className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
            {balanceHidden ? 'R$ ••••••' : formatCurrency(balance)}
          </p>
          <p className="mt-3 max-w-lg text-sm text-slate-300">
            Use a tela de transferencia para enviar valores, com validacoes de
            formulario, feedback visual e atualizacao instantanea do estado global.
          </p>
        </div>

        <div className="grid gap-3">
          <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-4">
            <div className="flex items-center gap-2 text-emerald-200">
              <TrendingUp className="size-4" />
              Entradas
            </div>
            <p className="mt-3 text-2xl font-semibold text-white">
              {formatCurrency(income)}
            </p>
          </div>
          <div className="rounded-3xl border border-rose-400/20 bg-rose-400/10 p-4">
            <div className="flex items-center gap-2 text-rose-200">
              <TrendingDown className="size-4" />
              Saidas
            </div>
            <p className="mt-3 text-2xl font-semibold text-white">
              {formatCurrency(expense)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
