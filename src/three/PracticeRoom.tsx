'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const INK = '#0B0D10'
const EMBER = '#FF4D1C'
const AMBER = '#FF9E2C'
const GOLD = '#FFD166'
const COOL_RED = '#FF3B3B'

interface RoomObjectDef {
  id: string
  sectionId: string
  label: string
  accent: string
  position: [number, number, number]
  rotationY?: number
}

const OBJECT_DEFS: RoomObjectDef[] = [
  { id: 'drums', sectionId: '#music', label: 'DRUMMER — KIDZ THESE DAYS', accent: GOLD, position: [-1.7, 0.15, -1.2] },
  { id: 'monitor', sectionId: '#work', label: 'FULL-STACK DEV', accent: EMBER, position: [1.4, 0.15, -1.5], rotationY: -0.5 },
  { id: 'shoes', sectionId: '#about', label: '70.3 IN TRAINING', accent: COOL_RED, position: [0.2, 0.15, 1.8], rotationY: 0.6 },
  { id: 'bike', sectionId: '#about', label: 'LONG RIDES', accent: COOL_RED, position: [-2.0, 0.15, 1.0], rotationY: 1.2 },
  { id: 'paddle', sectionId: '#work', label: 'PICKLESPACE', accent: AMBER, position: [1.9, 0.15, 0.6], rotationY: 0.3 },
  { id: 'controller', sectionId: '#work', label: 'ROUTEMASTER — GODOT', accent: GOLD, position: [0.9, 0.15, 1.6], rotationY: -0.4 },
  { id: 'console', sectionId: '#music', label: 'MIXING & RELEASES', accent: GOLD, position: [-0.3, 0.15, -1.9], rotationY: 0.2 },
]

