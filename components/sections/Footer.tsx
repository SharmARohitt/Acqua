'use client'

import { motion } from 'framer-motion'
import { Droplets } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative py-16 px-4 overflow-hidden" style={{ background: '#0A0F14' }}>
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Droplets className="w-8 h-8 text-aqua-cyan" />
            <h3 className="text-3xl font-bold text-gradient-cyan">ACQUA</h3>
          </div>
          <p className="text-soft-white/60 mb-6">
            India&apos;s Water Intelligence Platform
          </p>
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-aqua-cyan to-transparent mx-auto mb-6" />
          <p className="text-sm text-soft-white/40">
            © {new Date().getFullYear()} ACQUA. Built for policy-grade decisions and legal-grade evidence.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

