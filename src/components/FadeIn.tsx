'use client'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode, CSSProperties } from 'react'

interface FadeInProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/**
 * CSS-transition + native IntersectionObserver reveal — deliberately not framer-motion.
 * Used 30+ times across the page; framer-motion's motion.div + whileInView per instance
 * was measurably heavier on mainthread/TBT than a plain observer + CSS transition.
 * Reduced-motion duration override lives in globals.css (applies globally, not per-instance).
 */
export default function FadeIn({ children, delay = 0, y = 20, className }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- immediate reveal for reduced-motion users, gated on client-only media query
      setVisible(true)
      return
    }
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '-40px 0px', threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
    transitionProperty: 'opacity, transform',
    transitionDuration: '0.7s',
    transitionTimingFunction: 'cubic-bezier(0.21,0.47,0.32,0.98)',
    transitionDelay: `${delay}s`,
  }

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
