'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function LiquidShader() {
  const meshRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useEffect(() => {
    if (!meshRef.current) return

    const material = meshRef.current.material as THREE.ShaderMaterial
    if (material.uniforms) {
      material.uniforms.time.value = 0
    }
  }, [])

  useFrame((state) => {
    if (meshRef.current) {
      timeRef.current += 0.01
      const material = meshRef.current.material as THREE.ShaderMaterial
      if (material.uniforms) {
        material.uniforms.time.value = timeRef.current
      }
    }
  })

  const vertexShader = `
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      vUv = uv;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `

  const fragmentShader = `
    uniform float time;
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      vec2 uv = vUv;
      
      // Water wave effect
      float wave1 = sin(uv.x * 10.0 + time * 2.0) * 0.5 + 0.5;
      float wave2 = sin(uv.y * 8.0 + time * 1.5) * 0.5 + 0.5;
      float wave3 = sin((uv.x + uv.y) * 6.0 + time * 3.0) * 0.5 + 0.5;
      
      float combined = (wave1 + wave2 + wave3) / 3.0;
      
      // Create depth effect
      float depth = combined * 0.3;
      
      // Color with aqua cyan
      vec3 color1 = vec3(0.0, 0.898, 1.0); // #00E5FF
      vec3 color2 = vec3(0.0, 0.784, 0.588); // #00C896
      vec3 color = mix(color1, color2, combined);
      
      // Add transparency and glow
      float alpha = 0.3 + depth * 0.4;
      
      gl_FragColor = vec4(color, alpha);
    }
  `

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[100, 100, 64, 64]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          time: { value: 0 },
        }}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

