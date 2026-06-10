/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0D10',
        mist: '#E3E8EC',
        ember: '#FF4D1C',
        amber: '#FF9E2C',
        gold: '#FFD166',
        coolred: '#FF3B3B',
      },
      fontFamily: {
        sans: ['Kanit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
