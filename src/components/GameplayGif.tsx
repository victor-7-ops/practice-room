'use client'
import { useState } from 'react'
import Placeholder from './Placeholder'

/** RouteMaster gameplay GIF slot — plays on hover, static first frame otherwise. */
export default function GameplayGif({ gifSrc }: { gifSrc?: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl"
      onMouseEnter={() => setPlaying(true)}
      onMouseLeave={() => setPlaying(false)}
    >
      {gifSrc ? (
        <img
          src={gifSrc}
          alt="RouteMaster gameplay"
          className="h-full w-full object-cover"
          style={{ filter: playing ? 'none' : 'grayscale(40%)' }}
        />
      ) : (
        <Placeholder label="RouteMaster gameplay GIF" className="h-full w-full" />
      )}
      <span className="absolute bottom-2 right-2 rounded-full bg-ink/80 px-2 py-1 text-[0.55rem] tracking-widest text-gold">
        ▶ HOVER TO PLAY
      </span>
    </div>
  )
}
