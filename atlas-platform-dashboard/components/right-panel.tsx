'use client'

import {
  ArrowUpRight,
  FilePlus2,
  UserPlus,
  Wrench,
  Zap,
} from 'lucide-react'
import { notifications, schedule } from '@/lib/atlas-data'
import { cn } from '@/lib/utils'

const shortcuts = [
  { label: 'New Order', icon: Wrench, tone: 'primary' },
  { label: 'Add Customer', icon: UserPlus, tone: 'secondary' },
  { label: 'New Invoice', icon: FilePlus2, tone: 'accent' },
  { label: 'Automations', icon: Zap, tone: 'warning' },
] as const

const toneBg: Record<string, string> = {
  primary: 'bg-primary/12 text-primary',
  secondary: 'bg-secondary/12 text-secondary',
  accent: 'bg-accent/12 text-accent',
  warning: 'bg-warning/12 text-warning',
}

export function RightPanel() {
  return (
    <aside className="hidden w-[320px] shrink-0 flex-col gap-4 border-l border-border bg-surface/40 p-5 2xl:flex">
      {/* Agenda */}
      <div className="rounded-2xl border border-border bg-card p-5 elevate">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold tracking-tight">Today&apos;s Agenda</h3>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
            {schedule.length} events
          </span>
        </div>
        <div className="space-y-3">
          {schedule.slice(0, 3).map((s) => (
            <div key={s.id} className="flex items-center gap-3">
              <span className="w-11 shrink-0 text-xs font-medium tabular-nums text-muted-foreground">
                {s.time}
              </span>
              <div className="min-w-0 flex-1 rounded-xl bg-muted/60 px-3 py-2">
                <p className="truncate text-sm font-medium">{s.title}</p>
                <p className="truncate text-[11px] text-muted-foreground">{s.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shortcuts */}
      <div className="rounded-2xl border border-border bg-card p-5 elevate">
        <h3 className="mb-4 text-sm font-semibold tracking-tight">Quick Shortcuts</h3>
        <div className="grid grid-cols-2 gap-2.5">
          {shortcuts.map((s) => {
            const Icon = s.icon
            return (
              <button
                key={s.label}
                className="group flex flex-col items-start gap-2.5 rounded-xl border border-border bg-surface/60 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary/25"
              >
                <span
                  className={cn(
                    'flex size-8 items-center justify-center rounded-lg',
                    toneBg[s.tone],
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="text-xs font-medium">{s.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Notifications */}
      <div className="flex-1 rounded-2xl border border-border bg-card p-5 elevate">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold tracking-tight">Notifications</h3>
          <button className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary">
            Mark all read
          </button>
        </div>
        <div className="space-y-1">
          {notifications.map((n) => (
            <button
              key={n.id}
              className="flex w-full items-start gap-3 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-muted"
            >
              <span
                className={cn(
                  'mt-1.5 size-2 shrink-0 rounded-full',
                  n.unread ? 'bg-primary' : 'bg-transparent border border-border',
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{n.title}</p>
                <p className="truncate text-xs text-muted-foreground">{n.detail}</p>
              </div>
              <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
            </button>
          ))}
        </div>
        <button className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/25 hover:text-foreground">
          View all activity
          <ArrowUpRight className="size-3.5" />
        </button>
      </div>
    </aside>
  )
}
