const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Music', href: '#music' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  return (
    <nav
      aria-label="Primary"
      className="flex w-full items-center justify-end gap-6 px-6 pt-6 md:gap-10 md:px-10 md:pt-8"
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="text-sm font-medium uppercase tracking-wider text-mist transition-opacity duration-200 hover:opacity-70 md:text-lg"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}
