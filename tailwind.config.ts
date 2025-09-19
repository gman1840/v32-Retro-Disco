import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F9E8D5',
        ink: '#1F2328',
        brand: '#E55F2D',
      },
      boxShadow: { soft: '0 8px 30px rgba(0,0,0,.07)' }
    },
  },
  plugins: [require('@tailwindcss/typography')],
} satisfies Config
