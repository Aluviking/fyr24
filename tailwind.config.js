/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#F20519',
          'red-dark': '#C80415',
        },
        dark: {
          DEFAULT: '#0A0A0B',
          2: '#141416',
          3: '#1E1E22',
          4: '#2D2D32',
        },
        light: {
          DEFAULT: '#F9F9F7',
          2: '#F3F4F6',
        },
      },
      fontFamily: {
        heading: ['Oswald', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        kenBurns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        progressBar: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'ken-burns': 'kenBurns 10s ease-in-out forwards',
        'progress-bar': 'progressBar 8s linear forwards',
        float: 'float 3s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'fade-in': 'fadeIn 0.8s ease forwards',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
}
