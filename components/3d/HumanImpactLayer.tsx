'use client'

import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

interface HumanStructureProps {
  position: [number, number, number]
  type: 'factory' | 'residential' | 'agriculture'
  name: string
  isPolluting?: boolean
  showLabel?: boolean
  variant?: {
    scale?: number
    wallColor?: string
    roofColor?: string
    windowLit?: boolean
    roofHeight?: number
    width?: number
    depth?: number
    height?: number
  }
}

function Structure({ position, type, name, isPolluting, showLabel = true, variant }: HumanStructureProps) {
  const v = variant ?? {}
  const s = v.scale ?? 1
  const wallColor = v.wallColor ?? '#9c8367'
  const roofColor = v.roofColor ?? '#7b2f2a'
  const windowLit = v.windowLit ?? false
  const w = (v.width ?? 1.6) * s
  const d = (v.depth ?? 1.4) * s
  const h = (v.height ?? 1.1) * s
  const roofH = (v.roofHeight ?? 0.75) * s

  return (
    <group position={position}>
      {type === 'factory' && (
        <group>
          {/* Main Building */}
          <mesh position={[0, 1, 0]} castShadow>
            <boxGeometry args={[3, 2, 4]} />
            <meshStandardMaterial color="#444" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Chimneys */}
          <mesh position={[1, 3, 1]} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 2]} />
            <meshStandardMaterial color="#333" />
          </mesh>
          <mesh position={[-1, 3, -1]} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 2]} />
            <meshStandardMaterial color="#333" />
          </mesh>
          {/* Discharge Pipe */}
          {isPolluting && (
            <group rotation={[0, -Math.PI / 2, 0]} position={[1.5, 0.5, 0]}>
              <mesh>
                <cylinderGeometry args={[0.2, 0.2, 3]} />
                <meshStandardMaterial color="#222" />
              </mesh>
              {/* AI Highlight */}
              <mesh scale={[1.1, 1, 1.1]}>
                <cylinderGeometry args={[0.25, 0.25, 3.1]} />
                <meshBasicMaterial color="#ff0000" transparent opacity={0.3} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {type === 'residential' && (
        <group>
          {/* Foundation */}
          <mesh position={[0, 0.08 * s, 0]} castShadow receiveShadow>
            <boxGeometry args={[w * 1.05, 0.16 * s, d * 1.05]} />
            <meshStandardMaterial color="#3a3a3a" roughness={0.95} />
          </mesh>
          {/* Walls */}
          <mesh position={[0, h * 0.5 + 0.16 * s, 0]} castShadow receiveShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color={wallColor} roughness={0.9} metalness={0.05} />
          </mesh>
          {/* Gable-style roof (low-poly prism) */}
          <mesh position={[0, h + roofH * 0.55 + 0.16 * s, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <cylinderGeometry args={[w * 0.55, w * 0.55, roofH, 4, 1]} />
            <meshStandardMaterial color={roofColor} roughness={0.85} metalness={0.08} />
          </mesh>
          {/* Door */}
          <mesh position={[0, 0.48 * s + 0.16 * s, d * 0.5 + 0.001]} castShadow>
            <boxGeometry args={[0.28 * s, 0.55 * s, 0.02]} />
            <meshStandardMaterial color="#2a1a14" roughness={0.95} />
          </mesh>
          {/* Windows */}
          {[
            { x: -w * 0.25, y: h * 0.65 + 0.16 * s, z: d * 0.5 + 0.001 },
            { x: w * 0.25, y: h * 0.65 + 0.16 * s, z: d * 0.5 + 0.001 },
          ].map((p, i) => (
            <mesh key={i} position={[p.x, p.y, p.z]} castShadow>
              <boxGeometry args={[0.22 * s, 0.18 * s, 0.02]} />
              <meshStandardMaterial
                color={windowLit ? '#b8f2ff' : '#2b3b45'}
                emissive={windowLit ? '#00E5FF' : '#000000'}
                emissiveIntensity={windowLit ? 0.35 : 0}
                roughness={0.4}
                metalness={0.1}
              />
            </mesh>
          ))}
        </group>
      )}

      {type === 'agriculture' && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
          <planeGeometry args={[6, 6]} />
          <meshStandardMaterial color="#2d5a27" />
        </mesh>
      )}

      {showLabel && (
        <Html distanceFactor={15}>
          <div className={`glass p-2 rounded border transition-all duration-500 ${isPolluting ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'border-aqua-cyan/30'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-aqua-cyan/70">{type}</div>
            <div className="text-xs font-semibold text-soft-white">{name}</div>
            {isPolluting && <div className="text-[8px] text-red-400 font-bold mt-1">DISCHARGE DETECTED</div>}
          </div>
        </Html>
      )}
    </group>
  )
}

function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.7, 8]} />
        <meshStandardMaterial color="#3a2a1a" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow>
        <sphereGeometry args={[0.35, 10, 10]} />
        <meshStandardMaterial color="#1f4a1f" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Well({ position, name }: { position: [number, number, number]; name: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.7, 16]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.05, 0.5, 0.05]} />
        <meshStandardMaterial color="#8aa" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[0.08, 1.0, 0]} castShadow>
        <boxGeometry args={[0.25, 0.05, 0.05]} />
        <meshStandardMaterial color="#8aa" metalness={0.4} roughness={0.4} />
      </mesh>
      <Html distanceFactor={18}>
        <div className="glass px-2 py-1 rounded border border-aqua-cyan/20">
          <div className="text-[10px] font-bold uppercase tracking-wider text-aqua-cyan/70">well</div>
          <div className="text-xs font-semibold text-soft-white">{name}</div>
        </div>
      </Html>
    </group>
  )
}

function SnapToTerrain({
  terrainRef,
  position,
  yOffset = 0,
  children,
}: {
  terrainRef: React.RefObject<THREE.Mesh | null>
  position: [number, number, number]
  yOffset?: number
  children: React.ReactNode
}) {
  const groupRef = useRef<THREE.Group>(null)
  const raycasterRef = useRef(new THREE.Raycaster())
  const origin = useMemo(() => new THREE.Vector3(), [])
  const dir = useMemo(() => new THREE.Vector3(0, -1, 0), [])

  useFrame(() => {
    const terrain = terrainRef.current
    const group = groupRef.current
    if (!terrain || !group) return

    // Cast from high above straight down
    origin.set(position[0], 100, position[2])
    raycasterRef.current.set(origin, dir)
    const hits = raycasterRef.current.intersectObject(terrain, false)
    if (hits.length > 0) {
      const targetY = hits[0].point.y + yOffset
      group.position.set(position[0], THREE.MathUtils.lerp(group.position.y || 0, targetY, 0.2), position[2])
    } else {
      // fallback: keep it above ground rather than below
      group.position.set(position[0], Math.max(group.position.y, 0.1), position[2])
    }
  })

  return <group ref={groupRef}>{children}</group>
}

function VillageBanks({ terrainRef, count = 14 }: { terrainRef: React.RefObject<THREE.Mesh | null>; count?: number }) {
  // Place houses along floodplain banks near the “mouth”, with a setback from the channel
  const houses = useMemo(() => {
    const items: Array<{ pos: [number, number, number]; name: string; polluting?: boolean }> = []
    for (let i = 0; i < count; i++) {
      const t = 0.06 + (i / (count - 1)) * 0.18 // floodplain slice in UV.y
      const meander = 0.5 + Math.sin(t * 8.0) * 0.18 + Math.sin(t * 3.0 + 1.2) * 0.08
      const width = 0.012 + (0.06 - 0.012) * Math.min(1, Math.max(0, t / 0.35))
      const side = i % 2 === 0 ? -1 : 1
      const jitter = ((i * 9301 + 49297) % 233280) / 233280
      const setback = (width * 50) + 1.8 + jitter * 1.4
      const x = meander * 50 - 25 + side * setback
      const z = t * 50 - 25
      const y = 0.12 // will be snapped to terrain
      items.push({
        pos: [x, y, z],
        name: `Riverbank House ${i + 1}`,
        polluting: i === 2, // one “gray water” outfall example
      })
    }
    return items
  }, [count])

  return (
    <group>
      {houses.map((h, idx) => (
        <SnapToTerrain key={idx} terrainRef={terrainRef} position={h.pos} yOffset={0.05}>
          <Structure
            position={[0, 0, 0]}
            type="residential"
            name={h.polluting ? `${h.name} — Gray Water` : h.name}
            isPolluting={Boolean(h.polluting)}
            showLabel={Boolean(h.polluting)}
            variant={{
              scale: 0.85 + (idx % 4) * 0.07,
              wallColor: ['#a28a6a', '#8e7b62', '#b39b7a', '#9a8f84'][idx % 4],
              roofColor: ['#7b2f2a', '#5c2a2a', '#5a3a2d', '#6b3b3b'][idx % 4],
              windowLit: idx % 5 === 0,
              width: 1.55,
              depth: 1.35,
              height: 1.05,
              roofHeight: 0.7,
            }}
          />
          {idx % 3 === 0 && <Tree position={[0.9, 0.0, 0.6]} scale={0.9} />}
          {idx % 4 === 0 && <Tree position={[-0.8, 0.0, -0.6]} scale={0.75} />}
        </SnapToTerrain>
      ))}
      <SnapToTerrain terrainRef={terrainRef} position={[0.8, 0.12, -18]} yOffset={0.02}>
        <Well position={[0, 0, 0]} name="Community Handpump" />
      </SnapToTerrain>
    </group>
  )
}

export default function HumanImpactLayer({
  terrainRef,
  level = 6,
  isAIPredictionMode = false,
}: {
  terrainRef: React.RefObject<THREE.Mesh | null>
  level?: number
  isAIPredictionMode?: boolean
}) {
  return (
    <group>
      {/* Floodplain settlements (adds life; places houses near riverbanks) */}
      {level >= 4 && <VillageBanks terrainRef={terrainRef} />}

      {/* Industrial Zone - Major in National/State, Detailed in District/City */}
      {level < 5 && (
        <SnapToTerrain terrainRef={terrainRef} position={[4, 0.0, 15]} yOffset={0.05}>
          <Structure 
            position={[0, 0, 0]} 
            type="factory" 
            name={level < 3 ? "National Industrial Hub" : "District Processing Plant"} 
            isPolluting={true} 
          />
        </SnapToTerrain>
      )}
      
      {/* Residential Areas - Clustered in Meso, Individual in Micro */}
      {level >= 4 && (
        <>
          <SnapToTerrain terrainRef={terrainRef} position={[-6, 0, 10]} yOffset={0.05}>
            <Structure
              position={[0, 0, 0]}
              type="residential"
              name={level === 6 ? "House #12 - Gray Water" : "West Side Housing"}
              isPolluting={level === 6}
              showLabel={level === 6}
              variant={{ scale: 1.0, wallColor: '#a28a6a', roofColor: '#6b3b3b', windowLit: true }}
            />
          </SnapToTerrain>
          <SnapToTerrain terrainRef={terrainRef} position={[-8, 0, 11]} yOffset={0.05}>
            <Structure
              position={[0, 0, 0]}
              type="residential"
              name={level === 6 ? "House #14" : "Housing Cluster"}
              showLabel={false}
              variant={{ scale: 0.95, wallColor: '#9a8f84', roofColor: '#5a3a2d' }}
            />
          </SnapToTerrain>
        </>
      )}

      {/* City Specifics - Stormwater Drains */}
      {level === 5 && (
        <SnapToTerrain terrainRef={terrainRef} position={[2, 0, -5]} yOffset={0.05}>
          <group>
            <Structure position={[0, 0, 0]} type="factory" name="Sewage Treatment Plant" />
            {/* Outfall Pipe */}
            <group position={[-0.5, 0.2, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <mesh>
                <cylinderGeometry args={[0.3, 0.3, 2]} />
                <meshStandardMaterial color="#333" />
              </mesh>
            </group>
          </group>
        </SnapToTerrain>
      )}

      {/* Micro Watershed Specifics */}
      {level === 6 && (
        <SnapToTerrain terrainRef={terrainRef} position={[3, 0, -12]} yOffset={0.05}>
          <group>
            <Structure position={[0, 0, 0]} type="residential" name="Localized Contamination Source" isPolluting={true} />
            {/* Small creek outfall */}
            <group position={[-0.5, 0.1, 0]} rotation={[0, -Math.PI / 2, 0.5]}>
              <mesh>
                <cylinderGeometry args={[0.1, 0.1, 1]} />
                <meshStandardMaterial color="#555" />
              </mesh>
            </group>
          </group>
        </SnapToTerrain>
      )}
      
      {/* Agricultural Fields - Visible in most levels but varying detail */}
      {level < 6 && (
        <>
          <SnapToTerrain terrainRef={terrainRef} position={[10, 0, -5]} yOffset={0.02}>
            <Structure position={[0, 0, 0]} type="agriculture" name="Sector 4 Agri-Hub" />
          </SnapToTerrain>
          <SnapToTerrain terrainRef={terrainRef} position={[12, 0, 2]} yOffset={0.02}>
            <Structure position={[0, 0, 0]} type="agriculture" name="Sector 5 Agri-Hub" />
          </SnapToTerrain>
        </>
      )}
    </group>
  )
}

