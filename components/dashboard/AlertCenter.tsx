'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, TrendingUp, MapPin, Clock, ArrowRight } from 'lucide-react'

const alerts = [
  {
    id: 1,
    type: 'critical',
    title: 'Pollution Spike Detected',
    location: 'Yamuna River - Delhi',
    time: '2 minutes ago',
    severity: 0.92,
    description: 'AI detected sudden increase in chemical contaminants. Immediate investigation required.',
    source: 'Suspected industrial discharge',
  },
  {
    id: 2,
    type: 'warning',
    title: 'Anomaly in Water Quality',
    location: 'River Ganga - Varanasi',
    time: '15 minutes ago',
    severity: 0.68,
    description: 'Unusual pH levels detected. Continuous monitoring recommended.',
    source: 'Sensor network',
  },
  {
    id: 3,
    type: 'warning',
    title: 'Flow Rate Anomaly',
    location: 'Pond Alpha - Mumbai',
    time: '1 hour ago',
    severity: 0.55,
    description: 'Water flow rate decreased significantly. Possible blockage or contamination.',
    source: 'Flow sensors',
  },
  {
    id: 4,
    type: 'info',
    title: 'Routine Maintenance Alert',
    location: 'Lake Beta - Bangalore',
    time: '3 hours ago',
    severity: 0.25,
    description: 'Scheduled sensor calibration completed successfully.',
    source: 'System',
  },
]

export default function AlertCenter() {
  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical': return 'border-red-500 bg-red-500/10'
      case 'warning': return 'border-yellow-500 bg-yellow-500/10'
      case 'info': return 'border-aqua-cyan bg-aqua-cyan/10'
      default: return 'border-gray-500 bg-gray-500/10'
    }
  }

  const getSeverityColor = (severity: number) => {
    if (severity > 0.75) return 'text-red-400'
    if (severity > 0.5) return 'text-yellow-400'
    return 'text-aqua-cyan'
  }

  return (
    <div className="h-full flex flex-col gap-6">
      <div>
        <h2 className="text-3xl font-bold text-gradient-cyan mb-2">AI Alert Center</h2>
        <p className="text-soft-white/70">Real-time pollution detection and anomaly alerts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts List */}
        <div className="lg:col-span-2 space-y-4">
          {alerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              className={`glass p-6 rounded-2xl border-l-4 ${getAlertColor(alert.type)} hover:glow-cyan transition-all cursor-pointer`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className={`w-6 h-6 ${
                    alert.type === 'critical' ? 'text-red-400' :
                    alert.type === 'warning' ? 'text-yellow-400' : 'text-aqua-cyan'
                  }`} />
                  <div>
                    <h3 className="text-xl font-bold text-soft-white mb-1">{alert.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-soft-white/70">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {alert.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {alert.time}
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`text-2xl font-bold ${getSeverityColor(alert.severity)}`}>
                  {Math.round(alert.severity * 100)}%
                </div>
              </div>

              <p className="text-soft-white/80 mb-4">{alert.description}</p>

              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <span className="text-soft-white/60">Source: </span>
                  <span className="text-aqua-cyan">{alert.source}</span>
                </div>
                <button className="flex items-center gap-2 text-aqua-cyan hover:text-emerald-green transition-colors">
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Severity Bar */}
              <div className="mt-4 h-2 bg-dark-graphite rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${
                    alert.severity > 0.75 ? 'bg-red-500' :
                    alert.severity > 0.5 ? 'bg-yellow-500' : 'bg-aqua-cyan'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${alert.severity * 100}%` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Panel */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-soft-white mb-4">Alert Statistics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-soft-white/70">Critical</span>
                  <span className="text-2xl font-bold text-red-400">1</span>
                </div>
                <div className="h-2 bg-dark-graphite rounded-full">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: '25%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-soft-white/70">Warnings</span>
                  <span className="text-2xl font-bold text-yellow-400">2</span>
                </div>
                <div className="h-2 bg-dark-graphite rounded-full">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: '50%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-soft-white/70">Info</span>
                  <span className="text-2xl font-bold text-aqua-cyan">1</span>
                </div>
                <div className="h-2 bg-dark-graphite rounded-full">
                  <div className="h-full bg-aqua-cyan rounded-full" style={{ width: '25%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-soft-white mb-4">Trend Analysis</h3>
            <div className="flex items-center gap-2 text-emerald-green">
              <TrendingUp className="w-6 h-6" />
              <span className="text-2xl font-bold">-12%</span>
            </div>
            <p className="text-sm text-soft-white/70 mt-2">Alerts decreased this week</p>
          </div>
        </div>
      </div>
    </div>
  )
}

