import { services } from '../content/v2'
import FadeIn from './FadeIn'

export default function ServicesGrid() {
  return (
    <section id="services" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
        {services.map((service, i) => (
          <FadeIn key={service.heading} delay={i * 0.08} y={30}>
            <div className="h-full rounded-2xl border border-mist/10 bg-ink-2 p-6">
              <h3 className="text-lg font-bold uppercase tracking-tight text-mist">
                {service.heading}
              </h3>
              <p className="mt-3 text-sm font-light text-mist/70">{service.body}</p>
              <a
                href={`/project/${service.proofSlug}`}
                className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-amber hover:text-gold"
              >
                {service.proofLabel} →
              </a>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
