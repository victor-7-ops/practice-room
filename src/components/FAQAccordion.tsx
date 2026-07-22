'use client'
import { useState } from 'react'
import { faq } from '../content/v2'
import FadeIn from './FadeIn'

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <h2 className="hero-heading mx-auto max-w-3xl text-center" style={{ fontSize: 'clamp(1.8rem, 5vw, 3.2rem)' }}>
        FAQ
      </h2>
      <div className="mx-auto mt-12 max-w-2xl divide-y divide-mist/10">
        {faq.map((item, i) => {
          const open = openIndex === i
          return (
            <FadeIn key={item.question} delay={i * 0.03}>
              <div>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  className="flex w-full items-center justify-between py-5 text-left text-sm font-bold uppercase tracking-wide text-mist"
                >
                  {item.question}
                  <span className="ml-4 text-amber" aria-hidden="true">
                    {open ? '−' : '+'}
                  </span>
                </button>
                {open && (
                  <p
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className="pb-5 text-sm font-light text-mist/70"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            </FadeIn>
          )
        })}
      </div>
    </section>
  )
}
