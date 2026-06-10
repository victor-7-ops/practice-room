import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'

export default function App() {
  return (
    <main className="bg-ink text-mist" style={{ overflowX: 'clip' }}>
      <Hero />
      <Marquee />
      <About />
    </main>
  )
}
