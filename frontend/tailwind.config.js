/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Support toggle-based dark mode (defaulting to dark in layout)
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#030014', // Deep space background
          card: 'rgba(10, 6, 30, 0.4)', // Glassmorphic card overlay
          purple: '#7c3aed', // Primary purple
          blue: '#2563eb', // Accent blue
          indigo: '#4f46e5',
          glow: 'rgba(124, 58, 237, 0.15)'
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'glass-purple': '0 8px 32px 0 rgba(124, 58, 237, 0.2)',
        'glow-purple': '0 0 25px 2px rgba(124, 58, 237, 0.3)',
        'glow-blue': '0 0 25px 2px rgba(37, 99, 235, 0.3)',
      },
      backdropBlur: {
        'glass': '16px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
