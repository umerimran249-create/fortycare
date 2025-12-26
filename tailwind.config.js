/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#faf9f7',
          100: '#f5f3f0',
          200: '#e8e4dd',
          300: '#d4ccc0',
          400: '#b8ab9a',
          500: '#9d8d7a',
          600: '#7d6f5f',
          700: '#665a4d',
          800: '#544b41',
          900: '#463f37',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdfbf6',
          200: '#faf6ec',
          300: '#f5eed8',
          400: '#ede1be',
          500: '#e2d1a0',
          600: '#d4bc7a',
          700: '#b89d5a',
          800: '#9a824b',
          900: '#7d6a3f',
        },
        terracotta: {
          50: '#faf7f5',
          100: '#f4ede8',
          200: '#e7d5ca',
          300: '#d6b8a5',
          400: '#c2957a',
          500: '#b07a5a',
          600: '#9d6548',
          700: '#82523d',
          800: '#6b4536',
          900: '#593b2f',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

