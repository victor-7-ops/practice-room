'use client'
import { useEffect, useState } from 'react'
import { profile } from '../content/profile'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Music', href: '#music' },
  { label: 'Contact', href: '#contact' },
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

      <div className="flex items-center gap-6 md:gap-10">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium uppercase tracking-wider text-mist transition-opacity duration-200 hover:opacity-70 md:text-base"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
