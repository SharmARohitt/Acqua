'use client'

import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Sky, Cloud, Stars } from '@react-three/drei'

export default function Atmosphere({ rainIntensity = 0.2 }) {
  const rainRef = useRef<THREE.Points>(null)
  
  const particleCount = 2000
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50
      pos[i * 3 + 1] = Math.random() * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    return pos
  }, [])

  useFrame((state) => {
    if (rainRef.current) {
      const pos = rainRef.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] -= 0.2 + rainIntensity * 0.5
        if (pos[i * 3 + 1] < 0) {
          pos[i * 3 + 1] = 20
        }
      }
      rainRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <>
      <Sky 
        distance={450000} 
        sunPosition={[10, 10, 5]} 
        inclination={0} 
        azimuth={0.25} 
      />
      
      <Cloud
        opacity={rainIntensity * 0.5 + 0.1}
        speed={0.4}
        width={20}
        depth={1.5}
        segments={20}
        position={[0, 15, 0]}
      />
      
      {/* Rain Particles */}
      {rainIntensity > 0 && (
        <points ref={rainRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particleCount}
              array={positions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#aaf"
            size={0.05}
            transparent
            opacity={rainIntensity}
          />
        </points>
      )}
      
      <ambientLight intensity={0.2} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1} 
        castShadow 
        shadow-mapSize={[2048, 2048]} 
      />
      
      <fog attach="fog" args={['#031a2b', 10, 60]} />
    </>
  )
}

