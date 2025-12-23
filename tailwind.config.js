/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef5e7',
          100: '#fde8b3',
          200: '#fcd980',
          300: '#fbca4d',
          400: '#fabb1a',
          500: '#d99a00',
          600: '#a67a00',
          700: '#735a00',
          800: '#403a00',
          900: '#0d1a00',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

