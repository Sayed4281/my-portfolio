/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        studio: {
          bone: '#F7F6F2',
          white: '#FFFFFF',
          sand: '#ECEAE3',
          border: '#E2E0D8',
          ink: '#0B0D11',
          inkSurface: '#14171F',
          inkMuted: '#4B5563',
          cobalt: '#1D4ED8',
          lime: '#B8F83D',
        },
      },
      animation: {
        'marquee': 'marquee 28s linear infinite',
      },
      keyframes: {
        'marquee': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
