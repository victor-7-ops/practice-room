'use client'
import { useEffect, useState } from 'react'
import { profile } from '../content/profile'
import { heroV2 } from '../content/v2'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 flex w-full items-center justify-between px-6 py-4 transition-all duration-300 md:px-10"
      style={
        scrolled
          ? {
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              backgroundColor: 'rgba(11,13,16,0.75)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }
          : {}
      }
    >
      <a
        href="#"
        className="text-sm font-black uppercase tracking-[0.2em] text-mist/70 transition-opacity duration-200 hover:text-mist"
      >
        {profile.name.split(' ')[0]}
      </a>

      <div className="hidden items-center gap-8 md:flex">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium uppercase tracking-wider text-mist transition-opacity duration-200 hover:opacity-70"
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href="/discovery"
        className="rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider text-ink"
        style={{
          background:
            'linear-gradient(123deg, #1A0E08 7%, #FF4D1C 37%, #FF9E2C 72%, #FFD166 100%)',
        }}
      >
        {heroV2.ctaPrimary}
      </a>
    </nav>
  )
}
