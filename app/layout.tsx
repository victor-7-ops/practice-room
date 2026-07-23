import type { Metadata } from 'next'
import { Kanit, JetBrains_Mono } from 'next/font/google'
import './globals.css'

// Weights trimmed to what's actually used (font-light/medium/bold/black — grep-verified).
const kanit = Kanit({
  subsets: ['latin'],
  weight: ['300', '500', '700', '900'],
  variable: '--font-kanit',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://victoralexis.com'),
  title: {
    default: 'Victor Gadiana — AI Automation & Full-Stack Developer',
    template: '%s | Victor Gadiana',
  },
  description:
    'I build AI agents and automations that run your back office — with approval gates, so they never act without you.',
  openGraph: {
    title: 'Victor Gadiana — AI Automation & Full-Stack Developer',
    description:
      'I build AI agents and automations that run your back office — with approval gates, so they never act without you.',
    url: 'https://victoralexis.com',
    siteName: 'Victor Gadiana',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${kanit.variable} ${jetbrainsMono.variable}`}>
      <body id="root" className="bg-ink text-mist" style={{ overflowX: 'clip' }}>
        {children}
      </body>
    </html>
  )
}
