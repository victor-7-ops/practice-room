import type { Metadata } from 'next'
import './globals.css'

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="root" className="bg-ink text-mist" style={{ overflowX: 'clip' }}>
        {children}
      </body>
    </html>
  )
}
