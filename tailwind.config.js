/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Paleta inspirada en el logo: fuego, brasa, carbón
      colors: {
        ink: {
          DEFAULT: '#070403',
          900: '#0a0605',
          800: '#11090a',
          700: '#1a0f10',
        },
        ember: {
          50: '#fff5e6',
          100: '#ffe2b3',
          200: '#ffc266',
          300: '#ff9e2c',
          400: '#ff7a18',
          500: '#ef4f0c',
          600: '#cc2b06',
          700: '#9a1b06',
          800: '#6b1004',
          900: '#3d0902',
        },
        flame: {
          red: '#e0210b',
          orange: '#ff6a13',
          gold: '#ffb02e',
          cream: '#fff3d6',
        },
      },
      fontFamily: {
        // Bold condensada para títulos cinematográficos
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        // Limpia moderna para textos
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // Script elegante para detalles
        script: ['"Great Vibes"', 'cursive'],
      },
      letterSpacing: {
        cinema: '0.18em',
        wider2: '0.32em',
      },
      boxShadow: {
        ember: '0 0 40px -5px rgba(255,106,19,0.45)',
        emberLg: '0 0 90px -10px rgba(239,79,12,0.55)',
        inner1: 'inset 0 1px 0 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'fire-radial':
          'radial-gradient(ellipse at center, rgba(255,106,19,0.35) 0%, rgba(224,33,11,0.12) 35%, rgba(7,4,3,0) 70%)',
        'fire-grad':
          'linear-gradient(135deg,#ffb02e 0%,#ff6a13 45%,#e0210b 100%)',
        'noise-soft':
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")",
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.6, 0.05, 0.05, 0.95)',
      },
      animation: {
        'pulse-slow': 'pulse 6s ease-in-out infinite',
        'gradient-shift': 'gradientShift 14s ease infinite',
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        gradientShift: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
