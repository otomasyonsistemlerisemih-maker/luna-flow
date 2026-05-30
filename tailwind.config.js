/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        luna: {
          black: '#0D0D0D',
          charcoal: '#1C1C1C',
          white: '#FBFBF9',
          cream: '#F4F4F0',
          silver: '#A6B1C9',
          gold: '#C5A880',
          gray: {
            50: '#F9F9F7',
            100: '#F1F1ED',
            200: '#E2E2DC',
            300: '#C5C5BC',
            400: '#A7A79D',
            500: '#8A8A7F',
            600: '#6C6C62',
            700: '#4E4E46',
            800: '#31312B',
            900: '#141411',
          }
        }
      },
      letterSpacing: {
        widest: '0.2em',
        extra: '0.3em',
      },
      boxShadow: {
        'soft-sm': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'soft-md': '0 8px 24px rgba(0, 0, 0, 0.06)',
        'soft-lg': '0 16px 40px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}
