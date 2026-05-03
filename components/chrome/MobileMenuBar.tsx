// Mirrors gp-webapp/app/dashboard/shared/DashboardLayout.tsx MobileMenuTrigger.
// Visual only — clicking the hamburger doesn't open anything in the prototype.
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { HeartLogo } from './Logo'

export function MobileMenuBar() {
  return (
    <div className="flex lg:hidden items-center justify-between h-16 px-4 bg-white border-b border-sidebar-border">
      <Link href="/dashboard" className="flex items-center no-underline">
        <HeartLogo size={28} />
      </Link>
      <button
        type="button"
        className="flex items-center justify-center rounded-full size-9 hover:bg-gray-100"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>
    </div>
  )
}
