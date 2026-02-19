/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        linen: '#EDE8E0',
        espresso: '#2C1810',
        terracotta: '#C45D3E',
        olive: '#5C6B4F',
        gold: '#B8963E',
        stone: '#8B7D6B',
        'warm-border': '#D4CBC0',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Lato"', 'sans-serif'],
      },
      fontSize: {
        'massive': ['8rem', { lineHeight: '0.9' }],
        'hero': ['5rem', { lineHeight: '1.1' }],
      },
      borderRadius: {
        'soft': '6px',
      }
    },
  },
  plugins: [],
}
