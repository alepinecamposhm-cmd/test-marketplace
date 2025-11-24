/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        greenTrust: '#234B3B',
        goldPrime: '#BFA46A',
        warmSand: '#F3EFE7',
        deepGraphite: '#1C1C1C',
        slateGray: '#6A6A6A',
        lightBorder: '#E4E4E4',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '18px',
      },
      boxShadow: {
        'soft': '0 8px 24px rgba(0,0,0,0.04)',
        'medium': '0 8px 20px rgba(0,0,0,0.04)',
        'hover': '0 12px 30px rgba(0,0,0,0.08)',
        'light': '0 4px 12px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
};