function ObjectShapes({ id, accent }: { id: string; accent: string }) {
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#4A5058', roughness: 0.6, metalness: 0.3 }),
    [],
  )
  const accentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: accent,
        roughness: 0.4,
        metalness: 0.4,
        emissive: new THREE.Color(accent),
        emissiveIntensity: 0.15,
      }),
    [accent],
  )

  switch (id) {
    case 'drums':
      return (
        <group>
          {/* kick */}
          <mesh material={accentMat} position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.3, 24]} />
          </mesh>
          {/* toms */}
          <mesh material={mat} position={[-0.18, 0.62, 0]} rotation={[0.3, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.14, 20]} />
          </mesh>
          <mesh material={mat} position={[0.18, 0.62, 0]} rotation={[0.3, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.14, 20]} />
          </mesh>
          {/* snare */}
          <mesh material={mat} position={[-0.42, 0.42, 0.25]}>
            <cylinderGeometry args={[0.14, 0.14, 0.1, 20]} />
          </mesh>
          {/* cymbals + stands */}
          {[-0.55, 0.55].map((x) => (
            <group key={x} position={[x, 0, 0.1]}>
              <mesh material={mat} position={[0, 0.4, 0]}>
                <cylinderGeometry args={[0.015, 0.015, 0.8, 8]} />
              </mesh>
              <mesh material={accentMat} position={[0, 0.82, 0]} rotation={[0.1, 0, 0.05]}>
                <cylinderGeometry args={[0.2, 0.2, 0.015, 24]} />
              </mesh>
            </group>
          ))}
        </group>
      )
    case 'monitor':
      return (
        <group>
          <mesh material={mat} position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.06, 0.12, 0.5, 12]} />
          </mesh>
          <mesh material={mat} position={[0, 0.62, 0]}>
            <boxGeometry args={[0.9, 0.55, 0.06]} />
          </mesh>
          {/* screen face with code lines */}
          <mesh position={[0, 0.62, 0.035]}>
            <planeGeometry args={[0.82, 0.47]} />
            <meshStandardMaterial color="#101418" />
          </mesh>
          {[0.15, 0.07, -0.01, -0.09, -0.17].map((y, i) => (
            <mesh key={y} position={[i % 2 === 0 ? -0.1 : 0.05, 0.62 + y, 0.04]}>
              <planeGeometry args={[i % 2 === 0 ? 0.5 : 0.35, 0.025]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? EMBER : AMBER}
                emissive={i % 2 === 0 ? EMBER : AMBER}
                emissiveIntensity={0.8}
              />
            </mesh>
          ))}
        </group>
      )
    case 'shoes':
      return (
        <group>
          {[-0.16, 0.16].map((x, i) => (
            <group key={x} position={[x, 0.08, 0]} rotation={[0, i === 0 ? 0.15 : -0.1, 0]}>
              <mesh material={accentMat} scale={[1.6, 0.5, 0.55]}>
                <boxGeometry args={[0.3, 0.3, 0.3]} />
              </mesh>
              <mesh material={mat} position={[0.24, 0.02, 0]} scale={[0.8, 0.8, 0.9]}>
                <sphereGeometry args={[0.09, 14, 14]} />
              </mesh>
            </group>
          ))}
        </group>
      )
    case 'bike':
      return (
        <group scale={0.8}>
          {[-0.45, 0.45].map((x) => (
            <mesh key={x} material={mat} position={[x, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.28, 0.03, 10, 28]} />
            </mesh>
          ))}
          {/* frame triangle */}
          <mesh material={accentMat} position={[-0.1, 0.45, 0]} rotation={[0, 0, 0.9]}>
            <cylinderGeometry args={[0.025, 0.025, 0.55, 8]} />
          </mesh>
          <mesh material={accentMat} position={[0.15, 0.45, 0]} rotation={[0, 0, -0.9]}>
            <cylinderGeometry args={[0.025, 0.025, 0.55, 8]} />
          </mesh>
          <mesh material={accentMat} position={[0, 0.32, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.025, 0.025, 0.7, 8]} />
          </mesh>
          {/* saddle */}
          <mesh material={mat} position={[-0.28, 0.68, 0]}>
            <boxGeometry args={[0.18, 0.05, 0.08]} />
          </mesh>
        </group>
      )
    case 'paddle':
      return (
        <group rotation={[0.2, 0, 0.3]}>
          <mesh material={accentMat} position={[0, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.04, 24]} />
          </mesh>
          <mesh material={mat} position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.3, 10]} />
          </mesh>
          <mesh material={accentMat} position={[0.35, 0.1, 0.1]}>
            <sphereGeometry args={[0.08, 14, 14]} />
          </mesh>
        </group>
      )
    case 'controller':
      return (
        <group rotation={[0.4, 0, 0]}>
          <mesh material={accentMat} position={[0, 0.12, 0]}>
            <boxGeometry args={[0.5, 0.12, 0.3] } />
          </mesh>
          {[-0.22, 0.22].map((x) => (
            <mesh key={x} material={mat} position={[x, 0.08, 0.12]} rotation={[1.2, 0, 0]}>
              <cylinderGeometry args={[0.07, 0.08, 0.25, 12]} />
            </mesh>
          ))}
          {[
            [0.12, 0.05],
            [0.18, -0.02],
            [-0.12, 0.02],
            [-0.16, -0.05],
          ].map(([x, z]) => (
            <mesh key={`${x}-${z}`} material={mat} position={[x, 0.19, z]}>
              <sphereGeometry args={[0.025, 10, 10]} />
            </mesh>
          ))}
        </group>
      )
    case 'console':
      return (
        <group>
          <mesh material={mat} position={[0, 0.12, 0]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.8, 0.12, 0.5]} />
          </mesh>
          {Array.from({ length: 3 }).map((_, row) =>
            Array.from({ length: 6 }).map((_, col) => (
              <mesh
                key={`${row}-${col}`}
                material={accentMat}
                position={[-0.3 + col * 0.12, 0.2 + row * 0.035, -0.12 + row * 0.14]}
              >
                <cylinderGeometry args={[0.018, 0.018, 0.03, 8]} />
              </mesh>
            )),
          )}
          {Array.from({ length: 4 }).map((_, i) => (
            <mesh key={i} material={mat} position={[-0.25 + i * 0.16, 0.21, 0.12]}>
              <boxGeometry args={[0.02, 0.04, 0.08]} />
            </mesh>
          ))}
        </group>
      )
    default:
      return null
  }
}

interface RoomObjectProps {
  def: RoomObjectDef
  index: number
  startTime: React.RefObject<number | null>
  bouncing: boolean
  onSelect: (sectionId: string) => void
  onInteract: () => void
}

