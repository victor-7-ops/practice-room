'use client'
import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const ROWS = 7
const COLS = 26
const TONES = [
  'rgba(255,77,28,0.15)',
  'rgba(255,77,28,0.35)',
  'rgba(255,158,44,0.45)',
  'rgba(255,209,102,0.6)',
]

function randomTones(): number[] {
  return Array.from({ length: ROWS * COLS }, () => Math.floor(Math.random() * TONES.length))
}

/** Commit-graph backdrop behind the hero text — pure CSS grid, no canvas. */
export default function CommitGraph() {
  const reduced = useReducedMotion()
  const [tones, setTones] = useState<number[]>(() => new Array(ROWS * COLS).fill(0))

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- randomize only after mount to avoid SSR hydration mismatch
    setTones(randomTones())
    if (reduced) return
    const id = window.setInterval(() => {
      setTones((prev) => {
        const next = [...prev]
        const count = 3 + Math.floor(Math.random() * 3)
        for (let i = 0; i < count; i++) {
          const cell = Math.floor(Math.random() * next.length)
          next[cell] = Math.floor(Math.random() * TONES.length)
        }
        return next
      })
    }, 1200)
    return () => window.clearInterval(id)
  }, [reduced])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      style={{ opacity: 0.12 }}
    >
      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${COLS}, 8px)`, gridTemplateRows: `repeat(${ROWS}, 8px)` }}
      >
        {tones.map((tone, i) => (
          <div
            key={i}
            className="h-2 w-2 rounded-sm"
            style={{
              backgroundColor: TONES[tone],
              transition: reduced ? undefined : 'background-color 600ms ease',
            }}
          />
        ))}
      </div>
    </div>
  )
}
