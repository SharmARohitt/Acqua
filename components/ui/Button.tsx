'use client'

import { motion } from 'framer-motion'
import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ComponentProps<typeof motion.button> & { variant?: Variant; size?: Size }) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-[-0.01em] transition-all select-none'
  const sizes: Record<Size, string> = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-3 text-sm md:text-base',
    lg: 'px-7 py-4 text-base md:text-lg',
  }
  const variants: Record<Variant, string> = {
    primary:
      'text-dark-graphite bg-gradient-to-r from-aqua-cyan to-emerald-green shadow-glow-cyan hover:brightness-110',
    secondary:
      'text-soft-white glass-pro hover:shadow-glow-cyan hover:border-aqua-cyan/35',
    ghost:
      'text-soft-white/80 hover:text-soft-white hover:bg-white/5 border border-white/10',
  }

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    />
  )
}


