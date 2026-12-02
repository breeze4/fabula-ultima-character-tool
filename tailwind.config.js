/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,html}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cinzel', 'Georgia', 'serif'],
      },
      colors: {
        obsidian: {
          950: '#090c14',
          900: '#0f1420',
          800: '#161d2e',
          700: '#1f2940',
          600: '#2d3a59',
        },
        gold: {
          DEFAULT: '#e6b85c',
          light: '#f4d58d',
          dark: '#b88930',
        },
        arcane: {
          DEFAULT: '#56cfe1',
          dark: '#299eb3',
        },
        emeraldFu: '#38b000',
        crimsonFu: '#e63946',
      },
    },
  },
  plugins: [],
};
