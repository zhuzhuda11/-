/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a365d',
        secondary: '#805b4b',
        accent: '#3182ce',
      },
      fontFamily: {
        sans: ['Source Han Sans CN', 'Noto Sans SC', 'sans-serif'],
      },
    },
  },
  plugins: [],
}