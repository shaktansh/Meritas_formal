/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142D38',
          50: '#EAF0F2',
          100: '#CFDDE2',
          200: '#9FB9C3',
          300: '#6E93A1',
          400: '#41697A',
          500: '#2A4C5C',
          600: '#142D38',
          700: '#0F232C',
          800: '#0B1A21',
          900: '#071117',
        },
        teal: {
          DEFAULT: '#1D5153',
          50: '#EEF4F4',
          100: '#D8E7E7',
          200: '#AFCFCF',
          300: '#7FAEAF',
          400: '#4C888A',
          500: '#1D5153',
          600: '#174144',
          700: '#113234',
          800: '#0C2426',
          900: '#081718',
        },
        gold: {
          DEFAULT: '#B8963F',
          50: '#FBF7EC',
          100: '#F6EFDD',
          200: '#EBDDB8',
          300: '#DCC68A',
          400: '#CBAE5E',
          500: '#B8963F',
          600: '#9A7B2E',
          700: '#7A6122',
        },
        sage: {
          DEFAULT: '#9BAF9E',
          50: '#F4F6F4',
          100: '#E6EBE7',
          200: '#CBD7CC',
          300: '#9BAF9E',
          400: '#7E957F',
          500: '#637A64',
          600: '#4E604F',
        },
        ivory: {
          DEFAULT: '#F7F6F0',
          dark: '#EFEEE6',
        },
        charcoal: '#263238',
        mist: '#E8ECE9',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'node-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.9' },
        },
        'dash-flow': {
          to: { strokeDashoffset: '-72' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'core-pulse': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'node-pulse': 'node-pulse 4.5s ease-in-out infinite',
        'dash-flow': 'dash-flow 7s linear infinite',
        marquee: 'marquee 40s linear infinite',
        'core-pulse': 'core-pulse 5s ease-in-out infinite',
        'spin-slow': 'spin 40s linear infinite',
      },
    },
  },
  plugins: [],
};
