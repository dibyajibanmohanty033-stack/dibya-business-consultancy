/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0F172A',
        muted: '#64748B',
        surface: '#F8FAFC',
        whatsapp: '#22C55E',
        mint: {
          DEFAULT: '#10B981',
          soft: '#6EE7B7',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(99, 102, 241, 0.08)',
        card: '0 4px 24px rgba(15, 23, 42, 0.05)',
      },
    },
  },
  plugins: [],
};
