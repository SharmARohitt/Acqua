'use client'

import { Map, AlertTriangle, Users, FileText, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'

type DashboardView = 'map' | 'alerts' | 'field' | 'reports'

interface SidebarProps {
  activeView: DashboardView
  setActiveView: (view: DashboardView) => void
}

const menuItems = [
  { id: 'map' as DashboardView, icon: Map, label: 'Live Water Map' },
  { id: 'alerts' as DashboardView, icon: AlertTriangle, label: 'AI Alert Center' },
  { id: 'field' as DashboardView, icon: Users, label: 'Field Team Status' },
  { id: 'reports' as DashboardView, icon: FileText, label: 'Public Reports' },
]

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
  return (
    <aside className="w-64 glass-strong min-h-screen p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gradient-cyan mb-2">ACQUA</h1>
        <p className="text-sm text-soft-white/60">Admin Console</p>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          
          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-aqua-cyan/20 text-aqua-cyan glow-cyan'
                  : 'text-soft-white/70 hover:text-soft-white hover:bg-ocean-deep/50'
              }`}
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </motion.button>
          )
        })}
      </nav>

      <div className="pt-6 border-t border-aqua-cyan/20">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-soft-white/70 hover:text-soft-white hover:bg-ocean-deep/50 transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  )
}

