'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'

const links = [
  { id: 'problem', label: 'Threat' },
  { id: 'solution', label: 'System' },
  { id: 'watershed', label: 'Digital Twin' },
  { id: 'about', label: 'Mission' },
  { id: 'trust', label: 'Authority' },
]

export default function TopNav() {
  return (
    <div className="fixed top-0 left-0 right-0 z-40">
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <div className="glass-pro rounded-2xl border border-white/10">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-aqua-cyan/30 to-emerald-green/20 border border-white/10 grid place-items-center shadow-glass">
                <div className="h-2 w-2 rounded-full bg-aqua-cyan shadow-glow-cyan" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-sm font-bold tracking-[0.18em] text-soft-white uppercase">
                  ACQUA
                </div>
                <div className="text-[10px] text-soft-white/50 font-medium">
                  National Water Control Room
                </div>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-2">
              {links.map((l) => (
                <motion.button
                  key={l.id}
                  className="px-3 py-2 rounded-lg text-xs font-semibold tracking-[0.12em] uppercase text-soft-white/60 hover:text-soft-white hover:bg-white/5 transition-colors"
                  whileHover={{ y: -1 }}
                  onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {l.label}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Link href="/dashboard">
                <Button size="sm" variant="secondary" className="rounded-xl">
                  Enter Console <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


