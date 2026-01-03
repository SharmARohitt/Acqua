'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Brain, Eye, Users } from 'lucide-react'

const values = [
  {
    icon: Shield,
    title: 'National Water Security',
    description: 'Protecting India\'s water resources through comprehensive monitoring and rapid response systems.',
  },
  {
    icon: Brain,
    title: 'AI-Driven Governance',
    description: 'Leveraging artificial intelligence for predictive analytics and intelligent decision-making.',
  },
  {
    icon: Eye,
    title: 'Transparent Enforcement',
    description: 'Building trust through open data, transparent processes, and accountable actions.',
  },
  {
    icon: Users,
    title: 'Citizen Participation',
    description: 'Empowering communities to report, verify, and participate in water protection efforts.',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      className="relative min-h-screen py-32 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #031A2B, #0A0F14, #031A2B)',
      }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 water-refraction" />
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
            About ACQUA
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-soft-white/70 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            ACQUA represents a paradigm shift in water protection. We combine cutting-edge technology
            with comprehensive monitoring to create a national water intelligence system that enables
            proactive protection, rapid response, and evidence-based governance.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={index}
                className="glass p-8 rounded-2xl hover:glow-cyan transition-all duration-300 group"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-aqua-cyan/20 group-hover:bg-aqua-cyan/30 transition-colors">
                    <Icon className="w-8 h-8 text-aqua-cyan" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-soft-white">{value.title}</h3>
                    <p className="text-soft-white/70 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="glass-strong p-12 rounded-2xl text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gradient-cyan">
            Mission Statement
          </h3>
          <p className="text-lg md:text-xl text-soft-white/80 leading-relaxed max-w-4xl mx-auto">
            To establish India as a global leader in water protection through real-time intelligence,
            AI-driven governance, and citizen-engaged environmental stewardship. Every drop matters,
            every action counts, and every moment of delay is a moment too late.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

