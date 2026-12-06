/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light "Rosé & Coffee" palette
        cream: '#faf6f1',
        espresso: '#3b2a23',
        ink: { DEFAULT: '#3b2a23', soft: '#5a463d', muted: '#7b685e', faint: '#a39288' },
        blush: { 50: '#fdf7f4', 100: '#f8ece7', 200: '#f0dad2', 300: '#e4bfb4' },
        rose: { 400: '#c98a82', 500: '#b5736b', 600: '#9a5750', 700: '#7f4540' },
        coffee: { 300: '#c4a593', 400: '#a68370', 500: '#8b6b57', 600: '#6f5343', 700: '#5a4036' },
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'Archivo', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      maxWidth: { '8xl': '88rem' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        'pulse-slow': { '50%': { opacity: '0.55' } },
      },
      animation: {
        marquee: 'marquee 45s linear infinite',
        float: 'float 5s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
