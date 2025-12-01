/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'monospace'],
        'retro': ['VT323', 'monospace']
      },
      colors: {
        'retro-green': '#00ff00',
        'retro-red': '#ff0000',
        'retro-yellow': '#ffff00',
        'retro-blue': '#0080ff',
        'retro-dark': '#1a1a2e',
        'retro-panel': '#16213e'
      },
      animation: {
        'pulse-fast': 'pulse 0.5s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite'
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' }
        }
      }
    },
  },
  plugins: [],
}
