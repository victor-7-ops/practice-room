import { profile, disciplineAccent } from '../content/profile'
import FadeIn from './FadeIn'
import AnimatedText from './AnimatedText'
import CountUp from './CountUp'
import ContactButton from './ContactButton'

export default function About() {
  return (
    <section
      id="about"
      className="flex min-h-screen flex-col items-center justify-center px-5 py-20 text-center sm:px-8 md:px-10"
    >
      <FadeIn y={40}>
        <h2 className="hero-heading mb-12" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          {profile.aboutHeading}
        </h2>
      </FadeIn>

      <AnimatedText
        text={profile.aboutParagraph}
        className="mx-auto max-w-[560px] text-[length:clamp(1rem,2vw,1.35rem)] text-center font-medium text-mist"
      />

      <div className="mt-16 grid grid-cols-2 gap-10 md:grid-cols-4">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <CountUp
              value={stat.value}
              suffix={stat.suffix}
              accent={disciplineAccent[stat.discipline]}
            />
            <span className="mt-1 text-xs uppercase tracking-widest text-mist/60">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <ContactButton />
      </div>
    </section>
  )
}
