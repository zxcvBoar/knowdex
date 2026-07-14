/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#05070D',
          soft: '#080B15',
        },
        surface: {
          DEFAULT: '#0D1120',
          elevated: '#12172B',
          glass: 'rgba(18, 23, 43, 0.55)',
        },
        border: {
          DEFAULT: '#1F2740',
          soft: 'rgba(255, 255, 255, 0.08)',
        },
        ink: {
          DEFAULT: '#EEF1F8',
          secondary: '#9AA3BE',
          muted: '#6B7390',
        },
        accent: {
          blue: '#4C7CFF',
          purple: '#9B6BFF',
          teal: '#34D8C3',
          green: '#34D399',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #4C7CFF 0%, #9B6BFF 100%)',
        'accent-gradient-soft': 'linear-gradient(135deg, rgba(76,124,255,0.15) 0%, rgba(155,107,255,0.15) 100%)',
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(76,124,255,0.12), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(76, 124, 255, 0.15)',
        'glow-purple': '0 0 40px rgba(155, 107, 255, 0.15)',
        card: '0 8px 30px rgba(0, 0, 0, 0.35)',
      },
      animation: {
        blob: 'blob 18s infinite ease-in-out',
        'blob-slow': 'blob 26s infinite ease-in-out reverse',
        blink: 'blink 1.1s step-end infinite',
        'fade-up': 'fadeUp 0.7s ease forwards',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      maxWidth: {
        content: '1180px',
      },
    },
  },
  plugins: [],
};
