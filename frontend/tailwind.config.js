/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#fdfbf7',
          100: '#f8f6f0',
          200: '#eee9df',
          300: '#ded7c7',
        },
        ink: {
          950: '#0a0e17',
          900: '#111724',
          850: '#182030',
          800: '#212b40',
          700: '#2e3b56',
        },
        paper: {
          950: '#0a0e17',
          900: '#111724',
          800: '#1e293b',
        },
        cobalt: {
          400: '#60a5fa',
          500: '#2563eb',
          600: '#1d4ed8',
        },
        copper: {
          400: '#f08a5d',
          500: '#e06c3b',
          600: '#c85324',
        },
        sage: {
          400: '#52b792',
          500: '#3da382',
          600: '#2c8366',
        },
        steel: {
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
