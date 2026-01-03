'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Layers, Maximize2 } from 'lucide-react'

const waterPoints = [
  { id: 1, name: 'River Ganga - Varanasi', lat: 25.3176, lng: 82.9739, pollution: 0.65, status: 'warning' },
  { id: 2, name: 'Yamuna River - Delhi', lat: 28.7041, lng: 77.1025, pollution: 0.85, status: 'hazard' },
  { id: 3, name: 'Pond Alpha - Mumbai', lat: 19.0760, lng: 72.8777, pollution: 0.45, status: 'warning' },
  { id: 4, name: 'Lake Beta - Bangalore', lat: 12.9716, lng: 77.5946, pollution: 0.25, status: 'clean' },
  { id: 5, name: 'River Cauvery - Mysore', lat: 12.2958, lng: 76.6394, pollution: 0.35, status: 'clean' },
]

export default function LiveMap() {
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'clean': return 'bg-emerald-green'
      case 'warning': return 'bg-yellow-500'
      case 'hazard': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getPollutionLabel = (level: number) => {
    if (level < 0.33) return 'Clean'
    if (level < 0.66) return 'Warning'
    return 'Hazardous'
  }

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gradient-cyan mb-2">Live Water Map</h2>
          <p className="text-soft-white/70">Real-time monitoring across India</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setViewMode(viewMode === '2d' ? '3d' : '2d')}
            className="glass px-4 py-2 rounded-lg text-soft-white hover:glow-cyan transition-all flex items-center gap-2"
          >
            <Layers className="w-5 h-5" />
            {viewMode === '2d' ? '3D View' : '2D View'}
          </button>
          <button className="glass px-4 py-2 rounded-lg text-soft-white hover:glow-cyan transition-all flex items-center gap-2">
            <Maximize2 className="w-5 h-5" />
            Fullscreen
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Area */}
        <div className="lg:col-span-2 glass-strong rounded-2xl overflow-hidden relative">
          <div className="w-full h-full bg-gradient-to-br from-ocean-deep to-dark-graphite flex items-center justify-center">
            {/* Placeholder for actual map integration (Mapbox/Cesium) */}
            <div className="text-center">
              <MapPin className="w-16 h-16 text-aqua-cyan mx-auto mb-4" />
              <p className="text-soft-white/70">Interactive Map View</p>
              <p className="text-sm text-soft-white/50 mt-2">Click markers to view details</p>
            </div>

            {/* Map Markers */}
            {waterPoints.map((point) => (
              <motion.div
                key={point.id}
                className="absolute"
                style={{
                  left: `${30 + Math.random() * 40}%`,
                  top: `${30 + Math.random() * 40}%`,
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: point.id * 0.1 }}
                whileHover={{ scale: 1.2 }}
                onClick={() => setSelectedPoint(point.id)}
              >
                <div className={`w-4 h-4 rounded-full ${getStatusColor(point.status)} glow-cyan cursor-pointer`} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Stats Overview */}
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-soft-white mb-4">Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Total Monitored</span>
                <span className="text-2xl font-bold text-aqua-cyan">1,247</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Active Alerts</span>
                <span className="text-2xl font-bold text-red-400">23</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-soft-white/70">Clean Status</span>
                <span className="text-2xl font-bold text-emerald-green">892</span>
              </div>
            </div>
          </div>

          {/* Water Points List */}
          <div className="glass p-6 rounded-2xl max-h-[500px] overflow-y-auto">
            <h3 className="text-xl font-bold text-soft-white mb-4">Water Bodies</h3>
            <div className="space-y-3">
              {waterPoints.map((point) => (
                <motion.div
                  key={point.id}
                  className={`p-4 rounded-lg cursor-pointer transition-all ${
                    selectedPoint === point.id
                      ? 'bg-aqua-cyan/20 border border-aqua-cyan'
                      : 'bg-ocean-deep/50 hover:bg-ocean-deep/70'
                  }`}
                  onClick={() => setSelectedPoint(point.id)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-soft-white">{point.name}</h4>
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(point.status)}`} />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-soft-white/70">Pollution: {Math.round(point.pollution * 100)}%</span>
                    <span className={`font-medium ${
                      point.status === 'clean' ? 'text-emerald-green' :
                      point.status === 'warning' ? 'text-yellow-500' : 'text-red-500'
                    }`}>
                      {getPollutionLabel(point.pollution)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

