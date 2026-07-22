'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { profile } from '../content/profile'
import { heroV2 } from '../content/v2'

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/work' },
  { label: 'Process', href: '/#process' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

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
      <Link
        href="/"
        className="text-sm font-black uppercase tracking-[0.2em] text-mist/70 transition-opacity duration-200 hover:text-mist"
      >
        {profile.name.split(' ')[0]}
      </Link>

      <div className="hidden items-center gap-8 md:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium uppercase tracking-wider text-mist transition-opacity duration-200 hover:opacity-70"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/discovery"
          className="rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider text-ink"
          style={{
            background:
              'linear-gradient(123deg, #1A0E08 7%, #FF4D1C 37%, #FF9E2C 72%, #FFD166 100%)',
          }}
        >
          {heroV2.ctaPrimary}
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className="h-0.5 w-5 bg-mist transition-transform duration-200"
            style={menuOpen ? { transform: 'translateY(4px) rotate(45deg)' } : undefined}
          />
          <span
            className="h-0.5 w-5 bg-mist transition-transform duration-200"
            style={menuOpen ? { transform: 'translateY(-4px) rotate(-45deg)' } : undefined}
          />
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute left-0 top-full flex w-full flex-col gap-1 border-t border-mist/10 bg-ink px-6 py-4 md:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm font-medium uppercase tracking-wider text-mist"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
