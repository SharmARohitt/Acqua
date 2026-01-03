'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Factory, Droplets, Heart, AlertTriangle } from 'lucide-react'

const problems = [
  {
    icon: Factory,
    title: 'Industrial Discharge',
    description: 'Untreated waste flowing into water bodies, contaminating entire ecosystems.',
    color: 'text-red-400',
  },
  {
    icon: Droplets,
    title: 'Pond & River Contamination',
    description: 'Critical water sources becoming toxic, affecting millions downstream.',
    color: 'text-orange-400',
  },
  {
    icon: Heart,
    title: 'Health Impact',
    description: 'Human and animal health at risk from contaminated water sources.',
    color: 'text-pink-400',
  },
  {
    icon: AlertTriangle,
    title: 'No Real-Time Visibility',
    description: 'Pollution detected too late, when damage is already irreversible.',
    color: 'text-yellow-400',
  },
]

export default function Problem() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section
      ref={ref}
      className="relative min-h-screen py-32 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #031A2B, #0A0F14, #031A2B)',
      }}
    >
      {/* Water Flow Background Effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 water-refraction" />
      </div>

      {/* Bubble Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-aqua-cyan/20 blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
            }}
            animate={{
              y: [0, -100, -200],
              opacity: [0.2, 0.5, 0],
              scale: [1, 1.2, 0.8],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 2,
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
            Water Pollution Is Silent
          </motion.h2>
          <motion.p
            className="text-2xl md:text-3xl text-aqua-cyan/80 font-semibold"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Until It&apos;s Too Late
          </motion.p>
        </motion.div>

        <motion.p
          className="text-center text-lg md:text-xl text-soft-white/70 mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Today, we lack real-time visibility into water quality. By the time pollution is detected,
          ecosystems are damaged, communities are affected, and recovery becomes exponentially more difficult.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <motion.div
                key={index}
                className="glass p-8 rounded-2xl hover:glow-cyan transition-all duration-300 group"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className={`${problem.color} mb-4`}>
                  <Icon className="w-12 h-12 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-soft-white">{problem.title}</h3>
                <p className="text-soft-white/70">{problem.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

