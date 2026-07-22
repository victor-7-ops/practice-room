'use client'
import { useState } from 'react'

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const SLOTS = ['10AM', '1PM', '4PM', '7PM']

/** Fake booking calendar for the JamSpace card — pure UI, no backend. */
export default function MiniCalendar() {
  const [booked, setBooked] = useState<Set<string>>(new Set())
  const [popped, setPopped] = useState<string | null>(null)

  const toggle = (key: string) => {
    setBooked((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
    setPopped(key)
    window.setTimeout(() => setPopped((p) => (p === key ? null : p)), 200)
  }

  return (
    <div className="flex h-full w-full flex-col justify-center rounded-2xl border border-mist/10 bg-ink p-3">
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map((day) => (
          <span key={day} className="text-center text-[0.5rem] tracking-wider text-mist/70">
            {day}
          </span>
        ))}
        {SLOTS.map((slot) =>
          DAYS.map((day) => {
            const key = `${day}-${slot}`
            const isBooked = booked.has(key)
            return (
              <button
                key={key}
                type="button"
                aria-label={`${day} ${slot}${isBooked ? ' booked' : ''}`}
                onClick={() => toggle(key)}
                className={`rounded py-1 text-[0.45rem] font-medium transition-all duration-200 ${
                  isBooked
                    ? 'bg-ember text-white'
                    : 'bg-mist/5 text-mist/50 hover:bg-amber hover:text-ink'
                }`}
                style={{ transform: popped === key ? 'scale(1.15)' : 'scale(1)' }}
              >
                {isBooked ? 'BOOKED' : slot}
              </button>
            )
          }),
        )}
      </div>
    </div>
  )
}
