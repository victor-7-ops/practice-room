export default function GhostButton({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-full border-2 border-mist px-5 py-2 text-xs font-medium uppercase tracking-wider text-mist transition-colors duration-200 hover:bg-mist hover:text-ink sm:px-6 sm:py-2.5 sm:text-sm"
    >
      {label}
    </a>
  )
}
