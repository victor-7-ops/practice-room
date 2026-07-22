import { proofStrip, differentiator } from '../content/v2'
import FadeIn from './FadeIn'

export default function ProofStrip() {
  return (
    <section className="border-y border-mist/10 px-6 py-14 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {proofStrip.map((cell, i) => (
          <FadeIn key={cell.label} delay={i * 0.05}>
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-amber">{cell.label}</p>
              <p className="mt-2 text-sm text-mist/80">{cell.value}</p>
            </div>
          </FadeIn>
        ))}
      </div>
      <FadeIn delay={0.2}>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-mist/60">{differentiator}</p>
      </FadeIn>
    </section>
  )
}
