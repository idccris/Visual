'use client'

import {
  BarChart3,
  Boxes,
  Calendar,
  ChevronsLeft,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  Users,
  Wallet,
  Wrench,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'equipment', label: 'Equipment', icon: Boxes },
  { id: 'orders', label: 'Service Orders', icon: Wrench },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'finance', label: 'Finance', icon: Wallet },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onCloseMobile,
}: {
  collapsed: boolean
  onToggle: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
}) {
  const [active, setActive] = useState('dashboard')

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
          aria-hidden
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-sidebar-border bg-sidebar transition-[width,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          collapsed ? 'w-[76px]' : 'w-[248px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 px-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_8px_24px_-8px] shadow-primary/60">
            <Zap className="size-[18px]" fill="currentColor" />
          </div>
          {!collapsed && (
            <div className="min-w-0 animate-fade">
              <p className="truncate text-sm font-semibold tracking-tight text-sidebar-foreground">
                Atlas Platform
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                Powered by 3D Touch
              </p>
            </div>
          )}
        </div>

        {/* Search */}
        <div className="px-3 pb-2">
          <button
            className={cn(
              'group flex w-full items-center gap-2.5 rounded-xl border border-sidebar-border bg-surface/60 px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/25 hover:text-foreground',
              collapsed && 'justify-center px-0',
            )}
          >
            <Search className="size-4 shrink-0" />
            {!collapsed && (
              <>
                <span>Search…</span>
                <kbd className="ml-auto rounded-md border border-sidebar-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  ⌘K
                </kbd>
              </>
            )}
          </button>
        </div>

        {/* Nav */}
        <nav className="no-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {nav.map((item) => {
            const Icon = item.icon
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActive(item.id)
                  onCloseMobile()
                }}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  collapsed && 'justify-center px-0',
                  isActive
                    ? 'bg-surface text-foreground active-glow'
                    : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
                )}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
                )}
                <Icon
                  className={cn(
                    'size-[18px] shrink-0 transition-colors',
                    isActive && 'text-primary',
                  )}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="space-y-1 border-t border-sidebar-border p-3">
          <button
            className={cn(
              'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground',
              collapsed && 'justify-center px-0',
            )}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut className="size-[18px] shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
          <button
            onClick={onToggle}
            className={cn(
              'hidden w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground lg:flex',
              collapsed && 'justify-center px-0',
            )}
            title={collapsed ? 'Expand' : undefined}
          >
            <ChevronsLeft
              className={cn(
                'size-[18px] shrink-0 transition-transform duration-300',
                collapsed && 'rotate-180',
              )}
            />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
