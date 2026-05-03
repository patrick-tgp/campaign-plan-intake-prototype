// Minimal Card primitive matching gp-webapp/styleguide/components/ui/card.tsx
// (white bg, rounded, subtle border) — hand-rolled for the prototype.
import { cn } from '@/styleguide/lib/utils'
import type { ReactNode } from 'react'

export function Card({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      data-slot="card"
      className={cn(
        'bg-white rounded-lg border border-gray-200 flex flex-col gap-6 p-6',
        className,
      )}
    >
      {children}
    </div>
  )
}
