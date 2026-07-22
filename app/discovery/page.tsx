import type { Metadata } from 'next'
import Navbar from '../../src/components/Navbar'
import Footer from '../../src/components/Footer'
import FadeIn from '../../src/components/FadeIn'
import { profile } from '../../src/content/profile'

export const metadata: Metadata = {
  title: 'Book a free call',
  description: 'Book a free discovery call to scope your automation or web project.',
}

export default function DiscoveryPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-2xl px-6 py-16 text-center md:py-24">
        <FadeIn>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
            BOOK A FREE CALL
          </h1>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mt-6 text-base font-light text-mist/70">
            15 minutes. Tell me what&rsquo;s eating your team&rsquo;s time — I&rsquo;ll tell you honestly whether it&rsquo;s
            worth automating.
          </p>
        </FadeIn>

        {/* TODO: replace with Cal.com embed once Victor's Cal.com account/username is set up (BUILDPLAN §7) */}
        <FadeIn delay={0.2}>
          <div
            className="mt-10 rounded-2xl border border-dashed border-mist/20 p-8"
            style={{
              background: 'linear-gradient(135deg, rgba(255,77,28,0.08) 0%, rgba(255,158,44,0.05) 100%)',
            }}
          >
            <p className="text-xs uppercase tracking-widest text-mist/40">
              TODO: Cal.com embed pending account setup
            </p>
            <a
              href={`mailto:${profile.email}?subject=Discovery call`}
              className="mt-6 inline-block rounded-full px-8 py-3.5 font-medium uppercase tracking-wider text-ink transition-transform duration-200 hover:scale-105"
              style={{
                background:
                  'linear-gradient(123deg, #1A0E08 7%, #FF4D1C 37%, #FF9E2C 72%, #FFD166 100%)',
                outline: '2px solid #FFFFFF',
                outlineOffset: '-3px',
              }}
            >
              Email me instead
            </a>
          </div>
        </FadeIn>
      </section>
      <Footer />
    </main>
  )
}