function RoomObject({ def, index, startTime, bouncing, onSelect, onInteract }: RoomObjectProps) {
  const group = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const pulse = useRef(0)
  const lastTap = useRef<string | null>(null)

  useFrame((state, delta) => {
    const g = group.current
    const n = inner.current
    if (!g || !n) return

    // entry: scale in from 0 with 80ms stagger
    const elapsed = state.clock.elapsedTime - (startTime.current ?? 0) - index * 0.08
    const entry = THREE.MathUtils.clamp(elapsed * 2.5, 0, 1)
    const eased = 1 - Math.pow(1 - entry, 3)

    // click pulse decays back to 1
    pulse.current = Math.max(0, pulse.current - delta * 4)
    const pulseScale = 1 + pulse.current * 0.15
    g.scale.setScalar(eased * pulseScale)

    // hover lift (spring-ish lerp) + idle bounce
    const bounce = bouncing ? Math.abs(Math.sin(state.clock.elapsedTime * 5)) * 0.12 : 0
    const targetY = (hovered ? 0.25 : 0) + bounce
    n.position.y = THREE.MathUtils.lerp(n.position.y, targetY, delta * 8)

    // emissive glow ramp
    n.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
        if (child.material.emissiveIntensity > 0) {
          child.material.emissiveIntensity = THREE.MathUtils.lerp(
            child.material.emissiveIntensity,
            hovered ? 0.9 : 0.15,
            delta * 6,
          )
        }
      }
    })
  })

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  return (
    <group
      ref={group}
      position={def.position}
      rotation={[0, def.rotationY ?? 0, 0]}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
        onInteract()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = 'auto'
      }}
      onClick={(e) => {
        e.stopPropagation()
        onInteract()
        // touch: first tap shows label, second tap navigates
        if (isTouch && lastTap.current !== def.id) {
          lastTap.current = def.id
          setHovered(true)
          return
        }
        pulse.current = 1
        window.setTimeout(() => onSelect(def.sectionId), 180)
      }}
    >
      <group ref={inner}>
        <ObjectShapes id={def.id} accent={def.accent} />
        {hovered && (
          <Html position={[0, 1.1, 0]} center distanceFactor={6} style={{ pointerEvents: 'none' }}>
            <div
              style={{
                whiteSpace: 'nowrap',
                padding: '4px 12px',
                borderRadius: '999px',
                border: `1px solid ${def.accent}`,
                background: 'rgba(11,13,16,0.9)',
                color: '#E3E8EC',
                fontSize: '11px',
                letterSpacing: '0.15em',
                fontFamily: 'Kanit, sans-serif',
              }}
            >
              {def.label}
            </div>
          </Html>
        )}
      </group>
    </group>
  )
}

function Platform() {
  return (
    <group>
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[6, 0.3, 6]} />
        <meshStandardMaterial color="#23272E" roughness={0.8} metalness={0.2} />
      </mesh>
      {/* glowing ember edge strip — sits inside the platform so only the sides show */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[6.04, 0.05, 6.04]} />
        <meshStandardMaterial color={EMBER} emissive={EMBER} emissiveIntensity={1.2} />
      </mesh>
    </group>
  )
}

function Scene({ onObjectSelect }: { onObjectSelect: (sectionId: string) => void }) {
  const orbitGroup = useRef<THREE.Group>(null)
  const dragging = useRef(false)
  const lastDragEnd = useRef(0)
  const lastInteraction = useRef(0)
  const [bounceId, setBounceId] = useState<string | null>(null)
  const startTime = useRef<number | null>(null)

  useFrame((state, delta) => {
    if (startTime.current === null) startTime.current = state.clock.elapsedTime
    const now = performance.now() / 1000

    // auto-orbit, paused while dragging and for 3s after
    if (orbitGroup.current && !dragging.current && now - lastDragEnd.current > 3) {
      orbitGroup.current.rotation.y += 0.05 * delta
    }

    // idle hint: after 4s without interaction, bounce a random object
    if (now - lastInteraction.current > 4) {
      lastInteraction.current = now
      const pick = OBJECT_DEFS[Math.floor(Math.random() * OBJECT_DEFS.length)]
      setBounceId(pick.id)
      window.setTimeout(() => setBounceId(null), 1200)
    }
  })

  const markInteraction = () => {
    lastInteraction.current = performance.now() / 1000
  }

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 5, 2]} intensity={1.0} color={AMBER} />
      <directionalLight position={[-5, 3, -4]} intensity={0.8} color="#7BA7C9" />
      <pointLight position={[0, 3, 0]} intensity={12} color="#FFE9C9" />

      <Float speed={1} rotationIntensity={0.05} floatIntensity={0.3}>
        <group ref={orbitGroup}>
          <Platform />
          {OBJECT_DEFS.map((def, i) => (
            <RoomObject
              key={def.id}
              def={def}
              index={i}
              startTime={startTime}
              bouncing={bounceId === def.id}
              onSelect={onObjectSelect}
              onInteract={markInteraction}
            />
          ))}
        </group>
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2 - 0.85}
        maxPolarAngle={Math.PI / 2 - 0.3}
        onStart={() => {
          dragging.current = true
        }}
        onEnd={() => {
          dragging.current = false
          lastDragEnd.current = performance.now() / 1000
        }}
      />
    </>
  )
}

interface PracticeRoomProps {
  onObjectSelect: (sectionId: string) => void
}

export default function PracticeRoom({ onObjectSelect }: PracticeRoomProps) {
  const wrapper = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = wrapper.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.05,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={wrapper} aria-hidden="true" className="h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [4, 3, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ camera, scene }) => {
          camera.lookAt(0, 0, 0)
          scene.fog = new THREE.Fog(INK, 9, 16)
        }}
        style={{ background: 'transparent' }}
      >
        <Scene onObjectSelect={onObjectSelect} />
      </Canvas>
    </div>
  )
}
