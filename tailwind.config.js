/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          850: '#10243d',
          900: '#0b1c31',
          950: '#061326',
        },
        gold: {
          50: '#fbf6e6',
          200: '#ead48d',
          300: '#dfbf61',
          400: '#d9b54a',
          500: '#d6a935',
          600: '#b88a22',
          700: '#8c681c',
          800: '#614817',
        },
        slate: {
          650: '#4b5a6a',
        },
      },
      boxShadow: {
        soft: '0 18px 50px rgba(6, 19, 38, 0.12)',
      },
    },
  },
  plugins: [],
}
