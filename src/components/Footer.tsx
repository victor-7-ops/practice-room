import { GitBranch, Briefcase, Camera, Music2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { profile } from '../content/profile'
import type { SocialLink } from '../content/profile'
import ContactButton from './ContactButton'
import FadeIn from './FadeIn'

// lucide-react removed brand icons; swap in real brand SVGs in Phase 3
const iconMap: Record<SocialLink['name'], LucideIcon> = {
  GitHub: GitBranch,
  LinkedIn: Briefcase,
  Instagram: Camera,
  Spotify: Music2,
}

export default function Footer() {
  return (
    <footer id="contact" className="flex flex-col items-center px-6 py-20 text-center md:py-28">
      <FadeIn y={40}>
        <h2 className="hero-heading mb-10" style={{ fontSize: 'clamp(2rem, 8vw, 100px)' }}>
          {profile.footerHeading}
        </h2>
      </FadeIn>

      <ContactButton />

      <div className="mt-10 flex gap-6">
        {profile.socials.map((social) => {
          const Icon = iconMap[social.name]
          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="text-mist/60 transition-colors duration-200 hover:text-amber"
            >
              <Icon size={22} />
            </a>
          )
        })}
      </div>

      <p className="mt-12 text-xs text-mist/40">{profile.footerSmallPrint}</p>
    </footer>
  )
}
