'use client'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { profile } from '../content/profile'
import type { MarqueeItem } from '../content/profile'
import Placeholder from './Placeholder'

function MarqueeRow({
  items,
  label,
  accent,
  offset,
}: {
  items: MarqueeItem[]
  label: string
  accent: string
  offset: number
}) {
  return (
    <div className="mb-8">
      <p className="mb-2 px-6 text-xs tracking-[0.3em] md:px-10" style={{ color: accent }}>
        {label}
      </p>
      <div
        className="flex gap-3"
        style={{ transform: `translateX(${offset}px)`, willChange: 'transform' }}
      >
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
}

export default function Marquee() {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    if (reduced) return
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const sectionTop = el.offsetTop
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="music"
      aria-label="Work and life in motion"
      className="overflow-hidden py-16"
    >
      <MarqueeRow
        items={profile.marqueeRow1}
        label="// SHIPPED"
        accent="#FF4D1C"
        offset={reduced ? 0 : offset - 200}
      />
      <MarqueeRow
        items={profile.marqueeRow2}
        label="// LIVED"
        accent="#FFD166"
        offset={reduced ? 0 : -(offset - 200)}
      />
    </section>
  )
}
