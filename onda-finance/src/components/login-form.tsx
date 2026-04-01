import { zodResolver } from '@hookform/resolvers/zod'
import { AxiosError } from 'axios'
import { LockKeyhole, Mail } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppLogo } from '@/components/app-logo'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useLoginMutation } from '@/hooks/use-auth'
import { DEMO_CREDENTIALS } from '@/services/mock-data'
import { loginSchema, type LoginSchema } from '@/schemas/login-schema'

export function LoginForm() {
  const navigate = useNavigate()
  const location = useLocation()
  const mutation = useLoginMutation()
  const [errorMessage, setErrorMessage] = useState('')

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: DEMO_CREDENTIALS,
  })

  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/dashboard'

  const handleSubmit = form.handleSubmit(async (payload) => {
    setErrorMessage('')

    try {
      await mutation.mutateAsync(payload)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setErrorMessage(
        error instanceof AxiosError
          ? String(error.response?.data?.message ?? error.message)
          : 'Nao foi possivel iniciar a sessao.',
      )
    }
  })

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.24),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.18),_transparent_28%),linear-gradient(160deg,#06101f,#091a32_55%,#040a14)] p-10 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
        <AppLogo />
        <div className="relative z-10 max-w-xl">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-sky-200/70">
            Fintech challenge
          </p>
          <h1 className="font-display text-5xl font-semibold leading-tight text-white">
            Controle sua vida financeira com clareza, seguranca e um fluxo leve.
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            Simulamos uma conta digital moderna com autenticação mockada,
            dashboard em tempo real e transferencias com validacao completa.
          </p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <AppLogo />
          </div>

          <Card className="border-white/12 bg-slate-950/75 shadow-2xl shadow-slate-950/40">
            <CardHeader>
              <CardTitle className="text-3xl">Entrar</CardTitle>
              <CardDescription>
                Use as credenciais demo para acessar a sua conta.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <Alert variant="info">
                <p className="font-medium">Acesso de demonstracao</p>
                <p className="mt-1 text-sky-100/80">
                  E-mail: {DEMO_CREDENTIALS.email} | Senha: {DEMO_CREDENTIALS.password}
                </p>
              </Alert>

              {errorMessage ? <Alert variant="error">{errorMessage}</Alert> : null}

              <form className="space-y-5" onSubmit={(event) => void handleSubmit(event)}>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-200">
                    E-mail
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                    <Input
                      id="email"
                      type="email"
                      className="pl-11"
                      placeholder="demo@onda.com"
                      {...form.register('email')}
                    />
                  </div>
                  {form.formState.errors.email ? (
                    <p className="text-sm text-rose-300">
                      {form.formState.errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium text-slate-200">
                    Senha
                  </label>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                    <Input
                      id="password"
                      type="password"
                      className="pl-11"
                      placeholder="123456"
                      {...form.register('password')}
                    />
                  </div>
                  {form.formState.errors.password ? (
                    <p className="text-sm text-rose-300">
                      {form.formState.errors.password.message}
                    </p>
                  ) : null}
                </div>

                <Button className="w-full" size="lg" disabled={mutation.isPending}>
                  {mutation.isPending ? 'Validando acesso...' : 'Acessar conta'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
