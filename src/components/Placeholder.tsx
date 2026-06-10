interface PlaceholderProps {
  label: string
  className?: string
}

/** Labeled gradient placeholder for missing image assets (Rule 6). */
export default function Placeholder({ label, className }: PlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-end overflow-hidden p-3 ${className ?? ''}`}
      style={{
        background:
          'linear-gradient(135deg, rgba(255,77,28,0.35) 0%, rgba(255,158,44,0.25) 100%)',
      }}
    >
      <span className="text-[0.6rem] uppercase tracking-widest text-mist/60">{label}</span>
    </div>
  )
}
