import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '../../../src/components/Navbar'
import Footer from '../../../src/components/Footer'
import FadeIn from '../../../src/components/FadeIn'
import { featuredProjects, opsAgentCaseStudy } from '../../../src/content/v2'

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = featuredProjects.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: project.name,
    description: project.outcome,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = featuredProjects.find((p) => p.slug === slug)
  if (!project) notFound()

  const caseStudy = slug === opsAgentCaseStudy.slug ? opsAgentCaseStudy : null

  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            {project.category}
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="hero-heading mt-3" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
            {project.name}
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-6 text-base font-light text-mist/70">{project.outcome}</p>
        </FadeIn>

        {caseStudy && (
          <FadeIn delay={0.3}>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {caseStudy.metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-mist/10 bg-ink-2 p-6 text-center">
                  <p className="font-black text-gold" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)' }}>
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-widest text-mist/60">{metric.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm font-light text-mist/70">{caseStudy.narrative}</p>
          </FadeIn>
        )}

        <FadeIn delay={0.4}>
          <div className="mt-10">
            <h2 className="text-xs font-bold uppercase tracking-widest text-mist/60">Stack</h2>
            <p className="mt-2 text-sm text-mist/70">{project.stack.join(', ')}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="mt-10 flex gap-4">
            <a href={project.liveUrl} className="text-sm font-bold uppercase tracking-widest text-amber hover:text-gold">
              Live →
            </a>
            <a href={project.repoUrl} className="text-sm font-bold uppercase tracking-widest text-amber hover:text-gold">
              Repo →
            </a>
          </div>
        </FadeIn>
      </section>
      <Footer />
    </main>
  )
}
