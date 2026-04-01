import { ArrowRightLeft, BadgeDollarSign, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BalanceCard } from '@/components/balance-card'
import { TransactionsCard } from '@/components/transactions-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function DashboardPage() {
  return (
    <main className="grid gap-6 pb-6">
      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <BalanceCard />

        <div className="rounded-[28px] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
          <Badge variant="neutral" className="mb-4">
            Atalhos inteligentes
          </Badge>
          <h2 className="font-display text-2xl font-semibold text-white">
            Movimente sua conta em poucos toques
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            A Onda organiza seus dados financeiros e deixa a transferencia pronta
            para o proximo passo.
          </p>

          <div className="mt-6 grid gap-3">
            <div className="rounded-3xl border border-sky-400/15 bg-sky-400/10 p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-200">
                  <BadgeDollarSign className="size-4" />
                </div>
                <div>
                  <p className="font-medium text-white">Saldo consolidado</p>
                  <p className="text-sm text-slate-400">Visao imediata da conta</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-emerald-400/15 bg-emerald-400/10 p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-200">
                  <Sparkles className="size-4" />
                </div>
                <div>
                  <p className="font-medium text-white">Insights mockados</p>
                  <p className="text-sm text-slate-400">
                    Feedback instantaneo apos cada transferencia
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Button asChild className="mt-6 w-full" size="lg">
            <Link to="/transfer">
              <ArrowRightLeft className="size-4" />
              Fazer transferencia
            </Link>
          </Button>
        </div>
      </section>

      <TransactionsCard />
    </main>
  )
}
