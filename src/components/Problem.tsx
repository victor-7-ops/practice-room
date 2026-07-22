import { problemSection } from '../content/v2'
import FadeIn from './FadeIn'

export default function Problem() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <FadeIn y={30}>
        <h2
          className="hero-heading mx-auto max-w-3xl text-center"
          style={{ fontSize: 'clamp(1.8rem, 5vw, 3.2rem)' }}
        >
          {problemSection.headline}
        </h2>
      </FadeIn>
      <FadeIn delay={0.1}>
        <ul className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          {problemSection.bullets.map((bullet) => (
            <li
              key={bullet}
              className="rounded-2xl border border-mist/10 bg-ink-2 px-5 py-4 text-sm text-mist/80"
            >
              {bullet}
            </li>
          ))}
        </ul>
      </FadeIn>
    </section>
  )
}
