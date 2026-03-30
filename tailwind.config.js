/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e5e5e3',
          300: '#d4d4d1',
          400: '#a3a3a0',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          850: '#1c1c1c',
          900: '#171717',
          950: '#0a0a0a',
        },
        accent: {
          DEFAULT: '#6c8cff',
          muted: '#4a6cd4',
          dim: '#3652a8',
        },
      },
    },
  },
  plugins: [],
};
