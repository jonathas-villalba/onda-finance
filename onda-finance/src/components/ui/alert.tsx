import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const alertVariants = cva('rounded-2xl border px-4 py-3 text-sm', {
  variants: {
    variant: {
      info: 'border-sky-400/20 bg-sky-400/10 text-sky-100',
      success: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-100',
      error: 'border-rose-400/20 bg-rose-400/10 text-rose-100',
    },
  },
  defaultVariants: {
    variant: 'info',
  },
})

interface AlertProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export function Alert({ className, variant, ...props }: AlertProps) {
  return <div className={cn(alertVariants({ variant }), className)} {...props} />
}
