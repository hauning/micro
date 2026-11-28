/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Pretendard Variable"', 'Pretendard', '"Noto Sans KR"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: { 50: '#EFF5FF', 100: '#DCE8FF', 200: '#BCD3FF', 300: '#8DB4FF', 400: '#5A8FFB', 500: '#3772F2', 600: '#2563EB', 700: '#1D4FD6', 800: '#1E40AF', 900: '#172F7A' },
        ink: { DEFAULT: '#0F1B33', 2: '#3B4A63', 3: '#6B7A90', 4: '#98A4B5' },
        line: { DEFAULT: '#E3E9F2', 2: '#CFD8E6' },
        canvas: '#F5F8FC',
        coral: { 50: '#FFF1EE', 100: '#FFE0D9', 400: '#FB8A73', 500: '#F2674C', 600: '#D94F35' },
        amber2: { 50: '#FFF7E6', 100: '#FFEBC2', 500: '#E09B12', 700: '#9A6500' },
        mint: { 50: '#EAF8F1', 500: '#1E9E6A', 700: '#137A50' },
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,27,51,.04), 0 1px 3px rgba(15,27,51,.04)',
        pop: '0 12px 32px -8px rgba(15,27,51,.18), 0 2px 6px rgba(15,27,51,.06)',
      },
    },
  },
  plugins: [],
}
