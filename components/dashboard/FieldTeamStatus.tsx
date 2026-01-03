'use client'

import { motion } from 'framer-motion'
import { Users, MapPin, Camera, CheckCircle, Clock, AlertCircle } from 'lucide-react'

const teams = [
  {
    id: 1,
    inspector: 'Rajesh Kumar',
    location: 'Yamuna River - Delhi',
    status: 'active',
    investigation: 'Pollution source tracing',
    evidence: 3,
    lastUpdate: '5 minutes ago',
  },
  {
    id: 2,
    inspector: 'Priya Sharma',
    location: 'River Ganga - Varanasi',
    status: 'active',
    investigation: 'Water quality sampling',
    evidence: 5,
    lastUpdate: '12 minutes ago',
  },
  {
    id: 3,
    inspector: 'Amit Patel',
    location: 'Pond Alpha - Mumbai',
    status: 'completed',
    investigation: 'Contamination assessment',
    evidence: 8,
    lastUpdate: '2 hours ago',
  },
  {
    id: 4,
    inspector: 'Sneha Reddy',
    location: 'Lake Beta - Bangalore',
    status: 'pending',
    investigation: 'Routine inspection',
    evidence: 0,
    lastUpdate: '1 day ago',
  },
]

export default function FieldTeamStatus() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-aqua-cyan bg-aqua-cyan/20'
      case 'completed': return 'text-emerald-green bg-emerald-green/20'
      case 'pending': return 'text-yellow-400 bg-yellow-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return Clock
      case 'completed': return CheckCircle
      case 'pending': return AlertCircle
      default: return Clock
    }
  }

  return (
    <div className="h-full flex flex-col gap-6">
      <div>
        <h2 className="text-3xl font-bold text-gradient-cyan mb-2">Field Team Status</h2>
        <p className="text-soft-white/70">Real-time inspector locations and investigation progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Teams List */}
        <div className="lg:col-span-2 space-y-4">
          {teams.map((team, index) => {
            const StatusIcon = getStatusIcon(team.status)
            
            return (
              <motion.div
                key={team.id}
                className="glass p-6 rounded-2xl hover:glow-cyan transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${getStatusColor(team.status)}`}>
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-soft-white mb-1">{team.inspector}</h3>
                      <div className="flex items-center gap-2 text-sm text-soft-white/70">
                        <MapPin className="w-4 h-4" />
                        {team.location}
                      </div>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full flex items-center gap-2 text-sm font-medium ${getStatusColor(team.status)}`}>
                    <StatusIcon className="w-4 h-4" />
                    {team.status.charAt(0).toUpperCase() + team.status.slice(1)}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-soft-white/80 mb-2">{team.investigation}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2 text-aqua-cyan">
                      <Camera className="w-4 h-4" />
                      {team.evidence} evidence files
                    </div>
                    <div className="text-soft-white/60">
                      Updated {team.lastUpdate}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-dark-graphite rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${
                      team.status === 'completed' ? 'bg-emerald-green' :
                      team.status === 'active' ? 'bg-aqua-cyan' : 'bg-yellow-400'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: team.status === 'completed' ? '100%' : team.status === 'active' ? '65%' : '20%' }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Panel */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-soft-white mb-4">Team Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Active Teams</span>
                <span className="text-2xl font-bold text-aqua-cyan">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Completed</span>
                <span className="text-2xl font-bold text-emerald-green">1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Pending</span>
                <span className="text-2xl font-bold text-yellow-400">1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Total Evidence</span>
                <span className="text-2xl font-bold text-soft-white">16</span>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-soft-white mb-4">Recent Activity</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-aqua-cyan mt-2" />
                <div>
                  <p className="text-soft-white">Rajesh uploaded evidence</p>
                  <p className="text-soft-white/60 text-xs">5 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-green mt-2" />
                <div>
                  <p className="text-soft-white">Amit completed investigation</p>
                  <p className="text-soft-white/60 text-xs">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2" />
                <div>
                  <p className="text-soft-white">New assignment created</p>
                  <p className="text-soft-white/60 text-xs">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

