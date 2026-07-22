'use client'
import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { courtNames } from '../content/profile'

const DOT_POSITIONS: { top: string; left: string }[] = [
  { top: '20%', left: '30%' },
  { top: '35%', left: '65%' },
  { top: '55%', left: '25%' },
  { top: '65%', left: '70%' },
  { top: '80%', left: '45%' },
]

/** Abstract Cebu mini-map for the PickleSpace card — pulsing court dots with tooltips. */
export default function CourtPing() {
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-mist/10 bg-ink">
      {/* abstract street grid */}
      <div aria-hidden="true" className="absolute inset-0 opacity-20">
        <div className="absolute left-[15%] top-0 h-full w-px rotate-6 bg-mist/40" />
        <div className="absolute left-[45%] top-0 h-full w-px -rotate-3 bg-mist/40" />
        <div className="absolute left-[75%] top-0 h-full w-px rotate-12 bg-mist/40" />
        <div className="absolute left-0 top-[30%] h-px w-full rotate-2 bg-mist/40" />
        <div className="absolute left-0 top-[60%] h-px w-full -rotate-3 bg-mist/40" />
        <div className="absolute left-0 top-[85%] h-px w-full rotate-1 bg-mist/40" />
      </div>

      {DOT_POSITIONS.map((pos, i) => (
        <button
          key={courtNames[i]}
          type="button"
          aria-label={courtNames[i]}
          className="absolute z-10 h-3 w-3 rounded-full bg-amber"
          style={{
            top: pos.top,
            left: pos.left,
            animation: reduced ? undefined : `court-pulse 2.5s ease-in-out ${i * 0.5}s infinite`,
          }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered(i)}
          onBlur={() => setHovered(null)}
        >
          {hovered === i && (
            <span className="absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber/40 bg-ink px-2 py-0.5 text-[0.55rem] text-mist">
              {courtNames[i]}
            </span>
          )}
        </button>
      ))}

      <style>{`
        @keyframes court-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255,158,44,0.5); }
          50% { box-shadow: 0 0 0 10px rgba(255,158,44,0); }
        }
      `}</style>
    </div>
  )
}
