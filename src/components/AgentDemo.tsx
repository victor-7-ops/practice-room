'use client'
import { useEffect, useReducer, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

type StepId = 'received' | 'matched' | 'flagged' | 'gate'

const STEPS: { id: StepId; text: string }[] = [
  { id: 'received', text: '[ Invoice #4471 received ]' },
  { id: 'matched', text: '[ Agent: matched 3 of 4 line items ]' },
  { id: 'flagged', text: '[ ⚠ Discrepancy: ₱12,400 ]' },
  { id: 'gate', text: '[ ⏸ AWAITING APPROVAL ]' },
]

type State = { visibleSteps: number; resolved: 'pending' | 'approved' | 'rejected' }
type Action = { type: 'advance' } | { type: 'approve' } | { type: 'reject' } | { type: 'reset' }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'advance':
      return state.visibleSteps < STEPS.length
        ? { ...state, visibleSteps: state.visibleSteps + 1 }
        : state
    case 'approve':
      return { ...state, resolved: 'approved' }
    case 'reject':
      return { ...state, resolved: 'rejected' }
    case 'reset':
      return { visibleSteps: 0, resolved: 'pending' }
  }
}

/** Signature hero interaction — invoice approval-gate demo (BUILDPLAN §6.1). */
export default function AgentDemo() {
  const reduced = useReducedMotion()
  const [state, dispatch] = useReducer(reducer, { visibleSteps: 0, resolved: 'pending' })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount-detection guard for client-only animation timing
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || reduced) return
    if (state.resolved !== 'pending') return
    if (state.visibleSteps >= STEPS.length) return
    const id = window.setTimeout(() => dispatch({ type: 'advance' }), 700)
    return () => window.clearTimeout(id)
  }, [mounted, reduced, state.visibleSteps, state.resolved])

  useEffect(() => {
    if (!mounted || reduced) return
    if (state.resolved === 'pending') return
    const id = window.setTimeout(() => dispatch({ type: 'reset' }), 2200)
    return () => window.clearTimeout(id)
  }, [mounted, reduced, state.resolved])

  const visibleSteps = reduced || !mounted ? STEPS.length : state.visibleSteps
  const showGate = visibleSteps >= STEPS.length && (reduced || state.resolved === 'pending')

  return (
    <div
      className="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden rounded-3xl border border-mist/10 p-6 font-mono lg:min-h-[480px]"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(255,77,28,0.1) 0%, rgba(11,13,16,0) 70%)',
      }}
      aria-live="polite"
    >
      <p className="mb-4 text-[0.65rem] uppercase tracking-[0.3em] text-mist/40">Live agent run</p>
      <div className="flex flex-col gap-3 text-sm text-mist sm:text-base">
        {STEPS.slice(0, visibleSteps).map((step) => (
          <span key={step.id} className={step.id === 'flagged' ? 'text-coolred' : undefined}>
            {step.text}
          </span>
        ))}
      </div>

      {showGate && (
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => dispatch({ type: 'approve' })}
            className="rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider text-ink"
            style={{ background: '#FFD166' }}
          >
            Approve
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: 'reject' })}
            className="rounded-full border-2 border-mist/40 px-5 py-2 text-xs font-bold uppercase tracking-wider text-mist"
          >
            Reject
          </button>
        </div>
      )}

      {state.resolved === 'approved' && (
        <p className="mt-6 text-sm text-gold">[ ✓ Approved — reconciliation complete ]</p>
      )}
      {state.resolved === 'rejected' && (
        <p className="mt-6 text-sm text-coolred">[ ✕ Rejected — sent back for review ]</p>
      )}
    </div>
  )
}
