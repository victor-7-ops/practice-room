'use client'
import { Suspense, lazy, useState } from 'react'

const PracticeRoom = lazy(() => import('../three/PracticeRoom'))

interface HeroVisualProps {
  onObjectSelect?: (sectionId: string) => void
}

function FallbackCard() {
  return (
    <div
      className="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden rounded-3xl border border-mist/10 lg:min-h-[480px]"
      style={{
        background:
          'radial-gradient(ellipse at center, rgba(255,77,28,0.18) 0%, rgba(11,13,16,0) 70%)',
      }}
    >
      <div className="text-center">
        <div
          className="mx-auto mb-4 h-24 w-24 rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,77,28,0.5) 0%, rgba(255,158,44,0.35) 100%)',
          }}
        />
        <p className="text-xs uppercase tracking-[0.3em] text-mist/60">The Practice Room</p>
      </div>
    </div>
  )
}

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function shouldEnable3D(): boolean {
  if (typeof window === 'undefined') return false
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const smallViewport = window.innerWidth < 640
  const lowEnd = navigator.hardwareConcurrency <= 2
  return !reduced && !smallViewport && !lowEnd && webglAvailable()
}

/** Renders the 3D Practice Room when capable; static fallback otherwise (Rule 2). */
export default function HeroVisual({ onObjectSelect }: HeroVisualProps) {
  const [enable3D] = useState(shouldEnable3D)

  if (!enable3D) {
    return <FallbackCard />
  }

  return (
    <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-3xl lg:min-h-[480px]">
      <Suspense fallback={<FallbackCard />}>
        <PracticeRoom onObjectSelect={onObjectSelect ?? (() => undefined)} />
      </Suspense>
    </div>
  )
}
