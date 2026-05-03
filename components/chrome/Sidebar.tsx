'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Bot,
  Circle,
  CircleUserRound,
  ExternalLink,
  FileText,
  Globe,
  LayoutDashboard,
  LogOut,
  Send,
  Settings,
  UserCog,
  UserRound,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import { HeartLogo } from './Logo'
import { user, campaign } from '@/lib/fixtures'
import { cn } from '@/styleguide/lib/utils'

// Mirrors gp-webapp/app/dashboard/shared/DashboardMenu.tsx DEFAULT_MENU_ITEMS
// (Free-tier ordering: Voter Data shows the upgrade target).
type MenuItem = {
  id: string
  label: string
  href: string
  icon: LucideIcon
}

const MENU_ITEMS: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { id: 'outreach', label: 'Voter Outreach', href: '#', icon: Send },
  { id: 'voter-data', label: 'Voter Data', href: '#', icon: UsersRound },
  { id: 'website', label: 'Website', href: '#', icon: Globe },
  { id: 'profile', label: 'My Profile', href: '#', icon: Circle },
  { id: 'assistant', label: 'AI Assistant', href: '#', icon: Bot },
  { id: 'content', label: 'Content Builder', href: '#', icon: FileText },
  { id: 'community', label: 'Community', href: '#', icon: ExternalLink },
]

const ACCOUNT_ITEMS = [
  { id: 'profile-acc', label: 'Profile', href: '#', icon: CircleUserRound },
  { id: 'settings-acc', label: 'Settings', href: '#', icon: Settings },
  { id: 'account-acc', label: 'Account', href: '#', icon: UserCog },
  { id: 'logout', label: 'Logout', href: '#', icon: LogOut },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      data-slot="sidebar"
      className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-r border-sidebar-border h-screen sticky top-0"
    >
      {/* Header — production uses an OrganizationPicker; we show the campaign label */}
      <div className="p-3 border-b border-sidebar-border">
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2 py-2 rounded-md hover:bg-sidebar-accent text-left"
        >
          <HeartLogo size={28} />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold font-opensans truncate">
              {campaign.name}
            </div>
            <div className="text-xs text-gray-500 font-opensans truncate">
              {campaign.positionName}
            </div>
          </div>
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto p-2">
        <ul className="space-y-0.5">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 h-10 text-sm rounded-md font-opensans no-underline',
                    active
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/60',
                  )}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer — user avatar + Manage account dropdown trigger */}
      <div className="p-2 border-t border-sidebar-border">
        <button
          type="button"
          className="w-full flex items-center gap-2 p-2 rounded-md hover:bg-sidebar-accent text-left font-opensans"
        >
          <div className="size-8 shrink-0 rounded-lg border border-border bg-white flex items-center justify-center">
            <UserRound className="size-5 text-gray-500" />
          </div>
          <div className="flex flex-1 flex-col gap-0.5 min-w-0 leading-none">
            <span className="truncate text-sm font-semibold">
              {user.firstName} {user.lastName}
            </span>
            <span className="truncate text-xs text-gray-500">Manage account</span>
          </div>
        </button>
        {/* Static (non-functional) account submenu — visible inline so the
            chrome reads as complete in the demo. In production this is in a
            DropdownMenu. */}
        <ul className="hidden">
          {ACCOUNT_ITEMS.map((it) => (
            <li key={it.id}>
              <Link href={it.href} className="flex items-center gap-2 px-4 py-2 text-sm">
                <it.icon size={16} />
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
