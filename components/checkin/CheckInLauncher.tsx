'use client'

// Client wrapper that renders a trigger button (or inline link) plus the
// CheckInModal. Lives on the dashboard because the modal must hover over it.
import { useState, type ReactNode } from 'react'
import { CheckInModal } from './CheckInModal'

export function CheckInLauncher({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className}
      >
        {children}
      </button>
      <CheckInModal open={open} onOpenChange={setOpen} />
    </>
  )
}
