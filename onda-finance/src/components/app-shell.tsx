import { ArrowRightLeft, LayoutDashboard, LogOut } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { AppLogo } from '@/components/app-logo'
import { Button } from '@/components/ui/button'
import { useDashboardBootstrap } from '@/hooks/use-dashboard'
import { cn } from '@/lib/utils'
import { useAccountStore } from '@/store/account-store'
import { useAuthStore } from '@/store/auth-store'

const navItems = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    to: '/transfer',
    label: 'Transferir',
    icon: ArrowRightLeft,
  },
]

export function AppShell() {
  const location = useLocation()
  const logout = useAuthStore((state) => state.logout)
  const resetAccount = useAccountStore((state) => state.reset)
  const session = useAuthStore((state) => state.session)
  const { isPending, isReady, error } = useDashboardBootstrap()

  if ((isPending && !isReady) || (!isReady && !error)) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm rounded-[28px] border border-white/10 bg-white/6 p-8 text-center backdrop-blur-xl">
          <div className="mx-auto size-12 animate-spin rounded-full border-4 border-white/10 border-t-sky-400" />
          <h1 className="mt-6 font-display text-2xl font-semibold text-white">
            Carregando sua conta
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Buscando saldo, transacoes e atalhos para a sua rotina financeira.
          </p>
        </div>
      </main>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 rounded-[32px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <AppLogo />
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => {
                logout()
                resetAccount()
              }}
              aria-label="Sair"
            >
              <LogOut className="size-4" />
            </Button>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <nav className="flex flex-wrap gap-2 rounded-2xl bg-slate-950/40 p-1">
              {navItems.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition',
                        isActive && 'bg-white/10 text-white shadow-lg shadow-slate-950/20',
                      )
                    }
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </NavLink>
                )
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <div className="text-right">
                <p className="text-sm text-slate-300">{session?.user.name}</p>
                <p className="text-xs text-slate-500">{location.pathname}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  logout()
                  resetAccount()
                }}
                aria-label="Sair"
              >
                <LogOut className="size-4" />
              </Button>
            </div>
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  )
}
