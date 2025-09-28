/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca'
        }
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(120deg, #1e3a8a 0%, #6d28d9 50%, #a21caf 100%)',
        'gradient-alt': 'linear-gradient(120deg, #0ea5e9 0%, #6366f1 50%, #22d3ee 100%)',
      }
    },
  },
  plugins: [],
}
