import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import WhatIDo from './components/WhatIDo'
import Projects from './components/Projects'
import Footer from './components/Footer'

export default function App() {
  return (
    <main className="bg-ink text-mist" style={{ overflowX: 'clip' }}>
      <Hero />
      <Marquee />
      <About />
      <WhatIDo />
      <Projects />
      <Footer />
    </main>
  )
}
