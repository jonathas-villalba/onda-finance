import type { ReactNode } from 'react'

export function EmptyState({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: ReactNode
}) {
  return (
    <div className="rounded-[28px] border border-dashed border-white/10 bg-white/4 px-6 py-10 text-center">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-white/8 text-slate-200">
        {icon}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
  )
}
