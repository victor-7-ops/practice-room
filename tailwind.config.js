/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0D10',
        'ink-2': '#12151A',
        line: '#232830',
        mist: '#E3E8EC',
        dim: '#8A939E',
        ember: '#FF4D1C',
        amber: '#FF9E2C',
        gold: '#FFD166',
        coolred: '#FF3B3B',
      },
      fontFamily: {
        sans: ['var(--font-kanit)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
