'use client'
import { forwardRef, useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { profile } from '../content/profile'
import type { MarqueeItem } from '../content/profile'
import Placeholder from './Placeholder'

const MarqueeRow = forwardRef<
  HTMLDivElement,
  { items: MarqueeItem[]; label: string; accent: string }
>(function MarqueeRow({ items, label, accent }, ref) {
  return (
    <div className="mb-8">
      <p className="mb-2 px-6 text-xs tracking-[0.3em] md:px-10" style={{ color: accent }}>
        {label}
      </p>
      <div ref={ref} className="flex gap-3" style={{ willChange: 'transform' }}>
        {items.map((item) =>
          item.src ? (
            <img
              key={item.label}
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="h-[270px] w-[420px] flex-shrink-0 rounded-2xl object-cover"
            />
          ) : (
            <Placeholder
              key={item.label}
              label={item.label}
              className="h-[270px] w-[420px] flex-shrink-0 rounded-2xl"
            />
          ),
        )}
      </div>
    </div>
  )
})

export default function Marquee() {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    let raf = 0
    const update = () => {
      raf = 0
      const el = sectionRef.current
      if (!el) return
      const base = (window.scrollY - el.offsetTop + window.innerHeight) * 0.3
      if (row1Ref.current) row1Ref.current.style.transform = `translateX(${base - 200}px)`
      if (row2Ref.current) row2Ref.current.style.transform = `translateX(${-(base - 200)}px)`
    }
    const onScroll = () => {
      if (raf === 0) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="music"
      aria-label="Work and life in motion"
      className="overflow-hidden py-16"
    >
      <MarqueeRow ref={row1Ref} items={profile.marqueeRow1} label="// SHIPPED" accent="#FF4D1C" />
      <MarqueeRow ref={row2Ref} items={profile.marqueeRow2} label="// LIVED" accent="#FFD166" />
    </section>
  )
}
