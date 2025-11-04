'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  Settings,
  FileText,
  Activity
} from 'lucide-react'

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Accounts',
    href: '/dashboard/accounts',
    icon: Wallet,
  },
  {
    name: 'Transfers',
    href: '/dashboard/transfers',
    icon: ArrowLeftRight,
  },
  {
    name: 'Pending Transfers',
    href: '/dashboard/transfers/pending',
    icon: FileText,
  },
  {
    name: 'Utilities',
    href: '/dashboard/utilities',
    icon: Settings,
    children: [
      { name: 'ID Generator', href: '/dashboard/utilities/id-generator' },
      { name: 'Export Data', href: '/dashboard/utilities/export' },
      { name: 'System Health', href: '/dashboard/utilities/health' },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-gray-900 text-white">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-gray-800">
        <Activity className="h-8 w-8 text-primary" />
        <span className="ml-3 text-xl font-bold">TigerBeetle</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')

          return (
            <div key={item.name}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  isActive
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                )}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>

              {/* Sub-navigation */}
              {item.children && (
                <div className="mt-1 ml-8 space-y-1">
                  {item.children.map((child) => {
                    const isChildActive = pathname === child.href
                    return (
                      <Link
                        key={child.name}
                        href={child.href}
                        className={cn(
                          'block px-3 py-2 text-sm rounded-lg transition-colors',
                          isChildActive
                            ? 'text-white bg-gray-800'
                            : 'text-gray-400 hover:text-white hover:bg-gray-800'
                        )}
                      >
                        {child.name}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-800 p-4">
        <p className="text-xs text-gray-400 text-center">
          TigerBeetle Dashboard v1.0
        </p>
      </div>
    </div>
  )
}
