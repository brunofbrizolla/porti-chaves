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
        },
        'hero-yellow': '#FDC800',
        'hero-black': '#111111',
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
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.24, 0, 0.38, 1) infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(255, 204, 0, 0.7)' },
          '70%': { transform: 'scale(1)', boxShadow: '0 0 0 10px rgba(255, 204, 0, 0)' },
          '100%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(255, 204, 0, 0)' },
        }
      }
    },
  },
  plugins: [],
}