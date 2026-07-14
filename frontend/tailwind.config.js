/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0B1120',
        surface: '#1C2536',
        'surface-raised': '#242F45',
        line: '#2A3550',
        muted: '#8A97B1',
        accent: '#6366F1',
      },
      boxShadow: {
        node: '0 4px 20px -4px rgba(0, 0, 0, 0.5)',
        chip: '0 2px 8px -2px rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        'toast-in': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'toast-in': 'toast-in 180ms ease-out',
      },
    },
  },
  plugins: [],
};
