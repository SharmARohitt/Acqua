'use client'

import { useEffect, useState, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import { 
  Activity, 
  Droplets, 
  AlertTriangle, 
  Brain, 
  Play, 
  Pause, 
  Wind, 
  Info,
  Maximize2,
  Minimize2,
  ChevronRight
} from 'lucide-react'

import WatershedTerrain from '../3d/WatershedTerrain'
import WaterSystem from '../3d/WaterSystem'
import HumanImpactLayer from '../3d/HumanImpactLayer'
import Atmosphere from '../3d/Atmosphere'

export default function Watershed3D() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const modelRef = useRef<HTMLDivElement>(null)
  const terrainRef = useRef<THREE.Mesh>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  
  // State for scientific simulation
  const [hierarchyLevel, setHierarchyLevel] = useState(6) // Default to Micro-Watershed for high detail
  const [rainIntensity, setRainIntensity] = useState(0.2)
  const [pollutionLevel, setPollutionLevel] = useState(0.4)
  const [isPredictionMode, setIsPredictionMode] = useState(false)
  const [selectedEntity, setSelectedEntity] = useState<any>(null)
  const [simulationTime, setSimulationTime] = useState(new Date().getHours())

  const hierarchyLevels = [
    { id: 1, name: 'National', sub: 'India', focus: 'Industrial Discharge' },
    { id: 2, name: 'State', sub: 'Maharashtra', focus: 'Urban & Mining' },
    { id: 3, name: 'Basin', sub: 'Godavari Basin', focus: 'Chemical Loads' },
    { id: 4, name: 'District', sub: 'Nashik District', focus: 'Untreated Sewage' },
    { id: 5, name: 'City', sub: 'Nashik City', focus: 'Stormwater Drains' },
    { id: 6, name: 'Micro-Watershed', sub: 'Local Creek', focus: 'Localized Impact' },
  ]

  // Expand / Fullscreen state
  const [overlayExpanded, setOverlayExpanded] = useState(false)
  const [browserFullscreen, setBrowserFullscreen] = useState(false)
  const isExpanded = overlayExpanded || browserFullscreen

  useEffect(() => {
    const onFsChange = () => setBrowserFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => {
    if (!isExpanded) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isExpanded])

  const toggleExpand = async () => {
    // Priority: exit browser fullscreen -> close overlay -> enter browser fullscreen -> fallback overlay
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen()
      } catch {}
      return
    }

    if (overlayExpanded) {
      setOverlayExpanded(false)
      return
    }

    const el = modelRef.current
    if (!el) return

    try {
      await el.requestFullscreen()
    } catch {
      setOverlayExpanded(true)
    }
  }

  return (
    <section
      id="watershed"
      ref={sectionRef}
      className="relative min-h-screen py-24 px-4 bg-dark-graphite overflow-hidden"
    >
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header - Authority Tone */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="px-3 py-1 bg-aqua-cyan/20 rounded text-aqua-cyan text-xs font-bold tracking-[0.2em] uppercase">
              Digital Twin Phase-01
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-green animate-pulse" />
            <span className="text-[10px] text-soft-white/40 uppercase tracking-widest font-bold">Live Stream Connected</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gradient-aqua">Watershed Intelligence</h2>
          <p className="text-soft-white/60 mt-2 max-w-2xl font-medium">
            A scientifically accurate simulation of hydrological catchment, pollution transport, and socio-environmental impact.
          </p>
        </motion.div>

        {/* Main 3D Container */}
        <div
          ref={modelRef}
          className={[
            'relative flex-1 overflow-hidden glass-strong border border-aqua-cyan/20',
            isExpanded
              ? 'fixed inset-0 z-50 h-[100dvh] w-[100dvw] rounded-none border-aqua-cyan/30'
              : 'h-[700px] rounded-3xl',
          ].join(' ')}
        >
          <Canvas shadows className="h-full w-full">
            <Suspense fallback={null}>
              <PerspectiveCamera 
                makeDefault 
                position={[
                  30 * (hierarchyLevel < 4 ? 1.5 : 0.8), 
                  25 * (hierarchyLevel < 4 ? 1.5 : 0.6), 
                  30 * (hierarchyLevel < 4 ? 1.5 : 0.8)
                ]} 
                fov={hierarchyLevel > 4 ? 30 : 40} 
              />
              <OrbitControls 
                enableDamping 
                dampingFactor={0.05} 
                maxPolarAngle={Math.PI / 2.1}
                minDistance={hierarchyLevel > 4 ? 5 : 10}
                maxDistance={hierarchyLevel < 3 ? 100 : 60}
              />
              
              <Atmosphere rainIntensity={rainIntensity} />
              <WatershedTerrain ref={terrainRef} level={hierarchyLevel} />
              <WaterSystem 
                level={hierarchyLevel}
                pollutionLevel={pollutionLevel} 
                rainIntensity={rainIntensity} 
              />
              <HumanImpactLayer terrainRef={terrainRef} level={hierarchyLevel} isAIPredictionMode={isPredictionMode} />
            </Suspense>
          </Canvas>

          {/* HUD Overlay - Bottom Left */}
          <div className="absolute bottom-6 left-6 flex flex-col gap-4 w-72">
            <div className="glass p-5 rounded-2xl border border-aqua-cyan/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-aqua-cyan">Simulation Controls</span>
                <Wind className="w-4 h-4 text-aqua-cyan/50" />
              </div>
              
              <div className="space-y-4">
                {/* Rain Control */}
                <div>
                  <div className="flex justify-between text-[10px] text-soft-white/60 uppercase mb-2">
                    <span>Precipitation Level</span>
                    <span className="text-aqua-cyan">{Math.round(rainIntensity * 100)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" max="1" step="0.01" 
                    value={rainIntensity} 
                    onChange={(e) => setRainIntensity(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-aqua-cyan"
                  />
                </div>

                {/* Pollution Control */}
                <div>
                  <div className="flex justify-between text-[10px] text-soft-white/60 uppercase mb-2">
                    <span>Pollutant Discharge</span>
                    <span className="text-red-400">{Math.round(pollutionLevel * 100)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" max="1" step="0.01" 
                    value={pollutionLevel} 
                    onChange={(e) => setPollutionLevel(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-400"
                  />
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsPredictionMode(!isPredictionMode)}
              className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-500 font-bold uppercase tracking-widest text-xs border ${
                isPredictionMode 
                  ? 'bg-emerald-green text-dark-graphite border-emerald-green glow-green' 
                  : 'bg-aqua-cyan/10 text-aqua-cyan border-aqua-cyan/40 hover:bg-aqua-cyan/20'
              }`}
            >
              <Brain className={`w-4 h-4 ${isPredictionMode ? 'animate-pulse' : ''}`} />
              {isPredictionMode ? 'AI Prediction Active' : 'Enable AI Prediction'}
            </button>
          </div>

          {/* Analytics Panel - Top Right */}
          <div className="absolute top-6 right-6 w-80 flex flex-col gap-4">
            <div className="glass p-5 rounded-2xl border border-aqua-cyan/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-green" />
                  <h3 className="text-sm font-bold text-soft-white uppercase tracking-wider">Level Details</h3>
                </div>
                <div className="text-[10px] font-bold text-aqua-cyan">STAGE {hierarchyLevel}</div>
              </div>
              
              <div className="space-y-3">
                <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                  <div className="text-[10px] text-soft-white/40 uppercase mb-1">Primary Focus</div>
                  <div className="text-sm font-bold text-soft-white">{hierarchyLevels[hierarchyLevel - 1].focus}</div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                  <div className="text-[10px] text-soft-white/40 uppercase mb-1">Monitoring Scope</div>
                  <div className="text-sm text-soft-white/80 font-medium leading-relaxed">
                    {hierarchyLevel === 1 && "National industrial discharge & agri-runoff pathways."}
                    {hierarchyLevel === 2 && "State-wide river systems & urban mining impact."}
                    {hierarchyLevel === 3 && "Basin-wide flow & chemical load accumulation."}
                    {hierarchyLevel === 4 && "District water management & untreated sewage sources."}
                    {hierarchyLevel === 5 && "Urban drainage, stormwater drains & point sources."}
                    {hierarchyLevel === 6 && "Localized contamination & household gray water outfalls."}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass p-5 rounded-2xl border border-aqua-cyan/10">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-4 h-4 text-emerald-green" />
                <h3 className="text-sm font-bold text-soft-white uppercase tracking-wider">Real-Time Indicators</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                  <span className="text-[10px] text-soft-white/40 uppercase">Flow Velocity</span>
                  <span className="text-sm font-mono text-emerald-green">2.4 m/s</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                  <span className="text-[10px] text-soft-white/40 uppercase">Dissolved O2</span>
                  <span className="text-sm font-mono text-aqua-cyan">6.8 mg/L</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                  <span className="text-[10px] text-soft-white/40 uppercase">Population at Risk</span>
                  <span className={`text-sm font-mono ${pollutionLevel > 0.6 ? 'text-red-400' : 'text-soft-white'}`}>
                    {Math.floor(pollutionLevel * 12500).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* AI Insight Card */}
            <AnimatePresence>
              {isPredictionMode && (
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className="glass p-5 rounded-2xl border border-emerald-green/30 bg-emerald-green/5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-emerald-green" />
                    <span className="text-[10px] font-black text-emerald-green uppercase tracking-tighter">AI Forecast</span>
                  </div>
                  <p className="text-xs text-soft-white/80 leading-relaxed mb-4">
                    Based on current precipitation and discharge rates, the contamination plume will reach 
                    <span className="text-emerald-green font-bold"> Varanasi West Cluster </span> 
                    in approx. <span className="text-emerald-green font-bold">4.2 hours</span>.
                  </p>
                  <button className="w-full py-2 bg-emerald-green/20 hover:bg-emerald-green/30 text-emerald-green text-[10px] font-bold uppercase rounded transition-colors flex items-center justify-center gap-2">
                    Generate Legal Notice <ChevronRight className="w-3 h-3" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Time & Location HUD - Top Left */}
          <div className="absolute top-6 left-6 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="glass px-4 py-2 rounded-lg flex items-center gap-3 border border-white/10">
                <div className="flex flex-col">
                  <span className="text-[8px] text-soft-white/40 uppercase font-bold tracking-tighter">Current Level</span>
                  <span className="text-xs font-mono text-aqua-cyan">L{hierarchyLevel}: {hierarchyLevels[hierarchyLevel - 1].name}</span>
                </div>
                <div className="w-px h-6 bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-[8px] text-soft-white/40 uppercase font-bold tracking-tighter">Region</span>
                  <span className="text-xs font-mono text-soft-white">{hierarchyLevels[hierarchyLevel - 1].sub}</span>
                </div>
              </div>
              <button
                onClick={toggleExpand}
                className="glass p-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors group"
                title={isExpanded ? 'Exit full screen' : 'Expand'}
              >
                {isExpanded ? (
                  <Minimize2 className="w-4 h-4 text-soft-white/60 group-hover:text-soft-white" />
                ) : (
                  <Maximize2 className="w-4 h-4 text-soft-white/60 group-hover:text-soft-white" />
                )}
              </button>
            </div>

            {/* Level Selector */}
            <div className="glass p-2 rounded-xl flex gap-1 border border-white/5 w-fit">
              {hierarchyLevels.map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setHierarchyLevel(lvl.id)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all ${
                    hierarchyLevel === lvl.id
                      ? 'bg-aqua-cyan text-dark-graphite shadow-[0_0_10px_rgba(0,229,255,0.5)]'
                      : 'text-soft-white/40 hover:text-soft-white hover:bg-white/5'
                  }`}
                >
                  {lvl.id}
                </button>
              ))}
            </div>
          </div>

          {/* Expand hint (only when expanded) */}
          {isExpanded && (
            <div className="absolute bottom-6 right-6 glass px-3 py-2 rounded-lg border border-white/10 text-[10px] text-soft-white/60 uppercase tracking-widest font-bold">
              Press ESC to exit fullscreen
            </div>
          )}
        </div>

        {/* Legend / Key Features */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Surface Runoff', value: 'Active', icon: Droplets, color: 'text-aqua-cyan' },
            { label: 'Hydrological Data', value: 'Real-Time', icon: Activity, color: 'text-emerald-green' },
            { label: 'Compliance Status', value: 'Monitoring', icon: Info, color: 'text-blue-400' },
            { label: 'Source Tracing', value: 'AI-Enabled', icon: Brain, color: 'text-purple-400' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="glass p-4 rounded-2xl flex items-center gap-4"
            >
              <div className={`p-3 rounded-xl bg-white/5 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-soft-white/40 uppercase font-bold">{item.label}</div>
                <div className="text-xs font-bold text-soft-white">{item.value}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
