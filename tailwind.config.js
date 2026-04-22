/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B0F19',
          card: '#151C2C',
          primary: '#00F0FF',
          secondary: '#3B82F6',
          accent: '#ff765e',
          text: '#E2E8F0',
          muted: '#94A3B8'
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(to right bottom, #0b0f19, #0d1322, #0f162c, #111a36, #131e40)',
      }
    },
  },
  plugins: [],
}
