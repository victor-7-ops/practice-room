import { profile, disciplineAccent } from '../content/profile'
import FadeIn from './FadeIn'
import AnimatedText from './AnimatedText'
import CountUp from './CountUp'
import ContactButton from './ContactButton'

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:px-10 md:py-32"
    >
      {/* heading full-width, left-aligned */}
      <FadeIn y={40}>
        <h2
          className="hero-heading mb-16 md:mb-20"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          {profile.aboutHeading}
        </h2>
      </FadeIn>

      {/* two-column: paragraph left, stats right */}
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1fr_auto] md:gap-20">
        <div>
          <AnimatedText
            text={profile.aboutParagraph}
            className="text-[length:clamp(1rem,1.6vw,1.25rem)] font-medium leading-relaxed text-mist"
          />
          <div className="mt-10">
            <ContactButton />
          </div>
        </div>

        {/* stats stacked vertically on right */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-1 md:gap-10">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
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
      </div>
    </section>
  )
}
