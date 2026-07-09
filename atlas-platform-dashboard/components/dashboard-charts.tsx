'use client'

import { useState } from 'react'
import {
  equipmentStatus,
  revenueSeries,
  serviceOrdersSeries,
} from '@/lib/atlas-data'
import { cn } from '@/lib/utils'

function Panel({
  title,
  subtitle,
  children,
  className,
  action,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
  className?: string
  action?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-2xl border border-border bg-card p-5 elevate',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
      <div className="mt-5 flex-1">{children}</div>
    </div>
  )
}

/* ---------- Service Orders grouped bar chart ---------- */
function ServiceOrdersChart() {
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(...serviceOrdersSeries.flatMap((d) => [d.opened, d.closed]))

  return (
    <Panel
      title="Service Orders"
      subtitle="Opened vs. closed this week"
      className="xl:col-span-2"
      action={
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-accent" /> Opened
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-secondary" /> Closed
          </span>
        </div>
      }
    >
      <div className="flex items-end gap-2 sm:gap-4">
        {serviceOrdersSeries.map((d, i) => (
          <div
            key={d.label}
            className="group flex flex-1 flex-col items-center gap-2"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <div className="relative flex h-40 w-full items-end justify-center gap-1">
              {hover === i && (
                <div className="absolute -top-1 left-1/2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1.5 text-[11px] shadow-lg">
                  <span className="text-accent">{d.opened} opened</span>
                  <span className="mx-1 text-muted-foreground">·</span>
                  <span className="text-secondary">{d.closed} closed</span>
                </div>
              )}
              <div
                className="w-1/2 max-w-[16px] origin-bottom rounded-t-md bg-accent transition-all duration-500"
                style={{
                  height: `${Math.max((d.opened / max) * 160, 4)}px`,
                  opacity: hover === null || hover === i ? 1 : 0.4,
                }}
              />
              <div
                className="w-1/2 max-w-[16px] origin-bottom rounded-t-md bg-secondary transition-all duration-500"
                style={{
                  height: `${Math.max((d.closed / max) * 160, 4)}px`,
                  opacity: hover === null || hover === i ? 1 : 0.4,
                }}
              />
            </div>
            <span className="text-[11px] text-muted-foreground">{d.label}</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ---------- Revenue line/area chart ---------- */
function RevenueChart() {
  const w = 320
  const h = 150
  const data = revenueSeries
  const max = Math.max(...data.map((d) => d.value))
  const min = Math.min(...data.map((d) => d.value))
  const range = max - min || 1
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((d.value - min) / range) * (h - 20) - 10
    return [x, y] as const
  })
  const line = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`)
    .join(' ')
  const area = `${line} L${w},${h} L0,${h} Z`

  return (
    <Panel
      title="Revenue"
      subtitle="Last 8 months (in thousands)"
      action={
        <span className="rounded-full bg-secondary/12 px-2 py-1 text-xs font-medium text-secondary">
          +18.2%
        </span>
      }
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-40 w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="rev-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line
            key={g}
            x1="0"
            x2={w}
            y1={h * g}
            y2={h * g}
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        ))}
        <path d={area} fill="url(#rev-fill)" />
        <path
          d={line}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {pts.map((p, i) => (
          <circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r="3"
            fill="var(--card)"
            stroke="var(--primary)"
            strokeWidth="2"
          />
        ))}
      </svg>
      <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </Panel>
  )
}

/* ---------- Equipment status donut ---------- */
function EquipmentStatus() {
  const total = equipmentStatus.reduce((s, d) => s + d.value, 0)
  const r = 52
  const c = 2 * Math.PI * r
  let offset = 0

  return (
    <Panel title="Equipment Status" subtitle="Fleet health distribution">
      <div className="flex items-center gap-5">
        <div className="relative shrink-0">
          <svg width="132" height="132" viewBox="0 0 132 132" className="-rotate-90">
            <circle
              cx="66"
              cy="66"
              r={r}
              fill="none"
              stroke="var(--muted)"
              strokeWidth="13"
            />
            {equipmentStatus.map((d) => {
              const gap = 4
              const len = (d.value / total) * c
              const seg = (
                <circle
                  key={d.label}
                  cx="66"
                  cy="66"
                  r={r}
                  fill="none"
                  stroke={d.color}
                  strokeWidth="13"
                  strokeDasharray={`${Math.max(len - gap, 0)} ${c - Math.max(len - gap, 0)}`}
                  strokeDashoffset={-offset}
                  className="transition-all duration-700"
                />
              )
              offset += len
              return seg
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-semibold">{total}%</span>
            <span className="text-[10px] text-muted-foreground">tracked</span>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {equipmentStatus.map((d) => (
            <div key={d.label} className="flex items-center gap-2.5 text-sm">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: d.color }}
              />
              <span className="text-muted-foreground">{d.label}</span>
              <span className="ml-auto font-medium tabular-nums">{d.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

export function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
      <ServiceOrdersChart />
      <RevenueChart />
      <div className="xl:col-span-1">
        <EquipmentStatus />
      </div>
    </div>
  )
}
