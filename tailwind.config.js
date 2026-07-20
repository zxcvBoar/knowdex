/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FAF8F3',
          alt: '#F2EEE4',
          deep: '#EDE8DB',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F6F3EC',
          glass: 'rgba(255, 255, 255, 0.7)',
        },
        border: {
          DEFAULT: '#E5DFD0',
          soft: 'rgba(22, 22, 26, 0.08)',
          strong: '#D8D0BC',
        },
        ink: {
          DEFAULT: '#17171B',
          secondary: '#57565F',
          muted: '#8C8A91',
        },
        accent: {
          indigo: '#3733FF',
          violet: '#8B5CF6',
          coral: '#FF5A36',
          green: '#12875A',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #3733FF 0%, #8B5CF6 100%)',
        'accent-gradient-soft': 'linear-gradient(135deg, rgba(55,51,255,0.10) 0%, rgba(139,92,246,0.10) 100%)',
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(55,51,255,0.08), transparent 60%)',
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        soft: '0 1px 2px rgba(23,23,27,0.04), 0 8px 24px rgba(23,23,27,0.06)',
        lift: '0 2px 4px rgba(23,23,27,0.05), 0 16px 40px rgba(23,23,27,0.10)',
        glow: '0 0 0 1px rgba(55,51,255,0.08), 0 12px 32px rgba(55,51,255,0.16)',
        card: '0 1px 2px rgba(23,23,27,0.04), 0 8px 24px rgba(23,23,27,0.06)',
      },
      animation: {
        blob: 'blob 20s infinite ease-in-out',
        'blob-slow': 'blob 28s infinite ease-in-out reverse',
        marquee: 'marquee 32s linear infinite',
        'fade-up': 'fadeUp 0.7s ease forwards',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      maxWidth: {
        content: '1240px',
      },
    },
  },
  plugins: [],
};
