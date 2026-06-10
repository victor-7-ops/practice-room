import { profile } from '../content/profile'

export default function ContactButton({ label = 'Contact Me' }: { label?: string }) {
  return (
    <a
      href={`mailto:${profile.email}`}
      className="inline-block rounded-full px-8 py-3.5 font-medium uppercase tracking-wider text-white transition-transform duration-200 hover:scale-105"
      style={{
        background:
          'linear-gradient(123deg, #1A0E08 7%, #FF4D1C 37%, #FF9E2C 72%, #FFD166 100%)',
        outline: '2px solid #FFFFFF',
        outlineOffset: '-3px',
      }}
    >
      {label}
    </a>
  )
}
