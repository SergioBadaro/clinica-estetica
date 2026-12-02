/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF8F5',
          dark: '#F3EFEA',
        },
        sage: {
          DEFAULT: '#7A8B7A',
          dark: '#627262',
          light: '#EBF0EB',
        },
        nude: {
          DEFAULT: '#C89D8B',
          dark: '#B38572',
          light: '#F7EFEA',
        },
        charcoal: {
          DEFAULT: '#2D2D2D',
          muted: '#5C5C5C',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
