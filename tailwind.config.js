/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        spa: {
          beige: '#F5F0E8',
          cream: '#FAF7F2',
          gold: '#C4A35A',
          'gold-light': '#E8D5AA',
          'gold-dark': '#A07B3A',
          sage: '#8FBC8F',
          'sage-light': '#C5DFC5',
          'sage-dark': '#5A8A5A',
          brown: '#8B6914',
          dark: '#2D2D2D',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Lato', '"Open Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
