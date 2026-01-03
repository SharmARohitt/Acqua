'use client'

import { motion } from 'framer-motion'

export default function CinematicBackdrop() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-dark-graphite" />

      {/* Ocean mesh lights */}
      <div className="absolute inset-0 bg-mesh-ocean opacity-100" />

      {/* Faint grid (authority / instrumentation) */}
      <div className="absolute inset-0 grid-faint opacity-35" />

      {/* Slow drifting glow orbs */}
      <motion.div
        className="absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-aqua-cyan/20 blur-[90px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 h-[640px] w-[640px] rounded-full bg-emerald-green/16 blur-[110px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Noise film grain */}
      <div
        className="absolute inset-0 opacity-[0.10] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27120%27 height=%27120%27 filter=%27url(%23n)%27 opacity=%270.4%27/%3E%3C/svg%3E")',
        }}
      />
    </div>
  )
}


