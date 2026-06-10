interface HeroVisualProps {
  onObjectSelect?: (sectionId: string) => void
}

/**
 * Phase 1: static fallback card. Phase 2 swaps in the lazy R3F canvas
 * behind this same interface (onObjectSelect drives anchor scrolling).
 */
export default function HeroVisual(_props: HeroVisualProps) {
  return (
    <div
      className="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden rounded-3xl border border-mist/10 lg:min-h-[480px]"
      style={{
        background:
          'radial-gradient(ellipse at center, rgba(255,77,28,0.18) 0%, rgba(11,13,16,0) 70%)',
      }}
    >
      <div className="text-center">
        <div
          className="mx-auto mb-4 h-24 w-24 rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,77,28,0.5) 0%, rgba(255,158,44,0.35) 100%)',
          }}
        />
        <p className="text-xs uppercase tracking-[0.3em] text-mist/50">
          3D Practice Room — coming in Phase 2
        </p>
      </div>
    </div>
  )
}
