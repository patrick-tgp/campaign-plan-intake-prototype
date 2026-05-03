// Mirrors gp-webapp/app/dashboard/shared/DashboardLayout.tsx (visual only).
// Sidebar + #f5f5f5 main area + mobile menu bar at top on small screens.
import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { MobileMenuBar } from './MobileMenuBar'

export function DashboardChrome({
  children,
  contentClassName = '',
}: {
  children: ReactNode
  contentClassName?: string
}) {
  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <MobileMenuBar />
        <div className={`flex-1 p-2 md:p-4 ${contentClassName}`}>{children}</div>
      </main>
    </div>
  )
}
