'use client'

import { Bell, ChevronDown, Menu, Plus, Search } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export function TopHeader({ onOpenMobile }: { onOpenMobile: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border glass">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          onClick={onOpenMobile}
          className="flex size-9 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-[18px]" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold tracking-tight sm:text-xl">
            Dashboard
          </h1>
          <p className="hidden truncate text-xs text-muted-foreground sm:block">
            Operations overview · Updated just now
          </p>
        </div>

        {/* Global search */}
        <div className="ml-auto hidden max-w-sm flex-1 items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-sm text-muted-foreground transition-colors focus-within:border-primary/30 md:flex">
          <Search className="size-4 shrink-0" />
          <input
            type="text"
            placeholder="Search customers, orders, equipment…"
            className="w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <button className="hidden items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground shadow-[0_8px_24px_-10px] shadow-primary/70 transition-all hover:brightness-105 active:scale-[0.98] sm:flex">
            <Plus className="size-4" />
            New Order
          </button>

          <button
            className="relative flex size-9 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="size-[18px]" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-primary ring-2 ring-surface" />
          </button>

          <ThemeToggle />

          <button className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-2 transition-colors hover:border-primary/25">
            <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-secondary text-xs font-semibold text-white">
              AM
            </span>
            <span className="hidden text-sm font-medium sm:block">Alex Mercer</span>
            <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
          </button>
        </div>
      </div>
    </header>
  )
}
