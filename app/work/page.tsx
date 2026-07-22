import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../../src/components/Navbar'
import Footer from '../../src/components/Footer'
import FadeIn from '../../src/components/FadeIn'
import IndexFilter from '../../src/components/IndexFilter'
import { featuredProjects, indexItems } from '../../src/content/v2'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Featured projects and shipped work — AI automation, products, and infrastructure.',
}

export default function WorkPage() {
  return (
    <main>
      <Navbar />
      <section className="px-6 py-16 md:px-10 md:py-24">
        <FadeIn>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
            WORK
          </h1>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.05} y={30}>
              <Link
                href={`/project/${project.slug}`}
                className="block h-full rounded-2xl border border-mist/10 bg-ink-2 p-6 transition-colors hover:border-amber/40"
              >
                <p className="font-mono text-xs text-mist/40">{project.number}</p>
                <h2 className="mt-2 text-xl font-bold uppercase tracking-tight text-mist">
                  {project.name}
                </h2>
                <p className="mt-1 text-xs uppercase tracking-widest text-amber">
                  {project.category}
                </p>
                <p className="mt-3 text-sm font-light text-mist/70">{project.outcome}</p>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <h2 className="mt-20 text-sm font-bold uppercase tracking-widest text-mist/60">
            Everything else
          </h2>
        </FadeIn>
        <div className="mt-6">
          <IndexFilter items={indexItems} />
        </div>
      </section>
      <Footer />
    </main>
  )
}
