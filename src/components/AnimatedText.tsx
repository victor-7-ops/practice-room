'use client'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'

function Char({
  char,
  progress,
  range,
}: {
  char: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return <motion.span style={{ opacity }}>{char}</motion.span>
}

interface AnimatedTextProps {
  text: string
  className?: string
}

/** Character-by-character scroll reveal, opacity 0.2 → 1. */
export default function AnimatedText({ text, className }: AnimatedTextProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  if (reduced) {
    return <p className={className}>{text}</p>
  }

  const chars = text.split('')
  return (
    <p ref={ref} className={className} role="text" aria-label={text}>
      <span aria-hidden="true">
        {chars.map((char, i) => (
          <Char
            key={i}
            char={char}
            progress={scrollYProgress}
            range={[i / chars.length, Math.min(1, (i + 1) / chars.length)]}
          />
        ))}
      </span>
    </p>
  )
}
