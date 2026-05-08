/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          bg: '#FAF9F6', // Off white / Pearl
          section: '#F4F1EA', // Soft beige
          text: '#2A2A2A', // Deep charcoal
          textLight: '#6B655E', // Warm gray
          gold: '#C5A059', // Warm gold
          accent: '#E6D5B8', // Light gold/beige
          ivory: '#FFFFFF',
          black: '#000000'
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(to right, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c)',
      }
    },
  },
  plugins: [],
}
