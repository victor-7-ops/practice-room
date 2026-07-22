'use client'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile, disciplineAccent } from '../content/profile'
import type { Project } from '../content/profile'
import GhostButton from './GhostButton'
import Placeholder from './Placeholder'
import MiniCalendar from './MiniCalendar'
import CourtPing from './CourtPing'
import GameplayGif from './GameplayGif'

function InteractiveSlot({ project }: { project: Project }) {
  switch (project.interaction) {
    case 'mini-calendar':
      return <MiniCalendar />
    case 'court-ping':
      return <CourtPing />
    case 'gameplay-gif':
      return <GameplayGif />
  }
}

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0.8, 1], [1, targetScale])
  const accent = disciplineAccent[project.discipline]

  return (
    <div ref={ref} className="h-[85vh]">
      <motion.article
        className="sticky rounded-[40px] border-2 border-mist bg-ink p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        style={{
          top: `calc(6rem + ${index * 28}px)`,
          scale: reduced ? 1 : scale,
        }}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="text-2xl font-black text-mist/40 sm:text-3xl">{project.number}</span>
            <div>
              <span
                className="block text-xs uppercase tracking-[0.25em]"
                style={{ color: accent }}
              >
                {project.category}
              </span>
              <h3 className="text-2xl font-black uppercase sm:text-4xl">{project.name}</h3>
            </div>
          </div>
          <GhostButton label={project.buttonLabel} url={project.url} />
        </div>

        <div className="grid grid-cols-[40fr_60fr] gap-3">
          <div className="flex flex-col gap-3">
            <div style={{ height: 'clamp(130px, 16vw, 230px)' }}>
              <InteractiveSlot project={project} />
            </div>
            <div style={{ height: 'clamp(160px, 22vw, 340px)' }}>
              {project.images[0]?.src ? (
                <img
                  src={project.images[0].src}
                  alt={project.images[0].alt}
                  loading="lazy"
                  className="h-full w-full rounded-2xl object-cover"
                />
              ) : (
                <Placeholder
                  label={project.images[0]?.label ?? `${project.name} image`}
                  className="h-full w-full rounded-2xl"
                />
              )}
            </div>
          </div>
          <div style={{ height: 'calc(clamp(130px, 16vw, 230px) + clamp(160px, 22vw, 340px) + 0.75rem)' }}>
            {project.images[1]?.src ? (
              <img
                src={project.images[1].src}
                alt={project.images[1].alt}
                loading="lazy"
                className="h-full w-full rounded-2xl object-cover"
              />
            ) : (
              <Placeholder
                label={project.images[1]?.label ?? `${project.name} image`}
                className="h-full w-full rounded-2xl"
              />
            )}
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="work"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <h2
        className="hero-heading mb-16 text-center"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        PROJECTS
      </h2>
      <div className="mx-auto max-w-6xl">
        {profile.projects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={i}
            total={profile.projects.length}
          />
        ))}
      </div>
    </section>
  )
}
