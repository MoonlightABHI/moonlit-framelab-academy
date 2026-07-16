/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        moon: {
          50: '#f8fafc',
          100: '#eef2f7',
          200: '#d7dee9',
          300: '#aab8ca',
          400: '#7b8ba3',
          500: '#53627a',
          600: '#3e4a61',
          700: '#2a3448',
          800: '#172033',
          900: '#0b0f17'
        },
        gold: {
          50: '#fff8df',
          100: '#ffefb6',
          200: '#ffdd73',
          300: '#ffc533',
          400: '#f2aa12',
          500: '#cf8610',
          600: '#a6620e'
        }
      },
      boxShadow: {
        glass: '0 20px 80px rgba(2, 6, 23, 0.25)',
        glow: '0 0 0 1px rgba(255,255,255,0.05), 0 24px 80px rgba(15, 23, 42, 0.55)'
      },
      backgroundImage: {
        'moon-gradient': 'radial-gradient(circle at top left, rgba(245, 158, 11, 0.22), transparent 30%), radial-gradient(circle at bottom right, rgba(59, 130, 246, 0.18), transparent 28%), linear-gradient(135deg, #0b0f17 0%, #121827 45%, #1b2235 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.11), rgba(255,255,255,0.04))'
      }
    }
  },
  plugins: []
};
