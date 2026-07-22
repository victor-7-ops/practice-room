import Hero from '../src/components/Hero'
import Marquee from '../src/components/Marquee'
import About from '../src/components/About'
import WhatIDo from '../src/components/WhatIDo'
import Projects from '../src/components/Projects'
import Footer from '../src/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <About />
      <WhatIDo />
      <Projects />
      <Footer />
    </main>
  )
}
