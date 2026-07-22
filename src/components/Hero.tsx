'use client'
import { heroV2 } from '../content/v2'
import FadeIn from './FadeIn'
import Navbar from './Navbar'
import CommitGraph from './CommitGraph'
import AgentDemo from './AgentDemo'

export default function Hero() {
  return (
    <header className="flex min-h-screen flex-col">
      <FadeIn delay={0} y={-20}>
        <Navbar />
      </FadeIn>

      {/* ember glow bloom behind hero text */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '10%',
          left: '-10%',
          width: '60vw',
          height: '60vw',
          maxWidth: '700px',
          maxHeight: '700px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,77,28,0.12) 0%, rgba(255,158,44,0.06) 40%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div className="grid flex-1 grid-cols-1 items-center gap-10 px-6 py-12 md:px-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative">
          <CommitGraph />
          <div className="relative z-10">
            {/* Headline/subhead render immediately — no FadeIn — this is the LCP element and must not wait on hydration + IntersectionObserver. */}
            <h1>
              <span
                className="hero-heading block font-black leading-[0.95]"
                style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)' }}
              >
                {heroV2.headline}
              </span>
            </h1>
            <p className="mt-6 max-w-md font-light text-mist">{heroV2.subhead}</p>
            <FadeIn delay={0.1}>
              <p className="mt-6 text-[0.65rem] uppercase tracking-[0.25em] text-amber sm:text-xs">
                {heroV2.trustLine}
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/discovery"
                  className="inline-block rounded-full px-8 py-3.5 font-medium uppercase tracking-wider text-ink transition-transform duration-200 hover:scale-105"
                  style={{
                    background:
                      'linear-gradient(123deg, #1A0E08 7%, #FF4D1C 37%, #FF9E2C 72%, #FFD166 100%)',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                >
                  {heroV2.ctaPrimary}
                </a>
                <a
                  href="/work"
                  className="inline-block rounded-full border-2 border-mist px-5 py-2 text-xs font-medium uppercase tracking-wider text-mist transition-colors duration-200 hover:bg-mist hover:text-ink sm:px-6 sm:py-2.5 sm:text-sm"
                >
                  {heroV2.ctaGhost}
                </a>
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.3} y={30} className="h-full">
          <AgentDemo />
        </FadeIn>
      </div>
    </header>
  )
}
