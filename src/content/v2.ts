// v2 content model — BUILDPLAN.md §4, §7. Real data only; TODO: prefix for anything unconfirmed.

export interface Metric {
  value: string
  label: string
}

export interface CaseStudy {
  slug: string
  eyebrow: string
  clientOrProject: string
  headline: string
  narrative: string
  metrics: Metric[]
  ctaLabel: string
}

export interface Testimonial {
  quote: string
  name: string
  title: string
  company: string
  photo: string
  isPlaceholder: boolean
}

export interface ServiceV2 {
  heading: string
  body: string
  proofLabel: string
  proofSlug: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface IndexItem {
  name: string
  category: 'AI & automation' | 'Product' | 'Music' | 'Other'
  url: string
}

export interface FeaturedProject {
  slug: string
  number: string
  name: string
  category: string
  outcome: string
  stack: string[]
  liveUrl: string
  repoUrl: string
}

export interface PricingTier {
  name: string
  range: string
  description: string
}

export const heroV2 = {
  headline: 'Stop paying people to copy and paste.',
  subhead:
    'I build AI agents and automations that run your back office — with approval gates, so they never act without you.',
  trustLine: 'Solutions Architect · Credited CVE · Paid bounties on 3 platforms',
  ctaPrimary: 'Book a free call',
  ctaGhost: 'See the work',
}

export const differentiator =
  'Most automation freelancers wire tools together. I build the backend underneath — and I hold a credited CVE, so I know exactly how an agent with API keys gets abused.'

export const problemSection = {
  headline: 'Your team is doing work a machine should be doing.',
  bullets: [
    'Copying invoice data between systems by hand',
    'Chasing approvals over Viber and email',
    'Payroll computed in spreadsheets that nobody trusts',
    'Reports rebuilt from scratch every month',
  ],
}

// Proof strip — TODO items need confirmed values before deploy (CLAUDE.md rule 6).
export const proofStrip = [
  { label: 'Current role', value: 'TODO: current role/title' },
  { label: 'Credited CVE', value: 'TODO: CVE number' },
  { label: '3 bounty platforms', value: 'TODO: platform names' },
  { label: 'Published research', value: 'TODO: research link/title' },
]

export const services: ServiceV2[] = [
  {
    heading: 'AI agents & workflow automation',
    body: 'Agents that read invoices, flag discrepancies, and wait for your approval before anything touches money.',
    proofLabel: 'OpsAgent',
    proofSlug: 'opsagent',
  },
  {
    heading: 'Booking & payments platforms',
    body: 'Full-stack booking systems with real payment rails — built for local businesses, not generic templates.',
    proofLabel: 'JamSpace',
    proofSlug: 'jamspace',
  },
  {
    heading: 'Payroll & compliance systems',
    body: 'HRIS built around PH statutory compliance — BIR, SSS, PhilHealth — not bolted on after the fact.',
    proofLabel: 'HRIS',
    proofSlug: 'hris',
  },
  {
    heading: 'Cloud infrastructure & CI/CD',
    body: 'Dockerized deployments, monitoring, and pipelines that scale without scaling the bill.',
    proofLabel: 'ShopMonitor',
    proofSlug: 'shopmonitor',
  },
]

// OpsAgent — real numbers, rough estimates confirmed by Victor 2026-07-22.
export const opsAgentCaseStudy: CaseStudy = {
  slug: 'opsagent',
  eyebrow: 'Case Study · Finance Ops Automation',
  clientOrProject: 'OpsAgent',
  headline: 'From hours of manual reconciliation to an approval click',
  narrative:
    'OpsAgent reads incoming invoices, matches line items against purchase records, and flags discrepancies for human review instead of guessing. Nothing posts until someone approves it.',
  metrics: [
    { value: '~20 hrs/week', label: 'saved' },
    { value: '~150', label: 'invoices/mo reconciled' },
    { value: '~95%', label: 'match accuracy' },
  ],
  ctaLabel: 'Read the case study →',
}

// Placeholder — do not present as a real quote. Replace when HRIS client responds.
export const testimonial: Testimonial = {
  quote: 'TODO: request 2-sentence quote from HRIS client',
  name: 'TODO: client name',
  title: 'TODO: client title',
  company: 'TODO: client company',
  photo: '',
  isPlaceholder: true,
}

export const processStages = [
  { stage: 'Spec-first', description: 'Scope and requirements locked before code, not discovered mid-build.' },
  { stage: 'Issue-tracked backlog', description: 'Every deliverable is a tracked, visible unit of work.' },
  { stage: 'Ship in slices', description: 'Working increments, not a single big-bang release.' },
  { stage: 'Handover that holds', description: 'Docs, access, and a system you can run without me.' },
]

// FAQ — pricing/timeline answers are TODO until pricing is decided (BUILDPLAN §4.11 blocker).
export const faq: FAQItem[] = [
  {
    question: 'What does an automation project cost?',
    answer: 'TODO: state pricing range once decided',
  },
  {
    question: 'How long does it take?',
    answer: 'TODO: typical timeline range',
  },
  {
    question: 'What happens if the AI does something wrong?',
    answer:
      'Every agent I build has an approval gate before anything with financial or irreversible consequences happens. It surfaces what it wants to do and waits for a human — it never acts alone on the stuff that matters.',
  },
  {
    question: 'Do you host and maintain it?',
    answer: 'TODO: confirm hosting/maintenance offering',
  },
  {
    question: 'Do you work with clients outside PH?',
    answer: 'TODO: confirm scope — buildplan niche wedge is PH SMEs, confirm before publishing',
  },
  {
    question: 'How do we start?',
    answer: 'Book a free call — I ask about the process you want to automate, then scope it before any commitment.',
  },
]

export const pricingBenchmark = 'TODO: pricing tiers not yet decided — see BUILDPLAN.md §10 blocker #4'

// Tier 1 — §4.8. Order per BUILDPLAN: OpsAgent, HRIS, JamSpace, ShopMonitor, Procurement Agent, PickleSpace.
export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'opsagent',
    number: '01',
    name: 'OpsAgent',
    category: 'AI & automation',
    outcome: 'Invoice reconciliation agent — ~20 hrs/week saved, ~150 invoices/mo, ~95% match accuracy.',
    stack: ['TODO: stack list'],
    liveUrl: 'TODO: live url',
    repoUrl: 'TODO: repo url',
  },
  {
    slug: 'hris',
    number: '02',
    name: 'HRIS',
    category: 'Payroll & compliance',
    outcome: 'Payroll and statutory compliance system for PH SMEs — redacted client details.',
    stack: ['TODO: stack list'],
    liveUrl: 'TODO: live url (likely private/redacted)',
    repoUrl: 'TODO: repo url',
  },
  {
    slug: 'jamspace',
    number: '03',
    name: 'JamSpace',
    category: 'SaaS',
    outcome: 'Studio rehearsal booking SaaS.',
    stack: ['TODO: stack list'],
    liveUrl: 'https://example.com/TODO-jamspace',
    repoUrl: 'TODO: repo url',
  },
  {
    slug: 'shopmonitor',
    number: '04',
    name: 'ShopMonitor',
    category: 'Cloud infrastructure',
    outcome: 'Monitoring and CI/CD pipeline for zero-cost cloud deployments.',
    stack: ['TODO: stack list'],
    liveUrl: 'TODO: live url',
    repoUrl: 'TODO: repo url',
  },
  {
    slug: 'procurement-agent',
    number: '05',
    name: 'Procurement Agent',
    category: 'AI & automation',
    outcome: 'TODO: outcome paragraph — needs case study per BUILDPLAN Phase 0 item 2.',
    stack: ['TODO: stack list'],
    liveUrl: 'TODO: live url',
    repoUrl: 'TODO: repo url',
  },
  {
    slug: 'picklespace',
    number: '06',
    name: 'PickleSpace',
    category: 'Product',
    outcome: 'Pickleball court booking PWA for Cebu.',
    stack: ['TODO: stack list'],
    liveUrl: 'https://example.com/TODO-picklespace',
    repoUrl: 'TODO: repo url',
  },
]

// Dense index tier — §4.9.
export const indexItems: IndexItem[] = [
  { name: 'Padayon', category: 'Other', url: 'TODO: url' },
  { name: 'jamtrade-bot', category: 'AI & automation', url: 'TODO: url' },
  { name: 'RouteMaster', category: 'Other', url: 'TODO: url' },
  { name: 'KTD site', category: 'Music', url: 'TODO: url' },
  { name: 'KTD Fan Pass', category: 'Music', url: 'TODO: url' },
  { name: 'Airtable automation', category: 'AI & automation', url: 'TODO: url' },
  { name: 'Security research', category: 'Other', url: 'TODO: url' },
]

export const contactV2 = {
  phone: 'TODO: phone number',
  linkedin: 'TODO: LinkedIn URL',
  spotify: 'TODO: Spotify URL',
  cveNumber: 'TODO: CVE number',
  companyName: 'TODO: company name',
}
