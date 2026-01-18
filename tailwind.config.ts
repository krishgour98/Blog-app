/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#1a1f2e',
          100: '#252d3d',
          200: '#323d4f',
          300: '#3f4d62',
          400: '#4d5d75',
          500: '#5b6d88',
          600: '#6a7d9b',
          700: '#798dae',
          800: '#889dc1',
          900: '#97add4',
        },
        accent: {
          50: '#2d1b4d',
          100: '#3d2563',
          200: '#4d2f7a',
          300: '#5d3a91',
          400: '#6d44a8',
          500: '#7d4ebf',
          600: '#8d5fd6',
          700: '#9d6fed',
          800: '#ad7ff4',
          900: '#bd8ffb',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #1a1f2e 0%, #252d3d 50%, #323d4f 100%)',
        'gradient-accent': 'linear-gradient(135deg, #7d4ebf 0%, #8d5fd6 100%)',
        'gradient-card': 'linear-gradient(135deg, #252d3d 0%, #323d4f 100%)',
      },
      boxShadow: {
        'glow': '0 0 30px rgba(125, 78, 191, 0.2)',
        'glow-lg': '0 0 50px rgba(125, 78, 191, 0.3)',
        'dark': '0 10px 40px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
}
