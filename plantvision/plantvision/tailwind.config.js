/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a2e1a',
        secondary: '#2d4a2d',
        accent: '#ff6b35',
        'accent-yellow': '#f5c842',
        'card-dark': '#1c2b1c',
        'card-hover': '#243524',
        surface: '#162216',
        'text-primary': '#e8f0e8',
        'text-secondary': '#a8c4a8',
        'text-muted': '#6b8f6b',
        'border-color': '#2a3e2a',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at 60% 50%, rgba(45,74,45,0.8) 0%, rgba(22,34,22,1) 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(45,74,45,0.5) 0%, rgba(22,34,22,0.9) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
        'slide-in': 'slideIn 0.5s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
