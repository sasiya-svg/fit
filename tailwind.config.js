/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15261f',
        forest: '#1f4b3f',
        sage: '#6f887a',
        parchment: '#f4f0e8',
        cream: '#fbfaf7',
        amber: '#bd7b2a'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Georgia', 'Cambria', 'serif']
      },
      boxShadow: { card: '0 12px 36px rgba(21, 38, 31, 0.08)' }
    }
  },
  plugins: []
};
