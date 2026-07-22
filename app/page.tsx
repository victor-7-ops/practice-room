import Hero from '../src/components/Hero'
import Problem from '../src/components/Problem'
import Marquee from '../src/components/Marquee'
import ProofStrip from '../src/components/ProofStrip'
import ServicesGrid from '../src/components/ServicesGrid'
import CaseStudy from '../src/components/CaseStudy'
import TestimonialCard from '../src/components/TestimonialCard'
import About from '../src/components/About'
import WhatIDo from '../src/components/WhatIDo'
import Projects from '../src/components/Projects'
import ProcessTimeline from '../src/components/ProcessTimeline'
import FAQAccordion from '../src/components/FAQAccordion'
import Footer from '../src/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <Marquee />
      <ProofStrip />
      <ServicesGrid />
      <CaseStudy />
      <TestimonialCard />
      <About />
      <WhatIDo />
      <Projects />
      <ProcessTimeline />
      <FAQAccordion />
      <Footer />
    </main>
  )
}
