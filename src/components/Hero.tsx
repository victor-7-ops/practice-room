import { profile } from '../content/profile'
import FadeIn from './FadeIn'
import Navbar from './Navbar'
import ContactButton from './ContactButton'
import CommitGraph from './CommitGraph'
import HeroVisual from './HeroVisual'

function scrollToSection(sectionId: string) {
  document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <header className="flex min-h-screen flex-col">
      <FadeIn delay={0} y={-20}>
        <Navbar />
      </FadeIn>

      <div className="grid flex-1 grid-cols-1 items-center gap-10 px-6 py-12 md:px-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative">
          <CommitGraph />
          <div className="relative z-10">
            <FadeIn delay={0.1}>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-amber">
                {profile.eyebrow}
              </p>
            </FadeIn>
            <h1>
              <FadeIn delay={0.15} y={40}>
                <span
                  className="hero-heading block"
                  style={{ fontSize: 'clamp(2.5rem, 7vw, 6.5rem)' }}
                >
                  {profile.heroLine1}
                </span>
              </FadeIn>
              <FadeIn delay={0.25} y={40}>
                <span
                  className="hero-heading block font-black leading-none"
                  style={{ fontSize: 'clamp(4.5rem, 13vw, 12rem)' }}
                >
                  {profile.heroLine2}
                </span>
              </FadeIn>
            </h1>
            <FadeIn delay={0.35}>
              <p className="mt-6 max-w-md font-light uppercase tracking-wide text-mist">
                {profile.subtitle}
              </p>
            </FadeIn>
            <FadeIn delay={0.45}>
              <p className="mt-6 text-[0.65rem] tracking-[0.25em] text-amber sm:text-xs">
                {profile.statStrip.join(' · ')}
              </p>
            </FadeIn>
            <FadeIn delay={0.55}>
              <div className="mt-8">
                <ContactButton />
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.6} y={30} className="h-full">
          <HeroVisual onObjectSelect={scrollToSection} />
        </FadeIn>
      </div>
    </header>
  )
}
