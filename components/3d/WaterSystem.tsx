'use client'

import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

const waterVertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const waterFragmentShader = `
  uniform float uTime;
  uniform float uPollutionLevel;
  uniform vec2 uPollutionSource;
  uniform float uRainIntensity;
  uniform float uLevel;
  
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    // Main meander logic synced with terrain carve
    float meander =
      0.5
      + sin(vUv.y * 8.0) * 0.18
      + sin(vUv.y * 3.0 + 1.2) * 0.08;
    float sourceMask = smoothstep(0.62, 0.98, vUv.y);
    meander = mix(0.5, meander, 1.0 - sourceMask * 0.75);
    float distMain = abs(vUv.x - meander);

    // Width increases towards floodplain (mouth)
    float width = mix(0.012, 0.06, smoothstep(0.0, 0.35, vUv.y));

    // Tributaries (headwaters) that merge into main channel
    float confluence = smoothstep(0.45, 0.55, vUv.y); // 1 upstream, 0 downstream
    float tribMask = smoothstep(0.52, 0.92, vUv.y);   // only in headwaters

    float trib1 =
      0.28
      + sin(vUv.y * 10.5 + 0.4) * 0.06
      + sin(vUv.y * 3.7) * 0.025;
    float trib2 =
      0.72
      + sin(vUv.y * 10.0 - 0.2) * 0.06
      + sin(vUv.y * 3.3 + 1.0) * 0.025;
    trib1 = mix(meander, trib1, confluence);
    trib2 = mix(meander, trib2, confluence);

    float widthT = 0.020; // narrow mountain streams
    float distT1 = abs(vUv.x - trib1);
    float distT2 = abs(vUv.x - trib2);

    float aMain = 1.0 - smoothstep(width, width * 1.35, distMain);
    float aT1 = (1.0 - smoothstep(widthT, widthT * 1.4, distT1)) * tribMask;
    float aT2 = (1.0 - smoothstep(widthT, widthT * 1.4, distT2)) * tribMask;

    float a = max(aMain, max(aT1, aT2));
    if (a < 0.01) discard;

    // Flow logic: vUv.y represents downstream
    float flowSpeed = 0.8 + uRainIntensity * 1.2;
    float flow = sin(vUv.y * 20.0 - uTime * flowSpeed) * 0.1;
    
    // Base water color
    vec3 cleanBlue = vec3(0.0, 0.5, 0.9);
    vec3 deepBlue = vec3(0.0, 0.2, 0.4);
    vec3 color = mix(deepBlue, cleanBlue, 0.5 + flow);
    
    // Foam near banks (stronger where alpha is weaker)
    color = mix(color, vec3(0.85, 0.92, 1.0), (1.0 - a) * 0.35);
    
    // Pollution spread logic
    float distToSource = distance(vUv.x, uPollutionSource.x);
    bool isDownstream = vUv.y < uPollutionSource.y;
    
    if (isDownstream) {
      float lateralSpread = exp(-pow(distToSource * 10.0, 2.0));
      float downstreamFade = clamp((uPollutionSource.y - vUv.y) * 2.0, 0.0, 1.0);
      float pollutionEffect = uPollutionLevel * lateralSpread * downstreamFade;
      
      vec3 pollutedColor = vec3(0.3, 0.2, 0.1); 
      color = mix(color, pollutedColor, pollutionEffect);
    }
    
    float alpha = 0.15 + a * 0.85;
    gl_FragColor = vec4(color, alpha);
  }
`

const groundWaterVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const groundWaterFragmentShader = `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    float flow = sin(vUv.y * 10.0 - uTime * 0.5) * 0.5 + 0.5;
    vec3 color = vec3(0.0, 0.4, 0.6) * flow;
    gl_FragColor = vec4(color, 0.3);
  }
`

export default function WaterSystem({ 
  level = 6,
  pollutionLevel = 0, 
  pollutionSource = [0.5, 0.8], 
  rainIntensity = 0.2 
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPollutionLevel: { value: pollutionLevel },
    uPollutionSource: { value: new THREE.Vector2(pollutionSource[0], pollutionSource[1]) },
    uRainIntensity: { value: rainIntensity },
    uLevel: { value: level }
  }), [level, pollutionLevel, pollutionSource, rainIntensity])

  useFrame((state) => {
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.ShaderMaterial
      mat.uniforms.uTime.value = state.clock.getElapsedTime()
    }
  })

  const pollutionPath = useMemo(() => {
    const points = []
    const count = 10
    for (let i = 0; i <= count; i++) {
      const t = i / count
      const meander = 0.5 + Math.sin(t * 10.0) * 0.15 * smoothstep(0.0, 0.6, 1.0 - t)
      points.push(new THREE.Vector3(
        meander * 50 - 25,
        0.5, 
        t * 50 - 25
      ))
    }
    return new THREE.CatmullRomCurve3(points)
  }, [])

  return (
    <group>
      {/* Lift slightly so water never “renders under” the terrain due to valley carving */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 0]}>
        <planeGeometry args={[50, 50, 64, 256]} />
        <shaderMaterial
          vertexShader={waterVertexShader}
          fragmentShader={waterFragmentShader}
          uniforms={uniforms}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
        <planeGeometry args={[50, 50, 32, 32]} />
        <shaderMaterial
          vertexShader={groundWaterVertexShader}
          fragmentShader={groundWaterFragmentShader}
          uniforms={uniforms}
          transparent
        />
      </mesh>

      {rainIntensity > 0.1 && (
        <InfiltrationParticles rainIntensity={rainIntensity} />
      )}

      {pollutionLevel > 0.1 && (
        <group>
          {[...Array(5)].map((_, i) => (
            <FlowArrow 
              key={i}
              path={pollutionPath} 
              offset={i * 0.2} 
              color="#ff3333" 
            />
          ))}
        </group>
      )}
    </group>
  )
}

function InfiltrationParticles({ rainIntensity }: { rainIntensity: number }) {
  const ref = useRef<THREE.Points>(null)
  const count = 500
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      p[i*3] = (Math.random() - 0.5) * 40
      p[i*3 + 1] = Math.random() * -2
      p[i*3 + 2] = (Math.random() - 0.5) * 40
    }
    return p
  }, [])

  useFrame(() => {
    if (ref.current) {
      const p = ref.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < count; i++) {
        p[i*3+1] -= 0.02 * rainIntensity
        if (p[i*3+1] < -3) p[i*3+1] = 0
      }
      ref.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#00aaff" size={0.1} transparent opacity={0.4} />
    </points>
  )
}

function FlowArrow({ path, offset, color }: any) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = (state.clock.getElapsedTime() * 0.1 + offset) % 1
      const pos = path.getPoint(t)
      const lookAt = path.getPoint((t + 0.01) % 1)
      meshRef.current.position.copy(pos)
      meshRef.current.lookAt(lookAt)
    }
  })

  return (
    <mesh ref={meshRef}>
      <coneGeometry args={[0.2, 0.5, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  )
}
