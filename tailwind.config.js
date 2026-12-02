/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Syne', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        brand: {
          obsidian: '#09090B',
          carbon: '#141418',
          crimson: '#DC2626',
          'crimson-bright': '#EF4444',
          'crimson-deep': '#7F1D1D',
          zinc: '#A1A1AA',
          muted: '#71717A',
        },
      },
    },
  },
  plugins: [],
}
