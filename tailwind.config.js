import { colors } from './src/constants/colors.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    borderRadius: {
      none: '0px',
      DEFAULT: '6px',
      sm: '4px',
      md: '6px',
      lg: '8px',
      xl: '10px',
      '2xl': '12px',
      '3xl': '12px',
      full: '9999px',
    },
    fontFamily: {
      sans: ['-apple-system', 'BlinkMacSystemFont', 'Helvetica Neue', 'Segoe UI', 'Arial', 'sans-serif'],
    },
    fontSize: {
      xs: ['11px', '1rem'],
      sm: ['12px', '1.25rem'],
      base: ['14px', '1.5rem'],
      lg: ['16px', '1.75rem'],
      xl: ['18px', '1.75rem'],
      '2xl': ['24px', '1.75rem'],
      '3xl': ['24px', '1.75rem'],
    },
    boxShadow: {
      none: 'none',
    },
    extend: {
      colors,
      minHeight: {
        touch: '48px',
      },
    },
  },
  plugins: [],
};
