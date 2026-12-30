/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#151D2B',
          50: '#EEF1F6',
          100: '#D5DCE8',
          700: '#243147',
          800: '#1B2536',
          900: '#151D2B',
          950: '#0E141E',
        },
        safety: {
          DEFAULT: '#E97824',
          light: '#F59348',
          dark: '#C96215',
          50: '#FEF4EC',
          100: '#FDE4D0',
        },
        steel: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
        },
        whatsapp: {
          DEFAULT: '#128C4A',
          dark: '#0A7A43',
          bright: '#1FA855',
        },
      },
      fontFamily: {
        display: ['Archivo', '"Segoe UI"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'Archivo', '"Segoe UI"', 'system-ui', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'Archivo', 'serif'],
      },
      boxShadow: {
        industrial: '0 4px 20px -2px rgba(21, 29, 43, 0.08), 0 2px 8px -2px rgba(21, 29, 43, 0.04)',
        'industrial-lg': '0 14px 36px -6px rgba(21, 29, 43, 0.14), 0 4px 12px -4px rgba(21, 29, 43, 0.06)',
      },
    },
  },
  plugins: [],
};
