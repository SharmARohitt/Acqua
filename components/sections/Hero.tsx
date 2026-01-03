'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import Link from 'next/link'
import LiquidShader from '@/components/effects/LiquidShader'
import BubbleParticles from '@/components/effects/BubbleParticles'
import { ArrowRight, Waves } from 'lucide-react'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      setMousePosition({ x, y })
    }
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00E5FF" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00C896" />
          <LiquidShader />
          <BubbleParticles count={100} mousePosition={mousePosition} />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/80 via-transparent to-ocean-deep/90 z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.h1
            className="text-8xl md:text-9xl font-bold mb-6 text-gradient-aqua"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            ACQUA
          </motion.h1>
          
          <motion.p
            className="text-2xl md:text-3xl font-semibold mb-4 text-soft-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            India&apos;s Real-Time Water Intelligence System
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-aqua-cyan/80 mb-12 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            &quot;From Detection to Action — Protecting Every Drop&quot;
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Link href="/dashboard">
              <motion.button
                className="glass px-8 py-4 rounded-lg text-lg font-semibold text-soft-white hover:glow-cyan transition-all duration-300 flex items-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Enter Admin Console
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>

            <motion.button
              onClick={() => {
                const watershedSection = document.getElementById('watershed')
                watershedSection?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="glass px-8 py-4 rounded-lg text-lg font-semibold text-soft-white hover:glow-green transition-all duration-300 flex items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Waves className="group-hover:animate-float" />
              View Live Watershed
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-aqua-cyan rounded-full flex justify-center">
          <div className="w-1 h-3 bg-aqua-cyan rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}

