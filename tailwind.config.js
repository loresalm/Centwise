/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FCD34D',
          purple: '#DA70D6',
          green: '#10B981',
          red: '#EF4444',
        },
        surface: {
          bg: '#0F0F0F',
          card: '#1A1A1A',
          elevated: '#252525',
          border: '#333333',
          input: '#1E1E1E',
        },
      },
      minHeight: {
        touch: '48px',
      },
    },
  },
  plugins: [],
};
