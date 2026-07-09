'use client'

import { TrendingDown, TrendingUp } from 'lucide-react'
import { AnimatedNumber } from '@/components/ui/animated-number'
import { kpis, type Kpi } from '@/lib/atlas-data'
import { cn } from '@/lib/utils'

const accentVar: Record<Kpi['accent'], string> = {
  primary: 'var(--primary)',
  secondary: 'var(--secondary)',
  accent: 'var(--accent)',
  warning: 'var(--warning)',
}

function Spark({ data, color }: { data: number[]; color: string }) {
  const w = 96
  const h = 34
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((d - min) / range) * (h - 4) - 2
    return [x, y] as const
  })
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ')
  const area = `${line} L${w},${h} L0,${h} Z`
  const id = `sg-${color.replace(/[^a-z]/gi, '')}`

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi, i) => {
        const color = accentVar[kpi.accent]
        const up = kpi.trend === 'up'
        return (
          <div
            key={kpi.id}
            className="group animate-fade-up rounded-2xl border border-border bg-card p-5 elevate transition-transform duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{kpi.label}</p>
                <p className="text-2xl font-semibold tracking-tight">
                  <AnimatedNumber
                    value={kpi.value}
                    prefix={kpi.prefix}
                    suffix={kpi.suffix}
                  />
                </p>
              </div>
              <span
                className="flex size-9 items-center justify-center rounded-full"
                style={{ backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)` }}
              >
                <span className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
              </span>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium',
                  up
                    ? 'bg-secondary/12 text-secondary'
                    : 'bg-primary/12 text-primary',
                )}
              >
                {up ? (
                  <TrendingUp className="size-3.5" />
                ) : (
                  <TrendingDown className="size-3.5" />
                )}
                {kpi.delta}%
              </span>
              <Spark data={kpi.spark} color={color} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
