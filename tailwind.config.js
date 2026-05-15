/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6B46FE',
          light: '#8B6BFF',
          dark: '#5234D3',
        },
        secondary: {
          DEFAULT: '#FF4B91',
          light: '#FF6DA7',
          dark: '#E03D7E',
        },
        accent: {
          gold: '#FFD700',
        },
        surface: {
          DEFAULT: 'rgba(255, 255, 255, 0.7)',
          dark: 'rgba(0, 0, 0, 0.5)',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #6B46FE 0%, #FF4B91 100%)',
        'soft-gradient': 'linear-gradient(135deg, #FDFDFF 0%, #F5F7FA 100%)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0, 0, 0, 0.1)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.1)',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
