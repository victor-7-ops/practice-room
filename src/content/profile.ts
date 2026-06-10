export type Discipline = 'dev' | 'music' | 'endurance'

export interface Stat {
  value: number
  suffix: string
  label: string
  discipline: Discipline
}

export interface Service {
  name: string
  description: string
}

export interface MarqueeItem {
  label: string
  /** Image path; empty string renders a labeled gradient placeholder (Rule 6). */
  src: string
  alt: string
}

export interface ProjectImage {
  label: string
  src: string
  alt: string
}

export type ProjectInteraction = 'mini-calendar' | 'court-ping' | 'gameplay-gif'

export interface Project {
  number: string
  name: string
  category: string
  discipline: Discipline
  description: string
  buttonLabel: string
  url: string
  interaction: ProjectInteraction
  images: ProjectImage[]
}

export interface SocialLink {
  name: 'GitHub' | 'LinkedIn' | 'Instagram' | 'Spotify'
  url: string
}

export interface Profile {
  name: string
  location: string
  eyebrow: string
  heroLine1: string
  heroLine2: string
  subtitle: string
  statStrip: string[]
  email: string
  aboutHeading: string
  aboutParagraph: string
  stats: Stat[]
  services: Service[]
  marqueeRow1: MarqueeItem[]
  marqueeRow2: MarqueeItem[]
  projects: Project[]
  footerHeading: string
  footerSmallPrint: string
  socials: SocialLink[]
}

export const disciplineAccent: Record<Discipline, string> = {
  dev: '#FF4D1C',
  music: '#FFD166',
  endurance: '#FF3B3B',
}

export const profile: Profile = {
  name: 'Victor Gadiana',
  location: 'Cebu City, PH',
  eyebrow: 'CEBU CITY · PH',
  heroLine1: "HI, I'M",
  heroLine2: 'VICTOR',
  subtitle:
    'Full-stack developer building products end to end — backend, frontend, and everything between.',
  statStrip: ['120 BPM', '5:30 /KM', '.NET / NEXT.JS'],
  email: 'gadianavictor@gmail.com',
  aboutHeading: 'ABOUT ME',
  aboutParagraph:
    "I'm a computer science graduate from Cebu building full-stack products with .NET and Next.js. When I'm not shipping code, I'm behind the drums with my band or logging miles toward a 70.3. Different disciplines, same obsession: showing up and putting in the reps.",
  stats: [
    { value: 5, suffix: '+', label: 'yrs building', discipline: 'dev' },
    { value: 4, suffix: '', label: 'singles released', discipline: 'music' },
    { value: 7, suffix: '', label: 'projects shipped', discipline: 'dev' },
    { value: 70.3, suffix: '', label: 'in training', discipline: 'endurance' },
  ],
  services: [
    {
      name: 'Full-Stack Development',
      description:
        'End-to-end web applications with .NET 8, Next.js 14, and Supabase — from data model to deployed product, built spec-first and shipped fast.',
    },
    {
      name: 'API & Backend Engineering',
      description:
        'Robust REST APIs, multi-tenant architectures, payment integrations, and clean EF Core data layers designed to scale beyond the MVP.',
    },
    {
      name: 'DevOps & Cloud',
      description:
        "Dockerized deployments on Azure and zero-cost cloud setups — CI/CD, monitoring, and infrastructure that doesn't break the budget.",
    },
    {
      name: 'AI-Powered Workflows',
      description:
        'Claude Code–driven development, LLM-backed bots, and automation pipelines that turn repetitive work into a function call.',
    },
    {
      name: 'Game Development',
      description:
        'Shipped 3D mobile games in Godot — gameplay systems, level design, and Android releases validated with real players.',
    },
  ],
  marqueeRow1: [
    { label: 'JamSpace dashboard', src: '', alt: 'TODO: JamSpace dashboard screenshot' },
    { label: 'PickleSpace booking', src: '', alt: 'TODO: PickleSpace booking screenshot' },
    { label: 'RouteMaster gameplay', src: '', alt: 'TODO: RouteMaster gameplay screenshot' },
    { label: 'API architecture', src: '', alt: 'TODO: API architecture screenshot' },
    { label: 'Azure pipeline', src: '', alt: 'TODO: Azure pipeline screenshot' },
    { label: 'LLM bot', src: '', alt: 'TODO: LLM bot screenshot' },
    { label: 'EF Core data layer', src: '', alt: 'TODO: EF Core data layer screenshot' },
  ],
  marqueeRow2: [
    { label: 'Live with the band', src: '', alt: 'TODO: live band photo' },
    { label: 'Behind the kit', src: '', alt: 'TODO: drum kit photo' },
    { label: 'Studio session', src: '', alt: 'TODO: studio session photo' },
    { label: 'Race day', src: '', alt: 'TODO: race day photo' },
    { label: 'Long ride', src: '', alt: 'TODO: cycling photo' },
    { label: 'Morning run', src: '', alt: 'TODO: running photo' },
  ],
  projects: [
    {
      number: '01',
      name: 'JamSpace',
      category: 'SaaS',
      discipline: 'dev',
      description: 'Studio rehearsal booking SaaS.',
      buttonLabel: 'Live Project',
      url: 'https://example.com/TODO-jamspace',
      interaction: 'mini-calendar',
      images: [
        { label: 'JamSpace UI 2', src: '', alt: 'TODO: JamSpace screenshot 2' },
        { label: 'JamSpace UI 3', src: '', alt: 'TODO: JamSpace screenshot 3' },
      ],
    },
    {
      number: '02',
      name: 'PickleSpace',
      category: 'Product',
      discipline: 'dev',
      description: 'Pickleball court booking PWA for Cebu.',
      buttonLabel: 'Live Project',
      url: 'https://example.com/TODO-picklespace',
      interaction: 'court-ping',
      images: [
        { label: 'PickleSpace UI 2', src: '', alt: 'TODO: PickleSpace screenshot 2' },
        { label: 'PickleSpace UI 3', src: '', alt: 'TODO: PickleSpace screenshot 3' },
      ],
    },
    {
      number: '03',
      name: 'RouteMaster',
      category: 'Game',
      discipline: 'music',
      description: '3D mobile game built in Godot.',
      buttonLabel: 'View Game',
      url: 'https://example.com/TODO-routemaster',
      interaction: 'gameplay-gif',
      images: [
        { label: 'RouteMaster shot 2', src: '', alt: 'TODO: RouteMaster screenshot 2' },
        { label: 'RouteMaster shot 3', src: '', alt: 'TODO: RouteMaster screenshot 3' },
      ],
    },
  ],
  footerHeading: "LET'S BUILD SOMETHING",
  footerSmallPrint: '© 2026 Victor Gadiana · Cebu City',
  socials: [
    { name: 'GitHub', url: 'https://github.com/TODO' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/TODO' },
    { name: 'Instagram', url: 'https://instagram.com/TODO' },
    { name: 'Spotify', url: 'https://open.spotify.com/artist/TODO' },
  ],
}

export const courtNames: string[] = [
  'Cebu IT Park Court',
  'Banilad Court',
  'Talamban Court',
  'Lahug Court',
  'Mabolo Court',
]
