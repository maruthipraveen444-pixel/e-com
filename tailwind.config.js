/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary CTA — Terracotta
        primary: {
          50:  '#fdf5f0',
          100: '#fae8dc',
          200: '#f5c9b0',
          300: '#ed9e78',
          400: '#e07a52',
          500: '#c4622d',
          600: '#a8522a',
          700: '#8b4220',
          800: '#6e3318',
          900: '#512410',
        },
        // Secondary accent — Sage Green
        accent: {
          50:  '#eff5f0',
          100: '#d5e8d8',
          400: '#7abf87',
          500: '#5f8a6f',
          600: '#4a7059',
        },
        // Beige / warm neutral scale (remapped from dark)
        sand: {
          50:  '#faf7f2',  // page background
          100: '#f5f0e8',  // alt section background
          200: '#f2ebe0',  // card background
          300: '#ede3d4',  // elevated card / sidebar
          400: '#ddd0bc',  // light border
          500: '#c8b89a',  // form border / medium divider
          600: '#b8a090',  // disabled text
          700: '#9c7e6a',  // muted text
          800: '#6b5240',  // secondary text
          900: '#1e1209',  // primary text (espresso)
        },
        // Gold highlight
        gold: {
          400: '#d4b040',
          500: '#c9a227',
          600: '#a88420',
        },
        // Deep teal (links, info)
        teal: {
          500: '#2a6b6b',
          600: '#1f5252',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in':   'fadeIn 0.35s ease-in-out',
        'slide-up':  'slideUp 0.35s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(135deg, #2c1810 0%, #6b3a1f 40%, #c4622d 100%)',
        'hero-warm': 'linear-gradient(135deg, #faf7f2 0%, #f2ebe0 50%, #ede3d4 100%)',
      },
      boxShadow: {
        'sand-sm': '0 1px 3px rgba(30, 18, 9, 0.08)',
        'sand-md': '0 4px 16px rgba(30, 18, 9, 0.10)',
        'sand-lg': '0 8px 32px rgba(30, 18, 9, 0.12)',
        'terra':   '0 4px 20px rgba(196, 98, 45, 0.25)',
      },
    },
  },
  plugins: [],
};
