import { Clock3, ShieldCheck } from 'lucide-react'
import { TransferForm } from '@/components/transfer-form'
import { Badge } from '@/components/ui/badge'

export function TransferPage() {
  return (
    <main className="grid gap-6 pb-6 lg:grid-cols-[1fr_0.42fr]">
      <TransferForm />

      <aside className="space-y-4 rounded-[28px] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
        <Badge variant="neutral">Fluxo protegido</Badge>
        <h2 className="font-display text-2xl font-semibold text-white">
          Regras da simulacao
        </h2>
        <p className="text-sm text-slate-300">
          O formulario aplica validacoes obrigatorias, bloqueia valores acima do
          saldo e atualiza o dashboard logo apos a confirmacao.
        </p>

        <div className="space-y-3">
          <div className="rounded-3xl border border-white/8 bg-slate-950/35 p-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="size-5 text-emerald-300" />
              <div>
                <p className="font-medium text-white">Validacao com Zod</p>
                <p className="text-sm text-slate-400">
                  Campos obrigatorios e limite de saldo.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/8 bg-slate-950/35 p-4">
            <div className="flex items-center gap-3">
              <Clock3 className="size-5 text-sky-300" />
              <div>
                <p className="font-medium text-white">Resposta simulada</p>
                <p className="text-sm text-slate-400">
                  Delay proposital para parecer uma requisicao real.
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </main>
  )
}
