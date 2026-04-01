import { ArrowDownLeft, ArrowUpRight, Filter, ReceiptText } from 'lucide-react'
import { useState } from 'react'
import { EmptyState } from '@/components/empty-state'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { cn } from '@/lib/utils'
import { useAccountStore } from '@/store/account-store'
import type { TransactionType } from '@/types'

const filters: Array<{ label: string; value: TransactionType | 'all' }> = [
  { label: 'Todas', value: 'all' },
  { label: 'Entradas', value: 'income' },
  { label: 'Saidas', value: 'expense' },
]

export function TransactionsCard() {
  const transactions = useAccountStore((state) => state.transactions)
  const [filter, setFilter] = useState<TransactionType | 'all'>('all')

  const filteredTransactions = transactions.filter((transaction) =>
    filter === 'all' ? true : transaction.type === filter,
  )

  return (
    <Card>
      <CardHeader className="gap-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Ultimas movimentacoes</CardTitle>
            <CardDescription>
              Filtre entradas e saidas para acompanhar o comportamento da conta.
            </CardDescription>
          </div>

          <div className="inline-flex flex-wrap gap-2 rounded-2xl bg-slate-950/40 p-1">
            {filters.map((item) => (
              <Button
                key={item.value}
                variant={filter === item.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setFilter(item.value)}
              >
                <Filter className="size-3.5" />
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {filteredTransactions.length === 0 ? (
          <EmptyState
            title="Nenhuma movimentacao nesse filtro"
            description="Tente alternar entre entradas e saidas para visualizar suas transacoes mockadas."
            icon={<ReceiptText className="size-6" />}
          />
        ) : (
          <div className="space-y-3">
            {filteredTransactions.map((transaction) => {
              const isIncome = transaction.type === 'income'

              return (
                <div
                  key={transaction.id}
                  className="flex flex-col gap-4 rounded-[24px] border border-white/8 bg-slate-950/35 p-4 transition hover:border-white/15 hover:bg-slate-950/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        'mt-1 flex size-11 items-center justify-center rounded-2xl',
                        isIncome
                          ? 'bg-emerald-400/15 text-emerald-200'
                          : 'bg-rose-400/15 text-rose-200',
                      )}
                    >
                      {isIncome ? (
                        <ArrowDownLeft className="size-5" />
                      ) : (
                        <ArrowUpRight className="size-5" />
                      )}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-white">{transaction.title}</p>
                        <Badge variant={isIncome ? 'income' : 'expense'}>
                          {isIncome ? 'Entrada' : 'Saida'}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-slate-400">
                        {transaction.counterparty} • {transaction.category}
                      </p>
                      <p className="mt-2 text-sm text-slate-300">
                        {transaction.description}
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p
                      className={cn(
                        'text-lg font-semibold',
                        isIncome ? 'text-emerald-200' : 'text-rose-200',
                      )}
                    >
                      {isIncome ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {formatDate(transaction.createdAt)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
