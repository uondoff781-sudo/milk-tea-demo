/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8EFE3',
        tea: '#B67A4B',
        caramel: '#D89C5B',
        berry: '#D95F76',
        matcha: '#82A968',
        ink: '#2A211C',
      },
      boxShadow: {
        soft: '0 16px 45px rgba(69, 42, 24, 0.13)',
      },
      keyframes: {
        floatInCup: {
          '0%': { transform: 'translate(var(--from-x), var(--from-y)) scale(1)', opacity: '1' },
          '75%': { opacity: '1' },
          '100%': { transform: 'translate(0, 0) scale(0.2)', opacity: '0' },
        },
        tiltCup: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(6deg)' },
        },
        bubbleUp: {
          '0%': { transform: 'translateY(18px) scale(0.7)', opacity: '0' },
          '25%': { opacity: '1' },
          '100%': { transform: 'translateY(-92px) scale(1.15)', opacity: '0' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
      },
      animation: {
        floatInCup: 'floatInCup 620ms cubic-bezier(.18,.74,.27,1) forwards',
        tiltCup: 'tiltCup 180ms ease-in-out infinite',
        bubbleUp: 'bubbleUp 1.2s ease-out infinite',
        shimmer: 'shimmer 1.5s linear infinite',
        pulseSoft: 'pulseSoft 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
