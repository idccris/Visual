'use client'

import { useState } from 'react'
import { DashboardCharts } from '@/components/dashboard-charts'
import { DashboardLists } from '@/components/dashboard-lists'
import { KpiCards } from '@/components/kpi-cards'
import { RightPanel } from '@/components/right-panel'
import { Sidebar } from '@/components/sidebar'
import { TopHeader } from '@/components/top-header'
import { cn } from '@/lib/utils'

export function DashboardShell() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={cn(
          'flex min-h-screen flex-col transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          collapsed ? 'lg:pl-[76px]' : 'lg:pl-[248px]',
        )}
      >
        <TopHeader onOpenMobile={() => setMobileOpen(true)} />

        <div className="flex flex-1">
          <main className="min-w-0 flex-1 space-y-4 p-4 sm:space-y-5 sm:p-6">
            <KpiCards />
            <DashboardCharts />
            <DashboardLists />
          </main>
          <RightPanel />
        </div>
      </div>
    </div>
  )
}
