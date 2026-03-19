/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        muv: {
          orange: '#FF8A00',
          pink: '#FF8B9E',
          bg: '#FFFaf4',
          brown: '#5C4033',
          card: '#FFFFFF'
        }
      },
      fontFamily: {
        sans: ['"Nunito"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
