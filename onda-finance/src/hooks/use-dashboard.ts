import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchDashboardSnapshot } from '@/services/account-service'
import { useAccountStore } from '@/store/account-store'

export function useDashboardBootstrap() {
  const hydrateAccount = useAccountStore((state) => state.hydrateAccount)
  const hasLoaded = useAccountStore((state) => state.hasLoaded)

  const query = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardSnapshot,
  })

  useEffect(() => {
    if (query.data) {
      hydrateAccount(query.data)
    }
  }, [hydrateAccount, query.data])

  return {
    ...query,
    isReady: hasLoaded || query.isSuccess,
  }
}
