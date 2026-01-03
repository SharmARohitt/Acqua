'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, FileCheck, Scale } from 'lucide-react'

const trustPoints = [
  {
    icon: Award,
    title: 'Policy-Grade Decisions',
    description: 'Data and insights designed for national-level policy formulation and implementation.',
  },
  {
    icon: FileCheck,
    title: 'Legal-Grade Evidence',
    description: 'Verified, timestamped, and legally admissible evidence for enforcement actions.',
  },
  {
    icon: Scale,
    title: 'Transparent Accountability',
    description: 'Open data standards ensuring transparency and accountability at every level.',
  },
]

const partners = [
  'Government of India',
  'Ministry of Jal Shakti',
  'Central Pollution Control Board',
  'National Environmental Engineering Research Institute',
  'Indian Institute of Technology',
]

export default function Trust() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      className="relative min-h-screen py-32 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #0A0F14, #031A2B)',
      }}
    >
      {/* Subtle Background Animation */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-aqua-cyan/5 blur-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${300 + Math.random() * 200}px`,
              height: `${300 + Math.random() * 200}px`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-5xl md:text-7xl font-bold mb-6 text-gradient-cyan"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Trust & Authority
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-soft-white/70 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Built for the highest standards of governance and accountability
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {trustPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <motion.div
                key={index}
                className="glass p-8 rounded-2xl text-center hover:glow-cyan transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="inline-block p-4 rounded-xl bg-aqua-cyan/20 mb-4">
                  <Icon className="w-10 h-10 text-aqua-cyan" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-soft-white">{point.title}</h3>
                <p className="text-soft-white/70">{point.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="glass-strong p-12 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3 className="text-3xl font-bold mb-8 text-center text-gradient-cyan">
            Trusted by Leading Institutions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-xl bg-ocean-deep/50 border border-aqua-cyan/20 text-center hover:border-aqua-cyan/40 transition-colors"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-soft-white font-semibold">{partner}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

