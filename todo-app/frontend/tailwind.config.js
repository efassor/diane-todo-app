/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon': {
          'green': '#00ff41',
          'cyan': '#00d4ff',
          'pink': '#ff006e',
          'yellow': '#ffbe0b',
        },
      },
      backgroundColor: {
        'dark': '#0a0e27',
        'surface': '#1a1f3a',
      },
    },
  },
  plugins: [],
}
