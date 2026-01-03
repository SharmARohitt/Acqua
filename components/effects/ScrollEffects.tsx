'use client'

import { useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ScrollEffects() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8])

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity, scale }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep via-dark-graphite to-ocean-deep" />
    </motion.div>
  )
}

