'use client'

import { motion } from 'framer-motion'
import { User, MapPin, Clock, CheckCircle, XCircle, AlertCircle, Image as ImageIcon } from 'lucide-react'

const reports = [
  {
    id: 1,
    reporter: 'Citizen User #4521',
    location: 'Yamuna River - Delhi',
    time: '1 hour ago',
    status: 'verified',
    description: 'Noticed unusual color and odor in the water. Industrial area nearby.',
    evidence: true,
    trustScore: 0.92,
  },
  {
    id: 2,
    reporter: 'Citizen User #3892',
    location: 'River Ganga - Varanasi',
    time: '3 hours ago',
    status: 'pending',
    description: 'Dead fish floating near the ghat. Water looks contaminated.',
    evidence: true,
    trustScore: 0.78,
  },
  {
    id: 3,
    reporter: 'Citizen User #2156',
    location: 'Pond Alpha - Mumbai',
    time: '5 hours ago',
    status: 'verified',
    description: 'Foam and bubbles on water surface. Strong chemical smell.',
    evidence: true,
    trustScore: 0.85,
  },
  {
    id: 4,
    reporter: 'Citizen User #1023',
    location: 'Lake Beta - Bangalore',
    time: '1 day ago',
    status: 'rejected',
    description: 'Water quality concern reported.',
    evidence: false,
    trustScore: 0.45,
  },
]

export default function PublicReports() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-emerald-green bg-emerald-green/20'
      case 'pending': return 'text-yellow-400 bg-yellow-400/20'
      case 'rejected': return 'text-red-400 bg-red-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return CheckCircle
      case 'pending': return AlertCircle
      case 'rejected': return XCircle
      default: return AlertCircle
    }
  }

  const getTrustColor = (score: number) => {
    if (score > 0.8) return 'text-emerald-green'
    if (score > 0.6) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="h-full flex flex-col gap-6">
      <div>
        <h2 className="text-3xl font-bold text-gradient-cyan mb-2">Public Report Feed</h2>
        <p className="text-soft-white/70">Verified citizen reports and community engagement</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reports List */}
        <div className="lg:col-span-2 space-y-4">
          {reports.map((report, index) => {
            const StatusIcon = getStatusIcon(report.status)
            
            return (
              <motion.div
                key={report.id}
                className="glass p-6 rounded-2xl hover:glow-cyan transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-aqua-cyan/20">
                      <User className="w-6 h-6 text-aqua-cyan" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-soft-white mb-1">{report.reporter}</h3>
                      <div className="flex items-center gap-3 text-sm text-soft-white/70">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {report.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {report.time}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full flex items-center gap-2 text-sm font-medium ${getStatusColor(report.status)}`}>
                    <StatusIcon className="w-4 h-4" />
                    {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                  </div>
                </div>

                <p className="text-soft-white/80 mb-4">{report.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {report.evidence && (
                      <div className="flex items-center gap-2 text-aqua-cyan text-sm">
                        <ImageIcon className="w-4 h-4" />
                        Evidence attached
                      </div>
                    )}
                    <div className="text-sm">
                      <span className="text-soft-white/60">Trust Score: </span>
                      <span className={`font-bold ${getTrustColor(report.trustScore)}`}>
                        {Math.round(report.trustScore * 100)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Trust Score Bar */}
                <div className="mt-4 h-2 bg-dark-graphite rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${getTrustColor(report.trustScore).replace('text-', 'bg-')}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${report.trustScore * 100}%` }}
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
            <h3 className="text-xl font-bold text-soft-white mb-4">Report Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Verified</span>
                <span className="text-2xl font-bold text-emerald-green">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Pending</span>
                <span className="text-2xl font-bold text-yellow-400">1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Rejected</span>
                <span className="text-2xl font-bold text-red-400">1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Total Reports</span>
                <span className="text-2xl font-bold text-soft-white">4</span>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-soft-white mb-4">Average Trust Score</h3>
            <div className="text-4xl font-bold text-aqua-cyan mb-2">75%</div>
            <p className="text-sm text-soft-white/70">Based on verification history</p>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-soft-white mb-4">Community Impact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Reports This Week</span>
                <span className="font-bold text-aqua-cyan">24</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Action Taken</span>
                <span className="font-bold text-emerald-green">18</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Response Rate</span>
                <span className="font-bold text-aqua-cyan">75%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

