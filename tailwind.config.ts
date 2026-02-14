/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'segredo': {
          'yellow': '#FFCC00',
          'yellow-hover': '#F9A825',
          'gray': '#4A4A4A',
          'gray-light': '#F5F5F5',
          'gray-medium': '#8D8D8D',
          'silver': '#BDBDBD',
          'black': '#1A1A1A',
          'white': '#FFFFFF',
          'whatsapp': '#25D366',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        'lg': '1rem',
        'xl': '1.5rem',
        '2xl': '2rem',
        '3xl': '3rem',
      }
    },
  },
  plugins: [],
}