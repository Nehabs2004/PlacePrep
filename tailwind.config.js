/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#0B0F1A',
        darkSurface: '#141928',
        darkBorder: '#1E2640',
        primaryAccent: '#6C63FF',
        secondaryAccent: '#00D4AA',
        customWarning: '#F59E0B',
        customDanger: '#EF4444',
        textPrimary: '#F0F4FF',
        textMuted: '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
