import { testimonial } from '../content/v2'
import FadeIn from './FadeIn'

export default function TestimonialCard() {
  if (testimonial.isPlaceholder) {
    return (
      <section className="px-6 py-16 md:px-10">
        <FadeIn>
          <div
            className="mx-auto max-w-2xl rounded-2xl border border-dashed border-mist/20 p-8 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(255,77,28,0.08) 0%, rgba(255,158,44,0.05) 100%)',
            }}
          >
            <p className="text-xs uppercase tracking-widest text-mist/40">
              TODO: testimonial pending client response
            </p>
          </div>
        </FadeIn>
      </section>
    )
  }

  return (
    <section className="px-6 py-16 md:px-10">
      <FadeIn>
        <blockquote className="mx-auto max-w-2xl rounded-2xl border border-mist/10 bg-ink-2 p-8 text-center">
          <p className="text-lg font-light text-mist">&ldquo;{testimonial.quote}&rdquo;</p>
          <footer className="mt-4 text-sm text-mist/60">
            {testimonial.name}, {testimonial.title} · {testimonial.company}
          </footer>
        </blockquote>
      </FadeIn>
    </section>
  )
}
