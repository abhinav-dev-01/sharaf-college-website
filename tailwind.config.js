/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2E7D50',
          dark: '#174B35',
          accent: '#2E7D50',
          light: '#E8F5E9',
          soft: '#D5EBDD',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          bg: '#F6F9F6',
          border: '#E4EBE5',
        },
        ink: {
          DEFAULT: '#202A26',
          muted: '#68756D',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        panel: '16px',
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(23, 75, 53, 0.06)',
        card: '0 8px 28px -6px rgba(23, 75, 53, 0.08)',
      },
    },
  },
  plugins: [],
};
