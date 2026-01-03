/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#06060a',
        surface: {
          0: '#0a0a10',
          1: '#0f0f16',
          2: '#15151e',
          3: '#1c1c28',
        },
        primary: {
          DEFAULT: '#6366f1',
          glow: '#818cf8',
        },
        violet: '#8b5cf6',
        cyan: '#06b6d4',
        emerald: '#10b981',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
