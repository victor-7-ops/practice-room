'use client'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { processStages } from '../content/v2'

export default function ProcessTimeline() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  })
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" ref={ref} className="px-6 py-20 md:px-10 md:py-28">
      <h2 className="hero-heading mx-auto max-w-3xl text-center" style={{ fontSize: 'clamp(1.8rem, 5vw, 3.2rem)' }}>
        HOW IT WORKS
      </h2>
      <div className="relative mx-auto mt-14 max-w-2xl">
        <div className="absolute left-3 top-0 h-full w-px bg-mist/10" aria-hidden="true" />
        {!reduced && (
          <motion.div
            className="absolute left-3 top-0 w-px bg-ember"
            style={{ height }}
            aria-hidden="true"
          />
        )}
        <ol className="flex flex-col gap-10">
          {processStages.map((stage) => (
            <li key={stage.stage} className="relative pl-10">
              <span className="absolute left-0 top-1 h-6 w-6 rounded-full border-2 border-ember bg-ink" />
              <h3 className="text-sm font-bold uppercase tracking-widest text-mist">{stage.stage}</h3>
              <p className="mt-1 text-sm font-light text-mist/60">{stage.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
