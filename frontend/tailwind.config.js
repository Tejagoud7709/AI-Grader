/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          light: '#7f9cf5',
          DEFAULT: '#5a67d8',
          dark: '#4c51bf',
        },
        secondary: {
          light: '#9f7aea',
          DEFAULT: '#805ad5',
          dark: '#6b46c1',
        },
        background: {
          light: '#f7fafc',
          DEFAULT: '#edf2f7',
          dark: '#e2e8f0',
        }
      }
    },
  },
  plugins: [],
}
