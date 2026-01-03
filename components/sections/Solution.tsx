'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Activity, Globe, Cpu, Users } from 'lucide-react'

const solutions = [
  {
    icon: Activity,
    title: 'Real-Time Monitoring',
    features: [
      'Live sensor streams',
      'AI-based anomaly detection',
      'Continuous water health scoring',
    ],
    gradient: 'from-aqua-cyan to-emerald-green',
  },
  {
    icon: Globe,
    title: '3D Watershed Digital Twin',
    features: [
      'Interactive terrain',
      'Pollution flow simulation',
      'Source tracing visualization',
    ],
    gradient: 'from-emerald-green to-aqua-cyan',
  },
  {
    icon: Cpu,
    title: 'Decentralized Treatment Intelligence',
    features: [
      'AI-controlled micro-treatment units',
      'Hotspot-based deployment logic',
      'Automated response systems',
    ],
    gradient: 'from-aqua-cyan to-blue-500',
  },
  {
    icon: Users,
    title: 'Citizen + Field Integration',
    features: [
      'Inspector Expo App',
      'Public reporting ecosystem',
      'Verified evidence pipeline',
    ],
    gradient: 'from-emerald-green to-teal-500',
  },
]

export default function Solution() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      className="relative min-h-screen py-32 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #031A2B, #0A0F14)',
      }}
    >
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-aqua-cyan/10 blur-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${200 + Math.random() * 300}px`,
              height: `${200 + Math.random() * 300}px`,
            }}
            animate={{
              x: [0, 50, -50, 0],
              y: [0, 30, -30, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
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
            The ACQUA Solution
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-soft-white/70 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            A comprehensive platform that transforms water protection from reactive to proactive
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            return (
              <motion.div
                key={index}
                className="glass-strong p-8 rounded-2xl relative overflow-hidden group"
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.6 + index * 0.15,
                  type: 'spring',
                  stiffness: 100,
                }}
                whileHover={{ scale: 1.02, y: -5 }}
                style={{
                  animation: 'float 6s ease-in-out infinite',
                  animationDelay: `${index * 0.5}s`,
                }}
              >
                {/* Water Distortion Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-10 blur-3xl`} />
                  <div className="absolute inset-0 water-refraction" />
                </div>

                <div className="relative z-10">
                  <div className={`mb-6 inline-block p-4 rounded-xl bg-gradient-to-br ${solution.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}>
                    <Icon className="w-10 h-10 text-aqua-cyan" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-soft-white">{solution.title}</h3>

                  <ul className="space-y-3">
                    {solution.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-3 text-soft-white/80"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.8 + index * 0.15 + idx * 0.1 }}
                      >
                        <span className="text-aqua-cyan mt-1">▸</span>
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

