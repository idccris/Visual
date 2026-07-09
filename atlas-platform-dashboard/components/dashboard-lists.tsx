'use client'

import {
  Calendar,
  DollarSign,
  MoreHorizontal,
  UserPlus,
  Wrench,
} from 'lucide-react'
import {
  activities,
  customers,
  schedule,
  type Activity,
  type Customer,
  type ScheduleItem,
} from '@/lib/atlas-data'
import { cn } from '@/lib/utils'

function Panel({
  title,
  children,
  cta,
}: {
  title: string
  children: React.ReactNode
  cta?: string
}) {
  return (
    <div className="flex flex-col rounded-2xl border border-border bg-card p-5 elevate">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
        <button className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary">
          {cta ?? 'View all'}
        </button>
      </div>
      {children}
    </div>
  )
}

const activityIcon: Record<Activity['type'], typeof Wrench> = {
  order: Wrench,
  customer: UserPlus,
  equipment: Wrench,
  finance: DollarSign,
}

const activityTone: Record<Activity['type'], string> = {
  order: 'text-accent bg-accent/12',
  customer: 'text-secondary bg-secondary/12',
  equipment: 'text-warning bg-warning/12',
  finance: 'text-primary bg-primary/12',
}

function RecentActivity() {
  return (
    <Panel title="Recent Activity">
      <ul className="space-y-1">
        {activities.map((a) => {
          const Icon = activityIcon[a.type]
          return (
            <li
              key={a.id}
              className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted"
            >
              <span
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-full',
                  activityTone[a.type],
                )}
              >
                <Icon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm">
                  <span className="font-medium">{a.user}</span>{' '}
                  <span className="text-muted-foreground">{a.action}</span>{' '}
                  <span className="font-medium">{a.target}</span>
                </p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{a.time}</span>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}

const planTone: Record<Customer['plan'], string> = {
  Enterprise: 'bg-primary/12 text-primary',
  Business: 'bg-accent/12 text-accent',
  Starter: 'bg-muted text-muted-foreground',
}

const statusTone: Record<Customer['status'], string> = {
  active: 'bg-secondary',
  pending: 'bg-warning',
  churned: 'bg-muted-foreground',
}

function LatestCustomers() {
  return (
    <Panel title="Latest Customers">
      <div className="space-y-1">
        {customers.map((c) => (
          <div
            key={c.id}
            className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent/80 to-secondary/80 text-xs font-semibold text-white">
              {c.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 truncate text-sm font-medium">
                {c.name}
                <span
                  className={cn('size-1.5 rounded-full', statusTone[c.status])}
                  title={c.status}
                />
              </p>
              <p className="truncate text-xs text-muted-foreground">{c.company}</p>
            </div>
            <span
              className={cn(
                'hidden shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium sm:inline-block',
                planTone[c.plan],
              )}
            >
              {c.plan}
            </span>
            <span className="w-16 shrink-0 text-right text-sm font-medium tabular-nums">
              {c.value}
            </span>
            <button className="shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
              <MoreHorizontal className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </Panel>
  )
}

const scheduleTone: Record<ScheduleItem['tone'], string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  accent: 'bg-accent',
  warning: 'bg-warning',
}

function UpcomingSchedule() {
  return (
    <Panel title="Upcoming Schedule" cta="Open calendar">
      <div className="relative space-y-1 pl-1">
        {schedule.map((s) => (
          <div
            key={s.id}
            className="flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted"
          >
            <div className="flex w-11 shrink-0 flex-col items-center">
              <span className="text-xs font-medium tabular-nums">{s.time}</span>
            </div>
            <span
              className={cn(
                'mt-1 h-full w-[3px] shrink-0 self-stretch rounded-full',
                scheduleTone[s.tone],
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{s.title}</p>
              <p className="truncate text-xs text-muted-foreground">{s.meta}</p>
            </div>
            <Calendar className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          </div>
        ))}
      </div>
    </Panel>
  )
}

export function DashboardLists() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
      <RecentActivity />
      <LatestCustomers />
      <UpcomingSchedule />
    </div>
  )
}
