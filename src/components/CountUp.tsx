'use client'
import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

interface CountUpProps {
  value: number
  suffix: string
  accent: string
  duration?: number
}

function formatValue(value: number, target: number): string {
  return Number.isInteger(target) ? String(Math.round(value)) : value.toFixed(1)
}

/** Counts from 0 to value on first viewport entry; reduced motion renders the final value. */
export default function CountUp({ value, suffix, accent, duration = 1.2 }: CountUpProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(reduced ? value : 0)

  useEffect(() => {
    if (reduced || !inView) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000))
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(value * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduced, value, duration])

  return (
    <span
      ref={ref}
      className="font-black"
      style={{ color: accent, fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
    >
      {formatValue(reduced ? value : display, value)}
      {suffix}
    </span>
  )
}
