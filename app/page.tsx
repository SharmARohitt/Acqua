'use client'

import Hero from '@/components/sections/Hero'
import Problem from '@/components/sections/Problem'
import Solution from '@/components/sections/Solution'
import Watershed3D from '@/components/sections/Watershed3D'
import About from '@/components/sections/About'
import Trust from '@/components/sections/Trust'
import Footer from '@/components/sections/Footer'
import ScrollEffects from '@/components/effects/ScrollEffects'
import CinematicBackdrop from '@/components/effects/CinematicBackdrop'
import TopNav from '@/components/nav/TopNav'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CinematicBackdrop />
      <ScrollEffects />
      <TopNav />
      <Hero />
      <Problem />
      <Solution />
      <Watershed3D />
      <About />
      <Trust />
      <Footer />
    </main>
  )
}

