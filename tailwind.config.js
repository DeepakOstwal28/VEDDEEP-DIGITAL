/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(168, 85, 247, 0.2), 0 24px 80px rgba(59, 130, 246, 0.15)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top, rgba(88, 28, 135, 0.5), transparent 40%), radial-gradient(circle at bottom right, rgba(29, 78, 216, 0.35), transparent 30%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
