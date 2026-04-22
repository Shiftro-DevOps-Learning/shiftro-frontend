/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Editorial palette: deep navy, warm cream, single ochre accent
        ink: {
          50: '#f6f5f2',
          100: '#e8e5dd',
          200: '#c7c2b5',
          300: '#9d9686',
          400: '#6b6556',
          500: '#3f3a2f',
          600: '#2a2721',
          700: '#1c1a16',
          800: '#13110e',
          900: '#0a0907',
        },
        cream: {
          50: '#fdfbf6',
          100: '#f9f4e8',
          200: '#f3ebd6',
        },
        ochre: {
          500: '#c9883a',
          600: '#a66f2a',
          700: '#7d5220',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Geist"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
};
