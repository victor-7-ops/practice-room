'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../content/profile'

export default function WhatIDo() {
  const reduced = useReducedMotion()

  return (
    <section
      id="capabilities"
      className="rounded-t-[40px] bg-white px-5 py-20 text-[#0B0D10] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <h2
        className="mb-16 text-center font-black uppercase sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        WHAT I DO
      </h2>

      <div className="mx-auto max-w-6xl">
        {profile.services.map((service, i) => (
          <motion.div
            key={service.name}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group relative grid grid-cols-[auto_1fr] items-start gap-6 border-b py-8 pl-4 transition-all duration-300 sm:gap-10 sm:py-10 sm:pl-6 md:py-12"
            style={{ borderColor: 'rgba(11,13,16,0.15)' }}
          >
            {/* ember accent stripe on hover */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-0 w-[3px] rounded-full bg-gradient-to-b from-[#FF4D1C] to-[#FF9E2C] transition-all duration-500 group-hover:h-full"
            />
            <span
              className="font-black leading-none transition-colors duration-300 group-hover:text-[#FF4D1C]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3
                className="font-medium uppercase"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {service.name}
              </h3>
              <p className="mt-2 max-w-2xl font-light opacity-60">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
