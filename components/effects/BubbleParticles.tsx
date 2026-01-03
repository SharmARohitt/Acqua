'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface BubbleParticlesProps {
  count?: number
  mousePosition?: { x: number; y: number }
}

export default function BubbleParticles({ count = 50, mousePosition }: BubbleParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100
      const factor = 20 + Math.random() * 100
      const speed = 0.01 + Math.random() / 200
      const x = (Math.random() - 0.5) * 100
      const y = (Math.random() - 0.5) * 100
      const z = (Math.random() - 0.5) * 100
      temp.push({ t, factor, speed, x, y, z, mx: 0, my: 0 })
    }
    return temp
  }, [count])

  useFrame((state) => {
    if (!meshRef.current) return

    particles.forEach((particle, i) => {
      let { t, factor, speed, x, y, z } = particle

      t = particle.t += speed / 2

      const a = Math.cos(t) + Math.sin(t * 1) / 10
      const b = Math.sin(t) + Math.cos(t * 2) / 10
      const s = Math.cos(t)

      // React to mouse position
      if (mousePosition) {
        particle.mx += (mousePosition.x * 0.1 - particle.mx) * 0.02
        particle.my += (mousePosition.y * 0.1 - particle.my) * 0.02
      }

      dummy.position.set(
        x + particle.mx,
        y + particle.my + Math.cos((t / 10) + factor) + (Math.sin(t * 1) * factor) / 10,
        z + Math.sin((t / 10) + factor) + (Math.cos(t * 2) * factor) / 10
      )
      dummy.scale.set(s, s, s)
      dummy.rotation.set(s * 5, s * 5, s * 5)
      dummy.updateMatrix()

      meshRef.current!.setMatrixAt(i, dummy.matrix)
    })

    meshRef.current!.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial
        color="#00E5FF"
        emissive="#00E5FF"
        emissiveIntensity={0.5}
        transparent
        opacity={0.6}
      />
    </instancedMesh>
  )
}

