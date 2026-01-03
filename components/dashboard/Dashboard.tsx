'use client'

import { useState } from 'react'
import Sidebar from './Sidebar'
import LiveMap from './LiveMap'
import AlertCenter from './AlertCenter'
import FieldTeamStatus from './FieldTeamStatus'
import PublicReports from './PublicReports'

type DashboardView = 'map' | 'alerts' | 'field' | 'reports'

export default function Dashboard() {
  const [activeView, setActiveView] = useState<DashboardView>('map')

  return (
    <div className="min-h-screen bg-dark-graphite flex">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <div className="flex-1 flex flex-col">
        <main className="flex-1 p-6 overflow-auto">
          {activeView === 'map' && <LiveMap />}
          {activeView === 'alerts' && <AlertCenter />}
          {activeView === 'field' && <FieldTeamStatus />}
          {activeView === 'reports' && <PublicReports />}
        </main>
      </div>
    </div>
  )
}

