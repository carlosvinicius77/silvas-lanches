/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red:         '#B31B1B',
          'red-dark':  '#8A1010',
          'red-deep':  '#6B0D0D',
          'red-light': '#D42424',
          yellow:      '#F5C518',
          'yellow-dark': '#C9A012',
          cream:       '#FFF8E7',
          'cream-dark': '#F0E8CC',
          dark:        '#1A0606',
          'dark-2':    '#2A0A0A',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Anton', 'Impact', 'sans-serif'],
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
