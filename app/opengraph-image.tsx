import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Victor Gadiana — AI Automation & Full-Stack Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#0B0D10',
          color: '#E3E8EC',
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#FF9E2C',
            marginBottom: 24,
          }}
        >
          Cebu City · PH
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            textTransform: 'uppercase',
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          Stop paying people to copy and paste.
        </div>
        <div style={{ fontSize: 28, color: '#8A939E', marginTop: 32, maxWidth: 800 }}>
          AI agents and automations for your back office — with approval gates.
        </div>
      </div>
    ),
    { ...size }
  )
}
