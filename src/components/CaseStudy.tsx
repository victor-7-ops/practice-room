import { opsAgentCaseStudy } from '../content/v2'
import FadeIn from './FadeIn'

export default function CaseStudy() {
  return (
    <section id="case-study" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber">
            {opsAgentCaseStudy.eyebrow}
          </p>
        </FadeIn>
        <FadeIn delay={0.1} y={30}>
          <h2
            className="hero-heading mt-4"
            style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
          >
            {opsAgentCaseStudy.headline}
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-6 max-w-2xl text-sm font-light text-mist/70 sm:text-base">
            {opsAgentCaseStudy.narrative}
          </p>
        </FadeIn>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {opsAgentCaseStudy.metrics.map((metric, i) => (
            <FadeIn key={metric.label} delay={0.3 + i * 0.1}>
              <div className="rounded-2xl border border-mist/10 bg-ink-2 p-6 text-center">
                <p className="font-black text-gold" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
                  {metric.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-mist/60">{metric.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.6}>
          <a
            href={`/project/${opsAgentCaseStudy.slug}`}
            className="mt-8 inline-block text-sm font-bold uppercase tracking-widest text-amber hover:text-gold"
          >
            {opsAgentCaseStudy.ctaLabel}
          </a>
        </FadeIn>
      </div>
    </section>
  )
}
