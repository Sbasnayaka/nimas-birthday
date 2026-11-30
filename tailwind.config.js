/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        magic: {
          dark: '#0B0C10',
          midnight: '#1A1B2F',
          lavender: '#B8B5FF',
          rose: '#FFC2D1',
          gold: '#FDE08B',
          pearl: '#F8F9FA'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Poppins"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}