/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'neon-purple': '#b026ff',
        'luxury-cream': '#fdfbf7',
        'luxury-brown': '#4a3b32',
        'luxury-gold': '#d4af37',
      }
    },
  },
  plugins: [],
};
