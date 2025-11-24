/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard', 'sans-serif'],
      },
      colors: {
        primary: '#0F172A', // Deep Space
        secondary: '#38BDF8', // AI Neon
        accent: '#A855F7', // Profit Purple
        text: '#F8FAFC', // White/Gray
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right bottom, #0F172A, #1e293b)',
        'glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      }
    },
  },
  plugins: [],
}