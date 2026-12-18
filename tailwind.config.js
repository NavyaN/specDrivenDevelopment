/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Indian Wedding Palette - Warm & Rich
        pastel: {
          blush: {
            50: '#FFF7F5',
            100: '#FFE8E3',
            200: '#F5D7D3',
            300: '#ECC4BC',
            400: '#E0AFA0',
            500: '#D49A84',
          },
          sage: {
            50: '#F8FAFB',
            100: '#E8F0ED',
            200: '#D4E4D4',
            300: '#BFD8BB',
            400: '#AACCA2',
            500: '#95C089',
          },
          lavender: {
            50: '#FAFBFD',
            100: '#F3EFFC',
            200: '#E6D9F0',
            300: '#D9C9E8',
            400: '#CCB8E0',
            500: '#BFA8D8',
          },
          gold: {
            50: '#FFFBF0',
            100: '#FFF5E1',
            200: '#FFE8C2',
            300: '#FFD699',
            400: '#FFC870',
            500: '#DAA520',
          },
          copper: {
            50: '#FFF8F3',
            100: '#FFE8D6',
            200: '#F5D7B8',
            300: '#E0B89A',
            400: '#D4845C',
            500: '#8B4513',
          },
          cream: '#FFFBF5',
          charcoal: '#2C2C2C',
          warmGray: '#4A4A48',
        },
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      borderRadius: {
        'lg': '0.75rem',
        'xl': '1rem',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'medium': '0 4px 16px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
